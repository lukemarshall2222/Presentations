import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F03(Base):
    """S2.1 Q: the 2 x 2 determinant is bilinear. A column that splits in two on the card."""

    def construct(self):
        card = qcard("The 2 × 2 determinant is bilinear")
        self.play(slide_in(card), run_time=0.6)
        x0 = -6.0
        intro = mixed(r"$U, V, W$", " in ", r"$\mathbb{R}^2$", ", ", r"$c$", " a number. Show:", size=26, color=PAPER)
        intro.move_to([x0 + intro.width / 2, 1.45, 0])
        form = X(r"\det[U\ V] = u_1v_2 - u_2v_1", size=40, color=DIM)
        form.move_to([x0 + form.width / 2, -2.3, 0])
        self.at("2.76s")
        self.play(FadeIn(intro), FadeIn(form), run_time=0.6)
        la = T("(a)", size=28, color=SLATE)
        a1 = X(r"\det[", r"U+W", r",\ V] = ", r"\det[", "U", r"\ V]", "+", r"\det[", "W", r"\ V]", size=44, color=INK)
        a2 = X(r"\det[U,\ V+W] = \det[U\ V] + \det[U\ W]", size=44, color=INK)
        for m in (a1[1], a1[4]):
            m.set_color(BLUE)
        a1[1][2].set_color(BLUE2); a1[8].set_color(BLUE2)
        a1.move_to([x0 + 0.75 + a1.width / 2, 0.65, 0])
        a2.move_to([x0 + 0.75 + a2.width / 2, -0.15, 0])
        la.next_to(a1, LEFT, buff=0.25)
        self.at("3.76s")
        self.play(FadeIn(la), Write(a1), Write(a2), run_time=1.3)
        # the U + W column comes apart and drifts under the two determinants, and back
        uc, wc = a1[1][0].copy(), a1[1][2].copy()
        self.add(uc, wc)
        self.at("5.84s")
        self.play(uc.animate(rate_func=there_and_back).move_to(a1[4].get_center() + 0.55 * DOWN),
                  wc.animate(rate_func=there_and_back).move_to(a1[8].get_center() + 0.55 * DOWN), run_time=1.0)
        self.remove(uc, wc)
        lb = T("(b)", size=28, color=SLATE)
        b = X(r"\det[", "c", r"U,\ V] = ", "c", r"\,\det[U\ V] = \det[U,\ ", "c", r"V]", size=44, color=INK)
        for i in (1, 3, 5):
            b[i].set_color(AMBER)
        b.move_to([x0 + 0.75 + b.width / 2, -1.2, 0])
        lb.next_to(b, LEFT, buff=0.25)
        self.at("7.28s")
        self.play(FadeIn(lb), Write(b), run_time=1.1)
        self.pause_beat("s1")
        self.finish()
