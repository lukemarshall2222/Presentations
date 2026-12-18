# Brief: writing Manim scenes for The Slower Computer Wins

The video explains CLRS chapter 1 (what an algorithm is, why efficiency matters) in 37 scenes, F01–F37, in Manim CE 0.22.1.
This brief is for the storyboard pass: every scene file is written and preview-rendered, but **there is no voiceover yet**.
The timing comes from `timing.json`, which tools/estimate.py writes from the narration text. Later the narration
will be recorded and timing.json rebuilt from the real audio, so scenes must key their steps to **spoken words and cues,
never to hard-coded seconds**.

All paths below are relative to `products/the-slower-computer-wins/` in the repo `/Users/mars2292/repos/presentations`.

## Read first
1. `OUTLINE.md`: §0 (production frame: palette, recurring elements, running examples, rules) and the slides you own.
   Each slide has its voiceover (with `{s1}` cues) and an "Animation, slide Sx-y" block. Build that animation
   faithfully: it names the device, the words each step lands on, and the colours. Appendix C is the build plan and
   Appendix F the device ledger: each device is used once, so don't borrow another slide's device.
2. `manim/kit.py`: the shared kit. **Don't edit it** (other people are rendering with it at the same time). If you need
   a helper, define it in your scene file. If you find a real bug in the kit, work around it and report it.
3. `manim/scenes/f01.py`: a finished example scene, which shows the patterns below in use.
4. `/Users/mars2292/repos/presentations/MANIM_CE_REPORT.md`: Manim CE notes and gotchas from earlier videos in this repo (skim).
5. `manim/narration/FNN.txt`: each scene's narration. `manim/timing.json["FNN"]` holds its estimated `words`
   (each with `w` and its start `s`), `cues`, `gaps` and `duration`.

## Scene file pattern
`manim/scenes/fNN.py` (lower-case f), class `FNN(Base)` (or `FNN(BaseZoom)` for F09 only):

```python
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

class F05(Base):
    def construct(self):
        ...
        self.at("w:factorial")          # wait until the word "factorial" is spoken (next occurrence after now)
        self.play(..., run_time=0.6)
        self.at("s2")                   # or a cue
        self.play(..., run_time=self.fit(1.2, "w:next"))   # shortened so it ends before "next" is spoken
        self.finish()                   # always last: holds to the end and checks nothing ran past it
```

Timing keys: `'s2'` (a cue); `'w:word'` (the next occurrence of that spoken word at or after the clock, case and punctuation
ignored, apostrophes kept: `w:world's`); `'w:ten million'` (a phrase: the time of its first word); `'w:one#2'`
(the 2nd occurrence in the scene, wherever the clock is). Numbers in the narration are spelled as words
("twenty", "ten million"), so key to the words as they appear in `narration/FNN.txt`. `self.key_time(key)` gives the time
without waiting. `self.room(key)` gives the seconds left before a key.

Rules the kit enforces:
- `at()` errors if the clock is more than 0.3 s past the key (it warns when slightly late). So keep each step's
  animations shorter than the gap to the next key: use `self.fit(rt, key)`. Words are often only 0.2–0.4 s apart.
  When two outline steps fall on adjacent words, merge them into one `play`, or start the second earlier.
- `finish()` errors if any motion ran past the narration's end. A final `play` must end by `tm["duration"]`.
- Pause beats (F23, F31, F32 only): `ring = self.ring()`, `self.play(FadeIn(ring))` when the question is posed, then
  `self.countdown()` (it waits for the gap itself and runs 4 s), then the answer.

Kit contents (read kit.py for the signatures):
- Palette: BG INK DIM HAIR GRID AXIS PAPER SLATE BLUE AMBER TEAL LILAC RED GREEN KRAFT; SAFE_X, SAFE_TOP, SAFE_BOT.
- Text: `T(s, size, color, weight, slant)` for Figtree prose; `N(s, size, color)` for JetBrains Mono numbers;
  `X(tex, color, size)` for MathTex; `mixed("prose ", "$x^2$", " prose")` for a caption mixing the two; `note(s)` for a dim
  italic tag; `caption(s, y)`.
- Marks: `check()`, `cross()`, `card(mob)`, `method_card(text)` (a lilac method card), `label_tag(text)` (a kraft
  shipping label), `boxed(mob)`, `bg_rect(mob)`, `dot(pt)`.
- Recurring elements: `cabinets(y, gap, scale)` returns two `Cabinet`s (`.body .plate .lamps .slot .door .hatch .letter`,
  `.plate_label(r"10^{10}")`, `.make_card("insertion sort")`, `.lamps_on()`); `InstanceStrip(values, color)` (`.cells[i]`
  = VGroup(box, number[, a/b tag]); INSTANCE, SORTED, `sort_order()`); `Meter(value, caption)` (bottom-right teal
  odometer: `self.play(meter.roll_to(8512))`, `meter.recaption("orders")`); `RaceClock(r)` (`self.play(clock.sweep("B", 19.4))`, minutes; `hms(minutes)`).
- The chrome (section pill top-left, progress bar at the bottom) is added automatically. Keep content inside
  x ∈ [−6.66, 6.66] and y ∈ [−3.25, 3.05], and leave the top-right corner (x > 5.4, y > 2.4) clear in pause scenes for the ring.

## Look and feel
- Near-black ground, warm ink, Figtree, JetBrains Mono for numbers, MathTex for maths. Colours have meaning (OUTLINE §0,
  "Colour code"): blue inputs, amber outputs and answers, lilac algorithms, teal measurement, red failure, green checked.
- Write legible text: at least size 20 for captions and labels, 24–34 for main text, 40+ for headings. Text must not overlap
  other text, the chrome, or other shapes. Check every still.
- Fill the frame sensibly: use the space and don't crowd the top half. One idea per beat. Remove or dim the old before
  bringing in the new.
- Use the outline's real numbers (OUTLINE §0, "Running examples"; `check/check.py` verified them). Never invent figures.
- Never write "the book" or "chapter" on screen. Use no `½` glyph in mono, use ⇒ not ⟹, and use no camera moves or
  ThreeDScene. In captions, MathTex is safer than Unicode for exotic symbols.
- The storyboard is a fair draft, not a final render. Aim for clear, correct and faithful to the outline over ornate.

## Render and check (one scene at a time; you have your own media dir)
```bash
cd /Users/mars2292/repos/presentations/products/the-slower-computer-wins/manim
PY=/Users/mars2292/repos/presentations/tools/manim/.venv/bin/python
MEDIA=media_gN tools/render.sh preview F05                  # 960x540 @ 15 fps, ~10–40 s
MEDIA=media_gN $PY tools/stills.py extract F05              # stills at each cue + 0.5 s and the end state
$PY tools/stills.py sheet /private/tmp/claude-502/s/084287841077/scratchpad/gN_F05.jpg F05   # contact sheet: Read it and look
```
Replace `gN` with your group's name. Never run two renders at once in the same media dir. Look at every contact sheet
yourself (Read the jpg), fix overlaps, clipping, tiny text, empty frames and wrong numbers, and re-render until it's right.
For a moment the stills don't catch, grab one: `"$FF/ffmpeg" -ss 7.2 -i media_gN/videos/f05/540p15/F05.mp4 -frames:v 1 out.jpg`
(the ffmpeg path and its DYLD_LIBRARY_PATH are in tools/stills.py).

## Don'ts
- Don't edit kit.py, timing.json, narration/, tools/, OUTLINE.md or other groups' scenes.
- Don't git add, commit, publish or upload anything. Don't read .env files.
- Don't render full quality.

## Report back
For each scene: done or not, its final render's status (it rendered cleanly, with any warnings), and anything you changed
from the outline and why. Also report kit bugs or gaps you worked around, and any numbers in the outline you think are wrong.
