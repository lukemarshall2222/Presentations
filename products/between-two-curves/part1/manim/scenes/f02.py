"""F02 · The order of growth (S0.2). Device: a road running to the horizon, with milestones and road signs."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from kit import *
from f01 import end_state

HZ = 0.75            # the horizon line
YB = -3.2            # the road's near edge (bottom of the safe area)
HW = 4.0             # the road's half-width at the bottom


def ground(s, dx=0.0):
    """A point on the ground at depth s (1 = the near edge, 0 = the horizon), dx road half-widths to the side."""
    return np.array([dx * HW * s, HZ + (YB - HZ) * s, 0])


def road():
    left, right, v = ground(1, -1), ground(1, 1), ground(0)
    surface = Polygon(left, right, v).set_stroke(width=0).set_fill(SLATE, 0.13)
    edges = VGroup(Line(left, v), Line(right, v)).set_stroke(SLATE, 3)
    dashes = VGroup(*[Line(ground(s0), ground(s0 * 0.84)).set_stroke(SLATE, max(1.5, 6 * s0), opacity=0.7)
                      for s0 in (0.95, 0.68, 0.48, 0.34, 0.24, 0.165, 0.11)])
    horizon = Line([-SAFE_X, HZ, 0], [SAFE_X, HZ, 0]).set_stroke(HAIR, 2)
    return surface, edges, dashes, horizon


def milestone(s, tex):
    """A small slate milestone at depth s on the road's right edge, its number cut into it."""
    k = max(s, 0.3)
    lab = X(tex, color=PAPER, size=max(24, 36 * k))
    w = max(0.5 * k, lab.width + 0.16)
    h = lab.height + 0.2 + 0.25 * w
    stone = Union(Rectangle(width=w, height=h - w / 2).shift((h - w / 2) / 2 * UP),
                  Circle(radius=w / 2).shift((h - w / 2) * UP)).set_stroke(SLATE, 2).set_fill(GRID, 1)
    lab.move_to(stone).shift(0.06 * DOWN)
    g = VGroup(stone, lab)
    g.move_to(ground(s, 1.0) + 0.04 * RIGHT, aligned_edge=DOWN + LEFT)
    return g


def sign(s, mob, side, color, fill_op=0.16, off=0.4):
    """A road sign at depth s on a verge (side -1 left, +1 right): a post and a board holding mob."""
    k = max(s, 0.42)
    board = RoundedRectangle(corner_radius=0.08 * k, width=mob.width + 0.36 * k, height=mob.height + 0.3 * k)
    board.set_stroke(color, 2.6 * k + 0.6).set_fill(BG, 1)
    tint = board.copy().set_stroke(width=0).set_fill(color, fill_op)
    foot = ground(s, side) + side * (board.width / 2 + off) * RIGHT
    post = Line(foot, foot + (0.25 + 1.0 * s) * UP).set_stroke(SLATE, 3 * k + 1)
    board.move_to(post.get_end(), aligned_edge=DOWN)
    tint.move_to(board)
    mob.move_to(board)
    return VGroup(post, board, tint, mob)


class F02(Base):
    def construct(self):
        st = end_state()
        shape = st["shape"]
        rest = VGroup(st["formula"], st["tag"], st["seg"], st["r1"])
        self.add(rest, shape)

        # the shape is the order of growth
        self.at("w:that")
        self.play(FadeOut(rest), run_time=0.6)
        og = T("order of growth", size=24, color=AMBER)
        self.at("w:order")
        self.play(shape.animate.scale(0.62).move_to([-5.95, 2.45, 0]), run_time=0.8)
        og.next_to(shape, RIGHT, buff=0.2).align_to(shape, DOWN)
        self.play(FadeIn(og, shift=0.1 * LEFT), run_time=0.4)

        # s1 · two sorting methods by their growth
        def algo(name, tex, y):
            c = method_card(name, w=2.8, h=0.58, size=24)
            m = X(tex, color=AMBER, size=38).next_to(c, RIGHT, buff=0.3)
            return VGroup(c, m).move_to([0.4, y, 0], aligned_edge=LEFT).shift(2.1 * LEFT)
        ms = algo("merge sort", r"\Theta(n \lg n)", 2.62)
        lg = note("lg = log base 2", size=20).next_to(ms[1], RIGHT, buff=0.3)
        ins = algo("insertion sort", r"\Theta(n^2)", 1.78)
        self.at("w:merge")
        self.play(FadeIn(ms, shift=0.15 * DOWN), FadeIn(lg), run_time=0.7)
        self.at("w:insertion")
        self.play(FadeIn(ins, shift=0.15 * DOWN), run_time=0.6)
        ok = check().next_to(ms[1], RIGHT, buff=0.3)
        large = note("for large n", size=22).next_to(ok, RIGHT, buff=0.15)
        self.at("w:large")
        self.play(FadeOut(lg), Create(ok), FadeIn(large), run_time=0.5)

        # s2 · the road to the horizon, milestones near to far
        surface, edges, dashes, horizon = road()
        self.at("w:without")
        self.play(FadeIn(surface), Create(edges), Create(horizon), Create(dashes, lag_ratio=0.3),
                  run_time=0.8)
        stones = VGroup(*[milestone(s, t) for s, t in ((0.82, "10"), (0.54, "10^2"), (0.36, "10^3"),
                                                       (0.23, "10^6"), (0.13, "10^9"))])
        self.at("w:is")
        self.play(LaggedStart(*[FadeIn(m, shift=0.15 * UP) for m in stones], lag_ratio=0.35), run_time=1.0)
        inf = X(r"n \to \infty", color=TEAL, size=34).next_to(ground(0), UP, buff=0.14)
        self.at("w:efficiency")
        self.play(FadeIn(inf, shift=0.1 * UP), run_time=0.5)

        # s3 · five notations: amber signs on the left verge, nearest first
        notes = [r"\Theta", "O", r"\Omega", "o", r"\omega"]
        left = VGroup(*[sign(s, X(t, color=AMBER, size=max(30, 60 * s)), -1, AMBER)
                        for s, t in zip((0.96, 0.7, 0.5, 0.36, 0.26), notes)])
        self.at("w:five")
        self.play(LaggedStart(*[GrowFromEdge(g, DOWN) for g in left], lag_ratio=0.3), run_time=1.2)

        # s4 · what each promises, and the notation inside a formula: slate signs on the right verge
        proms = VGroup(*[sign(s, T(t, size=max(22, round(30 * s)), color=INK), 1, SLATE, 0.10, off=0.7)
                         for s, t in zip((0.95, 0.68, 0.48), ("both sides", "above", "below"))])
        self.at("w:promises")
        self.play(LaggedStart(*[GrowFromEdge(g, DOWN) for g in proms], lag_ratio=0.3), run_time=1.0)
        far = sign(0.26, X(r"2n^2 + \Theta(n)", color=INK, size=28), 1, SLATE, 0.10, off=0.7)
        self.at("w:inside")
        self.play(GrowFromEdge(far, DOWN), run_time=0.6)
        self.finish()
