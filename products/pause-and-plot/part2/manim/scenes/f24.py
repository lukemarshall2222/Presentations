import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F24(Base):
    """S13.1 Toolkit: length and angle in R^n. Each row arrives with a small teal instrument at its left."""

    def construct(self):
        old = toolkit2().dock()
        self.add(old)
        tk = toolkit3()
        r, ins = tk.rows, tk.instruments
        self.at("0.08s")
        self.play(FadeOut(old, shift=RIGHT), FadeIn(tk.box), FadeIn(tk.glows), Write(tk.title), run_time=0.7)
        # a tape measure unrolls beside the title
        case = RoundedRectangle(corner_radius=0.08, width=0.42, height=0.42).set_stroke(TEAL, 3)
        case.next_to(tk.title, RIGHT, buff=0.45)
        tape = Line(case.get_right(), case.get_right() + 1.6 * RIGHT).set_stroke(TEAL, 4)
        ticks = VGroup(*[Line(UP * 0.1, ORIGIN).set_stroke(TEAL, 2).move_to(case.get_right() + (0.2 + 0.2 * k) * RIGHT + 0.08 * UP)
                         for k in range(7)])
        big = VGroup(case, tape, ticks)
        self.at("0.80s")
        self.play(FadeIn(case), Create(tape), LaggedStart(*[Create(t) for t in ticks], lag_ratio=0.1), run_time=0.9)

        # s1: length and dot product
        self.at("s1")
        self.play(FadeIn(r[0].lab), Write(r[0].body[0]), ReplacementTransform(big, ins[0]), run_time=0.55)
        self.at("3.52s")
        self.play(Write(r[0].body[1]), run_time=0.8)
        dots = VGroup(r[0].body[0][0][9:14], r[0].body[1][0][8:13])
        self.at("5.84s")
        self.play(Indicate(dots, color=TEAL, scale_factor=1.3), run_time=0.9)

        # s2: orthogonal
        self.at("9.12s")
        self.play(FadeIn(r[1].lab), Write(r[1].body[0]), Create(ins[1]), run_time=0.6)
        self.at("10.16s")
        self.play(FadeIn(r[1].body[1], shift=0.1 * RIGHT), run_time=0.6)

        # s3: Cauchy-Schwarz
        self.at("s3")
        self.play(FadeIn(r[2].lab), Write(r[2].body), FadeIn(ins[2][:3]), run_time=0.7)
        dotm = ins[2][3]
        self.play(FadeIn(dotm), run_time=0.2)
        self.play(dotm.animate.shift(0.12 * LEFT), run_time=0.5, rate_func=there_and_back)

        # s4: triangle
        self.at("17.84s")
        self.play(FadeIn(r[3].lab), Write(r[3].body[0]), run_time=0.7)
        self.at("19.44s")
        self.play(Create(ins[3][0]), run_time=0.3)
        self.play(Create(ins[3][1]), run_time=0.5)
        self.at("22.88s")
        self.play(Write(r[3].body[1]), run_time=0.7)

        # s5: angle
        self.at("24.80s")
        self.play(FadeIn(r[4].lab), Write(r[4].body[0]), Create(ins[4]), run_time=0.8)
        self.play(FadeIn(r[4].body[1]), run_time=0.4)

        # s6: dock
        self.remove(*r, tk.box, tk.glows, tk.title, ins)
        self.add(tk)
        self.at("27.52s")
        self.play(FadeTransform(tk, tk.dock_target()), run_time=self.fit(0.7, 28.24 + 0.04))
        self.finish()
