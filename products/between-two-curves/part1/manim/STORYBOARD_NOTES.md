# Between Two Curves: storyboard notes

**Built:** 2026-12-17. 21 Manim CE scenes (`scenes/f01.py` to `f21.py`) were written from `../OUTLINE.md` and preview-rendered at 960×540, 15 fps.

**Page:** `../storyboard/manim/index.html`. It shows 108 stills, one at each cue + 0.5 s, one mid-pause, and one at each scene's end state, and links each scene's preview clip in `media/`.

**Runtime:** about **12:14**, estimated. There is no voiceover yet: `tools/estimate.py` wrote `timing.json` from `narration/FNN.txt` and marked it `"estimated": true`. The previews are silent, and each clip runs its estimated duration + 0.3 s.

## How the timing survives the real voiceover
Every step is keyed to a spoken word (`self.at("w:…")`) or to a cue (`self.at("s2")`), never to seconds. After TTS:
1. `node tools/tts.mjs` writes `audio/FNN.mp3` and `audio/FNN.js`.
2. `node tools/timing.mjs` replaces timing.json with the recorded word times.
3. Re-render.

`at()` allows 0.3 s of lateness and errors beyond that. `fit()` shortens a step so it ends before its key. The Ch. 1 video went from estimated to recorded timing with four small fixes.

## Build
- **Scaffold:** `tools/manim/scaffold.py` generated the folder from the outline, including video.json, narration/, the template kit and tools/, and the estimated timing.
- **Who wrote what:**
  - A lead wrote the kit's recurring elements, `KIT_NOTES.md` (signatures, layout, callbacks, the F16 climb) and F01–F05.
  - Two helpers wrote F06–F13 and F14–F21 against that kit, without editing it.
  - The shared brief they worked from is in the session scratchpad; KIT_NOTES.md holds everything a later edit needs.
- **Renders:** `MEDIA=media_x tools/render.sh preview F05` renders one scene into its own media folder, so renders can run in parallel. All 21 clips have since been gathered into `media/`.
- **Stills:** `tools/stills.py extract|sheet|page`, run with `tools/manim/.venv/bin/python`.

## Changes from the outline (helpers' scenes)
Every number shown is computed and asserted in its scene file. No outline number was found wrong.
- **F06 (gantry):**
  - A dim "a function that won't fit" caption fills the first 2 s.
  - A teal `c₂ = 600` is added, since the sign only shows c₂/6.
  - Trucks 98–100 roll on "that", and 101 clips on "hundred and one".
  - The truck heights are marked *illustration*.
- **F07 (machine):**
  - The quadratic writes large first, then shrinks to the corner.
  - The tokens 2, 3, 1 drop in one per spoken word.
  - The `7` rewrites to Θ(1).
- **F08 (curtain showpiece):**
  - The Θ rails icon opens the scene and comes back in s5's Θ ⊆ O inset, which sits left because the curve fills the top-right.
  - `15,000` / `22,500` readouts are added beside *not tight*.
- **F09:** the `O(1)` tag sits above the column numbers, and the canopy starts at the grid's corner, so its height reads as 64.
- **F10:**
  - Both definitions use the short head.
  - The green ✓s land on the second "both".
- **F11:** the illustration is time = n + inversions, under ½n² + n and over 0.8n; the dashed 0.15n² is marked Ω(n²) ✗.
- **F12 (pause):**
  - Each formula gains `= O(2ⁿ)` with ✓ or ✗.
  - The block grows from 24 to 48 to 96 stripes (schematic).
  - Its end state is the one F19 recalls.
- **F13:** `3n + 1` falls out of the envelope's mouth (`FadeIn(target_position=…)`), then `∈ Θ(n)` ✓.
- **F14:**
  - The maps are labelled (2n², 3n, 1 / 2n², Θ(n) / Θ(n²)) and marked *illustration*.
  - The example pairs are keyed to "however", "left" and "choice".
- **F15:**
  - The "every c" tag was dropped because it hit the section pill; the amber box stays.
  - The counter ticks up to "below", and the red c = 1 line comes on "below".
- **F16 (climb showpiece):**
  - `SetDef("omega")` is set at size 30.
  - `n²/2 = ω(n)` is added at s2.
  - The climb is 1.6 s and starts on "still".
- **F17:** a rule-name caption (transitivity, reflexivity, symmetry, transpose symmetry) rewrites in place. The end state is one pair per line, as F21 recalls it.
- **F18:** each instance comes in two steps: the exponent on "eleven"/"thirty-three", the value on "about".
- **F19:** the green "lg" sign gets the note *when lg g ≥ 1, f ≥ 1*. The claim holds only under those conditions.
- **F20:** the comb's teeth run green above and amber below. The cards line up on "symbol".
- **F21:**
  - The flare is two teal arrows tagged `o, ω`.
  - The pairs light one by one at their words.
  - The title sits under the bar, clear of the progress bar.

## Polish list (before the voiced render)
- **F14:** once the maps shrink to 0.64, their inner labels are about size 19, just under the 20 minimum. Shrink them less, or drop the inner labels at that point.
- **F14:** s1 + 0.5 s shows two empty panels before their content arrives. This is brief, but could be filled.
- **Outline conflict:**
  - S2.1 s3 (F08) fills the gap between 100n and n² red, but §0 says no other slide fills an area between two curves.
  - It is built as a `Polygon`, not `get_area`.
  - Either drop the fill or reword §0.
- **Kit gaps to fold back into kit.py:**
  - `FillFrame.scale` shadows `Mobject.scale`, so `FadeIn(frame)` crashes. f15.py fades `VGroup(*fr.submobjects)` instead. Rename the attribute (e.g. `.marks`).
  - `FadeIn(strip)` with `strip.drop_dots(…)` in the same play leaves the new dots invisible.
  - `Sandwich.animate.shift` moves only the axes; F21 slides an explicit group of all the parts.
  - "Flash along a curve" (a `ShowPassingFlash` of a white copy) is written locally in both F10 and F11 and could move to the kit.
- **Manim habits found:**
  - A `Flash` nested in a `Succession` draws statically.
  - `FadeIn` + `Indicate` on one mobject in the same play leaves it invisible.
  - `.animate` on a part plus `ReplacementTransform` of that part in one play crashes.

## The voiced video (2026-12-18)
- **Voiceover:** `node tools/tts.mjs --final` voiced all 21 scenes with Clyde on eleven_v4 (about 9,024 characters billed); `node tools/timing.mjs` rebuilt timing.json. Speech: 700.8 s.
- **Full render:** `tools/render.sh full`, four parallel streams (MEDIA=media_a…d, since deleted). One scene failed: F07 raised "'a over four' is not spoken after 34.80 s". Its set-up plays after s1 ran past the first "positive", so `at("w:positive")` jumped to the second one. Fix: the two set-up plays now `fit` before `w:positive#1`, and the wait is keyed `#1`; it re-rendered with no warnings. Small warnings elsewhere, all within tolerance: F04 `w:every` 0.10 s; F05 `w:by` 0.06, `w:other` 0.08; F06 `w:hundred` 0.05, `w:fails` 0.15; F08 `w:stays` 0.11; F16 `w:n squared#2` 0.13, `w:ratio` 0.21, `w:same#2` 0.15; F18 `w:swings` 0.05.
- **Output:** `out/between-two-curves.mp4` (11:52, 1080p30, AAC, −24.5 dB RMS), `out/chapters.txt` (7 chapters), `out/between-two-curves.srt` (238 cues), `out/thumbnail.png` (from `scenes/thumb.py`), and the player deck in `../remake/deck`.
- **Listed in:** the viewer (category "algorithms", Chapter 3) and VIDEO_INDEX.md ("Algorithms series").
- **Stills:** deleted once the video was done; `tools/stills.py extract F01 … F21` redraws them from the preview renders in `media/videos/fNN/540p15/`.
- **Not done:** no upload, no commit.
