# Sound pitch: a cat meow and a chicken cluck for the game Deepshift

Daniel, the game's maker, rejected the current cat and chicken sounds as "digital and bad".
He wants each sound to be **realistic**: a real cat meow and a real hen's cluck.
- **Cat:** in the spirit of Minecraft's cat, a short, cute, high-pitched "mew/meow" with a rise and fall. It should be adorable, not a howl. Length about 0.4 to 0.8 s.
- **Chicken:** in the spirit of Minecraft's chicken, soft, natural hen clucks, like "pak pak pak" or "bok bok bok". Length about 0.5 to 0.9 s.

Make an original sound. Do not try to copy Minecraft's audio: it is the style, not the file.

## Setup
- There is no internet and no package installs.
- You have Python 3 with numpy 2.5 and scipy 1.18, plus ffmpeg. There are no samples to download, so synthesize from scratch.
- You cannot listen, so verify by analysis: save a spectrogram PNG of each sound and look at it, check the pitch track, harmonics and formant motion against how real cats and hens sound, and fix what is off. Look at the PNGs with your image-reading tool.

## What makes synthesized animal sounds sound "digital", so avoid it
- A pure sine, saw or square source, a perfectly steady pitch, or the same pulse repeating exactly.
- Hard on/off envelopes, clicks, DC offset, aliasing, or a metallic or comb-filter ring.
- No breath or noise, no formant movement, and every repeat identical.

## Realism cues
- **Source:** a glottal-pulse source with natural spectral tilt; small jitter (about 0.5–1.5 %), shimmer and slow pitch drift; some aspiration noise shaped by the same formants.
- **Cat:** a meow moves through "m/i → a → ow". The mouth opens, then closes: F1 rises, then falls, and F2 glides. F0 for a cute, kitten-like cat is roughly 600–1100 Hz with an arched contour. A soft nasal onset and a breathy tail help.
- **Hen:** short syllables of about 60–150 ms, a fast onset and quick decay. F0 is roughly 250–450 Hz, harmonically rich and slightly rough. Each cluck differs a little in pitch, length and loudness, with uneven gaps between them.

## Deliverables in your own folder (given in your task)
- **cat.wav** and **chicken.wav:** mono, 16-bit, 22050 Hz, peak about -1 dBFS, with short fades and no silence padding beyond 30 ms.
- **cat_spec.png** and **chicken_spec.png:** spectrograms.
- **The script** that makes the sounds.
- **NOTES.md:** in 3–5 lines, the method and what makes your take distinct.

Do not edit any file outside your folder, especially not the game at /home/claude/deepshift.
Keep the files small: under 60 KB each.
