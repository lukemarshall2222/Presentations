"""F06 · Any exponential beats any polynomial (S2.2). Device: a road profile over a hill, down to sea level at 59.
Ends with 2^n clicking onto the growth rail."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *


def hill(n):
    """lg(n^10 / 2^n) = 10 lg n - n."""
    return 10 * math.log2(n) - n


def _root():
    a, b = 58.0, 59.0
    for _ in range(60):
        m = (a + b) / 2
        a, b = (m, b) if hill(m) > 0 else (a, m)
    return (a + b) / 2


ROOT_N = _root()
PEAK = max(range(1, 200), key=hill)
LEAD = 14 ** 10 / 2 ** 14
# the outline's numbers: the integer peak is at 14 (~24.1), where n^10 leads by ~1.77 x 10^7; zero between 58 and 59;
# 2^n > n^10 for every n >= 59 (and not at 58)
assert PEAK == 14 and round(hill(14), 1) == 24.1 and f"{LEAD:.2e}" == "1.77e+07"
assert hill(58) > 0 > hill(59) and 58 < ROOT_N < 59
assert all(2 ** n > n ** 10 for n in range(59, 3000)) and 2 ** 58 < 58 ** 10
assert -30 < hill(80) < 0 and -30 < hill(1) < 30      # the curve stays inside the y range


class F06(Base):
    def construct(self):
        rail = GrowthRail("F06")
        self.add(rail)

        # ---- the exponent rules, then the key fact
        r1 = X(r"a^m a^n = a^{m+n}", size=40).move_to([-6.3, 2.55, 0], aligned_edge=LEFT)
        r2 = X(r"(a^m)^n = a^{mn}", size=40).move_to([-6.3, 1.85, 0], aligned_edge=LEFT)
        self.at("w:follow")
        self.play(Write(r1), run_time=self.fit(1.2, "w:rules"))
        self.at("w:all")
        self.play(Write(r2), run_time=0.8)

        lim = X(r"\lim_{n\to\infty} n^b / a^n = 0", color=AMBER, size=40).move_to([-1.6, 2.5, 0], aligned_edge=LEFT)
        little = X(r"n^b = o(a^n)", color=AMBER, size=40).next_to(lim, RIGHT, buff=0.55)
        little.align_to(lim[0][-1], DOWN)
        self.at("w:n to the b")
        self.play(Write(lim), run_time=self.key_time("w:zero") - self.now)
        self.at("w:beats")
        self.play(Write(little), run_time=0.7)

        # ---- s2 · the road profile: axes, sea level, then the hill 10 lg n - n
        ax = plot_axes((0, 80, 20), (-30, 30, 10), 8.6, 3.55, origin=(0, -30), center=[-4.9, -2.35, 0], x_at=-30,
                       x_nums=[20, 40, 60, 80], y_label="lg of the ratio")
        sea = DashedLine(ax.c2p(0, 0), ax.c2p(80, 0), dash_length=0.12, dashed_ratio=0.55).set_stroke(TEAL, 2.6)
        sea_t = T("sea level: equal", size=22, color=TEAL, slant=ITALIC).next_to(ax.c2p(6, 0), DOWN, buff=0.16)
        sea_t.align_to(ax.c2p(6, 0), LEFT)
        self.at("w:n to the tenth")
        self.play(FadeIn(ax), Create(sea), FadeIn(sea_t), run_time=0.8)

        road = curve(ax, hill, (1, 80))
        end = ax.c2p(80, hill(80))
        lab = X(r"10\lg n - n", color=BLUE, size=32).next_to(end, UR, buff=0.12).shift(0.12 * UP)
        ex = note("for example").next_to(lab, UP, buff=0.1).align_to(lab, LEFT)
        self.at("w:ten log")
        self.play(Create(road), FadeIn(lab), FadeIn(ex), run_time=self.fit(1.2, "w:climbs"))
        marker = Dot(ax.c2p(1, hill(1)), radius=0.1, color=AMBER)
        self.play(FadeIn(marker, scale=0.5), run_time=self.fit(0.3, "w:climbs"))

        # ---- s3 · the marker climbs to the top of the hill at n = 14
        up = curve(ax, hill, (1, PEAK))
        self.at("w:climbs")
        self.play(MoveAlongPath(marker, up), run_time=self.fit(1.7, "w:fourteen"), rate_func=smooth)
        rd = X(r"14^{10}/2^{14} \approx 1.77 \times 10^{7}", color=TEAL, size=32)
        rd.move_to([-2.55, 1.15, 0], aligned_edge=LEFT)
        self.at("w:fourteen")
        self.play(FadeIn(rd, shift=0.15 * UP), Flash(marker, color=AMBER, line_length=0.12, flash_radius=0.2),
                  run_time=0.6)

        # ---- s4 · downhill to sea level between 58 and 59; the milestone at 59; the road falls on
        down = curve(ax, hill, (PEAK, ROOT_N))
        self.at("w:downhill")
        self.play(MoveAlongPath(marker, down), run_time=self.fit(1.3, "w:fifty-nine"), rate_func=smooth)
        stone = Milestone(59)
        tag = X(r"2^n > n^{10}", color=TEAL, size=30)
        self.at("w:fifty-nine")
        self.play(stone.plant(ax, 59, run_time=0.8))
        tag.next_to(stone.stone, RIGHT, buff=0.2).shift(0.12 * DOWN)
        self.play(FadeIn(tag, shift=0.1 * UP), run_time=0.4)

        d = np.array([1.0, (hill(80.5) - hill(79.5)), 0])
        d = np.array([ax.x_axis.get_unit_size() * d[0], ax.y_axis.get_unit_size() * d[1], 0])
        on = Arrow(end, end + 0.55 * normalize(d), buff=0, color=BLUE, stroke_width=4.5,
                   max_tip_length_to_length_ratio=0.45)
        self.at("w:for good")
        self.play(GrowArrow(on), rail.slide_in(0.5), run_time=0.5)
        self.play(rail.click(*RAIL_PLACED["F06"]), run_time=self.fit(0.7, self.tm["duration"] + 0.25))
        self.finish()
