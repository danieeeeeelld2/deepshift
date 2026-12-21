#!/usr/bin/env python3
"""Deepshift animal sounds, take E: all-pole (LPC-style) synthesis.

Source : KLGLOTT88 glottal-flow-derivative pulse train, built period by period
         with jitter, shimmer, slow pitch drift, optional period-doubling
         roughness, spectral tilt and pulse-gated aspiration noise.
Filter : per-frame all-pole filter built from formant tracks (F_i, B_i) ->
         A(z) -> reflection coefficients, interpolated per sample and run in a
         lattice (always stable while the coefficients glide).
Output : cat.wav, chicken.wav (22050 Hz, mono, 16-bit, -1 dBFS peak) and
         cat_spec.png, chicken_spec.png, written next to this script.

Run:  python3 make_sounds.py
"""
import os
import numpy as np
from scipy import signal
from scipy.interpolate import PchipInterpolator
from scipy.io import wavfile

HERE = os.path.dirname(os.path.abspath(__file__))
FS_OUT = 22050          # delivered rate
FS = 44100              # all-pole filter rate
OSR = 2                 # glottal source is built at FS*OSR, then decimated
FS_HI = FS * OSR
HOP = 0.001             # control-frame hop for the formant filter (s)
PEAK = 10 ** (-1 / 20)  # -1 dBFS


# ----------------------------------------------------------------- helpers
def track(bps):
    """Smooth (monotone cubic) curve through (time, value) breakpoints."""
    d = {}
    for tp, vp in bps:                    # repeated times: the later point wins
        d[round(float(tp), 7)] = float(vp)
    t = np.array(sorted(d))
    v = np.array([d[x] for x in t])
    if len(t) == 1:
        return lambda x: np.full(np.shape(x), v[0])
    f = PchipInterpolator(t, v, extrapolate=False)
    return lambda x: f(np.clip(np.asarray(x, float), t[0], t[-1]))


def smooth_noise(rng, n, fs, fc):
    """Unit-variance low-passed Gaussian noise (slow random drift)."""
    pad = int(4 * fs / fc) + 8
    y = signal.sosfilt(signal.butter(2, fc / (fs / 2), output="sos"),
                       rng.standard_normal(n + pad))[pad:]
    return y / (np.std(y) + 1e-12)


def poly2rc(a):
    """Step-down recursion: A(z) = 1 + a1 z^-1 + ... -> reflection coeffs."""
    a = np.array(a, float)
    p = len(a) - 1
    k = np.zeros(p)
    for m in range(p, 0, -1):
        km = a[m]
        k[m - 1] = km
        if m > 1:
            a = np.concatenate(([1.0], (a[1:m] - km * a[m - 1:0:-1]) / (1 - km * km)))
    return k


def lattice_allpole(x, K):
    """All-pole lattice 1/A(z) with per-sample reflection coefficients K[n, m]."""
    n, p = K.shape
    b = [0.0] * (p + 1)
    y = np.empty(n)
    Kl = K.tolist()
    xl = x.tolist()
    for i in range(n):
        f = xl[i]
        k = Kl[i]
        for m in range(p, 0, -1):
            km = k[m - 1]
            f -= km * b[m - 1]
            b[m] = km * f + b[m - 1]
        b[0] = f
        y[i] = f
    return y


# ----------------------------------------------------------- the source
def glottal_source(spec, rng):
    """KLGLOTT88 flow-derivative train + aspiration, returned at FS."""
    dur = spec["dur"]
    f0, amp, oq = track(spec["f0"]), track(spec["amp"]), track(spec["oq"])
    breath = track(spec.get("breath", [(0, 0.1)]))
    asp = track(spec.get("asp", [(0, 0.0)]))
    tilt = track(spec.get("tilt", [(0, 0.0)]))        # 0 = bright, 1 = dark
    rough = track(spec.get("rough", [(0, 0.0)]))
    jit, shim = spec.get("jitter", 0.008), spec.get("shimmer", 0.05)

    ng = int(dur / HOP) + 4
    drift = smooth_noise(rng, ng, 1 / HOP, spec.get("drift_hz", 6.0)) * spec.get("drift", 0.012)

    starts, T, A, Q = [], [], [], []
    t, k = 0.0, 0
    while t < dur:
        r = float(rough(t))
        alt = 1.0 if k % 2 == 0 else -1.0             # period doubling
        per = 1.0 / (float(f0(t)) * (1 + drift[min(int(t / HOP), ng - 1)]))
        per *= (1 + jit * rng.standard_normal()) * (1 + 0.015 * r * alt)
        a = float(amp(t)) * (1 + shim * rng.standard_normal()) * (1 + 0.22 * r * alt)
        starts.append(t); T.append(per); A.append(max(a, 0.0)); Q.append(float(oq(t)))
        t += per
        k += 1
    starts, T, A, Q = map(np.array, (starts, T, A, Q))

    n = int(round(dur * FS_HI))
    ts = np.arange(n) / FS_HI
    idx = np.clip(np.searchsorted(starts, ts, side="right") - 1, 0, len(starts) - 1)
    Te = Q[idx] * T[idx]                              # open phase length
    x = (ts - starts[idx]) / Te
    op = x < 1.0
    xo = np.where(op, x, 0.0)
    u = np.where(op, 6.75 * xo * xo * (1 - xo), 0.0)  # flow, peak 1
    du = np.where(op, 6.75 * (2 * xo - 3 * xo * xo) / Te, 0.0) * A[idx]
    ref = 6.75 * np.median(1 / T) / np.median(Q)      # makes du peaks ~ amp
    du /= ref

    # spectral tilt: cross-fade a bright and a dark first-order low-pass
    def lp(sig, fc):
        a1 = np.exp(-2 * np.pi * fc / FS_HI)
        return signal.lfilter([1 - a1], [1, -a1], sig)
    fc_b, fc_d = spec.get("tilt_hz", (5000.0, 1500.0))
    w = tilt(ts)
    voiced = (1 - w) * lp(du, fc_b) + w * lp(du, fc_d)

    # aspiration: pulse-gated (breathy voice) + free (h / p aspiration)
    nz = signal.sosfilt(signal.butter(2, 400 / (FS_HI / 2), "high", output="sos"),
                        rng.standard_normal(n))
    nz = lp(nz, 7000.0)
    nz /= np.std(nz) + 1e-12
    env = np.interp(ts, starts, A)
    noise = (breath(ts) * env * (0.3 + 0.7 * u) * 0.35 + asp(ts)) * nz
    exc = signal.resample_poly(voiced + noise, 1, OSR)
    # RAP jitter (period vs. its 3-point mean), so the pitch contour itself is not counted
    rap = (np.abs(T[1:-1] - (T[:-2] + T[1:-1] + T[2:]) / 3).mean() / T.mean()
           if len(T) > 3 else 0.0)
    return exc, dict(rap=rap, n_pulses=len(T))


def add_bursts(exc, bursts, rng):
    """Plosive release bursts injected into the excitation (so the formants shape them)."""
    for t0, d, lev, hp in bursts:
        i0 = int(t0 * FS)
        m = int((d * 4) * FS)
        tt = np.arange(m) / FS
        e = (1 - np.exp(-tt / 0.0003)) * np.exp(-tt / (d / 2.5))
        b = signal.sosfilt(signal.butter(2, hp / (FS / 2), "high", output="sos"),
                           rng.standard_normal(m)) * e * lev
        j = min(len(exc), i0 + m)
        exc[i0:j] += b[: j - i0]
    return exc


# ------------------------------------------------------------ the filter
def formant_filter(x, spec):
    nfr = int(np.ceil(len(x) / FS / HOP)) + 2
    tf = np.arange(nfr) * HOP
    Fs = [track(b)(tf) for b in spec["F"]]
    Bs = [track(b)(tf) for b in spec["B"]]
    p = 2 * len(Fs)
    K = np.zeros((nfr, p))
    G = np.zeros(nfr)
    for i in range(nfr):
        a = np.array([1.0])
        for F, B in zip(Fs, Bs):
            r = np.exp(-np.pi * B[i] / FS)
            a = np.convolve(a, [1.0, -2 * r * np.cos(2 * np.pi * F[i] / FS), r * r])
        G[i] = a.sum()               # unity gain at DC, as in a cascade formant synth
        K[i] = poly2rc(a)
    assert np.all(np.abs(K) < 1), "unstable frame"
    ts = np.arange(len(x)) / FS
    Ks = np.stack([np.interp(ts, tf, K[:, m]) for m in range(p)], axis=1)
    return lattice_allpole(x * np.interp(ts, tf, G), Ks)


def voice(spec, rng, tail=0.03):
    exc, info = glottal_source(spec, rng)
    exc = np.concatenate([exc, np.zeros(int(tail * FS))])
    if spec.get("bursts"):
        exc = add_bursts(exc, spec["bursts"], rng)
    return formant_filter(exc, spec), info


# ------------------------------------------------------------------- cat
def cat_spec():
    """Tiny kitten 'mew': m -> i -> (half-open) e -> u, squeaky, arched pitch."""
    D = 0.44
    return dict(
        dur=D,
        f0=[(0, 730), (0.03, 820), (0.08, 980), (0.14, 1080), (0.18, 1100),
            (0.25, 1060), (0.32, 960), (0.39, 860), (D, 780)],
        amp=[(0, 0), (0.008, 0.16), (0.035, 0.24), (0.07, 0.75), (0.12, 1.0),
             (0.22, 0.96), (0.31, 0.72), (0.38, 0.36), (0.425, 0.08), (D, 0)],
        oq=[(0, 0.68), (0.06, 0.5), (0.14, 0.4), (0.28, 0.44), (0.36, 0.6), (D, 0.78)],
        tilt=[(0, 0.7), (0.07, 0.15), (0.25, 0.0), (0.34, 0.35), (D, 0.9)],
        tilt_hz=(5500.0, 1800.0),
        breath=[(0, 0.45), (0.06, 0.14), (0.25, 0.1), (0.34, 0.3), (D, 0.9)],
        asp=[(0, 0), (0.37, 0), (0.42, 0.05), (D, 0.035)],
        jitter=0.008, shimmer=0.06, drift=0.016, drift_hz=5.0,
        rough=[(0, 0.0)],
        F=[[(0, 650), (0.05, 760), (0.10, 1080), (0.17, 1330), (0.24, 1380),
            (0.31, 1200), (0.38, 1000), (D + 0.03, 880)],
           [(0, 2400), (0.05, 2850), (0.10, 3050), (0.17, 2900), (0.24, 2600),
            (0.31, 2250), (0.38, 1950), (D + 0.03, 1800)],
           [(0, 4300), (0.08, 4850), (0.2, 4750), (0.35, 4350), (D + 0.03, 4100)],
           [(0, 6200), (0.15, 6550), (D + 0.03, 6100)],
           [(0, 8300), (0.15, 8700), (D + 0.03, 8100)]],
        B=[[(0, 330), (0.05, 260), (0.1, 190), (0.3, 175), (D + 0.03, 250)],
           [(0, 800), (0.05, 480), (0.1, 260), (0.3, 240), (D + 0.03, 330)],
           [(0, 1000), (0.05, 600), (0.1, 380), (0.3, 360), (D + 0.03, 460)],
           [(0, 1400), (0.05, 800), (0.1, 560), (D + 0.03, 720)],
           [(0, 1800), (0.05, 1000), (0.1, 760), (D + 0.03, 950)]],
    )


# ------------------------------------------------------------------- hen
def hen_syll(kind, f0b, ds, gain, fsc, rng):
    """One cluck. kind: 'bok' (dark), 'pak' (brighter, aspirated), 'bgawk' (long, rising)."""
    j = lambda s: 1 + s * rng.standard_normal()       # small per-syllable variation
    if kind in ("bok", "pak"):
        v0 = 0.011 if kind == "pak" else 0.0            # voice-onset time of the 'p'
        D = 0.078 * ds + v0
        f1, f2, f3 = ((720, 1450, 2800) if kind == "bok" else (860, 1650, 2900))
        f1, f2, f3 = f1 * fsc, f2 * fsc, f3 * fsc
        return dict(
            dur=D,
            f0=[(0, f0b * 0.92), (v0 + 0.014, f0b * 1.06), (v0 + 0.45 * (D - v0), f0b),
                (D, f0b * 0.8)],
            amp=[(0, 0), (v0, 0.0), (v0 + 0.005, gain), (v0 + 0.02, gain * 0.88),
                 (v0 + 0.55 * (D - v0), gain * 0.48), (D - 0.012, gain * 0.14), (D, 0)],
            oq=[(0, 0.52), (D * 0.6, 0.5), (D, 0.66)],
            tilt=[(0, 0.25), (D * 0.6, 0.35), (D, 0.85)],
            tilt_hz=(6000.0, 1500.0),
            breath=[(0, 0.35), (D * 0.5, 0.25), (D, 0.7)],
            asp=([(0, 0), (0.0015, 0.22 * gain), (v0, 0.12 * gain), (v0 + 0.006, 0)]
                 if kind == "pak" else [(0, 0)]),
            jitter=0.010, shimmer=0.08, drift=0.015, drift_hz=12.0,
            rough=[(0, 0.35 * j(0.3)), (D * 0.6, 0.45), (D, 0.9)],
            bursts=[(0.0, 0.004, (0.9 if kind == "pak" else 0.55) * gain, 700)],
            F=[[(0, 340), (v0 + 0.016, f1), (v0 + 0.6 * (D - v0), f1 * 0.97), (D + 0.02, 400)],
               [(0, 1000 * fsc), (v0 + 0.02, f2), (v0 + 0.6 * (D - v0), f2 * 1.03),
                (D + 0.02, 1900 * fsc)],
               [(0, 2500), (v0 + 0.02, f3), (v0 + 0.6 * (D - v0), f3 * 0.99), (D + 0.02, 2250)],
               [(0, 3900 * fsc), (D, 3800 * fsc)],
               [(0, 5100), (D, 5000)],
               [(0, 6400), (D, 6300)],
               [(0, 7800), (D, 7700)]],
            B=[[(0, 260), (0.02, 190), (D, 200)],
               [(0, 260), (0.02, 210), (D, 220)],
               [(0, 300), (0.02, 230), (D, 260)],
               [(0, 280), (D, 260)],
               [(0, 320), (D, 320)],
               [(0, 400), (D, 400)],
               [(0, 500), (D, 500)]],
        )
    # 'b'gawk': short weak b', velar closure, g-burst, long open 'aw' rising in pitch, k
    b_end, g0 = 0.034, 0.052
    D = 0.215 * ds
    return dict(
        dur=D,
        f0=[(0, f0b * 0.9), (0.03, f0b * 0.93), (g0, f0b * 0.95), (g0 + 0.03, f0b * 1.02),
            (D * 0.72, f0b * 1.28), (D * 0.9, f0b * 1.33), (D, f0b * 1.22)],
        amp=[(0, 0), (0.004, 1.8 * gain), (0.02, 1.5 * gain), (b_end, 0.15 * gain),
             (g0, 0.02 * gain), (g0 + 0.006, 0.85 * gain), (g0 + 0.04, gain),
             (D * 0.75, 0.86 * gain), (D * 0.9, 0.5 * gain), (D - 0.01, 0.12 * gain), (D, 0)],
        oq=[(0, 0.55), (g0, 0.55), (D * 0.5, 0.46), (D, 0.62)],
        tilt=[(0, 0.45), (g0, 0.4), (g0 + 0.03, 0.15), (D * 0.8, 0.2), (D, 0.8)],
        tilt_hz=(6000.0, 1500.0),
        breath=[(0, 0.35), (D * 0.5, 0.2), (D * 0.85, 0.35), (D, 0.8)],
        jitter=0.010, shimmer=0.07, drift=0.012, drift_hz=9.0,
        rough=[(0, 0.5), (g0, 0.4), (D * 0.5, 0.3), (D * 0.85, 0.55), (D, 0.9)],
        bursts=[(0.0, 0.003, 0.5 * gain, 600), (g0, 0.006, 0.75 * gain, 900)],
        F=[[(0, 330), (0.015, 600), (b_end, 380), (g0, 320), (g0 + 0.022, 800),
            (D * 0.55, 960 * fsc), (D * 0.85, 900 * fsc), (D + 0.02, 420)],
           [(0, 1000), (0.015, 1350), (b_end, 1750), (g0, 1950), (g0 + 0.03, 1500),
            (D * 0.55, 1400 * fsc), (D * 0.85, 1480 * fsc), (D + 0.02, 1900)],
           [(0, 2500), (0.015, 2700), (b_end, 2350), (g0, 2200), (g0 + 0.03, 2750),
            (D * 0.6, 2850 * fsc), (D + 0.02, 2300)],
           [(0, 3800), (D * 0.5, 3950 * fsc), (D + 0.02, 3800)],
           [(0, 5100), (D + 0.02, 5000)],
           [(0, 6400), (D + 0.02, 6300)],
           [(0, 7800), (D + 0.02, 7700)]],
        B=[[(0, 240), (g0, 240), (g0 + 0.03, 180), (D, 200)],
           [(0, 240), (g0, 200), (g0 + 0.03, 200), (D, 220)],
           [(0, 300), (g0 + 0.03, 230), (D, 260)],
           [(0, 280), (D, 260)],
           [(0, 320), (D, 320)],
           [(0, 400), (D, 400)],
           [(0, 500), (D, 500)]],
    )


def hen_sequence(rng):
    #        kind    f0    dur   gain  formant  gap-after
    plan = [("bok",  405, 1.05, 0.76, 1.00, 0.072),
            ("bok",  428, 0.86, 0.66, 1.03, 0.104),
            ("pak",  392, 0.95, 0.82, 0.98, 0.058),
            ("bgawk", 372, 1.00, 1.00, 1.00, 0.0)]
    parts, t, infos = [], 0.0, []
    for kind, f0b, ds, g, fsc, gap in plan:
        sp = hen_syll(kind, f0b * (1 + 0.015 * rng.standard_normal()), ds, g, fsc, rng)
        y, info = voice(sp, rng, tail=0.03)
        y *= g / np.abs(y).max()                     # loudness of each cluck set directly
        parts.append((t, y))
        infos.append(info)
        t += sp["dur"] + gap
    out = np.zeros(int((t + 0.06) * FS))
    for t0, y in parts:
        i = int(t0 * FS)
        out[i:i + len(y)] += y
    return out, infos


# --------------------------------------------------------------- output
def finish(y, hp_hz, rng, fade_in=0.003, fade_out=0.010):
    y = signal.resample_poly(y, 1, FS // FS_OUT)
    y = signal.sosfilt(signal.butter(2, hp_hz / (FS_OUT / 2), "high", output="sos"), y)
    y -= y.mean()
    a = np.abs(y) / np.abs(y).max()
    on = np.nonzero(a > 10 ** (-55 / 20))[0]
    i0 = max(0, on[0] - int(0.004 * FS_OUT))
    i1 = min(len(y), on[-1] + int(0.008 * FS_OUT))
    y = y[i0:i1].copy()
    ni, no = int(fade_in * FS_OUT), int(fade_out * FS_OUT)
    y[:ni] *= 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, ni))
    y[-no:] *= 0.5 + 0.5 * np.cos(np.linspace(0, np.pi, no))
    y *= PEAK / np.abs(y).max()
    q = np.round(y * 32767 + (rng.random(len(y)) - rng.random(len(y))))  # TPDF dither
    return np.clip(q, -32768, 32767).astype(np.int16)


# ------------------------------------------------------------- analysis
def f0_track(y, fs, fmin, fmax, win=0.03, hop=0.004):
    n, h = int(win * fs), int(hop * fs)
    lo, hi = int(fs / fmax), int(fs / fmin)
    tt, ff = [], []
    w = np.hanning(n)
    thr = 0.02 * np.max(np.abs(y))
    for s in range(0, len(y) - n, h):
        fr = y[s:s + n] * w
        if np.sqrt(np.mean(fr ** 2)) < thr:
            continue
        ac = np.fft.irfft(np.abs(np.fft.rfft(fr, 2 * n)) ** 2)[:n]
        ac /= ac[0] + 1e-12
        seg = ac[lo:hi]
        if seg.max() < 0.45:
            continue
        pk = [i for i in range(1, len(seg) - 1)
              if seg[i] >= seg[i - 1] and seg[i] >= seg[i + 1] and seg[i] > 0.85 * seg.max()]
        L = lo + (pk[0] if pk else int(np.argmax(seg)))
        if L <= 0 or L >= n - 1:
            continue
        a, b, c = ac[L - 1], ac[L], ac[L + 1]
        d = 0.5 * (a - c) / (a - 2 * b + c + 1e-12)
        tt.append((s + n / 2) / fs)
        ff.append(fs / (L + d))
    return np.array(tt), np.array(ff)


def spectrogram_png(y, path, title, nper, fmin, fmax):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    fs = FS_OUT
    f, t, S = signal.spectrogram(y, fs, window="hann", nperseg=nper,
                                 noverlap=nper - nper // 16, mode="magnitude")
    SdB = 20 * np.log10(S + 1e-12)
    SdB -= SdB.max()
    tt, ff = f0_track(y, fs, fmin, fmax)
    fig, ax = plt.subplots(2, 1, figsize=(7.2, 4.4), dpi=80, sharex=True,
                           gridspec_kw=dict(height_ratios=[3.2, 1]))
    ax[0].pcolormesh(t, f / 1000, SdB, vmin=-75, vmax=0, cmap="magma", shading="auto",
                     rasterized=True)
    if len(tt):
        ax[0].plot(tt, ff / 1000, ".", color="#4ef", ms=2.5, label="F0 (autocorr.)")
        ax[0].legend(loc="upper right", fontsize=7, framealpha=0.6)
    ax[0].set_ylabel("kHz")
    ax[0].set_ylim(0, fs / 2000)
    ax[0].set_title(title, fontsize=9)
    ax[1].plot(np.arange(len(y)) / fs, y, lw=0.4, color="#333")
    ax[1].set_ylim(-1, 1)
    ax[1].set_xlabel("s")
    ax[1].set_xlim(0, len(y) / fs)
    fig.tight_layout()
    fig.savefig(path)
    plt.close(fig)
    try:                                   # keep the PNG small
        from PIL import Image
        Image.open(path).convert("RGB").quantize(64).save(path, optimize=True)
    except Exception:
        pass
    return tt, ff


def report(name, q, infos, fmin, fmax, nper):
    y = q.astype(float) / 32768
    tt, ff = spectrogram_png(y, os.path.join(HERE, f"{name}_spec.png"),
                             f"{name}: all-pole lattice + KLGLOTT88 (take E)", nper, fmin, fmax)
    a = np.abs(y)
    on = np.nonzero(a > 10 ** (-50 / 20) * a.max())[0]
    print(f"{name}: {len(y) / FS_OUT:.3f} s, peak {20 * np.log10(a.max()):.2f} dBFS, "
          f"DC {y.mean():+.5f}, lead {1000 * on[0] / FS_OUT:.1f} ms, "
          f"trail {1000 * (len(y) - on[-1]) / FS_OUT:.1f} ms")
    if len(ff):
        print(f"   F0 track {ff.min():.0f}-{ff.max():.0f} Hz (median {np.median(ff):.0f})")
    print("   source RAP jitter: " + ", ".join(f"{100 * i['rap']:.2f}%" for i in infos))


def main():
    rng = np.random.default_rng(20261221)
    cat, cinfo = voice(cat_spec(), rng, tail=0.04)
    qc = finish(cat, 300.0, rng, fade_in=0.004, fade_out=0.015)
    wavfile.write(os.path.join(HERE, "cat.wav"), FS_OUT, qc)
    report("cat", qc, [cinfo], 500, 1600, 512)

    hen, hinfos = hen_sequence(rng)
    qh = finish(hen, 140.0, rng, fade_in=0.002, fade_out=0.012)
    wavfile.write(os.path.join(HERE, "chicken.wav"), FS_OUT, qh)
    report("chicken", qh, hinfos, 200, 700, 256)


if __name__ == "__main__":
    main()
