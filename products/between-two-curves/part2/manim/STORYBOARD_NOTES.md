# A Rung for Every Function: storyboard notes

**Built:** 2026-12-17. 21 Manim CE scenes (`scenes/f01.py` to `f21.py`) were written from `../OUTLINE.md` and preview-rendered at 960×540, 15 fps.

**Page:** `../storyboard/manim/index.html`. It shows 107 stills: one at each cue + 0.5 s, one mid-pause, and the end state. It links each scene's preview clip in `media/`.

**Runtime:** about **13:36**, estimated. There is no voiceover yet:
- `tools/estimate.py` wrote `timing.json` from `narration/FNN.txt` and marked it `"estimated": true`;
- the previews are silent;
- each clip runs its estimated duration + 0.3 s.

## How the timing survives the real voiceover
Every step is keyed to a spoken word (`self.at("w:…")`) or a cue (`self.at("s2")`), never to seconds. After TTS:
1. `node tools/tts.mjs` writes `audio/FNN.mp3` and `audio/FNN.js`.
2. `node tools/timing.mjs` replaces timing.json with the recorded word times.
3. Re-render.

`at()` allows 0.3 s of lateness and errors beyond that. `fit()` shortens a step so it ends before its key.

## Build
- **Scaffold:** `tools/manim/scaffold.py` generated the folder from the outline.
- **Kit and F01–F05:** written by a lead.
  - The kit holds the growth rail (`GrowthRail`, `slide_in`, `click`, `slide_out`, and `RAIL_PLACED` for what each scene starts with), Milestone, Clamp (`ride`, `close_on`, and a free form), Tower (`knock`), Chip, and `plot_axes`/`curve`.
  - It also holds THIRTY/RUNGS/`thirty_scatter()`, with asserts.
  - `KIT_NOTES.md` holds the rail rules, scene by scene.
- **Helpers:** two helpers wrote F06–F13 and F14–F21.
  - The F14–F21 helper stopped on a usage limit after rendering, before it could check its logs or report.
  - I checked its files and rendered F14–F21 again; there were no warnings.
- **Clips:** all 21 are in `media/`.

## Changes from the outline
Every number shown is asserted in its scene file. No outline number was found wrong. Asserted numbers include:
- n₀ = 6 and 400 ≤ 520 ≤ 800;
- 17 mod 5 = 2 and −7 mod 5 = 3;
- p(100)/100⁴ ≈ 0.04 and p(100)/100² ≈ 400;
- 2ⁿ > n¹⁰ from 59;
- the e partial sums;
- 3^{lg 8} = 27 = 8^{lg 3};
- the Stirling readouts, with ratio 1.008365 at n = 10, between e^{1/121} and e^{1/120};
- the Problem 3-6 counts from 65,536;
- lg* 2^65536 = 5;
- φ¹⁰/√5 ≈ 55.0036;
- 3n² ≤ 3n² + 5n ≤ 4n² from n = 5.

**F01–F05 (lead)**
- F01: the clamp tags are `c₂ = 2` / `c₁ = 1`. The Θ/O/Ω lines get ✓ and the notes *a ceiling* / *a floor*.
- F02: the o and ω panels shrink to amber tags.
- F03: the gaps are labelled 0.7 / 0.3, and ⌈n/2⌉ + ⌊n/2⌋ = n is added.
- F04: the readouts show the arithmetic.
- F05: the rail stays in at the end. A rail scene slides out only if ≥ 0.8 s remain.

**F06–F13**
- F06–F11 and F13 bring their first object in on the first words, to avoid a 2–4 s empty opening.
- **F06:**
  - A blue arrowhead carries the falling slope past n = 80, because the curve only reaches −30 near n ≈ 96.
  - The 2ⁿ > n¹⁰ tag sits by the 59 stone.
- **F07:** the last partial-sum labels are fanned out with leader lines. 2.705 (n = 100) is not shown.
- **F08:** lg n is drawn parametrically, and the dot starts riding on "four thousand".
- **F09:** I changed this scene myself: nᵇ = o(aⁿ) now writes straight after the ln(1+x) material fades, which closes a 1.5 s empty frame. Its n's pulse on "log n for n".
- **F10 (pause):** the ring is alone top-right. The two 27s merge into one amber 27.
- **F11 (Stirling showpiece):**
  - One tracker drives four DecimalNumbers and a bar.
  - The bounds are shown as one row.
- **F12:** the ghost columns are drawn as outlines in front.
- **F13:** each fast sequence ("ten, twenty, forty") is one motion with word-timed relabels.

**F14–F21**
- They follow the outline; I reviewed each from its stills and extra frames.
- F15's table leaves the n/2, c = 2 row without a growth entry, as the outline does.
- **F21 (outro):** I changed this scene myself. The rail stops at x = 3.4 instead of the kit's 5.92 (`rail.X_ON = RAIL_X`), and the new chip starts at x = −2.4. The kit position left about three-quarters of the frame empty for the whole scene.

## Polish list (before the voiced render)
- **F02:** after the shrink, the small `n = o(n²)` / `n² = ω(n)` tags look under size 20.
- **F03:** while the bead slides from 3.7 to −2.3, its `x = 3.7` label lags behind.
- **F17–F18:** the opening frames are sparse (the definition and a single 0) before the spiral builds.
- **F20:** the 30-function list is set small to fit two columns of 12.
- **F21:** the s1 frame still has only the rail and its labels for ~12 s. A larger rail, or chips that grow as they are named, would use the space.
- **Kit gaps, worked around in the scenes:**
  - `curve()` samples evenly in n: use a parametric curve for lg n.
  - Mobjects changed in another's updater don't redraw until the next play: run them under a no-op `UpdateFromAlphaFunc`.
  - `become()` loses z-index.
  - `DecimalNumber.set_value` leaves new digits unstyled.

## The voiced video (2026-12-18)
- **Voiceover:** `node tools/tts.mjs --final` voiced all 21 scenes with Clyde on eleven_v4 (about 9,960 characters billed); `node tools/timing.mjs` rebuilt timing.json. Speech: 791.1 s.
- **Full render:** `tools/render.sh full`, four parallel streams (MEDIA=media_a…d, since deleted). No scene needed changes; two small warnings, within tolerance: F15 `at("w:one")` 0.23 s late; F17 `at("w:quarter circle")` 0.19 s late.
- **Output:** `out/a-rung-for-every-function.mp4` (13:23, 1080p30, AAC, −24.7 dB RMS), `out/chapters.txt` (9 chapters), `out/a-rung-for-every-function.srt` (259 cues), `out/thumbnail.png` (from `scenes/thumb.py`: the lit growth rail, 3n² + 5n = Θ beside n², and lg* 2^65536 = 5), and the player deck in `../remake/deck`.
- **Listed in:** the viewer (category "algorithms", Chapter 3) and VIDEO_INDEX.md ("Algorithms series").
- **Stills:** deleted once the video was done; `tools/stills.py extract F01 … F21` redraws them from the preview renders in `media/videos/fNN/540p15/`.
- **Not done:** no upload, no commit.
