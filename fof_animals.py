#!/usr/bin/env python3
"""
Deepshift animal sounds by FOF (Fonction d'Onde Formantique) granular synthesis,
in the style of IRCAM's CHANT.

Every glottal (or syringeal) period fires one damped-sinusoid grain per formant.
Each grain takes the formant's centre frequency, bandwidth, level and attack
time at the instant it is fired, so the formants glide grain by grain.
Pulse times carry jitter, slow drift and shimmer. Breath is made of noise
grains: random-phase FOFs fired at random times, thinned by the glottal
cycle (more air while the glottis is open) and filtered by the same formants.

    python3 fof_animals.py            -> cat.wav, chicken.wav, cat_spec.png, chicken_spec.png
"""
import os
import sys
import numpy as np
from scipy.interpolate import PchipInterpolator
from scipy.signal import resample_poly, butter, sosfiltfilt
from scipy.io import wavfile

SR = 44100          # synthesis rate (2x oversampled)
OUT_SR = 22050      # delivery rate
HERE = os.path.dirname(os.path.abspath(__file__))


# --------------------------------------------------------------------------
# control curves
# --------------------------------------------------------------------------
def curve(points, T=1.0):
    """Smooth (monotone-cubic) breakpoint curve; points are (u, value), u in 0..1 of T."""
    u = np.array([p[0] for p in points], float) * T
    v = np.array([p[1] for p in points], float)
    f = PchipInterpolator(u, v)
    return lambda t: f(np.clip(t, u[0], u[-1]))


def drift(rng, T, rate_hz):
    """Band-limited random wander, roughly unit standard deviation."""
    k = int(np.ceil(T * rate_hz)) + 6
    f = PchipInterpolator((np.arange(k) - 3) / rate_hz, rng.standard_normal(k))
    return lambda t: f(t)


def wander(formants, rng, T, depth):
    """Articulatory imprecision: each formant frequency wanders slowly by ~depth."""
    for F in formants:
        F["f"] = (lambda f, d: lambda t: f(t) * (1 + depth * d(t)))(F["f"], drift(rng, T, 5.0))
    return formants


def db(x):
    return 10.0 ** (np.asarray(x) / 20.0)


# --------------------------------------------------------------------------
# glottal pulse train
# --------------------------------------------------------------------------
def pulse_train(rng, t0, t1, f0, jitter, drift_fn=None, drift_amt=0.0,
                pd_period=0.0):
    """Pulse (epoch) times. Each period = 1/f0 * (1 + drift) * (1 + jitter*N(0,1)).
    pd_period > 0 lengthens/shortens alternate periods (period doubling, roughness)."""
    times, periods = [], []
    t, n = t0, 0
    while t < t1:
        p = 1.0 / float(f0(t))
        if drift_fn is not None:
            p /= 1.0 + drift_amt * float(drift_fn(t))
        p *= 1.0 + float(jitter(t)) * rng.standard_normal()
        if pd_period:
            p *= 1.0 + pd_period * (1 if n % 2 else -1)
        times.append(t)
        periods.append(p)
        t += p
        n += 1
    return np.array(times), np.array(periods)


# --------------------------------------------------------------------------
# FOF grain overlap-add
# --------------------------------------------------------------------------
def fof_add(out, onset, fc, bw, peak, tex, phase, max_dur=0.05):
    """Add FOF grains to `out` (sampled at SR).

    onset  : grain start times, seconds (fractional-sample exact)
    fc, bw : centre frequency and -3 dB bandwidth, Hz
    peak   : linear spectral-peak level of the formant (amplitude = peak * 2*alpha)
    tex    : attack (rise) time of the raised-cosine onset, seconds
    phase  : sine phase at grain start
    Envelope: 0.5(1-cos(pi t/tex)) * exp(-pi bw t), released smoothly to zero at
    about -60 dB so no grain is ever truncated.
    """
    if len(onset) == 0:
        return
    alpha = np.pi * bw
    dur = np.clip(6.9 / alpha, 2.0 * tex, max_dur)
    L = int(np.ceil(dur.max() * SR)) + 2
    n0 = np.ceil(onset * SR).astype(np.int64)
    k = np.arange(L)
    idx = n0[:, None] + k[None, :]
    t = idx / SR - onset[:, None]
    te = tex[:, None]
    att = np.where(t < te, 0.5 * (1.0 - np.cos(np.pi * np.minimum(t / te, 1.0))), 1.0)
    rs = 0.65 * dur[:, None]
    x = np.clip((t - rs) / (dur[:, None] - rs), 0.0, 1.0)
    rel = 0.5 * (1.0 + np.cos(np.pi * x))
    amp = peak * 2.0 * alpha
    g = amp[:, None] * att * rel * np.exp(-alpha[:, None] * t) * \
        np.sin(2 * np.pi * fc[:, None] * t + phase[:, None])
    ok = (idx >= 0) & (idx < len(out)) & (t <= dur[:, None])
    out += np.bincount(idx[ok], weights=g[ok], minlength=len(out))[:len(out)]


def glottal_phase(t, ep, per):
    """Phase 0..1 inside the current glottal period for times t."""
    i = np.clip(np.searchsorted(ep, t, side="right") - 1, 0, len(ep) - 1)
    ph = (t - ep[i]) / per[i]
    ph[(t < ep[0]) | (t > ep[-1] + per[-1])] = 0.5
    return np.clip(ph, 0.0, 1.0)


def noise_times(rng, t0, t1, rate_max, rate_fn, ep=None, per=None, oq=0.6, floor=0.25):
    """Poisson grain times, thinned to rate_fn(t) and to the glottal open phase."""
    n = rng.poisson(rate_max * (t1 - t0))
    t = np.sort(rng.uniform(t0, t1, n))
    p = np.clip(rate_fn(t) / rate_max, 0, 1)
    if ep is not None and len(ep):
        ph = glottal_phase(t, ep, per)
        open_w = np.where(ph < oq, np.sin(np.pi * ph / oq) ** 2, 0.0)
        p = p * (floor + (1 - floor) * open_w)
    return t[rng.uniform(size=n) < p]


# --------------------------------------------------------------------------
# voice: a set of formants driven by one pulse train, plus breath grains
# --------------------------------------------------------------------------
def voice(out, rng, ep, per, formants, amp_fn, shimmer_db, tex_fn,
          breath_db_fn, breath_rate=6000.0, breath_bw_mul=2.2, t_span=None,
          alt_amp=0.0, oq=0.6, level_comp=0.0):
    """formants: list of dicts with callables f(t), b(t), l(t) (level dB).
    amp_fn(t): target output level (dB). breath_db_fn(t): aspiration re voiced (dB).
    level_comp (0..1): first render the voiced grains once, measure how loud they
    really come out (a harmonic sitting on a formant is louder than one between
    formants) and correct the grain amplitudes so the output follows amp_fn."""
    n = len(ep)
    nrng = np.random.default_rng(rng.integers(1 << 62))   # breath has its own stream
    shim = db(shimmer_db * rng.standard_normal(n))
    if alt_amp:
        shim *= 1.0 + alt_amp * np.where(np.arange(n) % 2, 1.0, -1.0)
    tex = tex_fn(ep)
    f0_local = 1.0 / per
    pars = [(F["f"](ep), F["b"](ep), F["l"](ep)) for F in formants]

    def render(buf, gain_db):
        a = db(amp_fn(ep) + gain_db) * shim
        for fc, bw, lv in pars:
            fof_add(buf, ep, fc, bw, a * db(lv), tex, np.zeros(n))

    corr = np.zeros(n)
    if level_comp:
        tmp = np.zeros_like(out)
        render(tmp, corr)
        w = int(0.012 * SR)
        c = np.concatenate([[0.0], np.cumsum(tmp ** 2)])
        i = (ep * SR).astype(int)
        lo, hi = np.clip(i - w // 2, 0, len(tmp)), np.clip(i + w // 2, 0, len(tmp))
        meas = 10 * np.log10((c[hi] - c[lo]) / np.maximum(hi - lo, 1) + 1e-20)
        d = amp_fn(ep) - meas
        k = np.exp(-0.5 * (np.arange(-40, 41) / 14.0) ** 2)
        d = np.convolve(np.pad(d, 40, mode="edge"), k / k.sum(), "valid")
        corr = level_comp * np.clip(d - np.median(d), -12, 12)
    render(out, corr)
    if breath_db_fn is None:
        return

    def amp_db(t):
        return amp_fn(t) + np.interp(t, ep, corr)

    t0, t1 = t_span if t_span else (ep[0], ep[-1] + per[-1])
    for F in formants:
        tn = noise_times(nrng, t0, t1, breath_rate, lambda t: np.full_like(t, breath_rate),
                         ep, per, oq=oq)
        if len(tn) == 0:
            continue
        m = len(tn)
        f0n = np.interp(tn, ep, f0_local)
        bwn = F["b"](tn) * breath_bw_mul
        # equal-power rule: noise grains at rate R with bw*k carry the voiced
        # band's power when peak_n = peak_v * sqrt(F0 / (R_eff * k))
        r_eff = breath_rate * 0.5
        pk = db(amp_db(tn)) * db(F["l"](tn)) * db(breath_db_fn(tn)) * \
            np.sqrt(f0n / (r_eff * breath_bw_mul))
        pk *= np.abs(nrng.standard_normal(m))
        fof_add(out, tn, F["f"](tn) * (1 + 0.03 * nrng.standard_normal(m)), bwn, pk,
                np.full(m, 0.0006), nrng.uniform(0, 2 * np.pi, m))


# --------------------------------------------------------------------------
# finishing
# --------------------------------------------------------------------------
def finish(x, hp_hz, fade_in=0.004, fade_out=0.012, peak_dbfs=-1.0, rng=None):
    sos = butter(2, hp_hz, "highpass", fs=SR, output="sos")
    x = sosfiltfilt(sos, x)
    x = resample_poly(x, OUT_SR, SR)            # anti-aliased down to 22050
    # trim to the audible span (keep < 30 ms of near-silence at each end)
    env = np.abs(x)
    thr = env.max() * db(-60)
    nz = np.nonzero(env > thr)[0]
    a = max(nz[0] - int(0.004 * OUT_SR), 0)
    b = min(nz[-1] + int(0.008 * OUT_SR), len(x))
    x = x[a:b]
    x -= np.mean(x)
    ni, no = int(fade_in * OUT_SR), int(fade_out * OUT_SR)
    x[:ni] *= 0.5 * (1 - np.cos(np.pi * np.arange(ni) / ni))
    x[-no:] *= 0.5 * (1 + np.cos(np.pi * np.arange(no) / no))
    x *= db(peak_dbfs) / np.max(np.abs(x))
    q = x * 32767.0
    if rng is not None:                         # TPDF dither
        q += rng.uniform(-0.5, 0.5, len(q)) + rng.uniform(-0.5, 0.5, len(q))
    q = np.clip(np.round(q), -32767, 32767).astype(np.int16)
    q[0] = q[-1] = 0
    return q


# --------------------------------------------------------------------------
# CAT: kitten "mew" - nasal onset, mouth opens (F1 up), F2 glides i -> a -> u
# --------------------------------------------------------------------------
def make_cat(seed=7):
    rng = np.random.default_rng(seed)
    T = 0.62
    out = np.zeros(int((T + 0.08) * SR))
    t0 = 0.006

    def u(t):  # normalized time
        return (t - t0) / T

    f0c = curve([(0, 640), (0.07, 720), (0.22, 880), (0.38, 975), (0.50, 965),
                 (0.64, 905), (0.80, 790), (0.92, 690), (1.0, 600)])
    jit = curve([(0, 0.016), (0.10, 0.008), (0.75, 0.008), (0.92, 0.016), (1.0, 0.03)])
    dr = drift(rng, T + 0.1, 9.0)
    ep, per = pulse_train(rng, t0, t0 + T, lambda t: f0c(u(t)), lambda t: jit(u(t)),
                          dr, 0.011)

    # mouth opening 0..1 and amplitude envelope (dB)
    mouth = curve([(0, 0.0), (0.06, 0.05), (0.16, 0.35), (0.32, 0.85), (0.44, 1.0),
                   (0.58, 0.85), (0.76, 0.45), (0.90, 0.22), (1.0, 0.12)])
    ampc = curve([(0, -32), (0.025, -15), (0.07, -7), (0.14, -2.5), (0.26, -0.5),
                  (0.38, 0), (0.55, -1), (0.72, -4.5), (0.86, -11), (0.95, -20),
                  (1.0, -36)])
    nas = curve([(0, 1.0), (0.07, 0.9), (0.17, 0.0), (1.0, 0.0)])      # nasal murmur
    f2c = curve([(0, 2600), (0.15, 2500), (0.40, 2050), (0.70, 1650), (1.0, 1400)])
    f3c = curve([(0, 4200), (0.40, 3850), (1.0, 3550)])
    f4c = curve([(0, 5700), (0.40, 5350), (1.0, 5050)])
    f5c = curve([(0, 7300), (0.40, 7050), (1.0, 6800)])

    def M(t):
        return mouth(u(t))

    def tilt(t):    # quieter / closed -> duller, open -> brighter (dB per formant index)
        return -6.0 * (1 - M(t))

    def N(t):
        return nas(u(t))

    # (base dB, gain with mouth opening, nasal damping) for F2..F5
    lv = [(-7, 3, 12), (-17, 6, 15), (-25, 7, 18), (-33, 7, 20)]

    def L(k):
        b0, g, nd = lv[k - 1]
        return lambda t: b0 + g * M(t) + k * tilt(t) - nd * N(t)

    formants = [
        dict(f=lambda t: 620 + 720 * M(t) - 120 * N(t),
             b=lambda t: 115 + 90 * (1 - M(t)) + 80 * N(t),
             l=lambda t: 0.0 * t),
        dict(f=lambda t: f2c(u(t)), b=lambda t: 170 + 40 * N(t), l=L(1)),
        dict(f=lambda t: f3c(u(t)), b=lambda t: 260 + 0 * t, l=L(2)),
        dict(f=lambda t: f4c(u(t)), b=lambda t: 380 + 0 * t, l=L(3)),
        dict(f=lambda t: f5c(u(t)), b=lambda t: 520 + 0 * t, l=L(4)),
    ]
    wander(formants, rng, T + 0.1, 0.025)
    breath = curve([(0, -6), (0.08, -11), (0.2, -17), (0.6, -17), (0.8, -11),
                    (0.92, -5), (1.0, 0)])
    voice(out, rng, ep, per, formants, lambda t: ampc(u(t)), 0.45,
          lambda t: 0.0008 + 0.0006 * (1 - M(t)), lambda t: breath(u(t)),
          breath_rate=12000.0, t_span=(t0, t0 + T + 0.01), oq=0.65, level_comp=0.85)
    return finish(out, 120.0, fade_in=0.004, fade_out=0.015, rng=rng), (ep, per)


# --------------------------------------------------------------------------
# HEN: soft clucks "bok/pak" - short, fast onset, falling F0, rough source
# --------------------------------------------------------------------------
CLUCKS = [  # start s, dur s, f0 (start, peak, end), level dB, vowel (0=pak .. 1=bok), rough
    (0.005, 0.088, (330, 405, 300), 0.0, 0.50, 0.30),
    (0.172, 0.074, (318, 392, 292), -1.8, 0.35, 0.22),
    (0.384, 0.100, (342, 418, 308), -0.6, 0.60, 0.38),
    (0.548, 0.128, (300, 366, 258), -3.4, 0.85, 0.50),
]


def make_chicken(seed=11):
    rng = np.random.default_rng(seed)
    total = CLUCKS[-1][0] + CLUCKS[-1][1] + 0.06
    out = np.zeros(int(total * SR))
    for ci, (st, d, (fa, fp, fe), lev, vow, rough) in enumerate(CLUCKS):
        rng = np.random.default_rng([seed, ci])
        st += 0.008 * rng.standard_normal() if ci else 0.0   # uneven rhythm
        # small per-cluck randomness on top of the designed variation
        d *= 1 + 0.05 * rng.standard_normal()
        sc = 1 + 0.025 * rng.standard_normal()
        f0c = curve([(0, fa * sc), (0.16, fp * sc), (0.55, 0.5 * (fp + fe) * sc),
                     (1.0, fe * sc)], d)
        ep, per = pulse_train(rng, st, st + d, lambda t: f0c(t - st),
                              lambda t: 0.012 + 0.015 * rough, pd_period=0.02 * rough)
        beak = curve([(0, 0.25), (0.22, 1.0), (0.6, 0.7), (1.0, 0.3)], d)
        ampc = curve([(0, -30), (0.06, -4), (0.16, 0), (0.45, -5), (0.8, -15),
                      (1.0, -40)], d)

        def B(t, st=st, beak=beak):
            return beak(t - st)

        v = vow
        formants = [
            dict(f=lambda t, B=B, v=v: (600 - 50 * v) + (450 - 150 * v) * B(t),
                 b=lambda t: 190 + 0 * t, l=lambda t: 0 + 0 * t),
            dict(f=lambda t, B=B, v=v: (1550 - 400 * v) + (300 - 50 * v) * B(t),
                 b=lambda t: 230 + 0 * t, l=lambda t, B=B: -4 + 2 * B(t)),
            dict(f=lambda t, B=B, v=v: (2650 - 150 * v) + 250 * B(t),
                 b=lambda t: 330 + 0 * t, l=lambda t, B=B: -17 + 7 * B(t)),
            dict(f=lambda t, v=v: 3700 - 200 * v + 0 * t,
                 b=lambda t: 450 + 0 * t, l=lambda t, B=B: -28 + 9 * B(t)),
            dict(f=lambda t: 4800 + 0 * t,
                 b=lambda t: 600 + 0 * t, l=lambda t, B=B: -39 + 10 * B(t)),
        ]
        wander(formants, rng, st + d + 0.1, 0.03)
        breath = curve([(0, -9), (0.15, -14), (0.6, -13), (1.0, -6)], d)
        voice(out, rng, ep, per, formants,
              lambda t, ampc=ampc, st=st, lev=lev: ampc(t - st) + lev,
              0.8 + 0.6 * rough, lambda t: np.full_like(t, 0.0012),
              lambda t, breath=breath, st=st: breath(t - st),
              breath_rate=9000.0, t_span=(st, st + d), alt_amp=0.25 * rough, oq=0.55)

        # onset burst: a short spray of wide noise grains (the 'p/b' release)
        nb = rng.integers(14, 24)
        tb = st - 0.004 + rng.uniform(0, 0.006, nb)
        fb = rng.uniform(1000, 2600 - 800 * vow, nb)
        pk = db(lev - 30) * np.abs(rng.standard_normal(nb)) * \
            np.exp(-(tb - tb.min()) / 0.003)
        fof_add(out, np.maximum(tb, 0), fb, np.full(nb, 600.0), pk,
                np.full(nb, 0.0012), rng.uniform(0, 2 * np.pi, nb))
    return finish(out, 140.0, fade_in=0.003, fade_out=0.012,
                  rng=np.random.default_rng(seed))


# --------------------------------------------------------------------------
# analysis plot
# --------------------------------------------------------------------------
def yin_f0(x, sr, fmin, fmax, hop=0.004, win=0.02, thr=0.3):
    W, H = int(win * sr), int(hop * sr)
    tmin, tmax = int(sr / fmax), int(sr / fmin)
    ts, fs = [], []
    for s in range(0, len(x) - W - tmax, H):
        fr = x[s:s + W + tmax]
        d = np.array([np.sum((fr[:W] - fr[tau:tau + W]) ** 2) for tau in range(tmax + 1)])
        c = np.cumsum(d[1:])
        dn = np.ones_like(d)
        dn[1:] = d[1:] * np.arange(1, tmax + 1) / np.maximum(c, 1e-12)
        cand = np.nonzero(dn[tmin:] < thr)[0]
        if len(cand) == 0 and dn[tmin:].min() < 0.5:
            cand = [int(np.argmin(dn[tmin:]))]
        ts.append((s + W / 2) / sr)
        if len(cand) == 0 or np.sum(fr[:W] ** 2) < 1e-4 * W:
            fs.append(np.nan)
            continue
        i = cand[0] + tmin
        while i + 1 <= tmax and dn[i + 1] < dn[i]:
            i += 1
        if 1 <= i < tmax:
            a, b, cc = dn[i - 1], dn[i], dn[i + 1]
            den = a - 2 * b + cc
            i = i + 0.5 * (a - cc) / den if den else i
        fs.append(sr / i)
    return np.array(ts), np.array(fs)


def plot(wav_path, png_path, title, fmin, fmax, nfft):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    from scipy.signal import spectrogram
    sr, q = wavfile.read(wav_path)
    x = q.astype(float) / 32768.0
    f, t, S = spectrogram(x, sr, window="hann", nperseg=nfft, noverlap=nfft - 32,
                          nfft=nfft * 2, mode="psd")
    SdB = 10 * np.log10(S + 1e-14)
    vmax = SdB.max()
    ft, f0 = yin_f0(x, sr, fmin, fmax)
    fig, ax = plt.subplots(3, 1, figsize=(7.0, 5.6), dpi=80, sharex=True,
                           gridspec_kw=dict(height_ratios=[1, 4, 1.4]))
    tt = np.arange(len(x)) / sr
    ax[0].plot(tt, x, lw=0.4, color="#333")
    ax[0].set_ylim(-1, 1)
    ax[0].set_yticks([])
    ax[0].set_title(title, fontsize=10)
    ax[1].pcolormesh(t, f / 1000, SdB, vmin=vmax - 75, vmax=vmax, cmap="magma",
                     shading="auto", rasterized=True)
    ax[1].set_ylim(0, sr / 2000)
    ax[1].set_ylabel("kHz")
    ax[2].plot(ft, f0, ".", ms=2.5, color="#1f6fb4")
    ax[2].set_ylabel("F0 Hz")
    ax[2].set_ylim(fmin, fmax)
    ax[2].grid(alpha=0.3)
    ax[2].set_xlabel("time (s)")
    ax[2].set_xlim(0, len(x) / sr)
    fig.tight_layout(h_pad=0.3)
    fig.savefig(png_path)
    plt.close(fig)
    try:  # palette PNG keeps the file small
        from PIL import Image
        Image.open(png_path).convert("RGB").quantize(colors=96, method=Image.Quantize.MEDIANCUT,
                                                     dither=Image.Dither.NONE).save(png_path, optimize=True)
    except Exception:
        pass
    return ft, f0


def main():
    outdir = sys.argv[1] if len(sys.argv) > 1 else HERE
    cat, _ = make_cat()
    hen = make_chicken()
    pc, ph = os.path.join(outdir, "cat.wav"), os.path.join(outdir, "chicken.wav")
    wavfile.write(pc, OUT_SR, cat)
    wavfile.write(ph, OUT_SR, hen)
    plot(pc, os.path.join(outdir, "cat_spec.png"), "cat - FOF kitten mew", 300, 1400, 512)
    plot(ph, os.path.join(outdir, "chicken_spec.png"), "chicken - FOF hen clucks", 120, 700, 512)
    for p in (pc, ph):
        print(p, os.path.getsize(p), "bytes")


if __name__ == "__main__":
    main()
