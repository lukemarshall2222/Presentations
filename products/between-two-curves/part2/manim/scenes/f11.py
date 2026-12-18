"""F11 · Stirling's approximation (S4.1). Device and showpiece: Integer and DecimalNumber readouts driven by a tracker on
n, closing in on 1 as n ticks from 1 to 10. (The only tracker-driven readouts in the video, apart from the ring.)"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *


def stirling(n):
    return math.sqrt(2 * math.pi * n) * (n / math.e) ** n


def ratio(n):
    return math.factorial(n) / stirling(n)


# the outline's numbers
assert [f"{ratio(n):.3f}" for n in (1, 5, 10)] == ["1.084", "1.017", "1.008"]
assert f"{stirling(1):.3f}" == "0.922" and f"{stirling(5):.3f}" == "118.019" and f"{stirling(10):,.1f}" == "3,598,695.6"
assert math.factorial(10) == 3_628_800 and f"{100 * (1 - stirling(10) / math.factorial(10)):.2f}" == "0.83"
LO, HI = math.exp(1 / 121), math.exp(1 / 120)
assert (f"{LO:.6f}", f"{ratio(10):.6f}", f"{HI:.6f}") == ("1.008299", "1.008365", "1.008368") and LO < ratio(10) < HI
# n! <= n^n, and the exact bounds e^{1/(12n+1)} < n!/Stirling(n) < e^{1/(12n)} for n = 1 ... 60
assert all(math.factorial(n) <= n ** n for n in range(1, 61))
assert all(math.exp(1 / (12 * n + 1)) < ratio(n) < math.exp(1 / (12 * n)) for n in range(1, 61))
# the ratio falls every step, so the bar only ever shrinks
assert all(ratio(n + 1) < ratio(n) for n in range(1, 10))

VX = 3.3                         # the values' right edge
LX = -0.3                        # the labels' right edge
RY = [1.02, 0.46, -0.1, -0.66]   # the four readout rows
BY = -1.12                       # the ratio bar's row
BX = 0.0                         # the bar's left end
BK = 3.0 / (ratio(1) - 1)        # bar length per unit of (ratio - 1): 3.0 at n = 1


def st_places(v):
    """Stirling(n) to 3 places while it is small, to 1 place once it is in the tens of thousands (3,598,695.6)."""
    return 3 if v < 10_000 else 1


class F11(Base):
    def construct(self):
        # ---- n! and 0!; the weak bound; Stirling
        d1 = X(r"n! = 1 \cdot 2 \cdot 3 \cdots n", size=40).move_to([-6.3, 2.55, 0], aligned_edge=LEFT)
        d0 = X(r"0! = 1", size=40).next_to(d1, RIGHT, buff=0.7)
        self.at("w:one times")
        self.play(Write(d1), run_time=self.fit(1.3, "w:zero factorial"))
        self.at("w:zero factorial")
        self.play(Write(d0), run_time=0.6)

        weak = X(r"n! \le n^n", size=40).move_to([-6.3, 1.8, 0], aligned_edge=LEFT)
        wtag = slate_tag("weak", size=22).next_to(weak, RIGHT, buff=0.35)
        self.at("w:n to the n")
        self.play(Write(weak), run_time=0.7)
        self.at("w:weak")
        self.play(FadeIn(wtag, shift=0.1 * LEFT), run_time=0.4)

        stir = X(r"n! \approx \sqrt{2\pi n}\,\left(\tfrac{n}{e}\right)^n", color=AMBER, size=44)
        stir.move_to([1.3, 2.15, 0], aligned_edge=LEFT)
        sbox = boxed(stir, color=AMBER)
        self.at("w:stirling's")
        self.play(Write(stir), run_time=1.0)
        self.play(Create(sbox), run_time=0.5)

        # ---- s3 · the panel: four readouts on one tracker n
        labs = VGroup(X("n", color=BLUE, size=38), X("n!", size=38), X(r"\text{Stirling}(n)", color=AMBER, size=38),
                      X(r"n!\,/\,\text{Stirling}(n)", color=TEAL, size=38))
        for lab, y in zip(labs, RY):
            lab.move_to([LX, y, 0], aligned_edge=RIGHT)
        blab = note("ratio − 1", size=22).move_to([LX, BY, 0], aligned_edge=RIGHT)
        panel = RoundedRectangle(corner_radius=0.16, width=7.6, height=3.2).set_stroke(HAIR, 1.6).set_fill(GRID, 0.6)
        panel.move_to([0.0, (RY[0] + BY - 0.3) / 2, 0])
        self.at("w:climbs")
        self.play(FadeIn(panel), FadeIn(labs), FadeIn(blab), run_time=0.8)

        n = ValueTracker(1)

        def k():
            return max(1, min(10, int(round(n.get_value()))))

        def readout(value, places, color):
            m = DecimalNumber(value, num_decimal_places=places, font_size=40, edge_to_fix=RIGHT)
            return m.set_color(color)

        rn = readout(1, 0, BLUE)
        rf = readout(1, 0, INK)
        rs = readout(stirling(1), 3, AMBER)
        rr = readout(ratio(1), 3, TEAL)
        vals = VGroup(rn, rf, rs, rr)
        for m, y in zip(vals, RY):
            m.move_to([VX, y, 0], aligned_edge=RIGHT)

        def tie(m, f, color, places=None):
            def upd(mob):
                v = f(k())
                if places is not None:
                    mob.num_decimal_places = places(v)
                mob.set_value(v)
                mob.set_color(color)
            m.add_updater(upd)

        bar = Rectangle(width=(ratio(1) - 1) * BK, height=0.13).set_stroke(width=0).set_fill(TEAL, 1)
        bar.move_to([BX, BY, 0], aligned_edge=LEFT)

        def bar_upd(mob):
            mob.stretch_to_fit_width((ratio(k()) - 1) * BK)
            mob.move_to([BX, BY, 0], aligned_edge=LEFT)

        self.at("w:at one")
        self.play(FadeIn(vals), GrowFromEdge(bar, LEFT), run_time=0.6)
        tie(rn, lambda i: i, BLUE)
        tie(rf, math.factorial, INK)
        tie(rs, stirling, AMBER, st_places)
        tie(rr, ratio, TEAL)
        bar.add_updater(bar_upd)

        self.at("w:at five")
        self.play(n.animate.set_value(5), run_time=1.2, rate_func=linear)
        assert k() == 5 and rr.get_value() == ratio(5)
        self.at("w:at ten")
        self.play(n.animate.set_value(10), run_time=1.2, rate_func=linear)
        assert k() == 10 and rf.get_value() == 3_628_800
        for m in (*vals, bar):
            m.clear_updaters()

        short = VGroup(N("0.83 %", size=28, color=TEAL), note("short", size=24)).arrange(RIGHT, buff=0.16)
        short.next_to(rr, RIGHT, buff=0.55)
        self.at("w:one percent")
        self.play(FadeIn(short, shift=0.1 * LEFT), run_time=0.5)

        # ---- s4 · the bar against 1/(12n); e^{1/121} < ratio < e^{1/120}; the exact form
        gy = BY - 0.24
        guide = DashedLine([BX, gy, 0], [BX + BK / 120, gy, 0], dash_length=0.05, dashed_ratio=0.5)
        guide.set_stroke(TEAL, 3)
        glab = X(r"1/(12n)", color=TEAL, size=28).next_to(guide, RIGHT, buff=0.2)
        self.at("w:a power")
        self.play(Create(guide), FadeIn(glab), Indicate(bar, color=TEAL, scale_factor=1.4), run_time=0.6)

        lo = X(r"e^{1/121} \approx 1.008299", color=TEAL, size=32)
        mid = X(r"1.008365", color=TEAL, size=38)
        hi = X(r"e^{1/120} \approx 1.008368", color=TEAL, size=32)
        lt1, lt2 = X("<", color=PAPER, size=36), X("<", color=PAPER, size=36)
        brk = VGroup(lo, lt1, mid, lt2, hi).arrange(RIGHT, buff=0.28).move_to([0, -2.1, 0])
        self.at("w:one over twelve n plus one")
        self.play(FadeIn(lo, shift=0.1 * UP), run_time=0.4)
        self.at("w:plus one")
        self.play(FadeIn(lt1), TransformFromCopy(rr, mid), run_time=0.5)
        self.at("w:one over twelve n#2")
        self.play(FadeIn(lt2), FadeIn(hi, shift=0.1 * UP), run_time=0.4)

        exact = X(r"n! = \sqrt{2\pi n}\,(n/e)^n e^{\alpha_n},\ \ \tfrac{1}{12n+1} < \alpha_n < \tfrac{1}{12n}", size=36)
        exact.move_to([0, -2.78, 0])
        self.at("w:twelve n#2")
        self.play(Write(exact), run_time=self.fit(1.0, self.tm["duration"] + 0.25))
        self.finish()
