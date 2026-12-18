"""F18 · Round and you're exact (S6.2). Device: a row of teal correction bars hanging above and below a zero line, one per
i, each the size of phi-hat^i, that swing, shrink and sit inside plus and minus a half. Ends with the growth rail: F_n
clicks on, tagged ~ phi^n / sqrt 5."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

PHI, PHIH, R5 = (1 + math.sqrt(5)) / 2, (1 - math.sqrt(5)) / 2, math.sqrt(5)
FIB = [0, 1]
while len(FIB) < 40:
    FIB.append(FIB[-1] + FIB[-2])
# the outline's numbers
assert [f"{PHIH ** i:.3f}" for i in (1, 2, 3)] == ["-0.618", "0.382", "-0.236"]
assert f"{PHIH / R5:.3f}" == "-0.276"
assert all(abs(PHIH ** i) / R5 < 0.5 for i in range(1, 40))
assert all(round((PHI ** i - PHIH ** i) / R5) == FIB[i] for i in range(40))      # the exact formula
assert all(round(PHI ** i / R5) == FIB[i] for i in range(40))                    # and rounding
assert f"{PHI ** 10 / R5:.4f}" == "55.0036" and FIB[10] == 55
DOTS = [PHI ** i / R5 for i in range(1, 6)]                                      # 0.724, 1.171, 1.894, 3.065, 4.960
assert [round(v) for v in DOTS] == FIB[1:6] == [1, 1, 2, 3, 5]

Y0 = 0.45            # the zero line
H = 2.0              # scene units per unit of phi-hat^i
BX = [-5.55 + 0.65 * (i - 1) for i in range(1, 11)]
NL_Y, NL_X0, NL_U = -1.95, -5.6, 1.1      # the number line: 0 at NL_X0, 1.1 per unit


class F18(Base):
    def construct(self):
        # ---- the exact formula; the phi-hat term boxed
        fm = X(r"F_i = \dfrac{\phi^i - \hat\phi^i}{\sqrt5}", color=INK, size=42).move_to([-6.3, 2.35, 0], aligned_edge=LEFT)
        hat = VGroup(*fm[0][6:9])
        self.at("w:exact")
        self.play(Write(fm), run_time=1.2)
        hb = SurroundingRectangle(hat, color=TEAL, buff=0.07, corner_radius=0.06, stroke_width=2.6)
        self.at("w:phi hat to the i")
        self.play(Create(hb), hat.animate.set_color(TEAL), run_time=0.5)

        # ---- s1 · one teal bar per i, the size of phi-hat^i
        zl = Line([-6.1, Y0, 0], [0.95, Y0, 0]).set_stroke(SLATE, 2.4)
        bars, ilabs = [], []
        for i, x in enumerate(BX, start=1):
            v = PHIH ** i
            b = Rectangle(width=0.34, height=max(abs(v) * H, 0.004)).set_stroke(width=0).set_fill(TEAL, 0.85)
            b.move_to([x, Y0 + v * H / 2, 0])
            bars.append(b)
            lab = N(str(i), size=20, color=DIM).move_to([x, Y0 + (0.2 if v < 0 else -0.2), 0])
            ilabs.append(lab)
        bars = VGroup(*bars)
        ilabs = VGroup(*ilabs)
        il = note("i =").next_to(ilabs[0], LEFT, buff=0.2)
        self.at("s1")
        self.play(Create(zl), FadeIn(ilabs), FadeIn(il), run_time=0.6)

        def grow(b, v):
            return GrowFromEdge(b, UP if v < 0 else DOWN)

        v1 = N("−0.618", size=22, color=TEAL).next_to(bars[0], DOWN, buff=0.1)
        self.at("w:minus zero point six one eight")
        self.play(grow(bars[0], PHIH), FadeIn(v1), run_time=0.5)
        v2 = N("0.382", size=22, color=TEAL).next_to(bars[1], UP, buff=0.1)
        self.at("w:zero point three eight two")
        self.play(grow(bars[1], PHIH ** 2), FadeIn(v2), run_time=0.5)
        self.at("w:toward zero")
        self.play(LaggedStart(*[grow(bars[i], PHIH ** (i + 1)) for i in range(2, 10)], lag_ratio=0.25),
                  run_time=self.fit(1.0, "s2"))

        # ---- s2 · divided by root five, every bar sits well inside plus and minus a half
        tgt = VGroup(*[b.copy().stretch(1 / R5, 1, about_point=[b.get_center()[0], Y0, 0]) for b in bars])
        v1b = N(f"{PHIH / R5:.3f}".replace("-", "−"), size=22, color=TEAL)
        v1b.next_to(tgt[0], DOWN, buff=0.1)
        self.at("w:divided")
        self.play(Transform(bars, tgt), ReplacementTransform(v1, v1b), FadeOut(v2), run_time=0.8)
        hp = DashedLine([-5.9, Y0 + 0.5 * H, 0], [0.95, Y0 + 0.5 * H, 0], dash_length=0.12).set_stroke(RED, 2.4)
        hm = DashedLine([-5.9, Y0 - 0.5 * H, 0], [0.95, Y0 - 0.5 * H, 0], dash_length=0.12).set_stroke(RED, 2.4)
        lp = X(r"+\tfrac12", color=RED, size=32).next_to(hp, RIGHT, buff=0.12)
        lm = X(r"-\tfrac12", color=RED, size=32).next_to(hm, RIGHT, buff=0.12)
        assert max(abs(PHIH ** i) / R5 for i in range(1, 11)) * H < 0.5 * H - 0.4     # well inside
        assert v1b.get_bottom()[1] > Y0 - 0.5 * H + 0.08                               # the label clears -1/2
        self.at("w:one half")
        self.play(Create(hp), Create(hm), FadeIn(lp), FadeIn(lm), run_time=0.6)

        # ---- s3 · phi^i / root 5 sits just off an integer and rounds onto it; F_10 = 55
        nl = Line([NL_X0 - 0.2, NL_Y, 0], [NL_X0 + 5 * NL_U + 0.3, NL_Y, 0]).set_stroke(AXIS, 2.4)
        ticks = VGroup(*[Line([NL_X0 + k * NL_U, NL_Y - 0.09, 0], [NL_X0 + k * NL_U, NL_Y + 0.09, 0])
                         for k in range(6)]).set_stroke(AXIS, 2.4)
        tnums = VGroup(*[N(str(k), size=22, color=DIM).move_to([NL_X0 + k * NL_U, NL_Y - 0.33, 0]) for k in range(6)])
        dts = VGroup(*[dot([NL_X0 + v * NL_U, NL_Y + 0.15, 0], r=0.08) for v in DOTS])
        cap = X(r"\phi^i/\sqrt5,\ \ i = 1, \dots, 5", color=BLUE, size=30).move_to([-6.3, -1.15, 0], aligned_edge=LEFT)
        self.at("s3")
        self.play(Create(nl), Create(ticks), FadeIn(tnums), FadeIn(cap), FadeIn(dts, shift=0.1 * DOWN), run_time=0.8)
        snapped = VGroup(*[d.copy().move_to([NL_X0 + round(v) * NL_U, NL_Y + 0.15, 0]) for d, v in zip(dts, DOTS)])
        self.at("w:rounded")
        self.play(Transform(dts, snapped), *[tnums[k].animate.set_color(AMBER) for k in (1, 2, 3, 5)], run_time=0.6)

        rd = X(r"\phi^{10}/\sqrt5 \approx 55.0036", color=TEAL, size=38).move_to([1.6, -1.2, 0], aligned_edge=LEFT)
        self.at("w:fifty-five point")
        self.play(Write(rd), run_time=0.8)
        f10 = X(r"55 = F_{10}", color=AMBER, size=42).next_to(rd, DOWN, buff=0.45).align_to(rd, LEFT).shift(0.6 * RIGHT)
        arr = Arrow(rd.get_bottom() + 0.3 * LEFT, f10.get_top() + 0.3 * LEFT, buff=0.06, stroke_width=3, color=SLATE,
                    tip_length=0.14)
        ok = check(s=0.34).next_to(f10, RIGHT, buff=0.22)
        assert ok.get_right()[0] < 5.1
        self.at("w:fifty-five#2")
        self.play(GrowArrow(arr), FadeIn(f10, shift=0.15 * DOWN), run_time=0.5)
        self.play(Create(ok), run_time=self.fit(0.35, "s4"))

        # ---- s4 · the growth rail: F_n clicks on below 2^n, tagged ~ phi^n / root 5
        rail = GrowthRail("F18")
        self.add(rail)
        self.at("s4")
        self.play(rail.slide_in(0.5))
        tag = X(r"\approx \phi^n/\sqrt5", color=AMBER, size=30)
        self.at("w:exponentially")
        click = rail.click("F_n")
        tag.next_to(rail.slot("F_n"), LEFT, buff=Chip.W / 2 + 0.22)
        assert tag.get_right()[0] < 5.1
        self.play(click, Succession(Wait(0.35), FadeIn(tag, shift=0.1 * RIGHT, run_time=0.35)), run_time=0.7)
        self.at("w:phi")
        self.play(rail.slide_out(0.55), FadeOut(tag, shift=0.8 * RIGHT, run_time=0.4))
        self.finish()
