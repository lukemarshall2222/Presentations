import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def chip(tex, color=BLUE, w=1.15, h=0.8, size=30):
    m = X(tex, size=size, color=color)
    b = RoundedRectangle(corner_radius=0.1, width=w, height=h).set_stroke(color, 2).set_fill(color, 0.12)
    return VGroup(b, m.move_to(b))


class F25(Base):
    """S13.1 Q: combinations of columns are linear. V's entries slotting in as weights on the machine's side."""

    def construct(self):
        card = qcard("Combinations of columns are linear")
        self.play(slide_in(card), run_time=0.6)
        f = X(r"F(V) = v_1M_1 + v_2M_2 + \dots + v_nM_n", size=42, color=INK).move_to([-6.0, 0.8, 0], aligned_edge=LEFT)
        fx = mixed(r"$M_1, \dots, M_n$", " fixed in ", r"$\mathbb{R}^k$", size=26, color=DIM).next_to(f, DOWN, buff=0.3).align_to(f, LEFT)
        show = T("Show that F is linear:", size=28, color=PAPER).next_to(f, UP, buff=0.35).align_to(f, LEFT)
        self.at("2.56s")
        self.play(FadeIn(show), Write(f), FadeIn(fx), run_time=0.8)
        mc = Machine(label="F", w=2.6, h=2.0).move_to([3.4, -0.35, 0])
        chips = VGroup(*[chip(f"M_{k}") for k in (1, 2, 3)]).arrange(RIGHT, buff=0.12).next_to(mc, DOWN, buff=0.25)
        fe = note("n = 3, for example", size=24).next_to(chips, DOWN, buff=0.15)
        self.at("3.36s")
        self.play(FadeIn(mc), FadeIn(chips), FadeIn(fe), run_time=0.6)
        ws = VGroup(*[X(f"v_{k}", size=32, color=AMBER) for k in (1, 2, 3)])
        for w_, c in zip(ws, chips):
            w_.move_to(c.get_center() + 0.24 * LEFT + 0.9 * UP).set_opacity(0)
        self.at("5.12s")
        self.play(*[w_.animate.move_to(c.get_center() + 0.24 * LEFT).set_opacity(1) for w_, c in zip(ws, chips)],
                  *[c[1].animate.shift(0.2 * RIGHT) for c in chips], run_time=0.7)
        lt = tag("linear?", color=LILAC, size=26).next_to(mc, UP, buff=0.12).shift(0.5 * RIGHT)
        self.at("7.28s")
        self.play(FadeIn(lt, shift=0.2 * DOWN), run_time=0.5)
        self.pause_beat("s1")
        self.finish()
