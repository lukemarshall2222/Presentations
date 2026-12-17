import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from f14 import question


def chip(tex, color=BLUE):
    t = X(tex, size=34, color=color)
    b = RoundedRectangle(corner_radius=0.1, width=t.width + 0.3, height=0.55).set_stroke(SLATE, 1.6).set_fill(CARD, 1)
    return VGroup(b, t.move_to(b))


class F15(Base):
    """S7.2 W: two feeds, two passes. Each test is one feed, and each feed lights one lamp."""

    def construct(self):
        Q = question()
        self.add(*Q.values())
        m, r, lp = Q["m"], Q["r"], Q["lp"]
        grp = VGroup(m, r, lp)
        tgt = grp.copy().scale(0.9).move_to([4.0, -0.15, 0])
        self.open_work("0.24s", Q["box"], [Q["head"]], r"Show that $\ell(U) = u_1 - 8u_2$ is linear.", "A", "linear functions",
                       moves=[Transform(grp, tgt)])
        self.at("2.08s")
        self.play(*[Indicate(l[0], color=SLATE, scale_factor=1.3) for l in lp], run_time=0.6)
        LX = QX0 + 0.3
        slot = m.slot_pt()

        # s1: scaling
        cu = chip("cU").move_to(slot + 1.6 * LEFT)
        cu[1][0][0].set_color(AMBER)
        l1 = X(r"\ell(cU)", "=", "c", "u_1", "-", "8", "c", "u_2", size=40, color=INK).move_to([LX, 1.5, 0], aligned_edge=LEFT)
        for i in (2, 6):
            l1[i].set_color(AMBER)
        l1[0][2].set_color(AMBER)
        self.at("3.20s")
        self.play(FadeIn(cu, shift=0.3 * RIGHT), Write(l1), run_time=0.6)
        self.play(cu.animate.move_to(slot).scale(0.2).set_opacity(0), run_time=0.4)
        l2 = X("=", "c", r"(u_1 - 8u_2)", "=", "c", r"\,\ell(U)", size=40, color=INK).next_to(l1, DOWN, buff=0.3).align_to(l1[1], LEFT)
        l2[1].set_color(AMBER); l2[4].set_color(AMBER)
        self.at("5.68s")
        self.play(TransformFromCopy(l1[2], l2[1]), TransformFromCopy(l1[6], l2[1].copy()), FadeIn(VGroup(l2[0], l2[2])),
                  l1[2].animate.set_opacity(0.35), l1[6].animate.set_opacity(0.35), run_time=0.6)
        self.add(l2[1])
        self.play(FadeIn(VGroup(l2[3], l2[4], l2[5])), run_time=0.2)
        self.at("6.48s")
        self.play(light(lp[0]), run_time=0.4)

        # s2: adding
        cu1, cv1 = chip("U").move_to(slot + 2.2 * LEFT + 0.32 * UP), chip("V").move_to(slot + 2.2 * LEFT + 0.32 * DOWN)
        self.at("7.68s")
        self.play(FadeIn(cu1, shift=0.3 * RIGHT), FadeIn(cv1, shift=0.3 * RIGHT), run_time=0.4)
        self.play(VGroup(cu1, cv1).animate.move_to(slot).scale(0.2).set_opacity(0), run_time=0.4)
        l3 = X(r"\ell(U + V)", "=", "(", "u_1", "+", "v_1", ")", "-", "8(", "u_2", "+", "v_2", ")", size=40, color=INK)
        l3.move_to([LX, 0.15, 0], aligned_edge=LEFT)
        self.at("9.12s")
        self.play(Write(l3), run_time=0.8)
        # s3: regroup, sorted by colour
        l4 = X("=", "(u_1 - 8u_2)", "+", "(v_1 - 8v_2)", size=40, color=INK).next_to(l3, DOWN, buff=0.3).align_to(l3[1], LEFT)
        l4[1].set_color(BLUE); l4[3].set_color(TEAL)
        self.at("10.88s")
        self.play(*[l3[i].animate.set_color(BLUE) for i in (3, 9)], *[l3[i].animate.set_color(TEAL) for i in (5, 11)], run_time=0.4)
        self.play(FadeIn(l4, shift=0.15 * DOWN), run_time=0.5)
        l5 = X("=", r"\ell(U)", "+", r"\ell(V)", size=40, color=INK).next_to(l4, DOWN, buff=0.3).align_to(l4[0], LEFT)
        l5[1].set_color(BLUE); l5[3].set_color(TEAL)
        self.at("13.12s")
        self.play(FadeIn(l5, shift=0.15 * DOWN), run_time=0.5)
        self.at("14.96s")
        self.play(light(lp[1]), run_time=0.4)
        box = answer(T("linear", size=30, color=INK)).next_to(l5, RIGHT, buff=0.9)
        self.at("15.84s")
        self.play(FadeIn(box, scale=0.95), run_time=0.4)

        # s5: px + qy with p = 1, q = -8
        pq = X("p", "x", "+", "q", "y", size=40, color=LILAC).next_to(r, DOWN, buff=0.18)
        pq[0].set_color(AMBER); pq[3].set_color(AMBER)
        self.at("17.16s")
        self.play(Write(pq), run_time=0.6)
        p1 = X("1", "x", "+", "q", "y", size=40, color=LILAC).move_to(pq)
        p1[0].set_color(AMBER); p1[3].set_color(AMBER)
        self.at("19.60s")
        self.play(ReplacementTransform(pq, p1), run_time=0.4)
        q8 = X("1", "x", "+", "(-8)", "y", size=40, color=LILAC).move_to(pq)
        q8[0].set_color(AMBER); q8[3].set_color(AMBER)
        self.at("20.72s")
        self.play(ReplacementTransform(p1, q8), run_time=0.4)
        bn = banner("It's px + qy with p = 1, q = −8, and every function of that form passes the same two tests.")
        self.at("21.52s")
        self.play(rise(bn), run_time=0.6)
        self.finish()
