"""F15 · Counting the steps down (S5.3). Device: three lanes of hops side by side, each starting at a blue 65,536 token at
the top and hopping down; a table of the eight pairs at the right."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

N0 = 65536


def star(f, c, n=N0, cap=200_000):
    """f*_c(n): how many applications of f bring n to c or below (None if it never gets there)."""
    i, v = 0, n
    while v > c:
        nv = f(v)
        if abs(nv - v) < 1e-12:
            return None
        v, i = nv, i + 1
        if i > cap:
            return None
    return i


SQRT_ONE = [2.0]
for _ in range(4):
    SQRT_ONE.append(math.sqrt(SQRT_ONE[-1]))
SQRT_ONE = SQRT_ONE[1:]

# the outline's numbers (Problem 3-6 from 65,536)
assert star(lambda v: v - 1, 0) == 65_536
assert star(lambda v: math.log2(v), 1) == 4
assert star(lambda v: v / 2, 1) == 16 and star(lambda v: v / 2, 2) == 15
assert star(math.sqrt, 2) == 4
assert star(lambda v: v ** (1 / 3), 2) == 3 == math.ceil(math.log(math.log2(N0), 3))
assert star(lambda v: v / math.log2(v), 2) == 6
assert star(math.sqrt, 1) is None and all(v > 1 for v in SQRT_ONE)
assert [f"{v:.3f}" for v in SQRT_ONE] == ["1.414", "1.189", "1.091", "1.044"]
HALVES = [N0 // 2 ** k for k in range(17)]
assert HALVES[1:4] == [32768, 16384, 8192] and HALVES[-1] == 1
ROOTS = [65536, 256, 16, 4, 2]
assert all(math.isqrt(a) == b and b * b == a for a, b in zip(ROOTS, ROOTS[1:]))

# the table, in the source's order: f, c, count, growth
ROWS = [(r"n-1", "0", r"65{,}536", "n"), (r"\lg n", "1", "4", r"\lg^* n"), ("n/2", "1", "16", r"\lg n"),
        ("n/2", "2", "15", None), (r"\sqrt n", "2", "4", r"\lg\lg n"), (r"\sqrt n", "1", None, None),
        (r"n^{1/3}", "2", "3", r"\approx \log_3 \lg n"), (r"n/\lg n", "2", "6", r"\Theta(\lg n/\lg\lg n)")]

LX = [-5.4, -3.2, -0.95]      # the lanes
TOP, BOT = 0.75, -2.0          # first stop, last stop (lanes 1, 2)
FLOOR = -2.3                   # lane 3's floor at 1
L3_BOT = -0.95                 # lane 3's stop at 2


def hop(a, b, bulge=-0.9):
    return ArcBetweenPoints(a, b, angle=bulge)


class F15(Base):
    def construct(self):
        # ---- the definition
        dfn = X(r"f^*_c(n) = \min\{\, i \ge 0 :", r"f^{(i)}(n)", r"\le c \,\}", color=INK, size=40)
        dfn[1].set_color(LILAC)
        dfn.move_to([-6.3, 2.5, 0], aligned_edge=LEFT)
        self.at("w:count")
        self.play(Write(dfn), run_time=1.2)

        # ---- the dim table at the right
        cols = [1.55, 2.75, 3.35, 4.55]          # left edges: f, c, count, growth
        ys = [2.1 - 0.5 * i for i in range(len(ROWS))]
        heads = VGroup(*[T(s, size=20, color=DIM) for s in ("f", "c", "steps", "grows like")])
        for h, x in zip(heads, cols):
            h.move_to([x, 2.62, 0], aligned_edge=LEFT)
        rows = VGroup()
        for (f, c, k, g), y in zip(ROWS, ys):
            cells = [X(f, size=30), X(c, size=30), X(k, size=30) if k else T("never", size=24),
                     X(g, size=30) if g else VMobject()]
            for m, x in zip(cells, cols):
                m.move_to([x, y, 0], aligned_edge=LEFT)
            row = VGroup(*cells)
            row.set_color(DIM)
            rows.add(row)
        frame = RoundedRectangle(corner_radius=0.14, width=6.66 - 1.25 + 0.02, height=2.95 - (ys[-1] - 0.32))
        frame.set_stroke(HAIR, 1.4).set_fill(GRID, 0.5).move_to([(1.25 + 6.66) / 2, (2.95 + ys[-1] - 0.32) / 2, 0])
        assert all(r.get_right()[0] < 6.55 for r in rows)
        self.at("w:some constant")
        self.play(FadeIn(frame), FadeIn(heads), LaggedStart(*[FadeIn(r, shift=0.1 * LEFT) for r in rows],
                                                             lag_ratio=0.12), run_time=0.9)

        def light(i, color=None):
            r = rows[i]
            if color:
                return r.animate.set_color(color)
            return AnimationGroup(r[0].animate.set_color(LILAC), r[1].animate.set_color(INK),
                                  r[2].animate.set_color(TEAL), r[3].animate.set_color(AMBER))

        # ---- s1 · three tokens at 65,536, one lane each
        def token(x):
            t = N("65,536", size=26, color=INK)
            pill = RoundedRectangle(corner_radius=0.2, width=t.width + 0.3, height=0.42)
            pill.set_stroke(BLUE, 2.4).set_fill(interpolate_color(ManimColor(BG), ManimColor(BLUE), 0.25), 1)
            return VGroup(pill, t.move_to(pill)).move_to([x, 1.25, 0])

        toks = VGroup(*[token(x) for x in LX])
        ops = VGroup(*[X(s, color=LILAC, size=34).move_to([x, 1.82, 0]) for s, x in zip(("n-1", "n/2", r"\sqrt n"), LX)])
        guides = VGroup(Line([LX[0], TOP, 0], [LX[0], BOT, 0]), Line([LX[1], TOP, 0], [LX[1], BOT, 0]),
                        Line([LX[2], TOP, 0], [LX[2], L3_BOT, 0])).set_stroke(HAIR, 2)
        self.at("s1")
        self.play(FadeIn(toks, shift=0.15 * DOWN), FadeIn(ops), Create(guides), run_time=0.8)

        def stop_label(s, x, y, color=PAPER):
            return N(s, size=20, color=color).move_to([x - 0.16, y, 0], aligned_edge=RIGHT)

        # lane 1: n - 1, a blur of tiny hops down to 0
        nh = 90
        pts1 = [np.array([LX[0], TOP + (BOT - TOP) * j / nh, 0]) for j in range(nh + 1)]
        path1 = VMobject()
        for a, b in zip(pts1, pts1[1:]):
            path1.append_points(hop(a, b, -2.4).points)
        path1.set_stroke(BLUE, 1.6, opacity=0.7)
        d1 = dot(pts1[0], r=0.08)
        z1 = stop_label("0", LX[0], BOT)
        self.at("w:subtracting")
        self.play(light(0), FadeIn(d1, scale=0.5), run_time=0.3)
        self.play(MoveAlongPath(d1, path1, rate_func=linear), Create(path1, rate_func=linear),
                  run_time=self.fit(1.5, "w:about n steps"))
        tally1 = VGroup(N("65,536", size=26, color=TEAL), T("steps", size=24, color=TEAL)).arrange(RIGHT, buff=0.12)
        tally1.move_to([LX[0], -2.5, 0])
        g1 = X("n", color=AMBER, size=36).move_to([LX[0], -3.0, 0])
        self.at("w:about n steps")
        self.play(FadeIn(z1), FadeIn(tally1, shift=0.1 * UP), FadeIn(g1), run_time=0.5)

        # ---- s2 · lane 2: n/2, sixteen hops to 1
        pts2 = [np.array([LX[1], TOP + (BOT - TOP) * j / 16, 0]) for j in range(17)]
        arcs2 = [hop(a, b, -1.6) for a, b in zip(pts2, pts2[1:])]
        path2 = VMobject()
        for a in arcs2:
            path2.append_points(a.points)
        path2.set_stroke(BLUE, 2, opacity=0.8)
        d2 = dot(pts2[0], r=0.08)
        labs2 = [stop_label(fmt(HALVES[j]), LX[1], pts2[j][1]) for j in (1, 2, 3)]
        labs2[1].move_to([LX[1] + 0.3, pts2[2][1], 0], aligned_edge=LEFT)     # alternate sides: no overlap
        dots2 = VGroup(*[Dot(radius=0.025, color=DIM) for _ in range(3)]).arrange(DOWN, buff=0.07)
        dots2.move_to([LX[1] - 0.45, pts2[5][1], 0])
        one2 = stop_label("1", LX[1], BOT)
        T2 = 2.3
        lab_anims = [Succession(Wait(T2 * j / 16 - 0.02), FadeIn(l, run_time=0.12)) for j, l in zip((1, 2, 3), labs2)]
        lab_anims += [Succession(Wait(T2 * 5 / 16), FadeIn(dots2, run_time=0.2)),
                      Succession(Wait(T2 - 0.05), FadeIn(one2, run_time=0.05))]
        self.at("w:halving")
        self.play(light(2), FadeIn(d2, scale=0.5), run_time=0.2)
        self.play(MoveAlongPath(d2, path2, rate_func=linear), Create(path2, rate_func=linear), *lab_anims,
                  run_time=T2)
        tally2 = VGroup(N("16", size=26, color=TEAL), T("steps", size=24, color=TEAL)).arrange(RIGHT, buff=0.12)
        tally2.move_to([LX[1], -2.5, 0])
        g2 = X(r"\lg n", color=AMBER, size=36).move_to([LX[1], -3.0, 0])
        self.at("w:one")
        self.play(FadeIn(tally2, shift=0.1 * UP), run_time=0.4)
        self.at("w:log n")
        self.play(FadeIn(g2, shift=0.1 * UP), run_time=0.4)

        # ---- s3 · lane 3: square roots, one hop per value spoken
        pts3 = [np.array([LX[2], TOP + (L3_BOT - TOP) * j / 4, 0]) for j in range(5)]
        d3 = dot(pts3[0], r=0.08)
        self.at("s3")
        self.play(light(4), FadeIn(d3, scale=0.5), run_time=0.4)
        trail3 = VGroup()
        for j, word in enumerate(("w:two hundred", "w:sixteen", "w:four", "w:two"), start=1):
            a = hop(pts3[j - 1], pts3[j], -1.2).set_stroke(BLUE, 2, opacity=0.8)
            trail3.add(a)
            lab = stop_label(fmt(ROOTS[j]), LX[2], pts3[j][1])
            self.at(word)
            self.play(MoveAlongPath(d3, a), Create(a), FadeIn(lab), run_time=0.4)
        tally3 = VGroup(N("4", size=26, color=TEAL), T("steps", size=24, color=TEAL)).arrange(RIGHT, buff=0.12)
        tally3.move_to([LX[2] + 0.3, L3_BOT, 0], aligned_edge=LEFT)
        g3 = X(r"\lg\lg n", color=AMBER, size=36).next_to(tally3, DOWN, buff=0.2, aligned_edge=LEFT)
        self.at("w:four steps")
        self.play(FadeIn(tally3, shift=0.1 * UP), run_time=0.4)
        self.at("w:log log n")
        self.play(FadeIn(g3, shift=0.1 * UP), run_time=0.4)

        # ---- s4 · a floor at 1: the hops shrink and never reach it
        floor = DashedLine([LX[2] - 0.65, FLOOR, 0], [LX[2] + 0.65, FLOOR, 0], dash_length=0.1).set_stroke(TEAL, 2.4)
        f1 = stop_label("1", LX[2] - 0.65, FLOOR, color=TEAL)
        self.at("s4")
        self.play(Create(floor), FadeIn(f1), run_time=0.6)
        r = d3.width / 2
        span = L3_BOT - r - FLOOR        # the height of "2 - 1": the dot's bottom rests at its value
        prev = pts3[-1]
        rd = None
        self.at("w:never")
        for v in SQRT_ONE:
            p = np.array([LX[2], FLOOR + span * (v - 1) + r, 0])
            a = hop(prev, p, -1.2).set_stroke(BLUE, 2, opacity=0.8)
            new = N(f"{v:.3f}", size=22, color=TEAL).move_to([LX[2] + 0.8, -2.02, 0], aligned_edge=LEFT)
            self.play(MoveAlongPath(d3, a), Create(a), FadeIn(new) if rd is None else ReplacementTransform(rd, new),
                      run_time=0.42)
            rd, prev = new, p
        assert d3.get_bottom()[1] > FLOOR + 0.05
        never = T("never reaches 1", size=24, color=RED).move_to([LX[2], -2.78, 0])
        self.at("w:isn't defined")
        self.play(FadeIn(never, shift=0.1 * UP), light(5, RED), run_time=0.6)
        self.finish()
