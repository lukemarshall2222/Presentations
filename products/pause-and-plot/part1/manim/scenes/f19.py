import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from f18 import question, U8, V8, ADDR, blank_tags


class F19(Base):
    """S9.2 W: two addresses, so dependent. Every address of (4, 8) plotted in the plane of addresses, where they line up."""

    def construct(self):
        Q = question()
        self.add(*Q.values())
        g = plane((-1, 5), (-1, 9), unit=0.42, center=[-5.75, -2.2, 0])
        G = lambda v: g.c2p(*v)
        u = pvec(g, U8, width=5, tip=0.16); v = pvec(g, V8, width=5, tip=0.16, color="#8fc0ff")
        ul = X("U", size=30, color=BLUE).next_to(u.get_end(), RIGHT, buff=0.06)
        vl = X("V", size=30, color="#8fc0ff").next_to(G((2, 3.2)), RIGHT, buff=0.08)
        tp = G((4, 8))
        tg = pin(tp, color=AMBER, r=0.08)
        tl = X("(4, 8)", size=30, color=AMBER).next_to(tp, LEFT, buff=0.22)
        tags, strings = blank_tags(tp, n=2, size=36)
        moves = [ReplacementTransform(Q[k], m) for k, m in (("p", g), ("u", u), ("v", v), ("ul", ul), ("vl", vl), ("tg", tg),
                                                             ("tl", tl), ("tags", tags), ("strings", strings))]
        self.open_work("0.00s", Q["box"], [Q["lu"], Q["lv"], Q["l1"], Q["l2"]],
                       r"$U = (1, 2)$, $V = (2, 4)$: two ways to write $(4, 8) = \A{a}U + \A{b}V$. Independent?",
                       "A", "combinations", moves=moves)
        # the plane of addresses
        A0, s = np.array([3.05, -0.35, 0]), 0.5
        ap = plane((-4, 5), (-1, 4), unit=s, center=A0)
        AP = lambda a, b: ap.c2p(float(a), float(b))
        la = X("a", size=28, color=AMBER).next_to(AP(5, 0), RIGHT, buff=0.08)
        lb = X("b", size=28, color=AMBER).next_to(AP(0, 4), LEFT, buff=0.1)
        ttl = T("addresses of (4, 8)", size=22, color=AMBER).move_to([0.3, 1.85, 0], aligned_edge=LEFT)
        self.play(FadeIn(ap), FadeIn(la), FadeIn(lb), FadeIn(ttl), run_time=0.6)

        def fill(k, tex, coeff, key, extra):
            t = X(tex, size=36, color=INK)
            t.move_to(tags[k] if k < 2 else tags[1].get_center() + 0.62 * DOWN).align_to(tags[0], LEFT)
            d = Dot(AP(*ADDR[k]), radius=0.08, color=AMBER)
            self.at(key)
            anims = [FadeIn(t), FadeIn(d, scale=2.5)]
            if k < 2:
                anims.append(FadeOut(tags[k]))
            self.play(*anims, *extra, run_time=0.6)
            self.sfx("pop", -0.4, gain=-16)
            return t, d
        a4 = vec(G((0, 0)), G((4, 8)), color=BLUE, width=8, tip=0.2).set_opacity(0.85)
        t1, d1 = fill(0, r"4U + 0V", None, "3.84s", [GrowArrow(a4)])
        a2 = vec(G((0, 0)), G((4, 8)), color="#8fc0ff", width=4, tip=0.2)
        t2, d2 = fill(1, r"0U + 2V", None, "6.00s", [GrowArrow(a2)])
        t3, d3 = fill(2, r"-3U + \tfrac72 V", None, "9.36s", [Create(Line(strings[1].get_start(), tags[1].get_left() + 0.62 * DOWN)
                                                                        .set_stroke(SLATE, 1.5, opacity=0.7))])
        ln = DashedLine(AP(-4, 4), AP(5, -0.5), dash_length=0.1).set_stroke(AMBER, 2.5)
        lnl = X("a + 2b = 4", size=30, color=AMBER).next_to(AP(-3.6, 3.8), DOWN + RIGHT, buff=0.08).shift(0.5 * RIGHT)
        lnn = note("every point on it is an address", size=20, color=AMBER).next_to(ap, DOWN, buff=0.12)
        self.at("11.12s")
        self.play(Create(ln), FadeIn(lnl), FadeIn(lnn), run_time=0.8)

        # s3: subtract the first two
        sub = Arrow(AP(0, 2), AP(4, 0), buff=0.08, color=AMBER, stroke_width=6, tip_length=0.2)
        self.at("12.48s")
        self.play(GrowArrow(sub), run_time=0.6)
        rd = X("4U - 2V", size=34, color=AMBER).move_to(AP(-2.4, 0.75))
        self.at("14.32s")
        self.play(FadeIn(rd), run_time=0.4)
        rz = X("= 0", size=34, color=AMBER).next_to(rd, RIGHT, buff=0.12)
        self.at("16.64s")
        self.play(FadeIn(rz), run_time=0.4)
        cz = note("coefficients 4 and −2: not all zero", size=20, color=AMBER).next_to(lnn, DOWN, buff=0.1)
        self.at("19.12s")
        self.play(FadeIn(cz), run_time=0.4)

        # s4: dependent; the line y = 2x on the grid
        box = answer(T("dependent", size=30, color=INK)).move_to([-1.5, -1.75, 0])
        self.at("21.52s")
        self.play(FadeIn(box, scale=0.95), run_time=0.5)
        red = Line(G((-0.5, -1)), G((4.5, 9))).set_stroke(RED, 4)
        self.at("25.60s")
        self.play(Create(red), run_time=0.6)
        bn = banner("If one point has two different addresses, the vectors are dependent.")
        self.at("s5")
        self.play(rise(bn), run_time=0.6)
        self.finish()
