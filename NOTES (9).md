Take C - additive synthesis (`python3 make_sounds.py`, add `--analyze` for pitch/level checks).
Every harmonic of a jittered F0 track (per-cycle jitter + shimmer + slow wander) is its own sine, with its own slow random amplitude and phase drift; its level is read each sample from a moving envelope: glottal tilt x lip radiation x a cascade of formant resonators.
Breath is white noise shaped in the STFT domain by the same envelope and pulsed by the glottal phase.
Cat: nasal pole/zero "m" onset, F1/F2 sweep i -> a -> ow (strongest harmonic moves H1 -> H3 -> H2-H4 -> H1), arched 690-1020-650 Hz F0, breathy tail with a slight period-doubling creak.
Hen: three uneven "bok"s (72-115 ms, 362-425 Hz, uneven gaps), pulse-aligned harmonics for glottal striations, half-harmonic oscillators for roughness, a bright beak-release burst, and a beak-closing resonance sweep.
