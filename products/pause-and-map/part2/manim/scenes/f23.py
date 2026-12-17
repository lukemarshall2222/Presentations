import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc

O = np.array([2.55, -0.95, 0])


def pin(p):
    head = Circle(radius=0.09).set_stroke(INK, 1.5).set_fill(RED, 1).move_to(p + np.array([-0.05, 0.34, 0]))
    shaft = Line(p + np.array([-0.05, 0.34, 0]), p + np.array([0.0, -0.08, 0])).set_stroke(PAPER, 2.5)
    return VGroup(shaft, head)


def follow(lab, arrow, d=0.32):
    lab.add_updater(lambda m: m.move_to(arrow.get_end() + d * normalize(arrow.get_end() - O)))
    return lab


class F23(Base):
    """S12.1 Q: dot products are continuous. The device: a pinned arrow and two loose ones."""

    def construct(self):
        cd = qc.q9()
        self.at(0)
        self.play(FadeIn(cd, shift=0.6 * RIGHT), run_time=0.6)
        self.at("1.92s")
        self.play(self.dock.glow(3, run_time=0.9))

        ax = VGroup(Line(O + 1.0 * LEFT, O + 3.9 * RIGHT), Line(O + 0.5 * DOWN, O + 3.2 * UP)).set_stroke(AXIS, 2)
        ex = note("n = 2 shown, for example", size=19).move_to([4.6, 2.45, 0])
        Cv = Arrow(O, O + np.array([2.9, 1.2, 0]), buff=0, color=AMBER, stroke_width=6, tip_length=0.24)
        Xv = Arrow(O, O + np.array([0.9, 2.6, 0]), buff=0, color=BLUE, stroke_width=6, tip_length=0.24)
        cl = follow(X("C", color=AMBER, size=34), Cv)
        xl = follow(X("X", color=BLUE, size=34), Xv)
        pn = pin(Cv.get_end())
        self.add(ax, ex)
        self.at("4.48s")
        self.play(GrowArrow(Cv), FadeIn(cl), FadeIn(pn, shift=0.2 * DOWN), FadeIn(ax), FadeIn(ex), run_time=0.6)
        self.add(Xv, xl)
        self.at("5.52s")
        self.play(GrowArrow(Xv), run_time=0.3)
        self.play(Rotate(Xv, 0.55, about_point=O, rate_func=there_and_back), run_time=1.3)
        self.play(Rotate(Xv, -0.4, about_point=O, rate_func=there_and_back), run_time=1.0)

        # the pin pulls out: both arrows move, relabelled X and Y
        cl2 = X("X", color=AMBER, size=34).move_to(cl)
        xl2 = X("Y", color=BLUE, size=34).move_to(xl)
        self.at("9.04s")
        cl.clear_updaters(); xl.clear_updaters()
        self.play(FadeOut(pn, shift=0.6 * UP), ReplacementTransform(cl, cl2), ReplacementTransform(xl, xl2), run_time=0.4)
        follow(cl2, Cv); follow(xl2, Xv)
        self.at("9.44s")
        self.play(Rotate(Cv, -0.3, about_point=O, rate_func=there_and_back),
                  Rotate(Xv, 0.3, about_point=O, rate_func=there_and_back), run_time=1.4)
        cl2.clear_updaters(); xl2.clear_updaters()

        ring = self.ring()
        self.at("s1")
        self.play(FadeIn(ring), run_time=0.3)
        self.countdown()
        self.finish()
