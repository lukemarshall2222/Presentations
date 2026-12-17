import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F35(Base):
    """S11.2 Close: the title, and the fan of approach recalled from S0.2."""

    def construct(self):
        title = T("Close Enough", size=72, color=INK, weight=BOLD).move_to([0, 1.85, 0])
        self.at(0.0)
        self.play(Write(title), run_time=1.1)
        c = np.array([0, -0.45, 0])
        fan = VGroup()
        for k in range(24):
            t = TAU * k / 24
            u = np.array([math.cos(t), math.sin(t), 0])
            fan.add(vec(c + 1.5 * u, c + 0.2 * u, color=BLUE, width=3.5, tip=0.16))
        ring = Circle(radius=0.17).move_to(c).set_stroke(AMBER, 3.5)
        pt = dot(c, INK, 0.06)
        self.at("1.44s")
        self.play(LaggedStart(*[GrowArrow(a) for a in fan], lag_ratio=0.05), run_time=1.3)
        self.play(Create(ring), FadeIn(pt), run_time=0.35)
        sub = T("continuity in several variables", size=34, color=DIM).move_to([0, -2.5, 0])
        self.at("3.80s")
        self.play(FadeIn(sub, shift=0.1 * UP), run_time=0.7)
        self.finish()
