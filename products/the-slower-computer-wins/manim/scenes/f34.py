"""F34 · Algorithms are a technology (S9.1). Device: a two-piston engine driving one flywheel.

The crank angle is a plain float advanced by UpdateFromAlphaFunc (no ValueTracker: the outline keeps trackers
for S7.2 only). Each piston has its own crank pin, half a turn apart, so the two pump in turn.
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

C = np.array([-0.3, -1.1, 0])     # flywheel centre
R_WHEEL = 1.45
ROD = 2.7                         # connecting-rod length
AX = {"hw": 145 * DEGREES, "alg": 35 * DEGREES}   # cylinder axes (from the wheel centre)
R0, R1 = 0.26, 0.5                # crank radius: short stroke, long stroke


class F34(Base):
    def construct(self):
        self.theta = 0.0
        self.r = {"hw": R0, "alg": R0}
        self.build()

        self.at("w:technology")
        self.play(LaggedStart(FadeIn(self.static, scale=0.95), FadeIn(self.moving), lag_ratio=0.3), run_time=0.9)
        self.play(FadeIn(self.labels), run_time=0.6)

        # s1 · both pistons pump in turn and the flywheel turns
        self.at("w:as much")
        self.play(self.run(0.6, 0.6, self.room("w:efficient algorithms")), self.level(0.36))
        self.at("w:efficient algorithms")
        self.play(self.run(0.6, 0.9, self.room("w:fast hardware"), r_alg=R1), self.level(0.48),
                  self.labels[1].animate(rate_func=there_and_back).scale(1.15))
        self.at("w:fast hardware")
        self.equal = self.stroke_marks()
        t = self.room("w:advancing") + 0.04
        self.play(self.run(0.9, 1.2, t, r_hw=R1), self.level(0.6, t),
                  self.labels[0].animate(rate_func=there_and_back).scale(1.15),
                  FadeIn(self.equal, run_time=0.8, rate_func=squish_rate_func(smooth, 0.25, 0.25 + 0.8 / t)))

        # s2 · both advance together; the performance readout climbs (illustration)
        self.at("w:advancing")
        span = self.tm["duration"] - self.now - 0.06
        self.play(self.run(1.2, 2.6, span), self.level(0.92, span), FadeIn(self.gnote, run_time=0.6))
        self.finish()

    # ---------------------------------------------------------------- drawing
    def axis(self, k):
        a = AX[k]
        return np.array([math.cos(a), math.sin(a), 0])

    def build(self):
        wheel = Circle(radius=R_WHEEL).set_stroke(SLATE, 4).set_fill(GRID, 1).move_to(C)
        rim = Circle(radius=R_WHEEL - 0.16).set_stroke(HAIR, 2).move_to(C)
        self.spokes = VGroup(*[Line(C, C + (R_WHEEL - 0.18) * np.array([math.cos(a), math.sin(a), 0]))
                               for a in np.arange(0, TAU, TAU / 6)]).set_stroke(SLATE, 3)
        hub = Circle(radius=0.14).set_stroke(INK, 2).set_fill(BG, 1).move_to(C)
        cyls = VGroup()
        for k in ("hw", "alg"):
            u = self.axis(k)
            col = SLATE if k == "hw" else LILAC
            lo, hi = ROD - R1 - 0.1, ROD + R1 + 0.75
            body = Polygon(*[C + u * d + np.array([-u[1], u[0], 0]) * s * 0.56 for d, s in
                             ((lo, -1), (hi, -1), (hi, 1), (lo, 1))]).set_stroke(col, 3).set_fill(BG, 1)
            cyls.add(body)
        self.pistons = {}
        for k in ("hw", "alg"):
            col = PAPER if k == "hw" else LILAC
            p = Rectangle(width=0.96, height=0.58).set_stroke(col, 2.6).set_fill(col, 0.35)
            p.rotate(AX[k] - PI / 2)
            self.pistons[k] = p
        self.rods = {k: Line(ORIGIN, RIGHT).set_stroke(INK, 5) for k in ("hw", "alg")}
        self.pins = {k: Dot(radius=0.075, color=INK) for k in ("hw", "alg")}
        self.static = VGroup(cyls, wheel, rim)
        self.moving = VGroup(self.spokes, self.rods["hw"], self.rods["alg"], self.pistons["hw"], self.pistons["alg"],
                             self.pins["hw"], self.pins["alg"], hub)
        self.pose(0.0)

        lh = T("hardware", size=32, color=PAPER).next_to(cyls[0], UP, buff=0.2)
        la = T("algorithms", size=32, color=LILAC).next_to(cyls[1], UP, buff=0.2)
        lw = T("system performance", size=26, color=TEAL).next_to(Circle(radius=R_WHEEL).move_to(C), DOWN, buff=0.22)
        self.labels = VGroup(lh, la, lw)

        # a small teal readout beside the flywheel (illustration: no units, no figures)
        self.gauge_h = 2.2
        frame = RoundedRectangle(corner_radius=0.08, width=0.42, height=self.gauge_h).set_stroke(TEAL, 2)
        frame.move_to(C + np.array([4.3, 0.3, 0]))
        self.gauge_fill = Rectangle(width=0.3, height=self.gauge_h * 0.3).set_stroke(width=0).set_fill(TEAL, 0.6)
        self.gauge_fill.align_to(frame, DOWN).shift(0.06 * UP).set_x(frame.get_x())
        gcap = T("output", size=22, color=TEAL).next_to(frame, DOWN, buff=0.14)
        self.gnote = note("illustration").next_to(frame, RIGHT, buff=0.2).align_to(frame, DOWN)
        self.static.add(frame, self.gauge_fill, gcap)

    def pose(self, theta):
        """Place spokes, crank pins, rods and pistons for crank angle theta."""
        self.spokes.rotate(theta - getattr(self, "_drawn", 0.0), about_point=C)
        self._drawn = theta
        for k, phase in (("hw", 0.0), ("alg", PI)):
            r = self.r[k]
            a = theta + phase
            pin = C + r * np.array([math.cos(a), math.sin(a), 0])
            u = self.axis(k)
            rel = pin - C
            along = np.dot(rel, u)
            perp = np.linalg.norm(rel - along * u)
            s = along + math.sqrt(ROD ** 2 - perp ** 2)
            wrist = C + u * s
            self.pins[k].move_to(pin)
            self.rods[k].put_start_and_end_on(pin, wrist)
            self.pistons[k].move_to(wrist + u * 0.29)

    def run(self, w0, w1, run_time, r_alg=None, r_hw=None):
        """Turn the crank clockwise for run_time, its speed going from w0 to w1 turns a second (linearly);
        a stroke change eases in over the first third."""
        th0 = self.theta
        T_ = run_time
        r0 = dict(self.r)
        r1 = {"alg": r_alg if r_alg is not None else r0["alg"], "hw": r_hw if r_hw is not None else r0["hw"]}
        turns = lambda al: w0 * T_ * al + (w1 - w0) * T_ * al * al / 2
        self.theta = th0 - TAU * turns(1.0)

        def upd(_, alpha):
            g = smooth(min(1.0, alpha / 0.35))
            for k in ("hw", "alg"):
                self.r[k] = r0[k] + (r1[k] - r0[k]) * g
            self.pose(th0 - TAU * turns(alpha))
        return UpdateFromAlphaFunc(self.moving, upd, run_time=run_time, rate_func=linear)

    def level(self, frac, run_time=0.8):
        return self.gauge_fill.animate(run_time=run_time).stretch_to_fit_height(self.gauge_h * frac, about_edge=DOWN)

    def stroke_marks(self):
        """Two equal teal stroke brackets beside the cylinders: the two strokes are the same length."""
        g = VGroup()
        for k in ("hw", "alg"):
            u = self.axis(k)
            n = np.array([-u[1], u[0], 0]) * (0.75 if k == "alg" else -0.75)
            a = C + u * (ROD - R1 + 0.29) + n
            b = C + u * (ROD + R1 + 0.29) + n
            g.add(VGroup(Line(a, b), Line(a - n * 0.15, a + n * 0.15), Line(b - n * 0.15, b + n * 0.15)).set_stroke(TEAL, 2.5))
        return g
