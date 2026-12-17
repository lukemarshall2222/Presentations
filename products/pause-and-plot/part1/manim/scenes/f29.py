import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from f28 import question, VECS

TH = math.radians(40)
c2, s2 = math.cos(TH) ** 2, math.sin(TH) ** 2
assert f"{c2:.3f}" == "0.587" and f"{s2:.3f}" == "0.413"
PARTS = [(9 / 25, 16 / 25), (c2, s2), (0.8, 0.2), (0.64, 0.04)]
LABS = [(r"\tfrac{9}{25}", r"\tfrac{16}{25}"), (r"\cos^2\theta", r"\sin^2\theta"), ("0.8", "0.2"), ("0.64", "0.04")]
assert abs(sum(PARTS[3]) - 0.68) < 1e-12


class F29(Base):
    """S14.2 W: square the norm. A gauge per vector, marked at 1, filled by its two squared entries."""

    def construct(self):
        Q = question()
        self.add(*Q.values())
        self.open_work("0.00s", Q["box"], [Q["head"], Q["qq"], Q["cards"]],
                       r"Unit vectors? (a) $(\tfrac35, \tfrac45)$ (b) $(\cos\theta, \sin\theta)$ (c) $(\sqrt{0.8}, \sqrt{0.2})$ (d) $(0.8, 0.2)$",
                       "B", "norm")
        LX = QX0 + 0.3
        f0 = X(r"\|U\|", "=", r"\sqrt{u_1^2 + u_2^2}", size=42, color=INK).move_to([LX, 1.62, 0], aligned_edge=LEFT)
        self.at("0.80s")
        self.play(Write(f0), run_time=0.7)
        f1 = X(r"\|U\|^2", "=", r"u_1^2 + u_2^2", size=42, color=INK).move_to([LX, 1.62, 0], aligned_edge=LEFT)
        self.at("2.56s")
        self.play(f0[2][0:2].animate.shift(0.35 * UP).set_opacity(0), ReplacementTransform(f0[0], f1[0]), ReplacementTransform(f0[1], f1[1]),
                  ReplacementTransform(f0[2][2:], f1[2]), run_time=0.7)
        self.remove(f0[2])
        # the gauges
        G0, GL = -1.6, 5.0
        ys = [0.75, 0.0, -0.75, -1.5]
        rows = []
        for k, y in enumerate(ys):
            lab = VGroup(T(f"({'abcd'[k]})", size=22, color=DIM), X(VECS[k], size=32, color=BLUE)).arrange(RIGHT, buff=0.15)
            lab.move_to([LX, y, 0], aligned_edge=LEFT)
            track = Rectangle(width=GL * 1.12, height=0.42).set_stroke(SLATE, 1.5).set_fill(GRID, 1)
            track.move_to([G0 + GL * 0.56, y, 0])
            mark = Line([G0 + GL, y + 0.32, 0], [G0 + GL, y - 0.32, 0]).set_stroke(TEAL, 4)
            rows.append(VGroup(lab, track, mark))
        one = X("1", size=30, color=TEAL).next_to(rows[0][2], UP, buff=0.06)
        self.play(*[FadeIn(r) for r in rows], FadeIn(one), run_time=self.fit(0.5, "4.88s"))

        def seg(k, a, b, col):
            y = ys[k]
            r = Rectangle(width=max(GL * (b - a), 0.01), height=0.36).set_stroke(width=0).set_fill(col, 0.85)
            r.move_to([G0 + GL * (a + b) / 2, y, 0])
            return r

        def lab_for(k, j, r):
            t = X(LABS[k][j], size=32, color=INK)
            if t.width > r.width - 0.1:
                t.set_color(INK).next_to(r, UP, buff=0.04).scale(0.9)
            else:
                t.move_to(r)
            return t
        keys = [("4.88s", "6.24s", "7.92s"), ("9.60s", "10.64s", "11.68s"), ("13.52s", "14.72s", "15.36s"), ("17.60s", "18.80s", "20.24s")]
        for k in range(4):
            a, b = PARTS[k]
            s1 = seg(k, 0, a, BLUE); s2 = seg(k, a, a + b, "#8fc0ff")
            t1 = lab_for(k, 0, s1); t2 = lab_for(k, 1, s2)
            self.at(keys[k][0])
            self.play(GrowFromEdge(s1, LEFT), FadeIn(t1), run_time=0.45)
            if k == 1:
                fe = note("for example θ = 40°; true for every θ", size=20).next_to(rows[1][0], DOWN, buff=0.04).align_to(rows[1][0], LEFT)
                self.add(fe)
            self.at(keys[k][1])
            self.play(GrowFromEdge(s2, LEFT), FadeIn(t2), run_time=0.45)
            self.at(keys[k][2])
            if k < 3:
                self.play(Create(check(s=0.3).next_to(rows[k][1], RIGHT, buff=0.2)), Indicate(rows[k][2], color=TEAL), run_time=0.45)
            else:
                gap = seg(3, a + b, 1.0, RED).set_fill(RED, 0.35)
                gl = X("0.32", size=28, color=RED).move_to(gap)
                tot = X("= 0.68", size=30, color=INK).next_to(rows[3][0], RIGHT, buff=0.25)
                tot.move_to([LX + 3.3, ys[3] - 0.48, 0], aligned_edge=LEFT)
                self.play(GrowFromEdge(gap, LEFT), FadeIn(gl), run_time=0.5)
        x = cross(s=0.3).next_to(rows[3][1], RIGHT, buff=0.25)
        self.at("21.00s")
        self.play(Create(x), run_time=0.4)
        box = answer(X("(a),\\ (b),\\ (c)", size=40, color=INK)).move_to([LX, -2.2, 0], aligned_edge=LEFT)
        self.at("22.88s")
        self.play(FadeIn(box, scale=0.95), run_time=0.5)
        bn = banner("A vector is a unit vector exactly when its entries' squares add to 1.")
        self.at("25.92s")
        self.play(rise(bn), run_time=0.6)
        self.finish()
