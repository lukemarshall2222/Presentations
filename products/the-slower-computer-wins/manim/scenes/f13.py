"""F13 · The shortest route (S4.1). Device: the city grid (recalled in S4.5); the candidate meter's debut."""
import heapq
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# The candidate meter as it looks in S4.1–S4.4 (same constructor in f13–f16).
METER_KW = dict(digits=7, size=26)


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


class F13(Base):
    def construct(self):
        head = T("easy to state, hopeless to try everything", size=32, color=INK).move_to([0, 0.2, 0])
        self.at("w:easy")
        self.play(FadeIn(head, shift=0.15 * UP), run_time=0.6)

        g = CityGrid()
        illu = note("for example: distances in km").move_to([3.75, 2.75, 0])
        self.at("w:road")
        self.play(FadeOut(head), Create(g.street_g, lag_ratio=0.02), FadeIn(g.dot_g), FadeIn(illu), run_time=0.9)
        self.at("w:distance")
        self.play(LaggedStart(*[FadeIn(l, scale=0.6) for l in g.labels.values()], lag_ratio=0.015), run_time=1.2)

        # s1 · start and finish
        s_node, t_node = (0, 0), (5, 5)
        sd = Dot(g.pos(s_node), radius=0.15, color=BLUE).set_z_index(4)
        td = Dot(g.pos(t_node), radius=0.15, color=AMBER).set_z_index(4)
        st = T("start", size=22, color=BLUE).next_to(sd, LEFT, buff=0.18)
        ft = T("finish", size=22, color=AMBER).next_to(td, RIGHT, buff=0.18)
        self.at("w:shortest")
        self.play(GrowFromCenter(sd), GrowFromCenter(td), FadeIn(st), FadeIn(ft), run_time=0.5)

        # s2 · three routes, each drawn and erased; the meter debuts and rolls
        rts = [g.route(r).set_z_index(1) for r in ROUTES]
        self.at("w:cross")
        self.play(Create(rts[0]), run_time=0.9, rate_func=linear)
        meter = Meter(0, "routes", **METER_KW)
        self.at("w:number")
        self.play(ReplacementTransform(rts[0], rts[1]), FadeIn(meter, shift=0.2 * UP), run_time=0.7)
        self.at("w:routes")
        self.play(ReplacementTransform(rts[1], rts[2]), run_time=0.6)
        nl = VGroup(T("6 × 6 grid", size=20, color=DIM), T("5 × 5: 8,512", size=20, color=DIM),
                    T("4 × 4: 184", size=20, color=DIM)).arrange(DOWN, buff=0.08, aligned_edge=RIGHT)
        nl.next_to(meter, UP, buff=0.18).align_to(meter, RIGHT)
        self.at("w:enormous")
        self.play(meter.roll_to(1262816, run_time=0.9), FadeIn(nl), run_time=0.9)

        # s3 · the map becomes a graph
        self.at("s3")
        self.play(FadeOut(rts[2]), run_time=0.4)
        defn = VGroup(T("graph:", size=24, color=INK, weight=BOLD),
                      T("vertices joined by edges,", size=22, color=PAPER),
                      T("each edge with a length", size=22, color=PAPER)).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
        defn.move_to([3.6, 1.5, 0]).align_to([1.75, 0, 0], LEFT)
        self.at("w:graph")
        self.play(*[l.animate.set_stroke(PAPER, 2, opacity=0.8) for l in g.streets.values()],
                  *[Transform(d, Circle(radius=0.11).set_stroke(SLATE, 2.4).set_fill(GRID, 1).move_to(d))
                    for d in g.dots.values()],
                  FadeIn(defn), run_time=0.8)
        s_lab = X("s", color=BLUE, size=44).move_to(st)
        t_lab = X("t", color=AMBER, size=44).move_to(ft)
        self.at("w:vertex")
        self.play(ReplacementTransform(st, s_lab), ReplacementTransform(ft, t_lab), run_time=0.5)

        # on "done ... efficiently." the shortest path draws in green, edge by edge, and its total appears
        segs = [Line(g.pos(a), g.pos(b)).set_stroke(GREEN, 7).set_z_index(2) for a, b in zip(g.path, g.path[1:])]
        tot = T(f"shortest: {g.total} km", size=24, color=GREEN).move_to([1.75, -1.55, 0], aligned_edge=LEFT)
        self.at("w:done")
        self.play(Succession(*[Create(s, rate_func=linear) for s in segs]), run_time=0.8)
        self.play(FadeIn(tot, shift=0.1 * LEFT), run_time=self.fit(0.4, self.tm["duration"]))
        self.finish()
