import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import f05

# with U = (q, p), V = (r, s): qr = u1 v1, 3rp = 3 u2 v1, -sp = -u2 v2; swapped also bilinear
U, V = ("q", "p"), ("r", "s")
terms = [("q", "r", 1), ("r", "p", 3), ("s", "p", -1)]
for a, b, k in terms:
    assert (a in U) != (b in U)


class F06(Base):
    """S3.2 W: split every term. Showpiece: Graph + change_layout('partite')."""

    def construct(self):
        L = f05.layout()
        tk, q, f, chips, bins = L["tk"], L["q"], L["f"], L["chips"], L["bins"]
        self.add(tk, q, f, chips, bins)
        st = strip(mixed("Split ", "$p, q, r, s$", " into ", "$U$", " and ", "$V$", " so that ", "$f = qr + 3rp - sp$",
                         " is bilinear", size=22, color=PAPER))
        f2 = f.copy().scale(0.8).move_to([-2.4, 1.75, 0])
        self.at("0.24s")
        self.play(to_strip(q, st), Transform(f, f2), bins.animate.scale(0.85).arrange(DOWN, buff=0.35, aligned_edge=LEFT)
                  .move_to([0.2, 0.5, 0], aligned_edge=LEFT), tk.glow(1), run_time=1.0)
        # one term: one factor from each vector
        term = f[2:4].copy()
        self.at("2.00s")
        self.play(term.animate.scale(1.25).move_to([-4.9, 0.45, 0]), run_time=0.7)
        ul_q = Line(LEFT, RIGHT).set_stroke(BLUE, 5).set_width(term[0].width + 0.1).next_to(term[0], DOWN, buff=0.1)
        ul_r = Line(LEFT, RIGHT).set_stroke(LILAC, 5).set_width(term[1].width + 0.1).next_to(term[1], DOWN, buff=0.1)
        ul_r.match_y(ul_q)
        lq = X("U", size=30, color=BLUE).next_to(ul_q, DOWN, buff=0.1)
        lr = X("V", size=30, color=LILAC).next_to(ul_r, DOWN, buff=0.1)
        self.at("3.36s")
        self.play(Create(ul_q), FadeIn(lq), run_time=0.4)
        self.at("4.88s")
        self.play(Create(ul_r), FadeIn(lr), run_time=0.4)

        # s1: the term graph (the video's only Graph)
        C = np.array([-3.6, -0.7, 0])
        labels = {v: X(v, size=40, color=INK) for v in "pqrs"}
        g = Graph(["p", "q", "s", "r"], [], layout="circular", layout_scale=1.35, labels=labels,
                  vertex_config={"radius": 0.34, "fill_color": GRID, "fill_opacity": 1},
                  edge_config={"stroke_color": SLATE, "stroke_width": 4})
        # q top-left, r top-right, p bottom-left, s bottom-right
        R = 1.25   # the circular layout, turned so q sits at the top
        pos = {"q": [0, R, 0], "r": [R, 0, 0], "s": [0, -R, 0], "p": [-R, 0, 0]}
        g.change_layout({k: np.array(v) for k, v in pos.items()})
        g.shift(C)
        for v in g.vertices.values():
            v.set_stroke(SLATE, 2.5, family=False)
        self.at("6.00s")
        self.play(FadeOut(VGroup(term, ul_q, ul_r, lq, lr)),
                  *[ReplacementTransform(ch, g.vertices[c]) for c, ch in zip("pqrs", chips)], run_time=0.9)
        self.remove(*g.vertices.values())
        self.add(g)

        tex = {("q", "r"): "qr", ("r", "p"): "3rp", ("s", "p"): "-sp"}
        elabs = {}

        def lab_for(e, t):
            m = X(t, size=34, color=PAPER)
            if t == "3rp":
                m[0][0].set_color(AMBER)

            def upd(mm):
                a, b = g.vertices[e[0]].get_center(), g.vertices[e[1]].get_center()
                d = b - a
                n = np.array([-d[1], d[0], 0]) / (np.linalg.norm(d) + 1e-9)
                if a[0] > b[0]:
                    a, b = b, a
                mid = a + 0.5 * (b - a)
                if np.dot(n, (a + b) / 2 - g.get_center()) < 0:
                    n = -n
                mm.move_to(mid + 0.36 * n)
            upd(m)
            m.add_updater(upd)
            return m
        def follow(e):
            def upd(m):
                m.become(Line(g.vertices[e[0]].get_center(), g.vertices[e[1]].get_center(), buff=0.34)
                         .set_stroke(m.get_stroke_color(), m.get_stroke_width(), m.get_stroke_opacity()))
            return upd

        for e, key in zip(tex, ["8.44s", "9.52s", "10.72s"]):
            lab = lab_for(e, tex[e])
            elabs[e] = lab
            self.at(key)
            self.play(g.animate.add_edges(e, edge_config={"stroke_color": SLATE, "stroke_width": 4, "buff": 0.34}),
                      FadeIn(lab), run_time=0.55)
            g.edges[e].add_updater(follow(e))
        self.at("14.36s")
        self.play(Succession(*[AnimationGroup(Indicate(g.vertices[a], color=AMBER, scale_factor=1.2),
                                              Indicate(g.vertices[b], color=AMBER, scale_factor=1.2))
                               for a, b in tex], run_time=1.25))

        # s2: two colours
        colour = {"q": BLUE, "r": LILAC, "p": BLUE, "s": LILAC}

        def paint(v):
            d = g.vertices[v]
            return d.animate.set_fill(colour[v], 0.45, family=False).set_stroke(colour[v], 3, family=False)
        self.at("15.68s")
        self.play(paint("q"), run_time=0.4)
        self.at("16.96s")
        self.play(LaggedStart(paint("r"), paint("p"), paint("s"), lag_ratio=0.3), run_time=1.2)
        C2 = C + 0.15 * UP   # a little higher, so the banner clears the -sp label
        self.at("20.80s")
        # the partite layout gives the two columns; networkx orders each column through a set,
        # so the order inside a column changes from run to run. Pin it: q over p, r over s,
        # which keeps every edge (q-r, r-p, s-p) from crossing another.
        tmp = g.copy()
        tmp.change_layout("partite", partitions=[["q", "p"], ["r", "s"]], layout_scale=(1.5, 0.8))
        tmp.shift(C2)
        xl, xr = tmp.vertices["q"].get_x(), tmp.vertices["r"].get_x()
        yhi, ylo = max(tmp.vertices[v].get_y() for v in "qp"), min(tmp.vertices[v].get_y() for v in "qp")
        assert xl < xr and yhi > ylo
        pin = {"q": [xl, yhi, 0], "p": [xl, ylo, 0], "r": [xr, yhi, 0], "s": [xr, ylo, 0]}
        self.play(g.animate.change_layout({k: np.array(v) for k, v in pin.items()}),
                  run_time=self.fit(1.6, "22.00s"))
        colL = VGroup(g.vertices["q"], g.vertices["p"])
        colR = VGroup(g.vertices["r"], g.vertices["s"])
        Ul = X("U", size=40, color=BLUE).next_to(colL, UP, buff=0.3)
        Vl = X("V", size=40, color=LILAC).next_to(colR, UP, buff=0.3)
        self.at("22.00s")
        self.play(FadeIn(Ul, shift=0.1 * DOWN), run_time=0.4)
        self.at("23.52s")
        self.play(FadeIn(Vl, shift=0.1 * DOWN), run_time=0.4)

        # s3: fill the bins; the function in u and v
        Uf = X("U", "=", "(", "q", ",", "p", ")", size=44, color=INK)
        Vf = X("V", "=", "(", "r", ",", "s", ")", size=44, color=INK)
        for m, c in ((Uf, BLUE), (Vf, LILAC)):
            m[0].set_color(c); m[3].set_color(c); m[5].set_color(c); m[1].set_color(DIM)
        Uf.scale(0.85).move_to(bins[0], aligned_edge=LEFT)
        Vf.scale(0.85).move_to(bins[1], aligned_edge=LEFT)
        self.at("24.72s")
        self.play(ReplacementTransform(bins[0], Uf), run_time=0.5)
        self.at("26.56s")
        self.play(ReplacementTransform(bins[1], Vf), run_time=0.5)
        fx = X("f", "=", "u_1v_1", "+", "3", "u_2v_1", "-", "u_2v_2", size=42, color=INK)
        fx[4].set_color(AMBER)
        fx.next_to(VGroup(Uf, Vf), DOWN, buff=0.4).align_to(Uf, LEFT)
        es = list(tex)
        for key, parts, e in (("29.28s", fx[0:3], es[0]), ("30.72s", fx[3:6], es[1]), ("32.96s", fx[6:8], es[2])):
            self.at(key)
            self.play(Write(parts), Indicate(g.edges[e], color=AMBER, scale_factor=1.05),
                      Indicate(elabs[e], color=AMBER), run_time=0.7)
        ab = answer_box(VGroup(Uf, Vf, fx))
        self.play(Create(ab[0]), run_time=self.fit(0.6, "s4"))

        # s4: swapping works too
        self.at("s4")
        # a shallow arc, labels riding, so the rising column's label stays under the formula
        self.play(Swap(VGroup(colL, Ul), VGroup(colR, Vl), path_arc=-PI / 6), run_time=0.9)
        cap = mixed("$U = (r, s),\\ V = (q, p)$", " works too", size=22, color=DIM, tex_size=32)
        cap.next_to(ab, DOWN, buff=0.25).align_to(ab, LEFT)
        self.at("36.40s")
        self.play(FadeIn(cap), run_time=0.5)
        b = banner("Each product needs one factor from each vector, and that decides the sorting.")
        self.at("s5")
        self.play(rise(b))
        self.finish()
