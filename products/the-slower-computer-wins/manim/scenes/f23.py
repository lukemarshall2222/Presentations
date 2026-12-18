"""F23 · Your turn: alike and different (S5.5). Pause beat. Device: the path laid over the loop
(callbacks to S4.1's city grid and S5.4's delivery depot)."""
import heapq
import random
import sys
from itertools import permutations
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# copied unchanged from f13.py (the city grid of S4.1)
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



# copied unchanged from f22.py (the delivery depot of S5.4)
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




def grid_picture():
    """The S4.1 grid, small and without distances: streets, the shortest path (green), start and finish."""
    g = CityGrid(center=(0, 0, 0), spacing=0.52)
    g.remove(g.label_g)
    g.street_g.set_stroke(width=4)
    for d in g.dots.values():
        d.scale(0.7)
    path = VMobject().set_points_as_corners([g.pos(n) for n in g.path]).set_stroke(GREEN, 6).set_z_index(2)
    s = Dot(g.pos((0, 0)), radius=0.11, color=BLUE).set_z_index(4)
    t = Dot(g.pos((5, 5)), radius=0.11, color=AMBER).set_z_index(4)
    return VGroup(g, path, s, t)


def depot_picture():
    """The S5.4 depot, small: the map, the best loop (green), the depot and seven pins."""
    m = DepotMap(center=(0, 0, 0), unit=0.3)
    loop = m.loop(BEST, GREEN, 6).set_z_index(4)
    dp = depot_building(m.p(DEPOT)).scale(0.7)
    pins = VGroup(*[pin(m.p(s)).scale(0.6, about_point=m.p(s)) for s in STOPS])
    return VGroup(m, loop, dp, pins)


class F23(Base):
    def construct(self):
        L, R = np.array([-3.4, 0.45, 0]), np.array([3.4, 0.45, 0])
        gp = grid_picture().move_to(L)
        dpic = depot_picture()
        dpic.scale_to_fit_height(gp.height).move_to(R)
        lab_g = T("shortest path", size=24, color=INK).next_to(gp, DOWN, buff=0.2)
        lab_d = T("travelling salesman", size=24, color=INK).next_to(dpic, DOWN, buff=0.2)
        self.at("w:shortest")
        self.play(FadeIn(gp, scale=0.9), FadeIn(lab_g), run_time=0.7)
        self.at("w:travelling")
        self.play(FadeIn(dpic, scale=0.9), FadeIn(lab_d), run_time=0.7)

        q = VGroup(T("How are they alike?", size=26, color=INK), T("How are they different?", size=26, color=INK)).arrange(DOWN, buff=0.12, aligned_edge=LEFT)
        qc = card(q, pad=0.22, color=AMBER, fill=GRID, r=0.12)
        qc.move_to([-SAFE_X + qc.width / 2 + 0.1, -2.6, 0])
        self.at("w:different")
        self.play(FadeIn(qc, shift=0.2 * UP), run_time=0.6)

        # ---- s1: the pause
        ring = self.ring()
        self.at("w:turn")
        self.play(FadeIn(ring), run_time=0.5)
        self.countdown()

        # ---- s2: alike: lay the path over the loop
        C = np.array([0, 0.3, 0])
        self.at("s2")
        H = 3.0
        self.play(FadeOut(ring), FadeOut(qc), FadeOut(lab_g), FadeOut(lab_d),
                  gp.animate.scale_to_fit_height(H).move_to(C), dpic.animate.scale_to_fit_height(H).move_to(C),
                  run_time=self.fit(0.9, "w:distance"))
        cap = T("least total distance", size=30, color=TEAL).move_to([0, 2.45, 0])
        self.at("w:distance")
        self.play(gp[1].animate.set_stroke(TEAL), dpic[1].animate.set_stroke(TEAL), FadeIn(cap, shift=0.1 * DOWN),
                  run_time=0.6)

        mg = Meter(1262816, "routes, s to t", digits=7, size=24, at=np.array([L[0], -2.55, 0]))
        md = Meter(5040, "orders of 7 stops", digits=4, size=24, at=np.array([R[0], -2.55, 0]))
        self.at("w:candidate")
        self.play(FadeIn(mg, shift=0.2 * UP), FadeIn(md, shift=0.2 * UP), run_time=0.6)

        # ---- s3: different: pull them apart again
        self.at("s3")
        h2 = 3.5
        self.play(FadeOut(cap), gp.animate.scale_to_fit_height(h2).move_to(L + 0.15 * UP),
                  dpic.animate.scale_to_fit_height(h2 * 0.92).move_to(R + 0.15 * UP), run_time=self.fit(0.8, "w:one"))
        g = gp[0]
        s_lab = X("s", color=BLUE, size=40).next_to(gp[2], LEFT, buff=0.15)
        t_lab = X("t", color=AMBER, size=40).next_to(gp[3], RIGHT, buff=0.15)
        self.at("w:one")
        self.play(Flash(gp[2], color=BLUE, flash_radius=0.3), Flash(gp[3], color=AMBER, flash_radius=0.3),
                  FadeIn(s_lab), FadeIn(t_lab), run_time=self.fit(0.8, "w:every"))
        pins = dpic[3]
        self.at("w:every")
        self.play(LaggedStart(*[Indicate(pins[i], color=AMBER, scale_factor=1.6) for i in BEST], lag_ratio=0.35),
                  run_time=self.fit(1.4, "w:home"))
        self.at("w:home")
        self.play(Indicate(dpic[2], color=AMBER, scale_factor=1.5), run_time=0.7)

        ok = VGroup(check(s=0.34), T("efficient", size=26, color=GREEN)).arrange(RIGHT, buff=0.15)
        ok.next_to(gp, UP, buff=0.2)
        self.at("w:efficient")
        self.play(gp[1].animate.set_stroke(GREEN), FadeIn(ok, shift=0.1 * DOWN), run_time=0.6)
        npt = label_tag("NP-complete", size=24, color=RED).next_to(dpic, UP, buff=0.2)
        none = note("no efficient algorithm known", size=20).next_to(md, UP, buff=0.15)
        self.at("w:none")
        self.play(FadeIn(npt, shift=0.1 * DOWN), FadeIn(none), run_time=self.fit(0.7, self.tm["duration"]))
        self.finish()
