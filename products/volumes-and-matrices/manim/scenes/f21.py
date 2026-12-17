import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F21(Base):
    """S7.2 Inverses, and three questions with one answer: a machine undone by its mirror twin."""

    def construct(self):
        M = Machine("M", w=2.6, h=1.5).move_to([-3.4, 1.85, 0])
        Mi = Machine("M^{-1}", w=2.6, h=1.5, mirror=True).move_to([-3.4, -0.25, 0])
        Vin = X("V", size=40, color=BLUE).next_to(M.slot, LEFT, buff=0.3)
        self.at("2.00s")
        self.play(FadeIn(M), FadeIn(Vin, shift=0.3 * RIGHT), run_time=0.4)
        mv = X("MV", size=40, color=BLUE).next_to(M.chute, RIGHT, buff=0.2)
        self.play(Vin.animate.move_to(M.slot_pt()).set_opacity(0), run_time=0.35)
        self.play(FadeIn(mv, shift=0.3 * RIGHT), run_time=self.fit(0.35, "3.84s"))
        self.at("3.84s")
        self.play(FadeIn(Mi, shift=0.6 * LEFT), run_time=0.35)
        self.play(mv.animate.next_to(Mi.slot, RIGHT, buff=0.25), run_time=0.3)
        self.play(mv.animate.move_to(Mi.slot_pt()).set_opacity(0), run_time=0.25)
        vout = X("V", size=40, color=BLUE).next_to(Mi.chute, LEFT, buff=0.2)
        self.play(FadeIn(vout, shift=0.3 * LEFT), run_time=self.fit(0.3, "5.04s"))
        lin = card(T("linear", size=22, color=LILAC), pad=0.07, color=LILAC, r=0.08).next_to(Mi, DOWN, buff=0.12)
        self.at("5.04s")
        self.play(FadeIn(lin), run_time=0.4)
        In = RoundedRectangle(corner_radius=0.28, width=2.6, height=1.5).set_stroke(SLATE, 3).set_fill(SLATE, 0.1).move_to([-3.4, 0.8, 0])
        inl = X("I_n", size=48, color=INK).move_to(In)
        self.at("6.64s")
        self.play(M.animate.move_to(In).set_opacity(0), Mi.animate.move_to(In).set_opacity(0), FadeOut(VGroup(lin, vout)),
                  FadeIn(In), FadeIn(inl), run_time=0.7)
        eq = X(r"MM^{-1} = I_n = M^{-1}M", size=42, color=INK).next_to(In, DOWN, buff=0.4)
        self.at("8.00s")
        self.play(Write(eq), run_time=0.8)

        # s1: two facts about determinants
        head = T("two facts", size=26, color=GOLD, weight=BOLD)
        f1 = X(r"\det(AB) = \det A\,\det B", size=38, color=INK)
        f2 = X(r"\det(M^{-1}) = 1/\det M", size=38, color=INK)
        sn = note("stated, not proved here", size=22)
        body = VGroup(head, f1, f2, sn).arrange(DOWN, buff=0.22, aligned_edge=LEFT)
        box = RoundedRectangle(corner_radius=0.16, width=body.width + 0.7, height=body.height + 0.55).set_stroke(GOLD, 2).set_fill(GRID, 1)
        box.move_to([3.3, 1.2, 0])
        body.move_to(box)
        self.at("s1")
        self.play(FadeIn(box), FadeIn(head), run_time=0.45)
        for key, m in (("12.80s", f1), ("16.72s", f2), ("18.56s", sn)):
            self.at(key)
            self.play(FadeIn(m), run_time=0.45)
        qs = [("Can you undo it?", LILAC), ("Are its columns independent?", BLUE), ("Is det M ≠ 0?", GOLD)]
        cards = VGroup(*[RoundedRectangle(corner_radius=0.14, width=3.55, height=1.05).set_stroke(SLATE, 2).set_fill(GRID, 1) for _ in qs])
        cards.arrange(RIGHT, buff=0.75).move_to([0, -2.45, 0])
        iffs = VGroup(*[X(r"\Leftrightarrow", size=44, color=DIM).move_to((cards[k].get_right() + cards[k + 1].get_left()) / 2)
                        for k in range(2)])
        self.at("21.64s")
        self.play(FadeIn(cards), FadeIn(iffs), run_time=0.6)
        for (txt, col), c, key in zip(qs, cards, ("24.32s", "25.76s", "27.84s")):
            if "det" in txt:
                t = mixed("Is ", r"$\det M \ne 0$", "?", size=24, color=col)
            elif "columns" in txt:
                t = VGroup(T("Are its columns", size=24, color=col), T("independent?", size=24, color=col)).arrange(DOWN, buff=0.08)
            else:
                t = T(txt, size=24, color=col)
            t.move_to(c)
            self.at(key)
            self.play(FadeIn(t), c.animate.set_stroke(col, 2.5), run_time=0.4)
        self.at("28.64s")
        self.play(iffs.animate.set_color(GOLD), run_time=0.4)
        self.finish()
