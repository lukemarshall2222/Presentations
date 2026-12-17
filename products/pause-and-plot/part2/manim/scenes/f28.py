import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import f27
from f27 import VS, E4, row, RX


class F28(Base):
    """S15.2 W: look at the columns. A scan bar walks the columns and stops on the one every vector ignores."""

    def construct(self):
        L = f27.layout()
        tk, q, rows = L["tk"], L["q"], L["rows"]
        wpart = VGroup(L["w"], L["wl"], L["nums"])
        self.add(tk, q, rows, wpart, L["br"], L["tag"])
        st = strip(mixed("Find ", "$W$", " in ", r"$\mathbb{R}^5$", " orthogonal to all three rows", size=22, color=PAPER))
        self.play(to_strip(q, st), FadeOut(VGroup(wpart, L["br"], L["tag"])), tk.glow(1), run_time=0.8)

        # stack: a tight 3 x 5 block
        BX = -3.0
        ys = [1.45, 1.45 - 0.64, 1.45 - 1.28]
        self.at("1.92s")
        self.play(*[r.animate.move_to([BX, y, 0]) for r, y in zip(rows, ys)], run_time=0.7)

        def colgrp(k):
            return VGroup(*[r[k] for r in rows])
        bar = SurroundingRectangle(colgrp(0), buff=0.08, corner_radius=0.08).set_stroke(AMBER, 3)
        self.at("3.92s")
        self.play(Create(bar), Indicate(VGroup(*[r[0][1] for r in rows if True]), color=AMBER, scale_factor=1.2),
                  run_time=0.3)
        for k in (1, 2):
            nz = VGroup(*[r[k][1] for r, v in zip(rows, VS) if v[k] != 0])
            self.play(bar.animate.move_to(colgrp(k)), run_time=0.15)
            self.play(Indicate(nz, color=AMBER, scale_factor=1.2), run_time=0.3)

        # s1: the bar stops on column 4
        self.at("6.00s")
        self.play(bar.animate.move_to(colgrp(3)), run_time=0.3)
        self.play(*[r[3][1].animate.set_color(AMBER) for r in rows],
                  *[r[3][0].animate.set_stroke(AMBER, 2) for r in rows], run_time=0.35)
        lab4 = T("4th", size=24, color=AMBER).next_to(bar, UP, buff=0.1)
        self.at("6.72s")
        self.play(FadeIn(lab4, shift=0.1 * DOWN), run_time=0.4)

        # s2: E_4 under the block
        e = row(E4, color=TEAL, stroke=TEAL).move_to([BX, ys[2] - 0.9, 0])
        e[3][1].set_color(AMBER)
        el = named("E_4", e, color=TEAL, size=38)
        self.at("8.56s")
        self.play(FadeIn(VGroup(e, el), shift=0.4 * RIGHT), run_time=0.6)
        prods = VGroup()
        for r, v in zip(rows, VS):
            terms = []
            for a, b in zip(v, E4):
                aa = f"({a})" if a < 0 else str(a)
                terms.append(rf"{aa}\cdot {b}")
            parts = []
            for i, t in enumerate(terms):
                if i:
                    parts.append("+")
                parts.append(t)
            m = X(*parts, size=32, color=INK)
            m.next_to(r, RIGHT, buff=0.55)
            prods.add(m)
        sums = VGroup(*[X("= 0", size=32, color=TEAL).next_to(p, RIGHT, buff=0.15) for p in prods])
        self.at("9.36s")
        self.play(LaggedStart(*[FadeIn(p, shift=0.1 * RIGHT) for p in prods], lag_ratio=0.1), run_time=0.45)
        self.at("9.84s")
        self.play(FadeIn(sums[0], shift=0.1 * LEFT), run_time=0.4)
        self.at("10.56s")
        self.play(FadeIn(sums[1], shift=0.1 * LEFT), FadeIn(sums[2], shift=0.1 * LEFT), run_time=0.45)

        # s3: the answer
        ans = X("W = (0, 0, 0, 1, 0)", size=38, color=INK).move_to([-6.0, -1.6, 0], aligned_edge=LEFT)
        self.at("s3")
        self.play(FadeIn(ans), Create(answer_box(ans)[0]), run_time=0.7)
        cap = VGroup(note("other answers exist;", size=22), note("this one needs no algebra", size=22)).arrange(DOWN, buff=0.08, aligned_edge=LEFT).next_to(ans, RIGHT, buff=0.45)
        self.at("16.20s")
        self.play(FadeIn(cap), run_time=0.5)
        self.at("s4")
        self.play(rise(banner("Before solving a system, look for an entry every vector ignores.")))
        self.finish()
