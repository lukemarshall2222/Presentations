import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F19(Base):
    """S10.1 Q: every polynomial has a root. The plan as seven stepping stones (born here). Pause beat 7."""

    def construct(self):
        l1 = T("Prove that every polynomial with complex coefficients has a root:", size=24, color=INK)
        l2 = X(r"p(z) = p_0 + p_1z + \dots + p_nz^n,\qquad n > 0,\ \ p_n \ne 0", size=38, color=INK)
        l2n = T("complex coefficients", size=20, color=DIM, slant=ITALIC)
        l3 = mixed("some ", "$z$", " has ", "$p(z) = 0$", size=24, color=INK)
        tag = card(T("Fundamental Theorem of Algebra", size=18, color=INK), pad=0.1, color=AMBER, r=0.1)
        body = VGroup(l1, VGroup(l2, l2n).arrange(RIGHT, buff=0.35), VGroup(l3, tag).arrange(RIGHT, buff=0.4)).arrange(DOWN, buff=0.3, aligned_edge=LEFT)
        card_ = qcard(body.copy())
        card_.move_to([QX + card_.width / 2, 1.05, 0])
        body.move_to(card_.body)
        self.at("0.00s")
        self.play(FadeIn(card_.box, shift=0.6 * RIGHT), FadeIn(l1, shift=0.6 * RIGHT), run_time=0.6)
        self.at("2.88s")
        self.play(Write(l2), run_time=self.fit(1.2, "4.40s"))
        self.at("4.40s")
        self.play(FadeIn(l2n), run_time=0.4)
        self.at("5.60s")
        self.play(FadeIn(l3), FadeIn(tag), run_time=0.6)

        st = Stones()
        self.at("7.04s")
        self.play(LaggedStart(*[FadeIn(s, shift=0.2 * UP) for s in st], lag_ratio=0.1), run_time=self.fit(1.0, "9.24s"))
        keys = ["9.24s", "10.24s", "11.32s", "12.16s", "13.60s", "14.96s", "16.72s"]
        for i, k in enumerate(keys):
            self.at(k)
            anims = [FadeIn(st.names[i], scale=0.8)]
            if i == 6:
                anims.append(st[i][0].animate.set_stroke(RED, 3))
            self.play(*anims, run_time=0.4)
        ring = self.ring()
        self.at("s1")
        self.play(FadeIn(ring), run_time=0.4)
        self.at("19.52s")
        self.play(st[3][0].animate.set_stroke(AMBER, 3.5), st.names[3].animate.set_color(AMBER), run_time=0.5)
        self.at("21.44s")
        self.play(st[6][0].animate.set_stroke(AMBER, 3.5), st.names[6].animate.set_color(AMBER), run_time=0.5)
        self.countdown()
        self.finish()
