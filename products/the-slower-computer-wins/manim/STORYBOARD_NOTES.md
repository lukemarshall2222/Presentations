# The Slower Computer Wins: storyboard notes

**Built:** 2026-12-17. 37 Manim CE scenes (`scenes/f01.py` to `f37.py`) were written from `../OUTLINE.md` and preview-rendered (960×540 @ 15 fps).

**Page:** the storyboard is at `../storyboard/manim/index.html`. It holds 155 stills, one at each cue + 0.5 s, plus mid-pause and end state, and links each scene's preview clip.

**Runtime:** **≈ 20:36** estimated. There is no voiceover yet:
- `tools/estimate.py` writes `timing.json` from `narration/FNN.txt`, at about 14.3 characters/s with punctuation pauses, and marks it `"estimated": true`;
- the previews are silent;
- every clip's length matches its estimated duration + 0.3 s.

## How the timing survives the real voiceover
Scenes key every step to spoken words (`self.at("w:factorial")`) or cues (`self.at("s2")`), never to seconds. After TTS:
1. Write `audio/FNN.js`.
2. Run `node tools/timing.mjs`. It replaces timing.json with the recorded word times, and drops the `estimated` flag, which turns sound back on.
3. Re-render.

`at()` allows 0.3 s of lateness with a warning; beyond that it errors. `fit()` shortens an animation to end before a key. So a scene whose words move a little still renders. A scene whose words move a lot fails loudly at the step that no longer fits.

## Build
- `tools/render.sh preview|full F01 …` renders one scene at a time. Set `MEDIA=media_x` so two renders can run in parallel without racing on `media/texts`.
- `tools/stills.py extract|sheet|page` makes the stills and the page; run it with `tools/manim/.venv/bin/python`.
- `SCENE_BRIEF.md` is the brief the scenes were written to, by five parallel helpers: F02–F09, F10–F16, F17–F23, F24–F30 and F31–F37. F01 was written first as the reference.

## Changes from the outline
Most are timing: the outline often keys two steps to words that the narration puts in the other order, or only 0.2–0.5 s apart.
- **F02:** F01 had already removed the doors, so the code cards themselves swing open (`Rotate` on a left hinge). The three question labels hang in a column from the shelf.
- **F03:** the instance can't be sorted in three two-cell swaps. Step 1 moves 26 to the front; steps 2–3 swap neighbours. The outline was corrected to match.
- **F05:** parcels fly into the pigeonholes as each sorted number is spoken, not all on "returns".
- **F08:** the five neighbour swaps start at s1. They don't fit between "precise" and "exactly". An assert checks the bubble-sort swap sequence. The code card has 4 lines, not 3, to keep the text at size 20 or above.
- **F09** (ZoomedScene): the display pops out on "billion" and closes on "that". The magnifier frame has no stroke, because stroke is magnified in the display; a teal marker outside the frame shows its place.
- **F10–F12:**
  - F10: route delays 38/24/31 ms and pages 12/87/203 are illustrations.
  - F11: adds a `61 × 53 = 3233` toy key.
  - F12: steps retimed because "linear" falls too near the end. The region (x ≤ 4, y ≤ 3, x + y ≤ 5.5; max 2x + y at (4, 1.5)) is an illustration.
- **F13:** the city grid has seed 7, and Dijkstra gives a 19 km shortest route. The grid is a `CityGrid` class, copied unchanged into F17 and F23.
- **F14:** the strands fill on "longest", and the threads tie on "both", following the narration's order.
- **F15** (DiGraph): the 2ⁿ vs n! chart uses a log scale, because on a linear scale the n = 4 overtake can't be seen. A Manim 0.22.1 bug (`path_arc` ignored in `DiGraph.update_edges`) is worked around in f15.py.
- **F17:** the fuel gauge's 60 km tank is an illustration; the longer route is 48 km.
- **F19:** the parcel values (14 3 27 9 41 8 22, inserting 50) are illustrations.
- **F21:** the threads are drawn at s3, before "exists", which is spoken first.
- **F22:** the van drives in on "truck" and parks on "depot". An assert pins the loops to 28.6 and 32.6 km, 14 % apart.
- **F23:** the two pictures slide apart on "Different", so the ✓ and NP-complete tag can each attach to their own picture.
- **F26:** the price tag becomes "> $0", not an invented price.
- **F28** (ValueTracker): the tracker holds log₂(1/c₁). An assert checks crossovers 5/44/589. The caption reads "merge sort constant = 1".
- **F29:** the cost formulas sit as tags beside the cards. The tapes print 20,000 s and ≈ 1163 s; the ratio is ≈ 17.2.
- **F30:** the advantage chart has no y-axis values, only ≈ 17 and ≈ 151.
- **F31/F32:** each weight or column lands on the word that says its number.
- **F33** (LogBase): 2^1,000,000 is shown as an arrow with "a number with 301,030 digits". The lg n row's century reach is not shown.
- **F34:** the engine is driven by `UpdateFromAlphaFunc`, not a tracker (S7.2 owns the tracker). The output gauge has no numbers.
- **F36:** its advantage chart was drawn before F30 existed. The two look alike (≈17, ≈151, dashed "grows with n"); compare them before the final.
- **F37:** the meter is large at centre. A's hand also sweeps (5.56 h) beside B's 19.4 min. The clock is r = 1.75 here (2.0 in F01), so the title fits.

The outline's S8.2 "≈ 3.2 × 10¹⁵" was corrected to 3.15 × 10¹⁵ to match §0.

## Polish list (before the voiced render)
- Near-empty frames for a second or two: F05 opening ("Sorting" only), F12 opening (headline only), F21 opening, the F22 field-to-map hand-off, F26 opening, and the F37 hand-off to the dock.
- F30 ends with very small shrunken cabinets at the top.
- `Meter` drops comma grouping (it reads `1262816`). Add separator cells to the kit if wanted.
- `InstanceStrip`'s a/b tags are size 13, below the size-20 rule.
- `cabinets()` aligns the letter, not the body, to the floor, so bodies sit ~0.45 u high. F29 and F30 correct for it locally. Fix it in the kit only together with F01, F02 and F37.
- `ZoomedScene` frames: keep stroke 0, as in F09.

## The voiced video (2026-12-17)
- **Voiceover:** `node tools/tts.mjs --final` voiced all 37 scenes with Clyde on eleven_v4 (15,450 characters) into `audio/FNN.mp3` + `audio/FNN.js`. Then `node tools/timing.mjs` rebuilt timing.json. The speech came out 14 % quicker than the estimate (1047 s against 1214 s).
- **Kit changes for the real timing:**
  - a word spoken up to 0.3 s before the clock still matches `at("w:…")`;
  - motion may run into the 0.3 s tail.
- **Scenes fixed:** F01 (dock draw fitted), F04 (ending shortened), F08 (swaps fitted before "precise"), F13 (route draw 1.2 → 0.8 s).
- **Full render:** `tools/render.sh full` in four parallel streams (MEDIA=media_a…d, since deleted), each clip copied into media/. Then `tools/concat.py` and `tools/meta.py`.
- **Output:**
  - `out/the-slower-computer-wins.mp4`: 17:49, 1080p30, AAC; the only silences are the three pause beats;
  - `out/chapters.txt` (11 chapters), `out/the-slower-computer-wins.srt` (330 cues), `out/thumbnail.png` (from `scenes/thumb.py`);
  - the player deck in `../remake/deck`.
- **Listed in:** the viewer (category "algorithms") and VIDEO_INDEX.md ("Algorithms series").
- **Stills:** deleted once the video was done. Run `tools/stills.py extract F01 … F37` to redraw them from the preview renders.
- **Not done:** no YouTube upload, no commit. The polish list above still applies.
