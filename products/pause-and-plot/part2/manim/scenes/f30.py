import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import f29
from f29 import PAIRS, PY

PX = -1.6       # products column (left edge)
TX = 1.45       # tally cell centre
PW, PG = 0.5, 0.04


class F30(Base):
    """S16.2 W: three dot products. A running tally clicks with each spoken term."""

    def construct(self):
        L = f29.layout()
        tk, q, pairs, labs, tags = L["tk"], L["q"], L["pairs"], L["labs"], L["tags"]
        self.add(tk, q, pairs, labs, tags)
        st = strip(T("Which pairs are orthogonal?", size=22, color=PAPER))
        self.play(to_strip(q, st), FadeOut(tags), tk.glow(1), run_time=0.8)

        tally = VGroup()
        tvals = []
        for i in range(3):
            box = RoundedRectangle(corner_radius=0.1, width=0.72, height=0.6).set_stroke(AMBER, 2).set_fill(GRID, 1)
            box.move_to([TX, PY[i], 0])
            tally.add(box)
            tvals.append(None)
        cols = VGroup(*[Line(p[0][k].get_top(), p[1][k].get_bottom()).set_stroke(TEAL, 2, opacity=0.6)
                        for p in pairs for k in range(len(p[0]))])
        self.at("0.80s")
        self.play(LaggedStart(*[Create(c) for c in cols], lag_ratio=0.03), FadeIn(tally), run_time=0.8)
        self.play(FadeOut(cols), run_time=0.3)

        def prods(i):
            u, v = PAIRS[i]
            g = Cells([a * b for a, b in zip(u, v)], size=20, color=PAPER, w=PW, h=0.46, gap=PG, stroke=HAIR)
            g.move_to([PX, PY[i], 0], aligned_edge=LEFT)
            return g

        def click(i, v, key=None, color=AMBER):
            n = N(str(v), size=26, color=color).move_to(tally[i])
            if key:
                self.at(key)
            self.sfx("blip", gain=-12)
            if tvals[i] is None:
                self.play(FadeIn(n, scale=0.6), run_time=0.25)
            else:
                self.play(ReplacementTransform(tvals[i], n), run_time=0.25)
            tvals[i] = n

        # s1: pair (a)
        pa = prods(0)
        self.at("2.88s")
        self.play(LaggedStart(*[TransformFromCopy(VGroup(pairs[0][0][k], pairs[0][1][k]), pa[k])
                                for k in range(5)], lag_ratio=0.05), run_time=0.38)
        click(0, -5, "3.28s")
        neg = X(r"-1\,\times", size=28, color=AMBER).next_to(pairs[0][1], LEFT, buff=0.14)
        self.at("5.28s")
        self.play(FadeOut(labs[0]), FadeIn(neg), *[Indicate(c[1], color=AMBER, scale_factor=1.2) for c in pairs[0][1]],
                  run_time=0.38)
        cos = X(r"\cos\theta = \dfrac{-5}{\sqrt5\,\sqrt5} = -1", size=30, color=INK)
        cos.scale_to_fit_width(min(cos.width, TX - 0.7 - PX)).move_to([PX, PY[0], 0], aligned_edge=LEFT)
        th = X(r"\theta = 180^\circ", size=30, color=INK).move_to([TX + 0.62, PY[0], 0], aligned_edge=LEFT)
        self.at("5.68s")
        self.play(FadeOut(pa), FadeIn(cos), run_time=0.5)
        self.play(FadeIn(th), run_time=0.4)
        xa = cross(color=RED).next_to(th, RIGHT, buff=0.3)
        self.at("7.12s")
        self.play(Create(xa), run_time=0.4)

        # s2: pair (b), term by term
        pb = prods(1)
        steps = [("10.72s", -1), ("11.76s", -2), ("12.56s", -3), ("13.48s", 0)]
        for k, (key, v) in enumerate(steps):
            self.at(key)
            self.play(TransformFromCopy(VGroup(pairs[1][0][k], pairs[1][1][k]), pb[k]), run_time=0.25)
            click(1, v, color=TEAL if v == 0 else AMBER)
        ob = check(color=GREEN).move_to([TX + 0.62, PY[1], 0], aligned_edge=LEFT)
        self.at("14.64s")
        self.play(Create(ob), run_time=0.4)

        # s3: pair (c)
        pc = prods(2)
        for k, (key, v) in enumerate([("16.72s", -1), ("17.52s", 1), ("18.40s", 0)]):
            self.at(key)
            self.play(TransformFromCopy(VGroup(pairs[2][0][k], pairs[2][1][k]), pc[k]), run_time=0.25)
            click(2, v, color=TEAL if v == 0 else AMBER)
        oc = check(color=GREEN).move_to([TX + 0.62, PY[2], 0], aligned_edge=LEFT)
        self.at("19.60s")
        self.play(Create(oc), run_time=0.4)

        # s4, s5
        ans = T("(b) and (c)", size=28, color=INK).move_to([4.8, -0.75, 0])
        self.at("21.36s")
        self.play(FadeIn(ans), Create(answer_box(ans)[0]), run_time=0.7)
        self.at("s5")
        self.play(rise(banner("Orthogonal means a dot product of zero, and opposite vectors are as far from that as possible.")))
        self.finish()
