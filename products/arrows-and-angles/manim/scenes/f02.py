import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F02(Base):
    """S0.2 An angle you can't draw: a protractor that finds nothing to sit on;
    a fourth axis with no room."""

    def construct(self):
        assert 1 * 1 + 1 * 1 + 1 * -1 + 1 * -1 == 0
        pair = Pair4(size=34).scale(1.15).move_to([-2.3, 0.2, 0])
        q = pair.make_q()
        self.at("0.80s")
        self.play(FadeIn(pair, shift=0.2 * UP), run_time=0.8)
        self.at("3.36s")
        self.play(FadeIn(q, scale=0.6), run_time=0.5)

        # s1: a protractor tries to sit on the U row
        pr = protractor(r=1.5)
        base_y = pair.U.get_top()[1] + 0.08
        home = np.array([pair.U.get_center()[0], base_y, 0])
        pr.shift(home - pr.pivot.get_center() + 8 * LEFT)
        self.at("5.64s")
        self.play(pr.animate.shift(8 * RIGHT), run_time=0.85)
        self.play(Rotate(pr, 12 * DEGREES, about_point=home, rate_func=there_and_back), run_time=0.45)
        self.play(Rotate(pr, -12 * DEGREES, about_point=home, rate_func=there_and_back), run_time=0.45)
        self.at("7.84s")
        self.play(pr.animate.set_opacity(0.3), run_time=0.5)

        # s2: an oblique sketch of three axes, and a fourth with no room
        o = np.array([3.7, -0.5, 0])
        axes = VGroup(
            vec(o, o + np.array([-1.15, -0.85, 0]), color=SLATE, width=4),
            vec(o, o + np.array([1.9, 0, 0]), color=SLATE, width=4),
            vec(o, o + np.array([0, 1.9, 0]), color=SLATE, width=4),
        )
        labs = VGroup(
            X("x", color=SLATE, size=36).next_to(axes[0].get_end(), DL, buff=0.08),
            X("y", color=SLATE, size=36).next_to(axes[1].get_end(), RIGHT, buff=0.12),
            X("z", color=SLATE, size=36).next_to(axes[2].get_end(), UP, buff=0.1),
        )
        ill = note("illustration: no room for a fourth axis").move_to([3.75, -2.55, 0])
        self.at("9.36s")
        self.play(LaggedStart(*[GrowArrow(a) for a in axes], lag_ratio=0.25), FadeIn(labs), FadeIn(ill), run_time=0.6)

        def dirv(deg, L=1.55):
            return o + L * np.array([math.cos(deg * DEGREES), math.sin(deg * DEGREES), 0])
        fourth = vec(o, dirv(45), color=INK, width=4)
        tag = T("4th?", size=22, color=INK)
        tag.add_updater(lambda m: m.move_to(o + 1.28 * (fourth.get_end() - o)))
        self.play(GrowArrow(fourth), FadeIn(tag), run_time=0.25)
        self.play(Rotate(fourth, 95 * DEGREES, about_point=o), run_time=0.38)
        self.play(Rotate(fourth, 115 * DEGREES, about_point=o), run_time=0.38)
        self.at("11.12s")
        dash = DashedLine(o, fourth.get_end(), dash_length=0.1).set_stroke(RED, 4)
        tag.clear_updaters()
        self.play(ReplacementTransform(fourth, dash), tag.animate.set_color(RED), run_time=0.35)
        self.play(FadeOut(dash), FadeOut(tag), run_time=0.45)

        # s3: clear, and the question stands
        self.at("s3")
        self.play(FadeOut(VGroup(axes, labs, ill)), FadeOut(pr), run_time=0.6)
        self.at("13.84s")
        self.play(Indicate(q, color=AMBER, scale_factor=1.5), run_time=0.8)

        # s4: exactly ninety degrees
        deg = pair.make_deg()
        mark = pair.make_mark()
        self.at("16.48s")
        self.play(ReplacementTransform(q, deg), Create(mark), run_time=0.8)
        cap = T("exactly 90°, not roughly", size=24, color=DIM).next_to(pair, DOWN, buff=0.5)
        self.at("20.44s")
        self.play(FadeIn(cap, shift=0.1 * UP), run_time=0.6)
        self.finish()
