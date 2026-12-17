import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *


def switch_graph(centre=(3.55, 0.35)):
    ax = Axes(x_range=[-2, 2, 1], y_range=[-0.3, 1.3, 1], x_length=5.4, y_length=3.3, tips=False,
              axis_config={"stroke_color": AXIS, "stroke_width": 2.2, "include_ticks": True, "tick_size": 0.06},
              ).shift(np.array([*centre, 0]) - np.array([0, 0, 0]))
    ax.shift(np.array([*centre, 0]) - ax.c2p(0, 0.5))
    nums = VGroup(*[X(t, size=28, color=PAPER).next_to(ax.c2p(v, 0), DOWN, buff=0.15) for v, t in ((-1, "-1"), (1, "1"))])
    one = X("1", size=28, color=PAPER).next_to(ax.c2p(0, 1), LEFT, buff=0.12)
    tk1 = Line(ax.c2p(-0.04, 1), ax.c2p(0.04, 1)).set_stroke(AXIS, 2)
    fl = X("f", size=32, color=AMBER).next_to(ax.c2p(0, 1.3), RIGHT, buff=0.12)
    xl = X("x", size=32, color=PAPER).next_to(ax.c2p(2, 0), UP, buff=0.12)
    cup = ax.plot(lambda x: x * x, x_range=[-1, 1], color=AMBER, stroke_width=4)
    holes = VGroup(*[Circle(radius=0.07).set_stroke(AMBER, 3).set_fill(BG, 1).move_to(ax.c2p(s, 1)) for s in (-1, 1)])
    rays = VGroup(Line(ax.c2p(-1, 0), ax.c2p(-2, 0)), Line(ax.c2p(1, 0), ax.c2p(2, 0))).set_stroke(AMBER, 5)
    fills = VGroup(*[Dot(ax.c2p(s, 0), radius=0.075, color=AMBER) for s in (-1, 1)])
    drops = VGroup(*[DashedLine(ax.c2p(s, 1), ax.c2p(s, 0), dash_length=0.07).set_stroke(DIM, 2) for s in (-1, 1)])
    return VGroup(ax, nums, one, tk1, fl, xl), cup, holes, rays, fills, drops


class F11(Base):
    """S6.1 Q: a function that switches off. The graph over the line drawn in two strokes, its jump marked."""

    def construct(self):
        c = card_p4()
        L = c.lines
        self.play(FadeIn(c.box, shift=0.4 * RIGHT), FadeIn(L[0], shift=0.4 * RIGHT), FadeIn(L[1], shift=0.4 * RIGHT), run_time=0.6)
        frame, cup, holes, rays, fills, drops = switch_graph()
        self.at("2.40s")
        self.play(FadeIn(frame), run_time=0.5)
        self.at("3.20s")
        self.play(Create(cup), run_time=0.6)
        self.at("4.80s")
        self.play(FadeIn(holes, scale=1.5), run_time=0.35)
        self.at("5.60s")
        self.play(FadeIn(fills, scale=1.5), Create(rays), Create(drops), run_time=0.6)
        self.at("7.44s")
        self.play(FadeIn(L[2]), FadeIn(L[3]), run_time=0.5)
        ax = frame[0]
        chips = []
        for key, tex, extra in (("9.68s", r"\mathbb{R}", None), ("11.20s", r"\mathbb{R}^3", None), ("12.96s", r"\mathbb{R}^5", "(no picture)")):
            m = X(tex, size=36, color=BLUE)
            if extra:
                m = VGroup(m, note(extra)).arrange(RIGHT, buff=0.15)
            k = card(m, pad=0.12, color=BLUE, r=0.1, stroke=1.6)
            chips.append(k)
        row = VGroup(*chips).arrange(RIGHT, buff=0.3).next_to(ax, DOWN, buff=0.55)
        for (key, _, _), k in zip((("9.68s", 0, 0), ("11.20s", 0, 0), ("12.96s", 0, 0)), chips):
            self.at(key)
            self.play(FadeIn(k, shift=0.15 * UP), run_time=0.4)
        ring = self.ring()
        self.at("14.32s")
        self.play(FadeIn(ring), run_time=0.35)
        self.countdown()
        self.finish()
