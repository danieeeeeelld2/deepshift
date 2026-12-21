#!/usr/bin/env python3
"""Deepshift animal sounds, take C: additive synthesis.

Every harmonic of a jittered F0 track is its own sine oscillator. Its amplitude
is read, sample by sample, from a time-varying spectral envelope:
glottal source tilt x radiation x cascade of formant resonators (plus a nasal
pole/zero pair for the cat's "m" onset). Each harmonic also gets its own slow
random amplitude and phase drift. Breath noise is white noise shaped in the
STFT domain by the same envelope, pulsed by the glottal phase.

Usage:  python3 make_sounds.py            -> writes cat.wav, chicken.wav, *_spec.png
        python3 make_sounds.py --analyze  -> also prints pitch / level checks
"""
import os
import sys
import numpy as np
import scipy.signal as sps
from scipy.interpolate import PchipInterpolator
from scipy.io import wavfile

SR = 22050
OUT = os.path.dirname(os.path.abspath(__file__))
F_TOP = 10300.0          # harmonics fade out below this (no aliasing)


# ----------------------------------------------------------------- helpers
def lpnoise(n, cutoff, rng):
    """Unit-variance low-passed gaussian noise (slow random drift)."""
    pad = int(SR / cutoff) * 2 + 64
    w = rng.standard_normal(n + pad)
    b, a = sps.butter(2, min(cutoff / (SR / 2), 0.95))
    y = sps.lfilter(b, a, w)[pad:]
    return y / (np.std(y) + 1e-12)


def curve(u_pts, v_pts, u):
    return PchipInterpolator(u_pts, v_pts)(np.clip(u, u_pts[0], u_pts[-1]))


def res(f, F, B):
    """|H| of an analog 2-pole resonator, unity gain at DC (Klatt cascade)."""
    hb = 0.5 * B
    return (F * F + hb * hb) / np.sqrt(((f - F) ** 2 + hb * hb) * ((f + F) ** 2 + hb * hb))


def hf_taper(f):
    x = np.clip((f - (F_TOP - 900.0)) / 900.0, 0.0, 1.0)
    return 0.5 * (1.0 + np.cos(np.pi * x))


def spectral_env(f, P, source="glottal"):
    """Magnitude of the vocal envelope at frequencies f (broadcasts with P)."""
    f = np.maximum(f, 20.0)
    if source == "glottal":
        # glottal flow (-12 dB/oct above Fg) x lip radiation (+6 dB/oct)
        src = (f / 1000.0) / (1.0 + (f / P["Fg"]) ** 2)
    else:
        # aspiration: weak in the lows, gently falling in the top octave
        fc = P.get("noise_hp", 900.0)
        src = (f / fc) ** 2 / (1.0 + (f / fc) ** 2) / np.sqrt(1.0 + (f / 6500.0) ** 2)
    src = src * (f / 1000.0) ** (-P["tilt"] / 6.02)       # effort-dependent extra tilt
    oral = np.ones(np.broadcast(f, P["F"][0]).shape)
    for F, B in zip(P["F"], P["B"]):
        oral = oral * res(f, F, B)
    env = src * oral
    if "nas" in P:
        # nasal murmur: low broad pole + antiresonance, upper formants kept
        nasal = P["ngain"] * res(f, P["NF"], P["NB"]) / res(f, P["ZF"], P["ZB"]) \
            / (1.0 + (f / 2500.0) ** 2)                      # murmur is dark
        for F, B in zip(P["F"][2:], P["B"][2:]):
            nasal = nasal * res(f, F, B)
        n = P["nas"]
        env = src * oral ** (1.0 - n) * nasal ** n
    return env * hf_taper(f)


def slice_params(P, idx):
    out = {}
    for k, v in P.items():
        if isinstance(v, list):
            out[k] = [x[idx][None, :] for x in v]
        elif isinstance(v, np.ndarray):
            out[k] = v[idx][None, :]
        else:
            out[k] = v
    return out


# ----------------------------------------------------------------- engine
def synth_voice(f0, P, rng, jitter=0.01, shimmer=0.04, h_amp_sd=0.1,
                h_ph_sd=0.25, phase_mode="random", sub_level=None, level_comp=0.0):
    """Additive voiced source. Returns (signal, glottal phase).

    level_comp (0..1) partly evens out the loudness swings that come from
    harmonics crossing formant peaks, so the amp curve stays in charge.
    """
    n = len(f0)
    # per-cycle jitter, interpolated across the cycle so frequency stays smooth
    cyc = np.cumsum(f0) / SR
    nc = int(cyc[-1]) + 4
    fi = f0 * (1.0 + np.interp(cyc, np.arange(nc), rng.standard_normal(nc) * jitter))
    phi = 2 * np.pi * np.cumsum(fi) / SR
    cyc = phi / (2 * np.pi)
    shim = np.exp(np.interp(cyc, np.arange(nc), rng.standard_normal(nc) * shimmer))

    def one(mult, k):
        fk = mult * fi
        A = spectral_env(fk, P)
        A = A * np.exp(h_amp_sd * lpnoise(n, 9.0 + 3 * rng.random(), rng))   # own shimmer-drift
        if phase_mode == "pulse":
            p0 = -0.5 * np.pi + 0.35 * rng.standard_normal()                  # pulse-like, loosely aligned
        else:
            p0 = 2 * np.pi * rng.random()
        ph = mult * phi + p0 + h_ph_sd * lpnoise(n, 2.5 + 2 * rng.random(), rng)  # own phase drift
        return A * np.sin(ph)

    y = np.zeros(n)
    pw = np.zeros(n)
    k = 1
    while k * fi.min() < F_TOP:
        pw += spectral_env(k * fi, P) ** 2
        y += one(k, k)
        k += 1
    gain = (pw / np.median(pw)) ** (-0.5 * level_comp)
    if sub_level is not None:                         # period-doubling roughness
        k = 1
        while (k - 0.5) * fi.min() < F_TOP:
            y += sub_level * one(k - 0.5, k)
            k += 1
    return y * shim * gain, phi


def shaped_noise(n, P, rng, nper=256, hop=64):
    """White noise given the same time-varying spectral envelope (STFT domain)."""
    x = rng.standard_normal(n)
    f, tt, Z = sps.stft(x, SR, nperseg=nper, noverlap=nper - hop)
    idx = np.clip(np.round(tt * SR).astype(int), 0, n - 1)
    Z = Z * spectral_env(f[:, None], slice_params(P, idx), source="noise")
    _, y = sps.istft(Z, SR, nperseg=nper, noverlap=nper - hop)
    y = y[:n]
    # unit local RMS, so the level is set only by the breath curve
    b, a = sps.butter(2, 25.0 / (SR / 2))
    loc = np.sqrt(np.maximum(sps.filtfilt(b, a, y * y), 1e-12))
    return y / loc


def finish(y, hp=120.0, peak_db=-1.0, thresh_db=-55.0, pad_ms=12.0):
    b, a = sps.butter(2, hp / (SR / 2), "highpass")
    y = sps.filtfilt(b, a, y)
    y = y - np.mean(y)
    # trim silence beyond a short pad, then fade the very ends
    lvl = np.abs(y) / np.max(np.abs(y))
    on = np.where(lvl > 10 ** (thresh_db / 20))[0]
    pad = int(pad_ms * SR / 1000)
    y = y[max(on[0] - pad, 0): min(on[-1] + pad, len(y))]
    nf = int(0.004 * SR)
    w = 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, nf))
    y[:nf] *= w
    y[-nf:] *= w[::-1]
    y = y * (10 ** (peak_db / 20) / np.max(np.abs(y)))
    return y


def write_wav(path, y):
    wavfile.write(path, SR, np.round(np.clip(y, -1, 1) * 32767).astype(np.int16))


# ----------------------------------------------------------------- the cat
def make_cat(seed=7):
    rng = np.random.default_rng(seed)
    Tv = 0.56                                   # voiced part
    lead, tail = 0.015, 0.07
    n = int((lead + Tv + tail) * SR)
    t = np.arange(n) / SR
    u = (t - lead) / Tv                         # 0..1 over the voice

    # F0: arched "mew", fast early rise, slower fall, plus slow wander
    f0 = curve([0, .07, .18, .33, .45, .6, .75, .88, 1.0],
               [690, 760, 900, 1010, 1020, 975, 880, 760, 650], u)
    f0 *= 1.0 + 0.011 * lpnoise(n, 4.0, rng) + 0.005 * lpnoise(n, 11.0, rng)

    # loudness of the voice: soft nasal murmur ~50 ms, mouth opens, long arch
    ms = (t - lead) * 1000.0
    amp = curve([0, 22, 50, 95, 150, 260, 340, 430, 500, Tv * 1000],
                [0, .2, .34, .72, .93, 1.0, .9, .58, .24, 0], ms)
    amp = np.where((u < 0) | (u > 1), 0.0, amp)

    # formants: nasal "m" -> "i" -> "a" (open) -> "ow" (closing, rounding)
    U = [0, .1, .2, .38, .52, .7, .86, 1.0]
    P = {
        "F": [curve(U, [950, 1000, 1200, 1520, 1460, 1200, 960, 860], u),
              curve(U, [2600, 3000, 2950, 2700, 2550, 2200, 1820, 1650], u),
              curve(U, [4400, 4550, 4450, 4300, 4200, 4000, 3800, 3700], u),
              curve(U, [6000, 6100, 6000, 5900, 5800, 5650, 5500, 5450], u),
              np.full(n, 7400.0), np.full(n, 8900.0)],
        "B": [curve(U, [320, 270, 250, 230, 230, 250, 280, 320], u),
              np.full(n, 330.0), np.full(n, 430.0), np.full(n, 560.0), np.full(n, 800.0),
              np.full(n, 1100.0)],
        "nas": curve([0, .07, .17, 1.0], [1.0, 0.85, 0.0, 0.0], u),
        "NF": 1000.0, "NB": 380.0, "ZF": 2050.0, "ZB": 260.0, "ngain": 0.55,
        "Fg": 1.25 * f0 * curve([0, .15, .4, .7, 1.0], [0.9, 1.4, 1.8, 1.4, 0.9], u),
        "tilt": curve([0, .08, .18, .4, .7, 1.0], [9.0, 6.0, 2.0, 0.0, 1.5, 5.0], u),
        "noise_hp": 1100.0,
    }

    creak = 0.13 * curve([0, .8, .93, 1.0], [0, 0, .7, 1.0], u)       # slight roughness as it fades
    voice, phi = synth_voice(f0, P, rng, jitter=0.011, shimmer=0.035,
                             h_amp_sd=0.11, h_ph_sd=0.3, phase_mode="random",
                             sub_level=creak, level_comp=0.7)
    voice *= amp
    ref = np.sqrt(np.mean(voice[amp > 0.7] ** 2)) / np.mean(amp[amp > 0.7])

    # breath: a touch at the onset, low in the middle, breathy tail that
    # outlasts the voicing a little
    breath_db = curve([-.03, 0, .1, .4, .7, .9, 1.0, 1.08, 1.12],
                      [-40, -25, -23, -28, -24, -15, -10, -16, -40], u)
    bamp = np.maximum(amp, curve([.9, 1.0, 1.12], [0.26, 0.12, 0.0], u) * (u > .9)) \
        * 10 ** (breath_db / 20)
    pulsing = 1.0 + 0.45 * np.cos(phi)
    breath = ref * bamp * pulsing * shaped_noise(n, P, rng)
    return finish(voice + breath, hp=250.0), (t, f0, amp, P)


# --------------------------------------------------------------- the hen
def cluck(rng, dur, f0p, gain, rough, bright, opening, lift):
    """One 'bok': fast onset, quick decay, F0 sagging, beak closing at the end.

    opening: how far the first resonance swings up (pak vs bok)
    lift:    how much F0 rises right after the onset before it sags
    """
    tail = 0.035
    n = int((dur + tail) * SR)
    t = np.arange(n) / SR
    u = t / dur
    f0 = f0p * curve([0, .14, .4, .7, 1.0, 1.3],
                     [1 - lift, 1.0, .96, .89, .8, .76], u)
    f0 *= 1.0 + 0.012 * lpnoise(n, 25.0, rng) + 0.006 * lpnoise(n, 6.0, rng)

    att = 0.005 + 0.004 * rng.random()
    tau = dur * (0.30 + 0.12 * rng.random())
    x = np.clip(t / att, 0, 1)
    amp = x * x * (3 - 2 * x) * np.exp(-np.maximum(t - 0.6 * att, 0) / tau)
    amp *= 0.5 + 0.5 * np.cos(np.pi * np.clip((t - dur) / tail, 0, 1))   # soft release

    s = 1.0 + 0.05 * rng.standard_normal()      # small per-cluck resonance shift
    U = [0, .15, .45, .8, 1.0, 1.3]
    P = {
        "F": [s * curve(U, [560, 900 * opening, 940 * opening, 800, 660, 600], u),
              s * curve(U, [1450, 1680, 1780, 1880, 2000, 2050], u),
              s * curve(U, [2900, 2850, 2750, 2600, 2450, 2400], u),
              s * curve(U, [3950, 3900, 3800, 3700, 3650, 3650], u),
              np.full(n, 4900.0 * s), np.full(n, 6300.0 * s), np.full(n, 7800.0 * s)],
        "B": [np.full(n, 180.0), np.full(n, 230.0), np.full(n, 320.0),
              np.full(n, 450.0), np.full(n, 650.0), np.full(n, 900.0), np.full(n, 1300.0)],
        "Fg": f0 * curve([0, .15, 1.0, 1.3], [3.0, 2.3, 1.3, 1.0], u) * bright,
        "tilt": curve([0, .12, .6, 1.0, 1.3], [0.0, 1.5, 4.0, 6.5, 8.0], u),
        "noise_hp": 700.0,
    }
    sub = rough * curve([0, .3, 1.0, 1.3], [.6, 1.0, 1.4, 1.4], u)
    voice, phi = synth_voice(f0, P, rng, jitter=0.017, shimmer=0.08,
                             h_amp_sd=0.13, h_ph_sd=0.2, phase_mode="pulse", sub_level=sub)
    voice *= amp
    ref = np.sqrt(np.mean(voice[amp > 0.5] ** 2)) / np.mean(amp[amp > 0.5])

    # breath follows the voice and is pulsed by the glottal phase
    breath = amp * 10 ** (-20 / 20) * (1 + 0.5 * np.cos(phi)) * shaped_noise(n, P, rng)
    # beak-release burst: a few ms of brighter noise through the same resonances
    Pb = dict(P, tilt=np.full(n, -3.0), noise_hp=1400.0)
    burst = np.exp(-t / 0.0035) * (1 - np.exp(-t / 0.0005)) * shaped_noise(n, Pb, rng)
    return gain / ref * (voice + ref * (breath + 0.3 * burst))


def make_chicken(seed=11):
    rng = np.random.default_rng(seed)
    # onset s, length s, F0 peak Hz, gain, roughness, brightness, opening, lift
    # gaps, lengths, pitches and shapes are all uneven on purpose
    plan = [(0.010, 0.086, 395, 0.80, 0.13, 1.00, 1.00, 0.08),
            (0.172, 0.072, 425, 1.00, 0.10, 1.12, 1.12, 0.12),
            (0.402, 0.115, 362, 0.70, 0.19, 0.90, 0.92, 0.04)]
    total = plan[-1][0] + plan[-1][1] + 0.08
    y = np.zeros(int(total * SR))
    for on, dur, f0p, g, r, b, op, lf in plan:
        c = cluck(rng, dur, f0p * (1 + 0.01 * rng.standard_normal()), g, r, b, op, lf)
        i = int(on * SR)
        y[i:i + len(c)] += c[:len(y) - i]
    return finish(y, hp=150.0)


# ------------------------------------------------------------ pictures
def save_spec(y, path, title, nper):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    from PIL import Image
    f, t, S = sps.spectrogram(y, SR, window="hann", nperseg=nper,
                              noverlap=nper - nper // 8, nfft=max(1024, nper))
    S = 10 * np.log10(S + 1e-14)
    S -= S.max()
    fig, (a1, a2) = plt.subplots(2, 1, figsize=(6.0, 3.9), sharex=True,
                                 gridspec_kw={"height_ratios": [3.2, 1]})
    a1.pcolormesh(t, f / 1000, S, vmin=-72, vmax=0, cmap="magma", shading="auto",
                  rasterized=True)
    a1.set_ylabel("kHz")
    a1.set_ylim(0, 11)
    a1.set_title(title, fontsize=9)
    tt = np.arange(len(y)) / SR
    a2.plot(tt, y, lw=0.35, color="k")
    a2.set_ylim(-1, 1)
    a2.set_xlabel("s")
    a2.set_xlim(0, tt[-1])
    fig.tight_layout(pad=0.4)
    tmp = path + ".tmp.png"
    fig.savefig(tmp, dpi=90)
    plt.close(fig)
    Image.open(tmp).convert("RGB").quantize(colors=48, dither=Image.Dither.NONE).save(
        path, optimize=True)
    os.remove(tmp)


# ------------------------------------------------------------ checks
def analyze(name, y, fmin, fmax):
    print(f"== {name}: {len(y)/SR*1000:.0f} ms, peak {20*np.log10(np.max(np.abs(y))):.2f} dBFS,"
          f" DC {np.mean(y):+.1e}")
    env = np.abs(y) / np.max(np.abs(y))
    on = np.where(env > 10 ** (-40 / 20))[0]
    print(f"   lead {on[0]/SR*1000:.1f} ms, trail {(len(y)-on[-1])/SR*1000:.1f} ms above -40 dB")
    hop, win = int(0.01 * SR), int(0.03 * SR)
    rows = []
    for i in range(0, len(y) - win, hop):
        x = y[i:i + win] * np.hanning(win)
        if np.sqrt(np.mean(x ** 2)) < 0.02:
            continue
        r = np.correlate(x, x, "full")[win - 1:]
        lo, hi = int(SR / fmax), int(SR / fmin)
        k = lo + np.argmax(r[lo:hi])
        # parabolic refinement
        a, b, c = r[k - 1], r[k], r[k + 1]
        kk = k + 0.5 * (a - c) / (a - 2 * b + c)
        hnr = 10 * np.log10(max(r[k] / r[0], 1e-3) / max(1 - r[k] / r[0], 1e-3))
        X = np.abs(np.fft.rfft(x, 4096))
        fr = np.fft.rfftfreq(4096, 1 / SR)
        cen = np.sum(fr * X ** 2) / np.sum(X ** 2)
        rows.append((i / SR, SR / kk, hnr, cen))
    for r in rows[::3]:
        print(f"   t={r[0]:.2f}s  F0={r[1]:6.0f} Hz  HNR={r[2]:5.1f} dB  centroid={r[3]:5.0f} Hz")


def main():
    cat, _ = make_cat()
    hen = make_chicken()
    write_wav(os.path.join(OUT, "cat.wav"), cat)
    write_wav(os.path.join(OUT, "chicken.wav"), hen)
    save_spec(cat, os.path.join(OUT, "cat_spec.png"), "cat 'mew' - additive, formant-driven", 512)
    save_spec(hen, os.path.join(OUT, "chicken_spec.png"), "hen 'bok bok bok' - additive, formant-driven", 256)
    if "--analyze" in sys.argv:
        analyze("cat", cat, 450, 1400)
        analyze("chicken", hen, 200, 600)


if __name__ == "__main__":
    main()
