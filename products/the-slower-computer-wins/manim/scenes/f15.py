"""F15 · Parts before the parts that use them (S4.3). Device: a tangle of parts combing out into one row.
Showpiece: DiGraph with an animated change_layout to a fixed one-row topological order."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

METER_KW = dict(digits=7, size=26)     # the candidate meter, as in f13–f16

PARTS = ["bracket", "bolt", "wheel", "axle", "frame", "cart"]
# part -> the part that uses it (illustration; 720 orders, 18 valid, checked in check/check.py)
USES = [("bolt", "axle"), ("bolt", "wheel"), ("bolt", "frame"), ("bracket", "frame"),
        ("frame", "cart"), ("axle", "cart"), ("wheel", "cart")]
ORDER = ["bracket", "bolt", "wheel", "axle", "frame", "cart"]   # a valid order: the row
TW, TH = 1.3, 0.55
ROW_Y = -1.55
ROW_X = [-5.3 + 1.5 * k for k in range(6)]
ARC = 1.9        # path_arc of the row's edges (radians), so each leaves the tile top at ~55 degrees


def part_tile(name):
    box = RoundedRectangle(corner_radius=0.08, width=TW, height=TH).set_stroke(SLATE, 2.2).set_fill(GRID, 1)
    return VGroup(box, T(name, size=22, color=INK).move_to(box))


class PartsGraph(DiGraph):
    """A DiGraph whose edges blend from straight centre-to-centre arrows (blend = 0, the tangle) to arcs between
    the tiles' tops (blend = 1, the row), redrawn every frame from the vertices' current positions."""
    blend = 0.0

    def set_anchors(self, order):
        idx = {v: i for i, v in enumerate(order)}
        self.anchor = {}
        for v in order:
            outs = sorted([e for e in self.edges if e[0] == v], key=lambda e: -idx[e[1]])
            ins = sorted([e for e in self.edges if e[1] == v], key=lambda e: idx[e[0]])
            for k, e in enumerate(outs):
                self.anchor[(e, 0)] = 0.12 + 0.36 * k / max(1, len(outs) - 1) if len(outs) > 1 else 0.3
            for k, e in enumerate(ins):
                self.anchor[(e, 1)] = -0.48 + 0.36 * k / max(1, len(ins) - 1) if len(ins) > 1 else -0.3

    def update_edges(self, graph):
        a = graph.blend
        for (u, v), edge in graph.edges.items():
            mu, mv = graph[u], graph[v]
            cu, cv = mu.get_center(), mv.get_center()
            d = cv - cu
            n = d / (np.linalg.norm(d) + 1e-9)
            s0 = mu[0].get_boundary_point(n) + 0.06 * n
            e0 = mv[0].get_boundary_point(-n) - 0.06 * n
            if a > 0:
                s1 = mu[0].get_top() + np.array([graph.anchor[((u, v), 0)], 0.03, 0])
                e1 = mv[0].get_top() + np.array([graph.anchor[((u, v), 1)], 0.03, 0])
                s, e = (1 - a) * s0 + a * s1, (1 - a) * e0 + a * e1
            else:
                s, e = s0, e0
            tip = edge.pop_tips()[0]
            # Line.set_points_by_ends reads self.path_arc, not its path_arc argument (Manim 0.22.1), so set both
            edge.path_arc = -ARC * a
            edge.set_points_by_ends(s, e, buff=0, path_arc=-ARC * a)
            edge.add_tip(tip)
        return graph


class F15(Base):
    def construct(self):
        # the tangle: six tiles round a loose ring, placed so the arrows cross
        c0 = np.array([-2.0, 1.15, 0])
        spots = {}
        for name, ang in zip(["bolt", "cart", "bracket", "wheel", "frame", "axle"], [90, 150, 210, 270, 330, 30]):
            r = math.radians(ang)
            spots[name] = c0 + np.array([3.0 * math.cos(r), 1.35 * math.sin(r), 0])
        tiles = {p: part_tile(p) for p in PARTS}
        g = PartsGraph(PARTS, USES, layout=spots, vertex_mobjects=tiles,
                       edge_config={"stroke_color": LILAC, "stroke_width": 3,
                                    "tip_config": {"tip_length": 0.18, "tip_width": 0.16}})
        g.clear_updaters()
        g.set_anchors(ORDER)
        g.update_edges(g)
        for e in g.edges.values():
            e.set_color(LILAC)
        illu = note("illustration").move_to([-2.0, 2.85, 0]).shift(2.6 * LEFT)

        self.at("w:library")
        self.play(LaggedStart(*[FadeIn(tiles[p], scale=0.8) for p in PARTS], lag_ratio=0.12), FadeIn(illu), run_time=0.8)
        self.at("w:other")
        self.play(LaggedStart(*[Create(g.edges[e]) for e in USES], lag_ratio=0.12), run_time=self.fit(0.9, "s1"))
        self.remove(*tiles.values(), *g.edges.values())
        self.add(g)

        # s1 · a row of six empty slots
        slots = VGroup(*[RoundedRectangle(corner_radius=0.08, width=TW + 0.06, height=TH + 0.06)
                         .set_stroke(SLATE, 1.6).set_fill(BG, 1).move_to([x, ROW_Y, 0]) for x in ROW_X])
        for s in slots:
            s.set_stroke(opacity=0.6)
        slot_cap = T("each part before anything that uses it", size=24, color=PAPER).next_to(slots, DOWN, buff=0.3)
        slots.set_z_index(-2)
        self.at("w:before")
        self.play(LaggedStart(*[FadeIn(s, shift=0.1 * UP) for s in slots], lag_ratio=0.1), FadeIn(slot_cap), run_time=0.7)

        # s2 · the meter: 720 orders, 18 valid; the chart of 2^n against n!
        meter = Meter(0, "orders", **METER_KW)
        self.at("s2")
        self.play(FadeIn(meter, shift=0.2 * UP), run_time=0.5)
        self.at("w:factorial")
        self.play(meter.roll_to(720, run_time=0.8), run_time=0.8)

        ox, oy, w, h = 3.4, 0.35, 2.9, 2.2
        ymax = 3.0      # log10 scale: up to 1,000

        def cp(n, v):
            return np.array([ox + w * (n - 0.5) / 8, oy + h * min(math.log10(v), ymax) / ymax, 0])
        axes = VGroup(Line([ox, oy, 0], [ox + w, oy, 0]), Line([ox, oy, 0], [ox, oy + h + 0.15, 0])).set_stroke(AXIS, 2)
        ticks = VGroup(*[N(str(n), size=20, color=DIM).move_to(cp(n, 1) + 0.25 * DOWN) for n in (1, 4, 8)])
        ticks.add(note("log scale").next_to(axes[1].get_top(), RIGHT, buff=0.12))
        two = [Dot(cp(n, 2 ** n), radius=0.07, color=PAPER) for n in range(1, 9)]
        fac = [Dot(cp(n, math.factorial(n)), radius=0.07, color=RED) for n in range(1, 9)]
        l2 = X(r"2^n", color=PAPER, size=34).next_to(cp(8, 256), DOWN, buff=0.18)
        lf = X(r"n!", color=RED, size=34).next_to(cp(6, 720), LEFT, buff=0.2)
        nlab = X(r"n", color=DIM, size=30).next_to(axes[0], RIGHT, buff=0.1)
        self.at("w:exponential")
        self.play(Create(axes), FadeIn(ticks), FadeIn(nlab), run_time=0.3)
        pairs = []
        for n in range(1, 9):
            a = [GrowFromCenter(two[n - 1])]
            if n <= 6:
                a.append(GrowFromCenter(fac[n - 1]))
            else:
                # off the top: the n! dot races up past the chart and fades
                fac[n - 1].move_to(cp(n, 1))
                a.append(fac[n - 1].animate.move_to(cp(n, 1) + (h + 0.8) * UP).set_opacity(0))
            pairs.append(AnimationGroup(*a))
        up = Arrow(cp(7.5, 1000) + 0.05 * UP, cp(7.5, 1000) + 0.5 * UP, buff=0, color=RED, stroke_width=4,
                   max_tip_length_to_length_ratio=0.4)
        n20 = mixed("20 parts: ", r"$20! \approx 2.4 \times 10^{18}$", " orders", size=20, color=DIM)
        n20.move_to([0, -0.3, 0]).align_to([SAFE_X, 0, 0], RIGHT)
        self.play(LaggedStart(*pairs, lag_ratio=0.3), FadeIn(l2), FadeIn(lf),
                  Succession(Wait(0.9), AnimationGroup(GrowArrow(up), FadeIn(n20))), run_time=self.fit(1.3, "w:so"))
        valid = T("18 valid", size=24, color=GREEN).next_to(meter, UP, buff=0.15).align_to(meter, RIGHT)
        self.at("w:check")
        self.play(FadeIn(valid, shift=0.1 * UP), run_time=0.4)

        # s3 · topological sorting: the tangle re-lays itself into the row, its arrows straightening into arcs
        start = {v: g[v].get_center().copy() for v in PARTS}
        row = {v: np.array([ROW_X[k], ROW_Y, 0]) for k, v in enumerate(ORDER)}
        topo = T("topological sorting", size=30, color=LILAC).move_to([-2.0, 1.6, 0])

        def comb(m, alpha):
            a = smooth(alpha)
            m.change_layout({v: (1 - a) * start[v] + a * row[v] for v in PARTS})
            m.blend = a
            m.update_edges(m)
        self.at("w:topological")
        self.play(UpdateFromAlphaFunc(g, comb), FadeOut(slot_cap), FadeOut(illu),
                  VGroup(axes, ticks, nlab, *two, *fac[:6], l2, lf, up, n20).animate.set_opacity(0.35), run_time=1.5)
        self.play(FadeIn(topo, shift=0.1 * DOWN), run_time=0.4)
        ok = note("each arrow points right").next_to(slots, DOWN, buff=0.3)

        # on "efficiently." every arrow points right; each lights green in turn
        self.at("w:efficiently")
        self.play(LaggedStart(*[g.edges[e].animate.set_color(GREEN) for e in sorted(USES, key=lambda e: ORDER.index(e[1]))],
                              lag_ratio=0.25),
                  FadeIn(ok), meter.animate.set_opacity(0.35), valid.animate.set_opacity(0.35),
                  run_time=self.fit(1.3, self.tm["duration"]))
        self.finish()
