import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F06(Base):
    """S2.3 Dependent gives zero; independent doesn't: two ledgers; the surviving terms hand det to one common factor."""

    def construct(self):
        LX, RX = -3.45, 3.4
        div = DashedLine([0, 2.9, 0], [0, -1.1, 0], dash_length=0.12).set_stroke(HAIR, 2)
        lh = T("dependent", size=30, color=RED, weight=BOLD).move_to([LX, 2.6, 0])
        self.at("1.84s")
        self.play(FadeIn(lh), Create(div), run_time=0.5)
        d0 = X(r"\det = 0", size=40, color=RED).move_to([LX, 1.95, 0])
        self.at("3.76s")
        self.play(FadeIn(d0), run_time=0.4)
        comb = X(r"V_1 =", r"m_2", r"V_2 +", r"m_3", r"V_3", size=38, color=INK)
        comb[1].set_color(AMBER); comb[3].set_color(AMBER)
        comb.move_to([LX, 1.3, 0])
        n3 = note("n = 3", size=20).next_to(comb, RIGHT, buff=0.3)
        self.at("5.84s")
        self.play(FadeIn(comb), FadeIn(n3), run_time=0.5)

        # s1: expand
        e1 = X(r"\det(V_1, V_2, V_3)", size=34, color=INK).move_to([LX, 0.62, 0]).align_to([-6.55, 0, 0], LEFT)
        e2 = X(r"=", r"m_2", r"\det(", r"V_2, V_2", r", V_3)", r"+", r"m_3", r"\det(", r"V_3", r", V_2, ", r"V_3", r")",
               size=34, color=INK)
        e2[1].set_color(AMBER); e2[6].set_color(AMBER)
        e2.next_to(e1, DOWN, buff=0.22).align_to(e1, LEFT).shift(0.25 * RIGHT)
        self.at("7.36s")
        self.play(FadeIn(e1), FadeIn(e2), run_time=0.6)
        ulA = Line(e2[3].get_corner(DL), e2[3].get_corner(DR)).shift(0.07 * DOWN).set_stroke(RED, 3)
        ulB = VGroup(Line(e2[8].get_corner(DL), e2[8].get_corner(DR)), Line(e2[10].get_corner(DL), e2[10].get_corner(DR))).shift(0.07 * DOWN).set_stroke(RED, 3)
        self.at("9.52s")
        self.play(Create(ulA), Create(ulB), run_time=0.5)
        e3 = X(r"= 0 + 0 = 0", size=34, color=RED).next_to(e2, DOWN, buff=0.22).align_to(e2, LEFT)
        self.at("12.00s")
        self.play(VGroup(e2[2:6], e2[7:], ulA, ulB).animate.set_opacity(0.35), FadeIn(e3), run_time=0.6)

        # s2: the converse, at n = 2
        rh = T("independent", size=30, color=GOLD, weight=BOLD).move_to([RX, 2.6, 0])
        n2 = note("n = 2", size=20).next_to(rh, RIGHT, buff=0.3)
        self.at("14.00s")
        self.play(FadeIn(rh), FadeIn(n2), run_time=0.5)
        E1 = X(r"E_1 =", r"b_{11}", r"V_1 +", r"b_{21}", r"V_2", size=36, color=INK)
        E2 = X(r"E_2 =", r"b_{12}", r"V_1 +", r"b_{22}", r"V_2", size=36, color=INK)
        for e in (E1, E2):
            e[1].set_color(AMBER); e[3].set_color(AMBER)
        E1.move_to([RX, 1.95, 0]); E2.next_to(E1, DOWN, buff=0.2)
        self.at("16.96s")
        self.play(FadeIn(E1), run_time=0.45)
        self.at("17.92s")
        self.play(FadeIn(E2), run_time=0.45)

        # s3: expand det(E1, E2) = 1
        x0 = 0.45
        L1 = X(r"b_{11}b_{12}\det(V_1, V_1)", "+", r"b_{11}b_{22}\det(V_1, V_2)", "+", size=30, color=INK)
        L2 = X(r"b_{21}b_{12}\det(V_2, V_1)", "+", r"b_{21}b_{22}\det(V_2, V_2)", size=30, color=INK)
        L1.move_to([0, 0.3, 0]).align_to([x0 + 0.55, 0, 0], LEFT)
        L2.next_to(L1, DOWN, buff=0.2).align_to(L1, LEFT)
        lead = X(r"\det(E_1, E_2) =", size=30, color=INK).next_to(L1, UP, buff=0.18).align_to([x0, 0, 0], LEFT)
        self.at("19.36s")
        self.play(FadeIn(lead), FadeIn(L1), FadeIn(L2), run_time=0.6)
        self.play(L1[0].animate.set_color(RED), L2[2].animate.set_color(RED), run_time=0.3)
        self.play(FadeOut(L1[0], shift=0.3 * DOWN), FadeOut(L2[2], shift=0.3 * DOWN), FadeOut(L2[1]), FadeOut(L1[3]),
                  run_time=self.fit(0.45, "22.24s"))
        r1 = X(r"1 =", r"b_{11}b_{22}\det(V_1, V_2)", "+", r"b_{21}b_{12}", r"\det(V_2, V_1)", size=30, color=INK)
        r1.move_to([0, -0.45, 0]).align_to([x0, 0, 0], LEFT)
        self.at("22.24s")
        self.play(FadeOut(lead), ReplacementTransform(L1[2], r1[1]), ReplacementTransform(L1[1], r1[2]),
                  ReplacementTransform(L2[0][0:6], r1[3]), ReplacementTransform(L2[0][6:], r1[4]), FadeIn(r1[0]), run_time=0.6)
        r1b = X(r"1 =", r"b_{11}b_{22}\det(V_1, V_2)", "-", r"b_{21}b_{12}", r"\det(V_1, V_2)", size=30, color=INK)
        r1b.move_to(r1).align_to(r1, LEFT)
        r2 = X(r"1 =", r"(b_{11}b_{22} - b_{21}b_{12})", r"\,\det(V_1, V_2)", size=34, color=INK)
        r2[2].set_color(GOLD)
        r2.move_to(r1).align_to(r1, LEFT)
        self.at("24.00s")
        self.play(ReplacementTransform(r1[4], r1b[4]), ReplacementTransform(r1[2], r1b[2]), run_time=0.5)
        self.play(ReplacementTransform(r1[0], r2[0]), ReplacementTransform(VGroup(r1[1][0:6], r1b[2], r1[3]), r2[1]),
                  ReplacementTransform(VGroup(r1[1][6:], r1b[4]), r2[2]), run_time=self.fit(1.0, "27.04s"))
        ne = X(r"\det(V_1, V_2) \ne 0", size=36, color=GOLD).next_to(r2, DOWN, buff=0.35).align_to(r2, LEFT).shift(0.6 * RIGHT)
        nb = boxed(ne, color=GOLD)
        self.at("27.04s")
        self.play(FadeIn(ne), Create(nb), run_time=0.5)

        # s4: tags under the Three Rules card
        card_ = RulesCard().scale(0.85).move_to([0, 1.0, 0])
        ledgers = [m for m in self.mobjects if m is not self.chrome]
        self.at("s4")
        self.play(*[m.animate.set_opacity(0.15) for m in ledgers], FadeIn(card_), run_time=0.45)
        t1 = card(X(r"\text{dependent} \Rightarrow 0", size=36, color=RED), pad=0.1, color=RED, r=0.1)
        t2 = card(X(r"\text{independent} \Rightarrow\, \ne 0", size=36, color=GOLD), pad=0.1, color=GOLD, r=0.1)
        VGroup(t1, t2).arrange(RIGHT, buff=0.3).next_to(card_, DOWN, buff=0.18)
        self.at("29.76s")
        self.play(FadeIn(t1, shift=0.2 * DOWN), FadeIn(t2, shift=0.2 * DOWN), run_time=0.5)
        t3 = card(X(r"\det = 0 \;\Leftrightarrow\; \text{dependent}", size=40, color=INK), pad=0.1, color=GOLD, r=0.1)
        t3.next_to(card_, DOWN, buff=0.18)
        self.at("31.28s")
        self.play(ReplacementTransform(VGroup(t1, t2), t3), run_time=0.6)
        self.finish()
