"""F16 · A rubber band round the nails (S4.4). Device: a rubber band snapping tight round the nails.
Showpiece: ConvexHull (the band morphs from a stretched circle onto the hull, then is the ConvexHull mobject)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *
from manim.mobject.geometry.polygram import ConvexHull

METER_KW = dict(digits=7, size=26)     # the candidate meter, as in f13–f16

# the nail board (illustration), as in check/check.py: 12 nails, 4,096 subsets, 8 hull corners
NAILS = [(-3, -1), (-2, 1.5), (-1, -2), (0, 2.5), (0, 0), (1, 1), (1, -1.5), (2, 2), (2.5, -0.5), (3, 1), (-1, 0.5), (1.5, 0)]
SCALE, OFF = 0.9, np.array([-1.2, 0.25, 0])


def hull(pts):
    """Andrew's monotone chain, counter-clockwise (the same as check.py)."""
    pts = sorted(pts)

    def cross(o, a, b):
        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    lo, up = [], []
    for p in pts:
        while len(lo) >= 2 and cross(lo[-2], lo[-1], p) <= 0:
            lo.pop()
        lo.append(p)
    for p in reversed(pts):
        while len(up) >= 2 and cross(up[-2], up[-1], p) <= 0:
            up.pop()
        up.append(p)
    return lo[:-1] + up[:-1]


def sc(p):
    return OFF + SCALE * np.array([p[0], p[1], 0])


def ray_hit(c, d, poly):
    """Where the ray c + t d (t > 0) leaves the convex polygon poly."""
    best = None
    for a, b in zip(poly, poly[1:] + poly[:1]):
        e = b - a
        m = np.array([[d[0], -e[0]], [d[1], -e[1]]])
        if abs(np.linalg.det(m)) < 1e-9:
            continue
        t, u = np.linalg.solve(m, (a - c)[:2])
        if t > 0 and -1e-9 <= u <= 1 + 1e-9:
            best = t if best is None else min(best, t)
    return c + best * d


class F16(Base):
    def construct(self):
        H = hull(NAILS)
        assert len(H) == 8
        hp = [sc(p) for p in H]
        inside = [p for p in NAILS if p not in H]
        nail_pt = {p: sc(p) for p in NAILS}

        board = RoundedRectangle(corner_radius=0.16, width=7.0, height=5.4).set_stroke(KRAFT, 1.8).set_fill(KRAFT, 0.13)
        board.move_to(OFF + np.array([0, 0.05, 0]))
        nails = {p: Dot(nail_pt[p], radius=0.1, color=BLUE).set_z_index(3) for p in NAILS}
        fe = note("for example").next_to(board, DOWN, buff=0.12).align_to(board, LEFT)
        self.at("w:points")
        self.play(FadeIn(board), LaggedStart(*[GrowFromCenter(nails[p]) for p in NAILS], lag_ratio=0.06), FadeIn(fe),
                  run_time=0.9)

        # s1 · the definition; the dots become nails
        cap = VGroup(T("convex hull:", size=28, color=AMBER, weight=BOLD),
                     T("the smallest convex polygon", size=24, color=INK),
                     T("containing them all", size=24, color=INK)).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
        cap.move_to([4.6, 2.2, 0]).align_to([2.75, 0, 0], LEFT)
        self.at("w:convex")
        self.play(FadeIn(cap, shift=0.1 * UP), run_time=0.5)
        shadows = VGroup(*[Line(nail_pt[p], nail_pt[p] + np.array([0.2, -0.16, 0])).set_stroke(SLATE, 6, opacity=0.6)
                           .set_z_index(2) for p in NAILS])
        self.at("w:nail")
        self.play(LaggedStart(*[Create(s) for s in shadows], lag_ratio=0.05), run_time=0.5)

        # s2 · the band: a stretched circle, let go onto ConvexHull(*nails)
        c = sum(hp) / len(hp)
        # the stretched band: an ellipse well outside every nail, inside the board
        bc = board.get_center()
        rx, ry = 3.35, 2.55
        assert all(((q - bc)[0] / rx) ** 2 + ((q - bc)[1] / ry) ** 2 < 0.9 for q in nail_pt.values())
        M = 120
        circ_pts = [bc + np.array([rx * math.cos(TAU * k / M), ry * math.sin(TAU * k / M), 0]) for k in range(M)]
        hull_pts = [ray_hit(c, (q - c) / np.linalg.norm(q - c), hp) for q in circ_pts]
        band = VMobject().set_points_as_corners(circ_pts + circ_pts[:1]).set_stroke(AMBER, 4).set_z_index(1)
        target = VMobject().set_points_as_corners(hull_pts + hull_pts[:1]).set_stroke(AMBER, 4).set_z_index(1)
        self.at("w:rubber")
        self.play(Create(band), run_time=0.6)
        self.at("w:let")
        self.play(Transform(band, target), run_time=0.8, rate_func=rate_functions.ease_out_back)
        tight = ConvexHull(*[sc(p) for p in NAILS]).set_stroke(AMBER, 4).set_fill(AMBER, 0.06).set_z_index(1)
        self.remove(band)
        self.add(tight)

        # s3 · the nails where the band turns light amber, round the hull
        corners = VGroup(*[nails[p] for p in H])
        eight = T("8 corners", size=28, color=AMBER).move_to([4.6, 0.75, 0]).align_to(cap, LEFT)
        rest = T("4 nails inside", size=22, color=BLUE).next_to(eight, DOWN, buff=0.14).align_to(eight, LEFT)
        self.at("w:turn")
        self.play(LaggedStart(*[Succession(nails[p].animate(run_time=0.15).set_color(AMBER),
                                           Indicate(nails[p], color=AMBER, scale_factor=1.6, run_time=0.35)) for p in H],
                              lag_ratio=0.12), FadeIn(eight), FadeIn(rest), run_time=self.fit(1.2, "s4"))

        # s4 · the meter: 4,096 subsets; the corners numbered in order; a check
        meter = Meter(0, "subsets of 12 nails", **METER_KW)
        self.at("s4")
        self.play(FadeIn(meter, shift=0.2 * UP), run_time=0.5)
        self.at("w:subsets")
        self.play(meter.roll_to(4096, run_time=0.8), run_time=0.8)
        nums = VGroup()
        for k, p in enumerate(hp):
            u = (p - c) / np.linalg.norm(p - c)
            nums.add(N(str(k + 1), size=22, color=AMBER).move_to(p + 0.36 * u))
        self.at("w:order")
        self.play(LaggedStart(*[FadeIn(n, scale=0.5) for n in nums], lag_ratio=0.15), run_time=0.9)
        ck = check(s=0.42).move_to([4.75, -0.75, 0]).align_to(cap, LEFT)
        ck_t = T("found quickly", size=24, color=GREEN).next_to(ck, RIGHT, buff=0.15)
        self.at("w:quickly")
        self.play(Create(ck), FadeIn(ck_t), run_time=self.fit(0.5, self.tm["duration"]))
        self.finish()
