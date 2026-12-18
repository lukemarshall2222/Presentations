"""F03 · Incremental, or divide and conquer (S1.1). Device: a frame that splits into smaller copies of itself."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

X0, X1 = -6.0, 3.3            # the frames' row
TOP, BOT = 0.95, -2.35        # the frames' rectangles (their tabs sit above TOP)
GAP = 0.16


def span(level, i):
    """x-range of frame i of `level` (level 0: one frame of size 8; level 3: eight of size 1)."""
    n = 2 ** level
    w = (X1 - X0 - (n - 1) * GAP) / n
    a = X0 + i * (w + GAP)
    return a, a + w


def frame(level, i, stroke=SLATE, faint=False):
    a, b = span(level, i)
    size = 8 // 2 ** level
    rect = RoundedRectangle(corner_radius=0.12, width=b - a, height=TOP - BOT)
    rect.set_stroke(stroke, 2.2).set_fill(GRID, 0.55).move_to([(a + b) / 2, (TOP + BOT) / 2, 0])
    txt = T(f"sort · size {size}" if size > 1 else "size 1", size=19 if size > 1 else 18, color=INK)
    tab = RoundedRectangle(corner_radius=0.07, width=txt.width + 0.3, height=txt.height + 0.2)
    tab.set_stroke(stroke, 1.6).set_fill(blend(BG, stroke, 0.2), 1)
    tab.move_to([0, TOP + tab.height / 2 - 0.02, 0]).align_to(rect.get_left() + RIGHT * 0.12, LEFT)
    txt.move_to(tab)
    g = VGroup(rect, tab, txt)
    g.rect, g.tab = rect, tab
    if faint:
        g.set_opacity(0.28)
    return g


class F03(Base):
    def construct(self):
        # incremental: a sorted strip that grows one cell at a time
        a = ArrayStrip([None] * 4, cell=0.62, kind="sorted").at([0.0, 2.4, 0])
        lab = T("insertion sort", size=22, color=DIM).next_to(a.cells, LEFT, buff=0.4)
        grow3 = [Appear(a.cell(3), shift=0.15 * LEFT), Appear(a.index(3))]
        grow4 = [Appear(a.cell(4), shift=0.15 * LEFT), Appear(a.index(4))]
        self.at("w:insertion")
        self.play(FadeIn(a), FadeIn(lab), run_time=0.45)
        self.at("w:incremental")
        self.play(*grow3, run_time=0.4)
        inc = mixed("incremental: ", "one more each step", size=22, color=DIM).next_to(a.cells, RIGHT, buff=0.45)
        self.at("w:one more")
        self.play(*grow4, FadeIn(inc), run_time=0.45)

        # s1 · recursive: one frame, and faint copies of itself inside
        f8 = frame(0, 0)
        cap = caption("recursive: it calls itself on smaller pieces", y=-2.85, size=22)
        self.at("w:recursive")
        self.play(VGroup(a, lab, inc).animate.set_opacity(0.35), FadeIn(f8, shift=0.15 * UP), FadeIn(cap),
                  run_time=0.6)
        ghosts = VGroup(*[frame(1, i, faint=True).scale(0.8).shift(0.12 * DOWN) for i in range(2)])
        self.at("w:smaller pieces")
        self.play(FadeIn(ghosts), run_time=0.5)

        def split(parents, level, run_time, extra=()):
            """Each parent frame splits along a lilac seam into two frames of half the size: the seam draws, the
            frame under it becomes two (their gap hidden by the seam), the new tabs replace the old."""
            kids = VGroup(*[frame(level, i) for i in range(2 ** level)])
            seams = VGroup(*[Line([span(level, 2 * k)[1] + GAP / 2, TOP + 0.05, 0],
                                  [span(level, 2 * k)[1] + GAP / 2, BOT - 0.05, 0])
                             for k in range(len(parents))]).set_stroke(LILAC, 7)
            self.play(Create(seams), run_time=0.35 * run_time)
            self.remove(*[p.rect for p in parents])
            self.add(*[k.rect for k in kids])
            self.bring_to_front(seams)
            self.play(FadeOut(seams), FadeOut(VGroup(*[p[1:] for p in parents])),
                      *[FadeIn(k[1:], shift=0.1 * DOWN) for k in kids], *extra, run_time=0.65 * run_time)
            return kids

        # s2 · divide, and divide again
        self.at("w:divide")
        cap2 = caption("divide: into smaller instances of the same problem", y=-2.85, size=22)
        self.play(FadeOut(ghosts), FadeOut(cap), FadeIn(cap2), run_time=0.25)
        f4 = split([f8], 1, 0.8)
        self.at("w:same")
        f2 = split(list(f4), 2, 0.8)

        # s3 · conquer: down to size 1, solved directly
        self.at("w:conquer")
        cap3 = caption("conquer: recursively, or directly if small enough", y=-2.85, size=22)
        self.play(FadeOut(cap2), FadeIn(cap3), run_time=0.25)
        f1 = split(list(f2), 3, 0.8)
        ticks = VGroup(*[check(s=0.34).move_to(f.rect) for f in f1])
        self.at("w:small")
        self.play(LaggedStart(*[Create(t) for t in ticks], lag_ratio=0.12),
                  *[Restyle(f.rect, lambda m: m.set_stroke(GREEN)) for f in f1], run_time=0.6)
        sd = T("solve directly", size=22, color=GREEN).next_to(f1, RIGHT, buff=0.35).shift(0.25 * DOWN)
        self.play(FadeIn(sd), run_time=0.3)

        # s4 · combine: the frames join back pairwise, each seam flashing amber
        cap4 = caption("combine: their answers into an answer for the whole", y=-2.85, size=22)
        self.at("s4")
        self.play(FadeOut(ticks), FadeOut(sd), FadeOut(cap3), FadeIn(cap4), run_time=0.3)
        self.at("w:combine")
        rt = self.fit(1.2, "w:answer for") / 3
        cur = list(f1)
        for level in (2, 1, 0):
            kids = [frame(level, i, stroke=AMBER) for i in range(2 ** level)]
            flashes = VGroup(*[Line([span(level + 1, 2 * k)[1] + GAP / 2, TOP + 0.05, 0],
                                    [span(level + 1, 2 * k)[1] + GAP / 2, BOT - 0.05, 0])
                               for k in range(len(kids))]).set_stroke(AMBER, 7)
            self.play(FadeIn(flashes), run_time=0.45 * rt)
            self.remove(*[c.rect for c in cur])
            self.add(*[k.rect for k in kids])
            self.bring_to_front(flashes)
            self.play(FadeOut(flashes), FadeOut(VGroup(*[c[1:] for c in cur])), *[FadeIn(k[1:]) for k in kids],
                      run_time=0.55 * rt)
            cur = kids

        # the three steps, named down the right side
        tags = VGroup(*[post_tag(s, LILAC, size=24) for s in ("divide", "conquer", "combine")])
        tags.arrange(DOWN, buff=0.3, aligned_edge=LEFT).move_to([5.25, -0.7, 0])
        self.at("w:divide and conquer")
        self.play(LaggedStart(*[FadeIn(t, shift=0.15 * LEFT) for t in tags], lag_ratio=0.3), run_time=0.7)
        self.finish()
