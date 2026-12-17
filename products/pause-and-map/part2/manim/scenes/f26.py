import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc

C = np.array([3.45, 0.5, 0])
U = 0.5                          # one unit of length in scene units
RINGS = ((4, r"\tfrac14"), (3, r"\tfrac13"), (2, r"\tfrac12"), (1, "1"), (0.5, "2"), (0.25, "4"))
VALS = {4: 0.25, 3: 1 / 3, 2: 0.5, 1: 1, 0.5: 2, 0.25: 4}
assert all(abs(1 / r - v) < 1e-12 for r, v in VALS.items())


class F26(Base):
    """S13.1 Q: 1/||X|| away from the origin. The device: the level rings of 1/||X|| crowding toward the origin, and the crowded part ruled out."""

    def construct(self):
        cd = qc.q10()
        idn = cd.parts["idn"]
        idn.set_opacity(0)
        self.at(0)
        self.play(FadeIn(cd, shift=0.6 * RIGHT), run_time=0.6)

        fill = Circle(radius=4.3 * U).move_to(C).set_stroke(width=0).set_fill(BLUE, 0.1)
        ax = VGroup(Line(C + 4.5 * U * LEFT, C + 4.5 * U * RIGHT), Line(C + 4.5 * U * DOWN, C + 4.5 * U * UP)).set_stroke(AXIS, 1.6)
        n2 = note("n = 2 shown", size=19).move_to(C + np.array([-1.55, 2.05, 0]))
        self.add(ax)
        self.at("2.48s")
        self.play(FadeIn(fill), FadeIn(ax), FadeIn(n2), run_time=0.5)

        rings, labs = VGroup(), VGroup()
        for r, v in RINGS:
            rings.add(Circle(radius=r * U).move_to(C).set_stroke(AMBER, 2.2))
            if r >= 2:
                labs.add(X(v, color=AMBER, size=32).move_to(C + r * U * np.array([math.cos(1.05), math.sin(1.05), 0])))
        for l in labs:
            l.add_background_rectangle(color=BG, opacity=0.8, buff=0.03)
            l.set_z_index(5)
        inner_l = VGroup(note("values inside:", size=19, color=AMBER), N("1, 2, 4", size=20, color=AMBER)).arrange(DOWN, buff=0.05)
        inner_l.move_to(C + np.array([-2.6, -1.5, 0]))
        self.at("3.92s")
        self.play(LaggedStart(*[Create(c) for c in rings], lag_ratio=0.15), FadeIn(labs), FadeIn(inner_l), run_time=1.2)

        # the inner disk is ruled out; the rim r = 2 is kept
        grey = Circle(radius=2 * U).move_to(C).set_stroke(width=0).set_fill(GRID, 0.9)
        ex = note("excluded", size=20, color=RED).move_to(C + np.array([0, -0.32, 0]))
        self.at("5.44s")
        self.add(grey, *rings[3:])
        self.play(FadeIn(grey), *[c.animate.set_stroke(RED, 1.6, opacity=0.5) for c in rings[3:]],
                  inner_l.animate.set_color(RED).set_opacity(0.6), FadeIn(ex), run_time=0.6)
        rim = Circle(radius=2 * U).move_to(C).set_stroke(TEAL, 4)
        rl = VGroup(X(r"\|X\| = 2", color=TEAL, size=28), note("included", size=19, color=TEAL)).arrange(DOWN, buff=0.04)
        rl.move_to(C + np.array([2.6, -1.45, 0]))
        lead = Line(C + 2 * U * np.array([math.cos(-0.75), math.sin(-0.75), 0]), rl.get_left() + 0.08 * LEFT).set_stroke(TEAL, 1.5)
        rl.add(lead)
        self.at("7.04s")
        self.play(Create(rim), FadeIn(rl), run_time=0.6)
        self.at("8.56s")
        idn.set_opacity(1)
        idn[2].set_color(AMBER)
        self.play(Write(idn), run_time=1.0)

        ring = self.ring()
        self.at("s1")
        self.play(FadeIn(ring), run_time=0.3)
        self.countdown()
        self.finish()
