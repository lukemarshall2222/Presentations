import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def inversions(p):
    return [(p[i], p[j]) for i in range(len(p)) for j in range(i + 1, len(p)) if p[i] > p[j]]


ORDER = [[3, 2, 4, 1], [3, 2, 1, 4], [2, 3, 1, 4], [2, 1, 3, 4], [1, 2, 3, 4]]
assert [len(inversions(p)) for p in ORDER] == [4, 3, 2, 1, 0]
REMOVED = [(4, 1), (3, 2), (3, 1), (2, 1)]
for a, b, r in zip(ORDER, ORDER[1:], REMOVED):
    assert set(inversions(a)) - set(inversions(b)) == {r}


class F08(Base):
    """S4.2 W: (a), one neighbour swap at a time (showpiece: Graph)."""

    def construct(self):
        self.add(strip("(a) Show: ", "$s(p) = +1$", " for an even count, −1 for an odd count"))
        tk = tk_det().mini()
        self.add(tk)
        gap = 1.35
        y0 = 0.35
        xs = [(-1.5 + k) * gap - 0.9 for k in range(4)]
        pos = lambda k: np.array([xs[k], y0, 0])
        layout = {v: pos(k) for k, v in enumerate(ORDER[0])}
        labels = {v: N(str(v), size=30, color=INK) for v in range(1, 5)}
        g = Graph([1, 2, 3, 4], inversions(ORDER[0]), layout=layout, labels=labels,
                  vertex_config={"radius": 0.34, "fill_color": GRID, "stroke_color": SLATE, "stroke_width": 2, "fill_opacity": 1},
                  edge_type=ArcEdge, edge_config={"stroke_color": RED, "stroke_width": 3.5})
        for v in g.vertices:
            g[v].set_stroke(SLATE, 2)
        edges = VGroup(*g.edges.values())
        verts = VGroup(*[g[v] for v in g.vertices])
        self.at("0.48s")
        self.play(FadeIn(verts, lag_ratio=0.15), tk.glow(TK_DET["sig"]), run_time=0.8)
        ro_pos = np.array([xs[0] + (xs[3] - xs[0]) / 2, y0 - 0.85, 0])

        def readout(c, s):
            return N(f"count {c} · s = {'+1' if s > 0 else '-1'}", size=28, color=INK).move_to(ro_pos)

        ro = readout(4, 1)
        self.at("2.40s")
        self.play(LaggedStart(*[Create(e) for e in edges], lag_ratio=0.2), FadeIn(ro), run_time=1.0)
        self.add(g)

        def hop(a, b, rt=0.7):
            pa, pb = g[a].get_center(), g[b].get_center()
            return [g[a].animate(path_arc=-PI * 0.9).move_to(pb), g[b].animate(path_arc=-PI * 0.9).move_to(pa)]

        # s1: 4 and 1 swap
        self.at("5.44s")
        self.play(g[4].animate.set_stroke(AMBER, 4), g[1].animate.set_stroke(AMBER, 4), run_time=0.3)
        self.play(*hop(4, 1), run_time=0.8)
        self.at("8.08s")
        self.play(g.animate.remove_edges((4, 1)), run_time=0.4)
        self.at("9.28s")
        self.play(Transform(ro, readout(3, 1)), g[4].animate.set_stroke(SLATE, 2), g[1].animate.set_stroke(SLATE, 2), run_time=0.4)
        cap = T("only this pair changed order", size=26, color=AMBER).move_to(ro_pos + 0.62 * DOWN)
        self.at("10.88s")
        self.play(FadeIn(cap), run_time=0.5)
        # s2: the product of differences
        fac = ["(x_3 - x_2)", "(x_3 - x_4)", "(x_3 - x_1)", "(x_2 - x_4)", "(x_2 - x_1)", "(x_4 - x_1)"]
        prod = X(*fac, size=38, color=INK).move_to([ro_pos[0], -1.45, 0])
        self.at("12.76s")
        self.play(FadeOut(cap), Write(prod), run_time=0.9)
        last = X("(x_1 - x_4)", size=38, color=RED).move_to(prod[5])
        self.at("14.16s")
        self.play(Transform(prod[5], last), run_time=0.5)
        self.at("17.60s")
        self.play(Swap(prod[1], prod[2]), Swap(prod[3], prod[4]), run_time=0.8)
        self.at("19.68s")
        self.play(Transform(ro, readout(3, -1)), run_time=0.4)
        # s3: sort, one neighbour swap per beat
        steps = [("21.36s", 3, 2, 2, 1), ("24.72s", 3, 1, 1, -1), ("26.60s", 2, 1, 0, 1)]
        for w, a, b, c, s in steps:
            self.at(w)
            self.play(*hop(a, b), prod.animate.set_opacity(0.35), run_time=0.6)
            self.play(g.animate.remove_edges((a, b)), run_time=0.35)
            self.play(Transform(ro, readout(c, s)), run_time=0.3)
        self.at("28.00s")
        self.play(Indicate(verts, color=INK, scale_factor=1.06), run_time=0.6)
        self.at("29.52s")
        self.play(Circumscribe(ro, color=GREEN, buff=0.1), ro.animate.set_color(GREEN), run_time=0.8)
        # s4
        ans = X(r"s(p) = (-1)^{\text{number of out-of-order pairs}}", size=44, color=INK).move_to([ro_pos[0], -2.15, 0])
        ab = answer(ans)
        self.at("31.84s")
        self.play(FadeIn(ans), Create(ab), run_time=0.8)
        self.finish()
