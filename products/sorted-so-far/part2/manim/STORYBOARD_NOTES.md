# Cut the Deck: storyboard notes

**Built:** 2026-12-17. 21 Manim CE scenes (`scenes/f01.py` to `f21.py`) were written from `../OUTLINE.md` and preview-rendered at 960×540 and 15 fps.

**Page:** `../storyboard/manim/index.html`. It shows 107 stills: one at each cue + 0.5 s, one mid-pause, and the end state. It links each scene's preview clip in `media/`.

**Runtime:** about **13:55**, estimated. There is no voiceover yet:
- `tools/estimate.py` wrote `timing.json` from `narration/FNN.txt` and marked it `"estimated": true`.
- The previews are silent.
- Each clip runs its estimated duration + 0.3 s.

## How the timing survives the real voiceover
Every step is keyed to a spoken word (`self.at("w:…")`) or a cue (`self.at("s2")`), never to seconds. After TTS:
1. `node tools/tts.mjs` writes `audio/FNN.mp3` and `audio/FNN.js`.
2. `node tools/timing.mjs` replaces timing.json with the recorded word times.
3. Re-render.

`at()` allows 0.3 s of lateness and errors beyond that. `fit()` shortens a step so it ends before its key.

## Build
- **Scaffold:** `tools/manim/scaffold.py` generated the folder from the outline.
- **Lead:** wrote the kit and F01–F05.
  - The kit holds: `SafeGroups` (stops Manim re-ordering kit groups), `Slide`/`Restyle`/`Appear`/`Vanish`, Felt, PlayingCard/Flip/Pile/Fan, ArrayStrip, the MERGE and MERGE_SORT listings, Tally, FencePost/post_tag, FeltSquare, BandStrip, PlainTree, and the procedures it asserts against (`insertion_passes`, `merge_trace`, `merge_sort_runs`, `binary_probes`).
  - `KIT_NOTES.md` holds its rules and layout.
- **Helpers:** two wrote F06–F13 and F14–F21. Their shared helpers are in `scenes/_s2a.py` and `scenes/_s2b.py`.
  - The F14–F21 helper stopped on a usage limit after writing F21, but before rendering it or writing its report.
  - I checked its files, rendered F14–F21 again (no warnings), and reviewed them myself.
- **Media:** all 21 clips are in `media/`.

## Changes from the outline
Every number shown is asserted in its scene file, and no outline number was found wrong. Asserted numbers include:
- 15 inversions;
- 499,500 / 1,999,000;
- the merge order R L R R L L R L;
- `r − p + 1 = 8`;
- splits q = 4 and q = 3;
- every level of Figure 2.4;
- the Exercise 2.3-1 halves ⟨3,26,41,52⟩ / ⟨9,38,49,57⟩;
- T(2^k) = n lg n + n;
- the tree's 4 levels × 8 = 32;
- 2ⁿ, n(lg n + 1) = 32 and 80.

**F01–F05 (lead)**
- **F01:**
  - Adds an *insertion sort* method card.
  - The fence-post tags hang below the strip.
  - Initialization / maintenance / termination is a ticked list.
- **F02:** has no felt (no cards); its readout changes 15 → n(n−1)/2.
- **F03:** captions name each step.
- **F04:** uses Figure 2.4's keys, 5 2 4 7 1 3 2 6.
- **F05:** adds a collator drawing, "1938".

**F06–F13**
- **F06, F09:** no method card, because the listing's title names the method.
- **F06:**
  - The p, q, r markers land on the letters.
  - L and R are amber.
- **F07:**
  - Arcs run centre to centre behind the cells.
  - Steps 4 and 5 are 0.57 s apart.
  - Cards move out of L and R.
- **F08:**
  - The `k − p` readout sits left of A.
  - A bottom row ticks initialization, maintenance and termination.
- **F10:** faint ghosts keep Figure 2.4's levels.
- **F11 (pause):** flaps per row; the ring fades at s2.
- **F12:**
  - A *recurrence* caption is added.
  - At s5 only matching symbols morph (a full transform made a blob).
- **F13:**
  - The Graph uses an explicit heap-order layout, because Manim's tree layout reverses the leaves.

**F14–F21**
- They follow the outline. Each was reviewed from its stills and extra frames.
- **F21 (outro):**
  - The bush stays top-right, and a separate band strip appears below. The outline has the bush's bands slide down and stack.
  - The final `n(lg n + 1) = 80` label moved beside the strip, because above it, it crossed the dashed square's edge.

## Polish list (before the voiced render)
- **F06–F08:** the 17-line MERGE listing is small, so every line fits.
- **F21:**
  - Bring back the bands-stack move the outline asks for.
  - The first ~16 s keep everything in the top third (by the outline's design: small callbacks at the top). Consider larger callbacks.
- **Kit gaps:**
  - **`ArrayStrip.pulse(a, b)`:** it hides other tokens. `_s2a.pulse_cells` pulses one cell at a time.
  - **`ArrayStrip.reset`:** it can't deal "dim" tokens (`_s2a.relook`).
  - **Repeated spoken numbers:** keying them needs `_s2a.key_after(scene, word, t)`, which returns `w:word#n`. It belongs in the kit.
  - **Caption swaps inside a long play:** they stretch and garble (`_s2a.Stage.stage` squishes them to ~0.3 s).
- **Look:** *Sorted So Far* (`../../part1`) built its own card and felt look. Compare the two and align the cards before the final renders.

## The voiced video (2026-12-18)
- **Voiceover:** `node tools/tts.mjs --final` voiced all 21 scenes with Clyde on eleven_v4 (about 10,145 characters billed); `node tools/timing.mjs` rebuilt timing.json. Speech: 776.2 s.
- **Full render:** `tools/render.sh full`, four parallel streams (MEDIA=media_a…d, since deleted). No scene needed changes; three small warnings, all within tolerance: F01 `fit` before s4 (0.2 s run) and `at("w:whole")` 0.05 s late; F16 `at("w:so on")` 0.15 s late.
- **Output:** `out/cut-the-deck.mp4` (13:08, 1080p30, AAC, −24.7 dB RMS), `out/chapters.txt` (8 chapters), `out/cut-the-deck.srt` (260 cues), `out/thumbnail.png` (from `scenes/thumb.py`), and the player deck in `../remake/deck`.
- **Listed in:** the viewer (category "algorithms", Chapter 2) and VIDEO_INDEX.md ("Algorithms series").
- **Stills:** deleted once the video was done; `tools/stills.py extract F01 … F21` redraws them from the preview renders in `media/videos/fNN/540p15/`.
- **Not done:** no upload, no commit. The polish list above was not worked through before voicing.
