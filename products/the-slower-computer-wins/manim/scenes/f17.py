"""F17 · What they share (S4.5). Device: four meter readings poured into one haystack with one glowing needle;
then the city grid's shortest path (callback to S4.1) ridden by a van, a packet and a car."""
import heapq
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# copied unchanged from f13.py so the grid, its distances and its shortest path match S4.1
# ---------------------------------------------------------------- the city grid (copy this block to recall it)
class CityGrid(VGroup):
    """A 6 x 6 grid of intersections (illustration). Nodes are (col, row), row 0 at the top.
    Parts: streets {edge: Line}, dots {node: Dot}, labels {edge: VGroup(bg, number)} (km, 1..4, seed 7),
    and the shortest path from (0, 0) to (5, 5): self.path (node list), self.total (km)."""
    K = 6

    def __init__(self, center=(-1.9, 0.05, 0), spacing=0.95, seed=7, **kw):
        super().__init__(**kw)
        K = self.K
        self.spacing = spacing
        c = np.array(center, dtype=float)
        self.origin = c + spacing * (K - 1) / 2 * np.array([-1, 1, 0])
        rng = random.Random(seed)
        self.edges = []
        for r in range(K):
            for q in range(K):
                if q + 1 < K:
                    self.edges.append(((q, r), (q + 1, r)))
                if r + 1 < K:
                    self.edges.append(((q, r), (q, r + 1)))
        self.w = {e: rng.randint(1, 4) for e in self.edges}
        self.streets = {e: Line(self.pos(e[0]), self.pos(e[1])).set_stroke(SLATE, 7, opacity=0.55) for e in self.edges}
        self.dots = {(q, r): Dot(self.pos((q, r)), radius=0.07, color=SLATE) for r in range(K) for q in range(K)}
        self.labels = {}
        for e in self.edges:
            n = N(str(self.w[e]), size=20, color=TEAL)
            n.move_to((self.pos(e[0]) + self.pos(e[1])) / 2)
            lab = VGroup(BackgroundRectangle(n, color=BG, fill_opacity=1, buff=0.04), n)
            lab.set_z_index(3)
            self.labels[e] = lab
        self.street_g = VGroup(*self.streets.values())
        self.dot_g = VGroup(*self.dots.values())
        self.label_g = VGroup(*self.labels.values())
        self.add(self.street_g, self.dot_g, self.label_g)
        self.path, self.total = self.shortest((0, 0), (K - 1, K - 1))

    def pos(self, node):
        q, r = node
        return self.origin + self.spacing * np.array([q, -r, 0])

    def weight(self, a, b):
        return self.w.get((a, b), self.w.get((b, a)))

    def nbrs(self, n):
        q, r = n
        for d in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            m = (q + d[0], r + d[1])
            if 0 <= m[0] < self.K and 0 <= m[1] < self.K:
                yield m

    def shortest(self, s, t):
        dist, prev, pq = {s: 0}, {}, [(0, s)]
        while pq:
            d, u = heapq.heappop(pq)
            if d > dist[u]:
                continue
            for v in self.nbrs(u):
                nd = d + self.weight(u, v)
                if nd < dist.get(v, 1e9):
                    dist[v], prev[v] = nd, u
                    heapq.heappush(pq, (nd, v))
        path, u = [t], t
        while u != s:
            u = prev[u]
            path.append(u)
        return path[::-1], dist[t]

    def route(self, nodes, color=TEAL, width=6):
        """A polyline through intersections (checked: neighbours, never revisiting)."""
        assert len(set(nodes)) == len(nodes)
        assert all(abs(a[0] - b[0]) + abs(a[1] - b[1]) == 1 for a, b in zip(nodes, nodes[1:]))
        return VMobject().set_points_as_corners([self.pos(n) for n in nodes]).set_stroke(color, width)


# three self-avoiding corner-to-corner routes, drawn and erased in turn
ROUTES = [
    [(0, 0), (0, 1), (1, 1), (1, 0), (2, 0), (3, 0), (3, 1), (2, 1), (2, 2), (2, 3), (1, 3), (1, 2), (0, 2), (0, 3),
     (0, 4), (1, 4), (2, 4), (3, 4), (3, 3), (3, 2), (4, 2), (5, 2), (5, 3), (4, 3), (4, 4), (4, 5), (5, 5)],
    [(0, 0), (1, 0), (2, 0), (3, 0), (4, 0), (5, 0), (5, 1), (4, 1), (3, 1), (2, 1), (1, 1), (0, 1), (0, 2), (1, 2),
     (2, 2), (3, 2), (4, 2), (5, 2), (5, 3), (4, 3), (3, 3), (2, 3), (1, 3), (0, 3), (0, 4), (0, 5), (1, 5), (1, 4),
     (2, 4), (3, 4), (3, 5), (4, 5), (5, 5)],
    [(0, 0), (0, 1), (0, 2), (0, 3), (1, 3), (1, 2), (1, 1), (2, 1), (3, 1), (3, 2), (2, 2), (2, 3), (2, 4), (3, 4),
     (4, 4), (4, 3), (4, 2), (5, 2), (5, 3), (5, 4), (5, 5)],
]




def van():
    body = RoundedRectangle(corner_radius=0.04, width=0.36, height=0.2).set_stroke(AMBER, 2).set_fill(AMBER, 0.85)
    cab = RoundedRectangle(corner_radius=0.03, width=0.15, height=0.15).set_stroke(AMBER, 2).set_fill(AMBER, 0.55)
    cab.next_to(body, RIGHT, buff=0.01).align_to(body, DOWN)
    wheels = VGroup(*[Circle(radius=0.05).set_stroke(BG, 1.5).set_fill(INK, 1).move_to(body.get_bottom() + [dx, 0, 0])
                      for dx in (-0.1, 0.2)])
    return VGroup(body, cab, wheels).set_z_index(6)


def gauge(c, r=0.7):
    arc = Arc(radius=r, start_angle=0, angle=PI, arc_center=c).set_stroke(SLATE, 4)
    ticks = VGroup(*[Line(c + (r - 0.12) * np.array([math.cos(a), math.sin(a), 0]), c + r * np.array([math.cos(a), math.sin(a), 0]))
                     .set_stroke(SLATE, 2) for a in np.linspace(0, PI, 5)])
    e = T("E", size=20, color=DIM).move_to(c + [r + 0.05, -0.2, 0])
    f = T("F", size=20, color=DIM).move_to(c + [-r - 0.05, -0.2, 0])
    hub = Dot(c, radius=0.06, color=INK)
    return VGroup(arc, ticks, e, f, hub)


def needle(c, frac, r=0.6, color=AMBER, dashed=False):
    a = PI * (1 - frac)
    ln = Line(c, c + r * np.array([math.cos(a), math.sin(a), 0])).set_stroke(color, 4)
    return DashedLine(ln.get_start(), ln.get_end(), dash_length=0.07).set_stroke(color, 3) if dashed else ln


class F17(Base):
    def construct(self):
        head = T("two things in common", size=40, color=INK).move_to([0, 0.3, 0])
        self.at("w:two")
        self.play(FadeIn(head, shift=0.15 * UP), run_time=0.6)

        # ---- s1: four readings, one haystack, one needle
        specs = [(1262816, "routes"), (16384, "pairs"), (720, "orders"), (4096, "subsets")]
        meters = VGroup(*[Meter(0, cap, digits=len(str(v)), size=24, at=ORIGIN) for v, cap in specs])
        meters.arrange(RIGHT, buff=0.85).move_to([0, 2.3, 0])
        self.at("w:candidate")
        self.play(FadeOut(head), FadeIn(meters, shift=0.2 * DOWN), run_time=0.5)
        self.play(*[m.roll_to(v, run_time=0.9) for m, (v, _) in zip(meters, specs)], run_time=0.9)

        rng = np.random.default_rng(17)
        straws, starts = VGroup(), []
        base, top, half = -2.35, -0.35, 2.7
        for i in range(160):
            x = rng.uniform(-half, half)
            hmax = base + (top - base) * (1 - (x / half) ** 2)
            y = rng.uniform(base + 0.05, max(base + 0.1, hmax))
            L = rng.uniform(0.28, 0.5)
            ang = rng.uniform(-0.9, 0.9) + (PI / 2 if rng.random() < 0.3 else 0)
            st = Line(ORIGIN, L * RIGHT).set_stroke(rng.choice([SLATE, DIM, PAPER]), 2.2, opacity=0.75).rotate(ang)
            st.move_to([x, y, 0])
            straws.add(st)
            starts.append(meters[i % 4].frame.get_bottom() + 0.2 * DOWN)
        self.at("w:majority")
        tips = [m.animate(rate_func=there_and_back).rotate(-0.25) for m in meters]
        flies = [FadeIn(s, target_position=p, scale=0.4) for s, p in zip(straws, starts)]
        self.play(*tips, run_time=0.8)
        self.play(LaggedStart(*flies, lag_ratio=0.012), run_time=self.fit(2.6, "w:best"))

        npos = np.array([0.55, -1.55, 0])
        ndl = Line(npos + [-0.32, -0.12, 0], npos + [0.32, 0.12, 0])
        glow = VGroup(ndl.copy().set_stroke(GREEN, 16, opacity=0.18), ndl.copy().set_stroke(GREEN, 9, opacity=0.3),
                      ndl.copy().set_stroke(GREEN, 4)).set_z_index(4)
        ring = Circle(radius=0.6).set_stroke(TEAL, 4).move_to(npos).set_z_index(4)
        cap = T("the one that works, or the best", size=26, color=INK).move_to([0, -2.85, 0])
        self.at("w:best")
        self.play(straws.animate.set_opacity(0.4), FadeIn(glow, scale=0.5), run_time=0.5)
        self.play(Create(ring), FadeIn(cap, shift=0.1 * UP), run_time=self.fit(0.7, "s2"))

        # ---- s2: the city grid returns with its shortest path
        g = CityGrid(center=(-2.75, -0.05, 0))
        sd = Dot(g.pos((0, 0)), radius=0.15, color=BLUE).set_z_index(4)
        td = Dot(g.pos((5, 5)), radius=0.15, color=AMBER).set_z_index(4)
        path_pts = [g.pos(n) for n in g.path]
        green = VMobject().set_points_as_corners(path_pts).set_stroke(GREEN, 7).set_z_index(2)
        g.label_g.set_opacity(0.55)
        self.at("s2")
        self.play(FadeOut(VGroup(meters, straws, glow, ring, cap)), run_time=0.4)
        self.play(FadeIn(g), FadeIn(sd), FadeIn(td), run_time=0.5)
        self.play(Create(green), run_time=self.fit(0.6, "w:trucking"))

        # trucking: van rides the path; a fuel gauge drops less than the dashed longer route's would
        longer = ROUTES[2]
        long_km = sum(g.weight(a, b) for a, b in zip(longer, longer[1:]))
        dashed = DashedVMobject(g.route(longer, color=PAPER, width=4), num_dashes=90).set_stroke(PAPER, 4, opacity=0.9).set_z_index(3)
        gc = np.array([2.2, 1.45, 0])
        gg = gauge(gc)
        TANK = 60.0
        full = needle(gc, 0.0)
        r1 = VGroup(T("fuel and labour", size=22, color=INK),
                    VGroup(Line(ORIGIN, 0.45 * RIGHT).set_stroke(GREEN, 6), N(f"{g.total} km", size=22, color=GREEN)).arrange(RIGHT, buff=0.15),
                    VGroup(DashedLine(ORIGIN, 0.45 * RIGHT, dash_length=0.07).set_stroke(DIM, 4),
                           N(f"{long_km} km", size=22, color=DIM)).arrange(RIGHT, buff=0.15)).arrange(DOWN, buff=0.14, aligned_edge=LEFT)
        r1.move_to([3.3, 1.55, 0], aligned_edge=LEFT)
        v = van().move_to(path_pts[0])
        self.at("w:trucking")
        self.play(Create(dashed), FadeIn(gg), FadeIn(full), FadeIn(r1[0]), FadeIn(v, scale=0.5), run_time=0.6)
        self.play(MoveAlongPath(v, green.copy()), Transform(full, needle(gc, g.total / TANK)), FadeIn(r1[1]),
                  run_time=self.fit(2.2, "w:fuel"), rate_func=linear)
        ghost = needle(gc, long_km / TANK, color=DIM, dashed=True)
        self.at("w:fuel")
        self.play(Create(ghost), FadeIn(r1[2]), run_time=self.fit(0.6, "s3"))

        # router: a packet, faster
        pk = Square(0.2).set_stroke(BLUE, 2).set_fill(BLUE, 0.8).set_z_index(6).move_to(path_pts[0])
        icon2 = Square(0.26).set_stroke(BLUE, 2).set_fill(BLUE, 0.8)
        r2 = VGroup(icon2, T("a message, sent quickly", size=22, color=INK)).arrange(RIGHT, buff=0.25)
        r2.move_to([1.45, -0.25, 0], aligned_edge=LEFT)
        self.at("w:router")
        self.play(FadeOut(v), FadeIn(r2), FadeIn(pk, scale=0.4), run_time=0.5)
        self.at("w:send")
        self.play(MoveAlongPath(pk, green.copy()), run_time=0.9, rate_func=smooth)
        self.play(Flash(pk, color=BLUE, line_length=0.15, flash_radius=0.25), run_time=self.fit(0.5, "s4"))

        # directions: New York to Boston, a driving line with turn arrows
        ny = T("New York", size=22, color=BLUE).next_to(sd, LEFT, buff=0.2)
        bo = T("Boston", size=22, color=AMBER).next_to(td, RIGHT, buff=0.2)
        turn = Arrow(LEFT, RIGHT, buff=0).set_stroke(AMBER, 4)
        icon3 = VGroup(Line([0, -0.15, 0], [0, 0.05, 0]), Arrow([0, 0.05, 0], [0.25, 0.05, 0], buff=0, stroke_width=4,
                                                                max_tip_length_to_length_ratio=0.5)).set_color(AMBER)
        r3 = VGroup(icon3, T("good directions", size=22, color=INK)).arrange(RIGHT, buff=0.25)
        r3.move_to([1.45, -1.75, 0], aligned_edge=LEFT)
        self.at("w:driving")
        self.play(FadeOut(pk), FadeIn(r3), run_time=0.5)
        self.at("w:new york")
        self.play(FadeIn(ny, shift=0.1 * RIGHT), run_time=0.4)
        self.at("w:boston")
        self.play(FadeIn(bo, shift=0.1 * LEFT), run_time=0.4)
        drive = VMobject().set_points_as_corners(path_pts).set_stroke(INK, 3).set_z_index(5)
        arrows = VGroup()
        for a, b, c in zip(g.path, g.path[1:], g.path[2:]):
            d1 = g.pos(b) - g.pos(a)
            d2 = g.pos(c) - g.pos(b)
            if np.linalg.norm(np.cross(d1, d2)) > 1e-6:
                u = d2 / np.linalg.norm(d2)
                arrows.add(Arrow(g.pos(b) + 0.12 * u, g.pos(b) + 0.48 * u, buff=0, stroke_width=5,
                                 max_tip_length_to_length_ratio=0.5, color=AMBER).set_z_index(6))
        self.at("w:directions")
        self.play(Create(drive), LaggedStart(*[GrowArrow(a) for a in arrows], lag_ratio=0.2),
                  run_time=self.fit(1.3, self.tm["duration"]))
        self.finish()
