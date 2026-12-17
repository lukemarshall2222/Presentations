import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F24(Base):
    """S8.3 Distance to a hyperplane: a tape measure run out along the normal."""

    def construct(self):
        y0 = -1.7
        hp = Line([-6.4, y0, 0], [4.6, y0, 0]).set_stroke(SLATE, 3)
        hpl = T("hyperplane", size=24, color=SLATE).next_to(hp.get_right(), UP, buff=0.12).shift(0.8 * LEFT)
        Up = np.array([-1.6, y0, 0])
        ud = dot(Up, color=BLUE)
        ul = X("U", size=36, color=BLUE).next_to(Up, DOWN, buff=0.15)
        ill = note("side view, illustration").move_to([3.4, -2.6, 0])
        self.add(hp, hpl, ud, ul, ill)
        Na = vec(Up, Up + 1.25 * UP, color=TEAL)
        Nl = X("N", size=36, color=TEAL).next_to(Na.get_end(), RIGHT, buff=0.12)
        self.at("0.32s")
        self.play(GrowArrow(Na), FadeIn(Nl), run_time=0.5)
        Vp = np.array([2.0, 1.55, 0])
        vd = dot(Vp, color=SLATE)
        vl = X("V", size=36, color=INK).next_to(Vp, UR, buff=0.08)
        self.at("1.20s")
        self.play(FadeIn(vd, scale=2), FadeIn(vl), run_time=0.4)

        # s1: the tape
        self.at("3.44s")
        self.play(vd.animate.set_color(INK).scale(1.3), run_time=0.35)
        vu = vec(Up, Vp, color=BLUE)
        vul = X("V - U", size=34, color=BLUE).move_to((Up + Vp) / 2 + np.array([-0.55, 0.4, 0]))
        self.at("6.32s")
        self.play(GrowArrow(vu), FadeIn(vul), run_time=0.5)
        h = Vp[1] - y0
        tx = Up[0] - 0.32
        strip = Rectangle(width=0.24, height=h).set_stroke(TEAL, 1.5).set_fill(TEAL, 0.25).move_to([tx, y0 + h / 2, 0])
        ticks = VGroup(*[Line([tx - 0.12, y0 + k * 0.25, 0], [tx + (0.0 if k % 2 else 0.12), y0 + k * 0.25, 0]).set_stroke(TEAL, 1.5)
                         for k in range(1, int(h / 0.25) + 1)])
        tape = VGroup(strip, ticks)
        lvl = DashedLine(Vp, [tx, Vp[1], 0], dash_length=0.1).set_stroke(DIM, 2)
        self.at("7.20s")
        self.play(GrowFromEdge(tape, DOWN), Create(lvl), run_time=0.75)
        d1 = T("distance", size=28, color=TEAL).move_to([-4.9, 0.85, 0]).align_to([-6.4, 0, 0], LEFT)
        self.at("8.00s")
        self.play(FadeIn(d1), run_time=0.4)

        # s2: length times cosine; a unit normal makes it a dot product
        br = BraceBetweenPoints(Up, Vp, color=SLATE)
        brl = X(r"\|V - U\|", size=34, color=INK).next_to(br.get_tip(), DR, buff=0.02)
        self.at("9.36s")
        self.play(GrowFromCenter(br), FadeIn(brl), FadeOut(vul), run_time=0.5)
        ang = Angle(Line(Up, Vp), Line(Up, Up + UP), radius=0.75, other_angle=False).set_stroke(TEAL, 3)
        thl = X(r"\theta", size=34, color=TEAL).move_to(Up + 0.98 * np.array([math.sin(0.4), math.cos(0.4), 0]))
        d2 = X(r"= \|V - U\|\cos\theta", size=38, color=INK).next_to(d1, DOWN, buff=0.3).align_to(d1, LEFT)
        self.at("11.36s")
        self.play(Create(ang), FadeIn(thl), FadeIn(d2), run_time=0.6)
        one = X(r"\|N\| = 1", size=32, color=TEAL).move_to(Up + np.array([-1.3, -0.45, 0]))
        self.at("13.20s")
        self.play(FadeIn(one), run_time=0.4)
        d3 = X(r"= N \cdot (V - U)", size=38, color=TEAL).next_to(d2, DOWN, buff=0.3).align_to(d1, LEFT)
        self.at("15.04s")
        self.play(FadeIn(d3), run_time=0.45)
        self.finish()
