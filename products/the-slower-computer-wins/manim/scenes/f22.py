"""F22 · Recognize it, then approximate (S5.4). Device: the delivery depot's two loops, best and approximate (first use)."""
import sys
from itertools import permutations
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# ---------------------------------------------------------------- the delivery depot (illustration; check/check.py)
DEPOT = (0, 0)
STOPS = [(-5, 4), (-3, 0), (5, 0), (-2, -3), (4, 3), (-2, 3), (4, 2)]


def tour_len(order):
    pts = [DEPOT] + [STOPS[i] for i in order] + [DEPOT]
    return sum(math.dist(a, b) for a, b in zip(pts, pts[1:]))


BEST = min(permutations(range(7)), key=tour_len)
NN = []
_left, _cur = set(range(7)), DEPOT
while _left:
    _j = min(_left, key=lambda i: (math.dist(_cur, STOPS[i]), i))
    NN.append(_j)
    _left.remove(_j)
    _cur = STOPS[_j]
BEST_KM, NN_KM = tour_len(BEST), tour_len(NN)
assert (round(BEST_KM, 1), round(NN_KM, 1), round(100 * (NN_KM / BEST_KM - 1))) == (28.6, 32.6, 14)


class DepotMap(VGroup):
    """A pale street map with the depot at the origin and seven stops (km -> scene units)."""

    def __init__(self, center=(-2.6, -0.1, 0), unit=0.55, **kw):
        super().__init__(**kw)
        self.c, self.u = np.array(center, dtype=float), unit
        lo, hi = self.p((-6, -3.6)), self.p((6, 4.6))
        self.ground = Rectangle(width=hi[0] - lo[0], height=hi[1] - lo[1]).set_stroke(HAIR, 1.6).set_fill("#1c1f26", 1)
        self.ground.move_to((lo + hi) / 2)
        streets = VGroup()
        for x in range(-6, 7):
            streets.add(Line(self.p((x, -3.6)), self.p((x, 4.6))).set_stroke(GRID if x % 3 else HAIR, 2 if x % 3 else 3.5))
        for y in range(-3, 5):
            streets.add(Line(self.p((-6, y)), self.p((6, y))).set_stroke(GRID if y % 3 else HAIR, 2 if y % 3 else 3.5))
        self.streets = streets
        self.add(self.ground, self.streets)

    def p(self, xy):
        return self.c + self.u * np.array([xy[0], xy[1], 0])

    def loop(self, order, color, width=5):
        pts = [self.p(DEPOT)] + [self.p(STOPS[i]) for i in order] + [self.p(DEPOT)]
        return VMobject().set_points_as_corners(pts).set_stroke(color, width)


def depot_building(at):
    base = Rectangle(width=0.55, height=0.36).set_stroke(SLATE, 2.2).set_fill(GRID, 1)
    roof = Polygon([-0.34, 0, 0], [0.34, 0, 0], [0, 0.2, 0]).set_stroke(SLATE, 2.2).set_fill(SLATE, 0.5)
    roof.next_to(base, UP, buff=0)
    door = Rectangle(width=0.16, height=0.2).set_stroke(SLATE, 1.6).set_fill(BG, 1).align_to(base, DOWN)
    g = VGroup(base, roof, door)
    return g.move_to(at).set_z_index(5)


def pin(tip, color=BLUE):
    head = Circle(radius=0.13).set_stroke(color, 2).set_fill(color, 0.9).move_to(tip + 0.3 * UP)
    point = Polygon(tip + [-0.1, 0.24, 0], tip + [0.1, 0.24, 0], tip).set_stroke(color, 2).set_fill(color, 0.9)
    hole = Dot(head.get_center(), radius=0.04, color=BG)
    return VGroup(point, head, hole).set_z_index(6)


def van():
    body = RoundedRectangle(corner_radius=0.04, width=0.36, height=0.2).set_stroke(AMBER, 2).set_fill(AMBER, 0.85)
    cab = RoundedRectangle(corner_radius=0.03, width=0.15, height=0.15).set_stroke(AMBER, 2).set_fill(AMBER, 0.55)
    cab.next_to(body, RIGHT, buff=0.01).align_to(body, DOWN)
    wheels = VGroup(*[Circle(radius=0.05).set_stroke(BG, 1.5).set_fill(INK, 1).move_to(body.get_bottom() + [dx, 0, 0])
                      for dx in (-0.1, 0.2)])
    return VGroup(body, cab, wheels).set_z_index(7)


def magnifier(color=LILAC):
    lens = Circle(radius=0.42).set_stroke(color, 5).set_fill(color, 0.08)
    handle = Line(lens.get_center() + 0.42 * np.array([0.707, -0.707, 0]),
                  lens.get_center() + 0.95 * np.array([0.707, -0.707, 0])).set_stroke(color, 9)
    return VGroup(lens, handle)


class F22(Base):
    def construct(self):
        # ---- a long, fruitless search
        field = RoundedRectangle(corner_radius=0.2, width=10.5, height=4.8).set_stroke(HAIR, 1.6).set_fill(GRID, 0.5)
        field.move_to([0, 0.0, 0])
        rng = np.random.default_rng(22)
        specks = VGroup(*[Dot([rng.uniform(-5.0, 5.0), rng.uniform(-2.2, 2.2), 0], radius=0.025, color=HAIR) for _ in range(140)])
        self.at("w:surprisingly")
        self.play(FadeIn(field), FadeIn(specks), run_time=0.8)

        mag = magnifier().move_to([-2.5, 0.3, 0])
        self.at("w:find")
        self.play(FadeIn(mag, scale=0.7), run_time=0.5)
        c0 = mag[0].get_center().copy()
        off = mag.get_center() - mag[0].get_center()

        def wander(m, a):
            t = a * TAU * 2.2
            ctr = np.array([-0.5 + 2.6 * math.sin(t * 0.5), 0.2 + 1.2 * math.sin(t), 0])
            ctr += 0.9 * np.array([math.cos(1.7 * t), math.sin(1.7 * t), 0])
            m.move_to(ctr + off)
        start = mag.get_center().copy()

        def wander2(m, a):
            wander(m, a)
            if a < 0.08:
                m.move_to(start + (m.get_center() - start) * (a / 0.08))
        self.play(UpdateFromAlphaFunc(mag, wander2), run_time=self.fit(5.6, "w:nothing"), rate_func=linear)
        self.at("w:nothing")
        self.play(mag.animate.set_color(SLATE).set_opacity(0.6), run_time=0.5)

        # ---- s1: recognise it, then aim for good
        tag = label_tag("NP-complete", size=22, color=RED)
        tag.move_to(mag[0].get_center() + 0.95 * DOWN)
        self.at("w:np")
        self.play(FadeIn(tag, shift=0.5 * DOWN), run_time=0.6)
        sketch_pts = [[-3.2, 0.5, 0], [-1.6, 1.6, 0], [0.8, 1.3, 0], [2.6, 0.2, 0], [1.4, -1.4, 0], [-1.2, -1.2, 0]]
        sketch = VMobject().set_points_smoothly([*sketch_pts, sketch_pts[0]]).set_stroke(AMBER, 5)
        cap1 = T("good, if not the best", size=28, color=AMBER).move_to([0, -2.85, 0])
        self.at("w:good")
        self.play(FadeOut(specks), FadeOut(mag), tag.animate.scale(0.9).move_to([3.6, 1.75, 0]), run_time=0.5)
        self.play(Create(sketch), FadeIn(cap1, shift=0.1 * UP), run_time=self.fit(1.2, "s2"))

        # ---- s2: the depot
        m = DepotMap()
        self.at("s2")
        self.play(FadeOut(VGroup(field, tag, sketch, cap1)), run_time=0.5)
        self.at("w:delivery")
        illu = note("for example").next_to(m.ground, UP, buff=0.08).align_to(m.ground, RIGHT)
        self.play(FadeIn(m), FadeIn(illu), run_time=0.8)
        v = van().move_to(m.p((-6, -1.0)) + 0.5 * LEFT)
        self.at("w:truck")
        self.play(FadeIn(v, shift=0.3 * RIGHT), run_time=0.5)
        dp = depot_building(m.p(DEPOT))
        park = m.p(DEPOT) + np.array([0.55, -0.12, 0])
        self.at("w:depot")
        self.play(FadeIn(dp, scale=0.6), run_time=0.4)
        self.play(v.animate.move_to(park), run_time=self.fit(0.8, "w:truck#2"))

        pins = VGroup(*[pin(m.p(s)) for s in STOPS])
        self.at("w:addresses")
        self.play(LaggedStart(*[FadeIn(p, shift=0.5 * DOWN) for p in pins], lag_ratio=0.12), run_time=0.9)
        rough = DashedVMobject(m.loop(list(range(7)), PAPER, 3), num_dashes=110).set_stroke(PAPER, 3, opacity=0.7).set_z_index(3)
        self.at("w:evening")
        self.play(Create(rough), run_time=self.fit(1.0, "s3"))

        # ---- s3: the best loop
        meter = Meter(0, "orders of 7 stops", digits=4, size=28)
        self.at("w:order")
        self.play(FadeIn(meter, shift=0.2 * UP), FadeOut(rough), run_time=0.4)
        self.play(meter.roll_to(5040, run_time=0.8), run_time=self.fit(0.8, "w:lowest"))
        best = m.loop(BEST, GREEN, 6).set_z_index(4)
        row_b = VGroup(Line(ORIGIN, 0.5 * RIGHT).set_stroke(GREEN, 6), T("best", size=22, color=GREEN),
                       X(rf"\approx {BEST_KM:.1f}\ \text{{km}}", color=GREEN, size=34)).arrange(RIGHT, buff=0.2)
        row_b.move_to([1.25, 0.35, 0], aligned_edge=LEFT)
        row_b[2].move_to([2.95, row_b.get_y(), 0], aligned_edge=LEFT)
        self.at("w:lowest")
        self.play(Create(best), run_time=self.fit(1.2, "w:that's"))
        self.play(FadeIn(row_b, shift=0.1 * LEFT), run_time=self.fit(0.4, "w:salesman"))
        ts = label_tag("travelling salesman", size=22)
        ts.move_to([1.5, 2.2, 0], aligned_edge=LEFT)
        self.at("w:salesman")
        self.play(FadeIn(ts, shift=0.2 * DOWN), run_time=0.5)
        npt = label_tag("NP-complete", size=22, color=RED).next_to(ts, DOWN, buff=0.2, aligned_edge=LEFT)
        self.at("w:complete#2")
        self.play(FadeIn(npt, shift=0.2 * DOWN), run_time=0.5)

        # ---- s4: a quick loop, not much longer
        nn = m.loop(NN, AMBER, 5).set_z_index(4)
        self.at("w:efficient algorithms")
        self.play(best.animate.set_stroke(opacity=0.45), Create(nn), run_time=1.0)
        self.play(MoveAlongPath(v, nn.copy()), run_time=self.fit(1.5, "w:not"), rate_func=linear)
        row_n = VGroup(Line(ORIGIN, 0.5 * RIGHT).set_stroke(AMBER, 6), T("quick", size=22, color=AMBER),
                       X(rf"\approx {NN_KM:.1f}\ \text{{km}}", color=AMBER, size=34)).arrange(RIGHT, buff=0.2)
        row_n.move_to([1.25, -0.55, 0], aligned_edge=LEFT)
        row_n[2].move_to([2.95, row_n.get_y(), 0], aligned_edge=LEFT)
        pct = round(100 * (NN_KM / BEST_KM - 1))
        nums = VGroup(row_b[2], row_n[2])
        br = Brace(nums, RIGHT, buff=0.15).set_color(TEAL)
        brt = T(f"about {pct} %\nlonger", size=22, color=TEAL).next_to(br, RIGHT, buff=0.15)
        self.at("w:not")
        self.play(FadeIn(row_n, shift=0.1 * LEFT), run_time=0.5)
        self.play(GrowFromCenter(br), FadeIn(brt), run_time=0.6)
        cap2 = T("approximation: nearest stop first", size=24, color=AMBER).next_to(m.ground, DOWN, buff=0.22)
        self.at("w:approximation")
        self.play(FadeIn(cap2, shift=0.1 * UP), Indicate(nn, color=AMBER, scale_factor=1.0), run_time=0.8)
        self.finish()
