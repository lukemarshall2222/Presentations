# Sorted So Far: storyboard notes

**Built:** 2026-12-17. 20 Manim CE scenes (`scenes/f01.py` to `f20.py`) were written from `../OUTLINE.md` and preview-rendered at 960×540, 15 fps.

**Page:** `../storyboard/manim/index.html`. It shows 105 stills: one at each cue + 0.5 s, one mid-pause, and the end state. It links each scene's preview clip in `media/`.

**Runtime:** about **12:59**, estimated. There is no voiceover yet:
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
- **Kit and first scenes:** a lead wrote the kit's recurring elements and F01–F05, and recorded the kit's signatures, layout and rules in `KIT_NOTES.md`. The kit covers the felt, PlayingCard/CardMove/Pile/Fan, ArrayStrip, Listing, Tally, DotTriangle, ShareBar, invariant_card and tn_sum.
- **The rest:** two helpers wrote F06–F13 and F14–F20 against the kit, without editing it.
- **Re-rendered:** F01 and F03–F05 were re-rendered after the kit's last change.
- **Media:** all 20 clips are in `media/`.
- **Stills:** made with `tools/stills.py extract|sheet|page`, run with `tools/manim/.venv/bin/python`.

## Changes from the outline (helpers' scenes)
Every number shown is computed and asserted in its scene file, and no outline number was found wrong. The checked numbers include:
- the invariant for ⟨5,2,4,6,1,3⟩;
- 1 and 15 moves;
- 11 + 13 bits, and lg 10⁶ ≈ 19.93;
- Σt_j = 14;
- 26 and 71 steps;
- the 720-order histogram with mean 7.5;
- the five inversions and the order insertion sort removes them;
- 150/181, 15,000/15,346 and 1,500,000/1,503,496;
- ≈ 9.0 × 10¹⁴.

**F06 (Brace showpiece)**
- The strip fades in on "Why".
- The brace label hangs at a fixed y, clear of the j marker.
- A dim *started here* tag sits on the ghost row.

**F07 (ladder)**
- The ladder draws on "invariant".
- *base case* and *inductive step* sit right of the first two tags.

**F08**
- A heading reads *initialization: j = 2*, then *maintenance: one pass, j = 6*.
- The key pocket rides left above the gap.
- The comparison shows as teal `2 ≤ 3`.

**F09**
- The card is rebuilt locally so that j can become (n+1), then n.

**F10**
- begin and end are appended to lines 1, 5, 7 and 8.
- The loop counters are rows of values, not a ticking digit; a ticking digit is the banned rolling meter.
- `x.f = 3` lands on the first "three".
- The gate is a red bar between the condition boxes.

**F11**
- The tiles wait single file.
- The 20-cell register shows 1,000,000 in binary.

**F12**
- The digits unroll on the second "number".
- The rulers end as tags along the top.

**F13 (MobjectTable showpiece)**
- Empty cells hold invisible copies of their final entries, so the table doesn't re-flow.
- The sums use `\textstyle`.
- The products form just past the right rule.

**F14**
- It opens on F13's exact end state: `f13_end_state()` rebuilds it, so it must change if F13's layout changes.
- T(n) rises to the top on "which input".

**F15**
- The t_j become j on "j.".
- The rotated copy fills the 30-cell rectangle; this is asserted.

**F16**
- The empty histogram sets on "worst".
- Both brackets are labelled 7.5.

**F17**
- The strip pitch is 1.45, so the crossings and their tags fit.
- A small *insertion sort* strip, bottom-left, replaces the dimmed question card. It removes the inversions in the real order: (8,6), (8,1), (6,1), (3,1), (2,1).
- A *moves = inversions* label is added.

**F18**
- The share bar sets empty on "four".
- The readout reads *150 of 181 ≈ 83%*, and so on.

**F19**
- The first term is written `n^3/1000` inline, so its box height follows its digit count.
- The terms write one at a time.

**F20**
- The cards drop in by CardMove, with no gap-opening; opening a gap is F01's device.
- The ✓s sit above each card's top-right corner.

## Polish list (before the voiced render)
**F13**
- The "+1: the test that ends the loop" tag overlaps the c₁n product for about 0.5 s before it fades, on "Multiply".
- The products also scramble for about 1 s while they form.

**F13 and F14–F15**
- The long T(n) sum along the top is near the 20-size minimum.
- The `tn_sum` rewrite mid-morph (F15 s2) is garbled for a moment.

**Kit gaps to fold back into kit.py**
- **`restate(strip, values, j)`:** in F06 and F08; it belongs on `ArrayStrip`.
- **`invariant_card`:** it needs a `spans=` parameter. F09 copies it to substitute n+1 and then n.
- **`swap_tj` / `rewrite` for `tn_sum`:** duplicated in F14 and F15. After a `ReplacementTransform` of a part, `tsum.submobjects` must be patched too.
- **`stagger_groups`:** in F14.
- **`QuestionCard.retext`:** it makes plain text only. F20 builds MathTex answers itself.
- **F13's end state:** F13 should expose it as a function, rather than F14 rebuilding it.
- **`Tally(...).scale(0.8)`:** KIT_NOTES suggests this, but it drops the label below size 20. Use unscaled pads.

**Gotchas**
- `strip.lift()` returns an `.animate`. Combined with a colour change on the same value, it silently doesn't move.
- Hyphenated words keep their hyphen as keys: `"w:short-circuit"`.

**Look**
- This video and its sequel, *Cut the Deck* (`../../part2`), each built their own playing-card and felt look. Before the final renders, compare the two and bring the cards into line if the difference shows.

## The voiced video (2026-12-17)
- **Voiceover:** `node tools/tts.mjs --final` voiced all 20 scenes with Clyde on eleven_v4 (about 9,535 characters billed); `node tools/timing.mjs` rebuilt timing.json. Speech: 693.9 s, against about 750 s estimated.
- **Full render:** `tools/render.sh full`, four parallel streams (MEDIA=media_a…d, since deleted), clips copied into `media/videos/fNN/1080p30/`. No scene needed changes; the only warning was F11's `at("w:one instruction")`, 0.07 s late.
- **Output:** `out/sorted-so-far.mp4` (11:45, 1080p30, AAC, −24.7 dB RMS), `out/chapters.txt` (8 chapters), `out/sorted-so-far.srt` (248 cues), `out/thumbnail.png` (from `scenes/thumb.py`), and the player deck in `../remake/deck`.
- **Tool fix:** `tools/meta.py` now finds `products/` from any depth (it assumed `products/<video>/manim`); the template in `tools/manim/template` has the same fix.
- **Listed in:** the viewer (category "algorithms", Chapter 2) and VIDEO_INDEX.md ("Algorithms series").
- **Stills:** deleted once the video was done; `tools/stills.py extract F01 … F20` redraws them from the preview renders in `media/videos/fNN/540p15/`.
- **Not done:** no upload, no commit. The polish list above was not worked through before voicing.
