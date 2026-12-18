"""F33 · What a century buys (S8.2). Showpiece: Axes with a logarithmic axis (LogBase).

Each running time's reach in one second (a blue dot) stretches to its reach in one century (an amber bar),
on one log-scaled axis of problem size from 10^0 to 10^32. Figures from OUTLINE §0 (century = 100 x 365 days).
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

AX_L, AX_R, AX_Y = -3.4, 5.6, -1.95
ROW_Y0, ROW_DY = 2.15, 0.54
LABEL_X = -4.05

# (row label, one-second reach, its label, century reach, its label); None = off the right end of the axis
ROWS = [
    (r"\lg n",    None,        None,                   None,          None),
    (r"\sqrt{n}", 1e12,        r"10^{12}",             9.9e30,        r"\approx 10^{31}"),
    (r"n",        1e6,         r"10^{6}",              3.1536e15,     r"\approx 3.15\times 10^{15}"),
    (r"n \lg n",  62746,       "62,746",               6.86e13,       r"\approx 6.9\times 10^{13}"),
    (r"n^2",      1000,        "1,000",                56156922,      "56,156,922"),
    (r"n^3",      100,         "100",                  146645,        "146,645"),
    (r"2^n",      19,          "19",                   51,            "51"),
    (r"n!",       9,           "9",                    17,            "17"),
]


def lab(s, color, size):
    """Plain figures in mono; anything with TeX markup in MathTex."""
    if "\\" in s or "^" in s:
        return X(s, color=color, size=size * 1.45)
    return N(s, size=size, color=color)


class F33(Base):
    def construct(self):
        ax = Axes(x_range=[0, 32, 4], y_range=[0, 1, 1], x_length=AX_R - AX_L, y_length=0.5, tips=False,
                  x_axis_config={"scaling": LogBase(custom_labels=True), "stroke_width": 2.5, "tick_size": 0.07},
                  axis_config={"color": AXIS})
        ax.y_axis.set_opacity(0)
        ax.shift(np.array([AX_L, AX_Y, 0]) - ax.c2p(1, 0))
        xs = lambda v: ax.c2p(v, 0)[0]
        ticks = VGroup(*[X(rf"10^{{{k}}}", color=DIM, size=28).next_to(ax.c2p(10.0 ** k, 0), DOWN, buff=0.16)
                         for k in range(0, 33, 4)])
        ys = [ROW_Y0 - i * ROW_DY for i in range(8)]
        guides = VGroup(*[Line([AX_L, y, 0], [AX_R, y, 0]).set_stroke(GRID, 1.6) for y in ys])
        vlines = VGroup(*[DashedLine(ax.c2p(10.0 ** k, 0), [xs(10.0 ** k), ys[0] + 0.25, 0], dash_length=0.05)
                          .set_stroke(GRID, 1.2) for k in range(4, 33, 4)])
        rlabels = VGroup(*[X(r[0], color=INK, size=36) for r in ROWS])
        for m, y in zip(rlabels, ys):
            m.move_to([0, y, 0]).align_to([LABEL_X, 0, 0], RIGHT)

        # the eight running times, then the log axis of problem size
        self.at("w:question")
        self.play(LaggedStart(*[FadeIn(m, shift=0.2 * RIGHT) for m in rlabels], lag_ratio=0.1), run_time=1.2)
        self.at("w:microsecond")
        self.add(guides, vlines)
        self.play(Create(ax.x_axis), FadeIn(guides), FadeIn(vlines), LaggedStart(*[FadeIn(t) for t in ticks], lag_ratio=0.08),
                  run_time=1.0)
        self.at("w:how")
        cap = mixed("largest ", "$n$", " solvable, at 1 µs a step", size=24, color=DIM).move_to([0.8, -2.88, 0])
        self.play(FadeIn(cap), run_time=0.6)

        # s1 · the one-second reach: the quiet rows first, then the four the voice names
        dots, dlabs = {}, {}
        for i, (_, v, vl, _, _) in enumerate(ROWS):
            if v is None:
                continue
            d = Dot([xs(v), ys[i], 0], radius=0.075, color=BLUE).set_z_index(3)
            dots[i] = d
            dlabs[i] = lab(vl, BLUE, 22).next_to(d, LEFT, buff=0.12)
        self.at("s1")
        off = Arrow([AX_R - 0.1, ys[0], 0], [AX_R + 0.85, ys[0], 0], buff=0, stroke_width=4,
                    max_tip_length_to_length_ratio=0.3, color=BLUE)
        offnote = mixed("$2^{1{,}000{,}000}$", ": a number with 301,030 digits", size=20, color=BLUE)
        offnote.next_to(off, LEFT, buff=0.2).set_y(ys[0])
        self.play(LaggedStart(*[AnimationGroup(FadeIn(dots[i], scale=0.5), FadeIn(dlabs[i])) for i in (2, 1, 3)],
                              lag_ratio=0.3),
                  GrowArrow(off), FadeIn(offnote), run_time=1.6)
        for key, i in (("w:thousand", 4), ("w:hundred", 5), ("w:nineteen", 6), ("w:nine", 7)):
            self.at(key)
            self.play(FadeIn(dots[i], scale=0.4), FadeIn(dlabs[i], shift=0.1 * RIGHT), run_time=0.45)

        # s2 · a whole century: x 3.15 x 10^9, and every dot stretches to its century reach
        self.at("w:century")
        tc = X(r"\times\, 3.15 \times 10^{9}", color=TEAL, size=40)
        tn = note("one century = 100 × 365 days", size=20, color=TEAL)
        tcap = VGroup(tc, tn).arrange(RIGHT, buff=0.35).move_to([0.9, 2.72, 0])
        bars, caps = {}, {}
        for i, (_, v, _, c, _) in enumerate(ROWS):
            if v is None:
                continue
            x0, x1 = xs(v), xs(c)
            bars[i] = Rectangle(width=x1 - x0, height=0.15).set_stroke(width=0).set_fill(AMBER, 0.75) \
                .move_to([(x0 + x1) / 2, ys[i], 0]).set_z_index(1)
            caps[i] = Line([x1, ys[i] - 0.15, 0], [x1, ys[i] + 0.15, 0]).set_stroke(AMBER, 3).set_z_index(2)
        self.play(FadeIn(tcap, shift=0.15 * DOWN), run_time=0.5)
        self.play(*[GrowFromEdge(bars[i], LEFT) for i in bars], *[FadeIn(caps[i]) for i in caps],
                  off.animate.set_color(AMBER), run_time=1.5)

        # s3 · the polynomial rows leap
        clabs = {i: lab(ROWS[i][4], AMBER, 22).next_to(caps[i], RIGHT, buff=0.1) for i in bars}
        self.at("w:fifty-six")
        self.play(FadeIn(clabs[4], shift=0.1 * RIGHT), run_time=0.5)
        self.at("w:hundred")
        self.play(FadeIn(clabs[5], shift=0.1 * RIGHT), run_time=0.45)
        self.play(LaggedStart(*[FadeIn(clabs[i], shift=0.1 * RIGHT) for i in (2, 1, 3)], lag_ratio=0.25),
                  run_time=self.fit(0.9, "s4"))

        # s4 · the exponential rows barely move
        self.at("w:fifty-one")
        self.play(FadeIn(clabs[6], shift=0.1 * RIGHT), run_time=0.45)
        self.at("w:seventeen")
        self.play(FadeIn(clabs[7], shift=0.1 * RIGHT), run_time=0.45)
        self.at("w:almost")
        expo = VGroup(*[VGroup(rlabels[i], dots[i], bars[i], caps[i], dlabs[i], clabs[i]) for i in (6, 7)])
        self.play(expo.animate.set_color(RED), run_time=0.45)
        self.play(*[VGroup(bars[i], caps[i]).animate(rate_func=there_and_back).scale(1.8) for i in (6, 7)],
                  run_time=self.fit(0.6, self.tm["duration"], margin=0.0))
        self.finish()
