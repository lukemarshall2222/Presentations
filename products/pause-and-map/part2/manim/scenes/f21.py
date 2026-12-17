import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc


class F21(Base):
    """S11.1 Q: one delta for every point. The device: the matrix fills in entry by entry as it is read."""

    def construct(self):
        cd = qc.q8()
        p = cd.parts
        ents = p["m"].get_entries()
        hidden = [*ents, p["x"], p["a"], p["b"], p["c"]]
        for m in hidden:
            m.set_opacity(0)
        self.at(0)
        self.play(FadeIn(cd, shift=0.6 * RIGHT), run_time=0.6)

        for key, i in (("2.88s", 0), ("4.16s", 1), ("4.40s", 2), ("5.12s", 3)):
            self.at(key)
            ents[i].set_opacity(1)
            self.play(Write(ents[i]), run_time=0.22)
        self.at("6.48s")
        p["x"].set_opacity(1)
        self.play(FadeIn(p["x"], shift=0.1 * LEFT), run_time=0.4)
        p["a"][1].set_color(AMBER)
        self.at("7.44s")
        p["a"].set_opacity(1)
        self.play(FadeIn(p["a"], shift=0.1 * RIGHT), run_time=0.5)

        c = np.array([3.6, 0.45, 0])
        u = 0.75
        ax = VGroup(Line(c + 2.3 * LEFT, c + 2.3 * RIGHT), Line(c + 1.95 * DOWN, c + 2.1 * UP)).set_stroke(AXIS, 2)
        uc = Circle(radius=u).move_to(c).set_stroke(BLUE, 3).set_fill(BLUE, 0.15)
        dc = DashedVMobject(Circle(radius=1.85).move_to(c), num_dashes=48).set_stroke(TEAL, 2.5)
        rl = Line(c, c + 1.85 * np.array([math.cos(0.6), math.sin(0.6), 0])).set_stroke(TEAL, 2)
        q = T("?", size=26, color=TEAL).next_to(rl.get_center(), UL, buff=0.06)
        ul = note("unit circle", size=19, color=BLUE).next_to(c + 0.53 * DL, DL, buff=0.05)
        self.at("10.00s")
        self.play(FadeIn(ax), Create(uc), FadeIn(ul), Create(dc), FadeIn(rl), FadeIn(q), run_time=0.8)
        p["b"][1].set_color(AMBER)
        self.at("11.32s")
        p["b"].set_opacity(1)
        self.play(FadeIn(p["b"], shift=0.1 * RIGHT), run_time=0.5)
        self.at("14.52s")
        p["c"].set_opacity(1)
        self.play(FadeIn(p["c"], shift=0.1 * RIGHT), run_time=0.5)

        ring = self.ring()
        self.at("s1")
        self.play(FadeIn(ring), run_time=0.3)
        self.countdown()
        self.finish()
