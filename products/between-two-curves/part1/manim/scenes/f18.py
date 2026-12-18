"""F18 · Some pairs can't be compared (S4.4). Device: a horizontal strip for the exponent 1 + sin n, 0 at the bottom
and 2 at the top, a dashed line at 1, and one dot per n that never settles (first use; recalled in S5.2 and S6.1)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# the two instances on screen, checked
E11, E33 = 1 + math.sin(11), 1 + math.sin(33)
assert f"{E11:.5f}" == "0.00001" and abs(11 ** E11 - 1) < 1e-4 and 11 ** E11 < 11
assert f"{E33:.4f}" == "1.9999" and round(33 ** E33) == 1089 and 33 ** E33 > 33
# it keeps doing that: exponents near 0 and near 2 recur all the way out
assert any(1 + math.sin(n) < 0.01 for n in range(61, 201)) and any(1 + math.sin(n) > 1.99 for n in range(61, 201))
assert min(1 + math.sin(n) for n in range(1, 201)) > 0 and max(1 + math.sin(n) for n in range(1, 201)) < 2

STRIP_C = np.array([-0.6, -0.72, 0])


class F18(Base):
    def construct(self):
        # trichotomy for numbers
        tri = X(r"a < b,\quad a = b,\quad a > b", color=PAPER, size=40).move_to([-3.2, 2.6, 0])
        self.at("w:numbers")
        self.play(Write(tri), run_time=0.9)
        one = T("exactly one holds", size=24, color=PAPER).next_to(tri, RIGHT, buff=0.5)
        self.at("w:compare")
        self.play(FadeIn(one, shift=0.1 * LEFT), run_time=0.5)

        # s1 · not for functions: n against n^(1 + sin n)
        no = cross().next_to(one, RIGHT, buff=0.4)
        fn_t = T("functions", size=24, color=RED).next_to(no, RIGHT, buff=0.15)
        self.at("w:functions")
        self.play(Create(no), FadeIn(fn_t), run_time=0.5)
        pair = X(r"n", r"\quad\text{and}\quad", r"n^{1 + \sin n}", size=46)
        pair[0].set_color(BLUE)
        pair[1].set_color(DIM)
        pair[2].set_color(BLUE)
        pair.move_to([0, 1.6, 0]).align_to(tri, LEFT)
        self.at("w:compare#2")
        self.play(Write(pair[0]), run_time=0.4)
        self.at("w:power")
        self.play(FadeIn(pair[1]), Write(pair[2]), run_time=0.9)

        # s2 · the device: the exponent strip; dots for n = 1 .. 60 scatter and never settle
        st = ExponentStrip(n_max=60, w=10.0, h=2.2)
        st.shift(STRIP_C - st.frame.get_center())
        self.at("s2")
        self.play(FadeIn(st), Indicate(pair[2][0][1:], color=TEAL, scale_factor=1.15), run_time=0.8)
        self.at("w:swings")
        self.play(st.drop_dots(range(1, 61), run_time=1.5))

        # s3 · n = 11: the exponent is almost 0, so the function is about 1, far below n
        d11 = st.dot_of[11]
        a11 = VGroup(X(r"1 + \sin 11 \approx 0.00001", color=TEAL, size=34),
                     X(r"11^{0.00001} \approx 1 < 11", color=INK, size=34)).arrange(DOWN, aligned_edge=LEFT, buff=0.16)
        a11.move_to([-5.9, -2.62, 0], aligned_edge=LEFT)
        lead11 = Line(d11.get_center(), a11[0].get_top() + 0.08 * UP + 0.6 * RIGHT).set_stroke(AMBER, 1.6)
        self.at("w:eleven")
        self.play(d11.animate.set_color(AMBER).scale(1.7), Create(lead11), FadeIn(a11[0]), run_time=0.7)
        self.at("w:about")
        self.play(FadeIn(a11[1], shift=0.1 * UP), run_time=0.6)

        # s4 · n = 33: almost 2, so the function is about 1089, far above n
        d33 = st.dot_of[33]
        a33 = VGroup(X(r"1 + \sin 33 \approx 1.9999", color=TEAL, size=34),
                     X(r"33^{1.9999} \approx 1089 > 33", color=INK, size=34)).arrange(DOWN, aligned_edge=LEFT, buff=0.16)
        a33.move_to([1.3, 1.25, 0], aligned_edge=LEFT)
        lead33 = Line(d33.get_center(), a33.get_corner(DL) + 0.08 * DOWN + 0.1 * LEFT).set_stroke(AMBER, 1.6)
        self.at("w:thirty-three")
        self.play(d33.animate.set_color(AMBER).scale(1.7), Create(lead33), FadeIn(a33[0]), run_time=0.7)
        self.at("w:about")
        self.play(FadeIn(a33[1], shift=0.1 * UP), run_time=0.6)

        # s5 · it keeps doing that: the strip compresses and n = 61 .. 200 fill in; neither O nor Omega
        self.at("w:keeps")
        rt = self.fit(2.2, "w:O")
        self.play(Succession(AnimationGroup(FadeOut(lead11), FadeOut(lead33), st.rescale(200, r=0.04),
                                            run_time=0.4 * rt),
                             st.drop_dots(range(61, 201), run_time=0.6 * rt)), run_time=rt)
        oo = X("O", color=AMBER, size=44)
        om = X(r"\Omega", color=AMBER, size=44)
        xo, xw = cross(), cross()
        verdict = VGroup(oo, xo, om, xw).arrange(RIGHT, buff=0.3)
        verdict[2].shift(0.35 * RIGHT)
        verdict[3].shift(0.35 * RIGHT)
        verdict.move_to([3.6, -2.5, 0])
        self.at("w:O")
        self.play(FadeIn(oo), Create(xo), run_time=0.5)
        self.at("w:omega")
        self.play(FadeIn(om), Create(xw), run_time=0.5)
        self.finish()
