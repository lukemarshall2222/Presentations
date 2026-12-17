import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def p1_card():
    lines = [T("Sketch the region of the", size=24, color=INK),
             mixed("$r, \\theta$", " plane that the polar map", size=24, color=INK),
             mixed("sends onto the upper half-plane", size=24, color=INK),
             X("y > 0.", size=36, color=INK)]
    g = qcard(*lines, width=5.3)
    g.move_to([QX + g.width / 2, 0.55, 0])
    return g


def p1_map():
    return CoordMap(center=(3.05, -0.5, 0), r_max=2.4, r_len=2.0, xy_max=2.2, xy_unit=0.62, gap=1.6)


class F03(Base):
    """S2.1 Q: the upper half-plane, unrolled. The picture given, its preimage a blank. Pause beat 1."""

    def construct(self):
        card_ = p1_card()
        self.at("0.00s")
        self.play(FadeIn(card_, shift=0.6 * RIGHT), run_time=0.6)
        cm = p1_map()
        rect = cm.rt_rect(1, 2, PI / 6, PI / 3, fill=0.12).set_stroke(opacity=0.35)
        piece = cm.ring_piece(1, 2, PI / 6, PI / 3).set_stroke(opacity=0.35)
        fill = cm.ring_fill(1, 2, PI / 6, PI / 3, fill=0.12)
        for m in (cm.rt_axes, cm.rt_labels, cm.xy_plane, cm.xy_x, cm.xy_y):
            m.set_opacity(0.35)
        self.at("2.32s")
        self.play(FadeIn(cm), FadeIn(rect), FadeIn(piece), FadeIn(fill), run_time=0.7)
        self.at("3.28s")
        self.play(cm.rt_axes.animate.set_opacity(1), cm.rt_labels.animate.set_opacity(1), run_time=0.5)
        self.at("4.64s")
        self.play(cm.xy_plane.animate.set_opacity(1), cm.xy_x.animate.set_opacity(1), cm.xy_y.animate.set_opacity(1),
                  run_time=0.5)

        # the picture is given; its preimage is a blank
        blank = DashedVMobject(Rectangle(width=1.5, height=1.5), num_dashes=28).set_stroke(SLATE, 2.2)
        blank.move_to(cm.rt(1.2, PI))
        q = T("?", size=40, color=SLATE).move_to(blank)
        self.at("6.16s")
        self.play(FadeOut(VGroup(rect, piece, fill)), Create(blank), FadeIn(q), run_time=0.7)
        m = cm.xy_max
        half = Polygon(cm.xy(-m, 0), cm.xy(m, 0), cm.xy(m, m), cm.xy(-m, m)).set_stroke(width=0).set_fill(BLUE, 0.22)
        edge = DashedLine(cm.xy(-m, 0), cm.xy(m, 0), dash_length=0.12).set_stroke(BLUE, 3.5)
        open_n = note("open: the axis is left out").next_to(cm.xy_plane, DOWN, buff=0.12)
        self.at("9.52s")
        self.play(FadeIn(half), Create(edge), FadeIn(open_n), run_time=0.8)
        yl = X("y > 0", size=40, color=BLUE)
        yl.add_to_back(bg_rect(yl, buff=0.08))
        yl.move_to(cm.xy(-1.05, 1.15))
        self.at("11.12s")
        self.play(FadeIn(yl, scale=0.9), run_time=0.5)

        # s1: pause beat
        self.ask("12.64s")
        self.finish()
