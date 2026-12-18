"""F09 · MERGE-SORT (S3.1). Device: the strip folds at q, like paper at a crease."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from kit import *
from kit import _cell_style
from _s2a import Stage

SX, SY = 2.6, 0.1        # centre of the strip on the right-hand stage
CW = 0.76


class Fold(Animation):
    """Folds a mobject up over the vertical crease x = x0 and back down (a horizontal squash about the crease, like
    paper lifted edge-on and laid flat again), restyled by fn as it comes back. One part at a time: pass a cell or
    an index of a strip, never a fresh VGroup of parts."""

    def __init__(self, mob, x0, fn, run_time=0.5, **kw):
        self.x0, self.fn = x0, fn
        super().__init__(mob, run_time=run_time, rate_func=linear, **kw)

    def begin(self):
        fam = self.mobject.get_family()
        self.pts = [m.points.copy() for m in fam]
        src, tgt = self.mobject.copy(), self.mobject.copy()
        self.fn(tgt)
        self.trip = [(m, a, b) for m, a, b in zip(fam, src.get_family(), tgt.get_family()) if isinstance(m, VMobject)]
        super().begin()

    def interpolate_mobject(self, alpha):
        a = smooth(alpha)
        for m, p in zip(self.mobject.get_family(), self.pts):
            m.points = p.copy()
        s = max(abs(math.cos(PI * a)), 0.03)
        self.mobject.stretch(s, 0, about_point=np.array([self.x0, self.mobject.get_center()[1], 0]))
        t = 0.0 if a < 0.5 else min(1.0, (a - 0.5) * 2.2)
        for m, x, y in self.trip:
            m.interpolate_color(x, y, t)


def folds(strip, a, b, x0, run_time=0.5):
    """Cells a..b (and their indices) fold over the crease at x0 and come back amber."""
    anims = []
    for i in range(a, b + 1):
        anims.append(Fold(strip.cell(i), x0, lambda c: _cell_style(c, "sorted"), run_time=run_time))
        anims.append(Fold(strip.index(i), x0, lambda m: m, run_time=run_time))
    return AnimationGroup(*anims, run_time=run_time)


def crease(strip, k):
    """The lilac crease line in the seam after cell k, standing a little proud of the strip."""
    x = strip.seam_x(k)
    top = strip.idx.get_top()[1] + 0.12
    bot = strip.cells.get_bottom()[1] - 0.18
    return DashedLine([x, bot, 0], [x, top, 0], dash_length=0.1, dashed_ratio=0.6).set_stroke(LILAC, 5)


class F09(Stage, Base):
    def construct(self):
        def split(p, r):
            q = (p + r) // 2
            return q, q - p + 1, r - q
        assert split(1, 8) == (4, 4, 4)
        assert split(1, 5) == (3, 3, 2) and (3, 2) == (math.ceil(5 / 2), 5 // 2)
        assert all(split(p, r)[1:] == (math.ceil((r - p + 1) / 2), (r - p + 1) // 2)
                   for p in range(1, 61) for r in range(p, 61))

        lst = Listing(MERGE_SORT, size=24)
        lst.move_to([-6.55 + lst.width / 2, 0.1, 0])
        self.at("w:merge")
        self.play(FadeIn(lst, shift=0.12 * RIGHT), run_time=0.6)

        # s1 · p is not less than r: at most one key, nothing to do
        bar = lst.bar(1)
        self.at("s1")
        self.play(FadeIn(bar), *self.stage(mixed("if ", "$p \\ge r$", ": at most one key, nothing to do", size=22,
                                                  color=DIM), rt=0.4), run_time=0.4)
        one = Square(CW).set_stroke(SLATE, 2).set_fill(BG, 1).move_to([SX, SY, 0])
        ok = check(s=0.4).next_to(one, RIGHT, buff=0.3)
        self.at("w:at most")
        self.play(FadeIn(one, shift=0.12 * DOWN), run_time=0.35)
        self.play(Create(ok), run_time=0.35)

        # s2 · otherwise find the middle: q = floor((p + r) / 2), and a crease there
        a = ArrayStrip([None] * 8, cell=CW).at([SX, SY, 0])
        pm, rm = a.marker("p", 1), a.marker("r", 8)
        self.at("w:middle")
        self.play(FadeOut(one), FadeOut(ok), FadeIn(a, shift=0.12 * DOWN), FadeIn(pm), FadeIn(rm),
                  lst.bar_to(bar, 2), *self.stage("otherwise: find the middle, q", rt=0.5), run_time=0.5)
        qf = X(r"q = \lfloor (1+8)/2 \rfloor = 4", color=LILAC, size=36).move_to([SX, 1.5, 0])
        cr = crease(a, 4)
        self.at("w:rounded")
        self.play(Write(qf), Create(cr), run_time=0.6)

        # s3 · sort the left part, sort the right part (each folds over the crease), then merge them
        self.at("s3")
        self.play(lst.bar_to(bar, 3, 5), *self.stage("sort each part, then merge the two", rt=0.4), run_time=0.4)
        x0 = a.seam_x(4)
        self.at("w:left part")
        self.play(folds(a, 1, 4, x0), run_time=0.5)
        self.at("w:right part")
        self.play(folds(a, 5, 8, x0), run_time=0.5)
        self.at("w:merge them")
        self.play(FadeOut(cr), a.pulse(), qf.animate.set_opacity(0.35), run_time=0.5)

        # s4 · an odd count: from 1 to 5, q is 3, three keys left and two right
        b = ArrayStrip([None] * 5, cell=CW).at([SX, SY, 0])
        self.at("w:odd")
        self.play(FadeOut(a), FadeOut(pm), FadeOut(rm), FadeOut(qf), FadeIn(b, shift=0.12 * DOWN),
                  *self.stage("an odd count: the halves differ by one", rt=0.5), run_time=0.5)
        qf2 = X(r"q = \lfloor (1+5)/2 \rfloor = 3", color=LILAC, size=36).move_to([SX, 1.5, 0])
        cr2 = crease(b, 3)
        self.at("w:q is three")
        self.play(Write(qf2), Create(cr2), run_time=0.6)
        bl, brt = b.bracket(1, 3), b.bracket(4, 5)
        ll = X(r"\lceil 5/2 \rceil = 3", color=TEAL, size=32).next_to(bl, DOWN, buff=0.14)
        rl = X(r"\lfloor 5/2 \rfloor = 2", color=TEAL, size=32).next_to(brt, DOWN, buff=0.14)
        rl.align_to(ll, UP)
        if rl.get_left()[0] < ll.get_right()[0] + 0.25:          # keep the two labels apart
            rl.shift(RIGHT * (ll.get_right()[0] + 0.25 - rl.get_left()[0]))
        self.at("w:three keys")
        self.play(Create(bl), FadeIn(ll, shift=0.1 * UP), run_time=0.45)
        call = X(r"\textsc{Merge-Sort}(A, 1, A.\mathit{length})", color=INK, size=34).move_to([SX, -2.05, 0])
        self.at("w:two on")
        self.play(Create(brt), FadeIn(rl, shift=0.1 * UP), run_time=0.45)
        self.play(Write(call), *self.unstage(rt=0.6), run_time=0.6)
        self.finish()
