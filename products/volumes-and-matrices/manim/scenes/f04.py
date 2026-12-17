import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F04(Base):
    """S2.1 Three rules: a test bench beside the card, one test per rule."""

    def construct(self):
        d = X(r"\det", r"(", r"V_1, \dots, V_n", r")", size=56, color=INK)
        d[0].set_color(GOLD); d[2].set_color(BLUE)
        d.move_to([-3.2, 2.2, 0])
        self.at("3.20s")
        self.play(Write(d), run_time=0.8)
        word = T("the determinant", size=28, color=GOLD).next_to(d, DOWN, buff=0.25)
        card_ = RulesCard(numbered=False, width=5.0).move_to([3.5, 1.7, 0])
        for ln in card_.lines:
            ln.set_opacity(0)
        self.at("6.44s")
        self.play(FadeIn(word), FadeIn(card_.box), FadeIn(card_.head), run_time=0.6)

        # the test bench
        bench = RoundedRectangle(corner_radius=0.16, width=9.8, height=2.9).set_stroke(SLATE, 1.6).set_fill(GRID, 0.6)
        bench.move_to([-1.4, -1.75, 0])
        bt = T("test bench", size=20, color=SLATE).next_to(bench.get_corner(UL), DR, buff=0.12)
        tn = n3 = note("n = 3", size=20).next_to(bench.get_corner(UR), DL, buff=0.12)

        def write_rule(i):
            ln = card_.lines[i]
            ln[1].set_opacity(1)
            ln[0].set_opacity(0)
            return FadeIn(ln[1], shift=0.1 * RIGHT)

        # s1: rule (i) - the c walks out of its slot
        self.at("8.24s")
        l1 = X(r"\det(", r"c", r"U + U'", r",\ ", r"V", r",\ ", r"W", r")", size=42, color=INK)
        l1[1].set_color(AMBER)
        for i in (2, 4, 6):
            l1[i].set_color(BLUE)
        l1.move_to(bench.get_center() + 0.6 * UP)
        card_.lines[0][1].set_opacity(0)
        self.play(write_rule(0), FadeIn(bench), FadeIn(bt), FadeIn(tn), FadeIn(l1), run_time=0.6)
        l2 = X(r"=", r"c", r"\,\det(U,\ ", r"V", r",\ ", r"W", r") + \det(U',\ ", r"V", r",\ ", r"W", r")", size=42, color=INK)
        l2[1].set_color(AMBER)
        for i in (3, 5, 7, 9):
            l2[i].set_color(BLUE)
        l2.next_to(l1, DOWN, buff=0.35).align_to(l1, LEFT).shift(0.3 * LEFT)
        self.at("8.96s")
        self.play(TransformFromCopy(l1[1], l2[1], path_arc=-0.8), FadeIn(l2[0]), run_time=0.5)
        self.play(FadeIn(l2[2:]), run_time=self.fit(0.5, "10.08s"))
        hf = note("held fixed", size=22, color=SLATE).next_to(l1, RIGHT, buff=0.3)
        self.at("10.08s")
        self.play(*[m.animate.set_color(SLATE) for m in (l1[4], l1[6], l2[3], l2[5], l2[7], l2[9])], FadeIn(hf), run_time=0.5)

        # s2: rule (ii) - two equal vectors give 0
        card_.lines[1][1].set_opacity(0)
        t2 = X(r"\det(\dots,\ ", r"V", r",\ \dots,\ ", r"V", r",\ \dots)", size=48, color=INK)
        t2[1].set_color(BLUE); t2[3].set_color(BLUE)
        t2.move_to(bench.get_center() + 0.1 * UP + 0.5 * LEFT)
        self.at("12.24s")
        self.play(write_rule(1), FadeOut(VGroup(l1, l2, hf)), FadeIn(t2), run_time=0.6)
        self.at("13.12s")
        self.play(t2[1].animate.set_color(RED), t2[3].animate.set_color(RED), run_time=0.4)
        z = X("= 0", size=48, color=RED).next_to(t2, RIGHT, buff=0.2)
        self.at("14.16s")
        self.play(FadeIn(z), run_time=0.4)

        # s3: rule (iii) - the diagonal of 1s
        card_.lines[2][1].set_opacity(0)
        Id = Matrix([[1, 0, 0], [0, 1, 0], [0, 0, 1]], element_to_mobject=lambda v: N(v, size=30, color=DIM), v_buff=0.55, h_buff=0.75)
        Id.get_brackets().set_color(SLATE)
        Id.move_to(bench.get_center() + 2.2 * LEFT)
        cl = VGroup(*[X(f"E_{j + 1}", size=30, color=BLUE).next_to(Id.get_columns()[j], UP, buff=0.12) for j in range(3)])
        cl.shift(0.0 * UP)
        dl = X(r"\det(E_1, E_2, E_3) = 1", size=44, color=INK).next_to(Id, RIGHT, buff=0.6)
        dl[0][0:3].set_color(GOLD)
        self.at("15.84s")
        self.play(write_rule(2), FadeOut(VGroup(t2, z)), FadeIn(Id), FadeIn(cl), run_time=0.6)
        diag = [Id.get_entries()[k] for k in (0, 4, 8)]
        self.at("16.56s")
        self.play(LaggedStart(*[e.animate.set_color(GOLD).scale(1.15) for e in diag], lag_ratio=0.45), FadeIn(dl), run_time=0.9)
        self.at("17.96s")
        self.play(*[card_.lines[i][0].animate.set_opacity(1) for i in range(3)], run_time=0.5)
        self.at("19.96s")
        self.play(FadeOut(VGroup(Id, cl, dl, bench, bt, tn)), run_time=0.5)
        self.finish()
