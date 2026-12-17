import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F23(Base):
    """S12.1 Q: four products. Four empty answer slots, opened as they are named."""

    def construct(self):
        card = qcard("Four products")
        self.play(slide_in(card), run_time=0.6)
        X_ = X(r"X = \begin{bmatrix}1\\3\end{bmatrix}", size=42, color=INK)
        Y_ = X(r"Y = \begin{bmatrix}-3\\1\end{bmatrix}", size=42, color=INK)
        VGroup(X_, Y_).arrange(RIGHT, buff=0.7).move_to([-3.9, 0.7, 0])
        self.at("2.16s")
        self.play(FadeIn(X_), FadeIn(Y_), run_time=0.6)
        A_ = X(r"A = \begin{bmatrix}0&1\\-1&0\end{bmatrix}", size=42, color=INK)
        B_ = X(r"B = \begin{bmatrix}b_{11}&b_{12}\\b_{21}&b_{22}\end{bmatrix}", size=42, color=INK)
        VGroup(A_, B_).arrange(RIGHT, buff=0.6).move_to([-3.2, -1.35, 0])
        self.at("3.28s")
        self.play(FadeIn(A_), FadeIn(B_), run_time=0.6)
        names = [("(a)", "AX", "5.36s"), ("(b)", r"X\cdot Y", "6.40s"), ("(c)", r"Y\cdot(AX)", "7.84s"),
                 ("(d)", r"E_i\cdot BE_j", "10.24s")]
        for k, (lab, tex, w) in enumerate(names):
            y = 1.3 - k * 1.05
            l = T(lab, size=26, color=SLATE).move_to([1.3, y, 0])
            m = X(tex, "=", size=40, color=INK).next_to(l, RIGHT, buff=0.25)
            slot = DashedVMobject(RoundedRectangle(corner_radius=0.1, width=1.6, height=0.7), num_dashes=24).set_stroke(GREEN, 2)
            slot.next_to(m, RIGHT, buff=0.2)
            qm = T("?", size=30, color=DIM).move_to(slot)
            self.at(w)
            self.play(FadeIn(VGroup(l, m)), Create(slot), FadeIn(qm), run_time=0.5)
        self.pause_beat("s1")
        self.finish()
