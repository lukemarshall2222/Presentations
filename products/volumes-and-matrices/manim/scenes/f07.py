import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

import itertools
LEAVES = list(itertools.product([1, 2], repeat=2))          # (i, j): v_{i1} v_{j2} det(E_i, E_j)
SURV = [p for p in LEAVES if len(set(p)) == 2]
assert len(LEAVES) == 4 and SURV == [(1, 2), (2, 1)]
assert len(list(itertools.product(range(3), repeat=3))) == 27 and len(list(itertools.permutations(range(3)))) == 6


def node(tex, size=32, color=INK):
    lab = X(tex, size=size, color=color)
    return VGroup(bg_rect(lab, buff=0.1, opacity=1), lab)


class F07(Base):
    """S3.1 The rules force a formula: the Expansion Tree (showpiece: Graph)."""

    def construct(self):
        card_ = RulesCard().mini(0.86)
        self.at("0.48s")
        self.play(FadeIn(card_), run_time=0.4)
        v1 = X(r"V_1 =", r"v_{11}", r"E_1 +", r"v_{21}", r"E_2", size=36, color=INK)
        v2 = X(r"V_2 =", r"v_{12}", r"E_1 +", r"v_{22}", r"E_2", size=36, color=INK)
        for v in (v1, v2):
            v[1].set_color(AMBER); v[3].set_color(AMBER)
        v1.move_to([-4.6, 2.55, 0]); v2.next_to(v1, DOWN, buff=0.15)
        n2 = note("n = 2", size=20).next_to(v2, DOWN, buff=0.12).align_to(v2, LEFT)
        self.at("2.40s")
        self.play(FadeIn(v1), FadeIn(v2), FadeIn(n2), run_time=0.6)
        self.at("6.16s")
        self.play(card_.light(0), run_time=0.6)

        pos = {"r": [0.0, 1.35, 0], "a": [-3.0, 0.05, 0], "b": [3.0, 0.05, 0],
               "a1": [-4.75, -1.35, 0], "a2": [-1.65, -1.35, 0], "b1": [1.65, -1.35, 0], "b2": [4.75, -1.35, 0]}
        ecfg = {"stroke_color": SLATE, "stroke_width": 2.5}
        root = node(r"\det(V_1, V_2)", size=38)
        g = Graph(["r"], [], vertex_mobjects={"r": root}, layout={"r": pos["r"]}, edge_config=ecfg)
        self.at("8.16s")
        self.play(FadeIn(g), run_time=0.45)

        # s1: two children
        kids = {"a": node(r"v_{11}\det(E_1, V_2)"), "b": node(r"v_{21}\det(E_2, V_2)")}
        for k in kids.values():
            k[1][0][0:3].set_color(AMBER)
        self.at("10.08s")
        self.play(g.animate.add_vertices("a", "b", positions={k: pos[k] for k in "ab"}, vertex_mobjects=kids), run_time=0.5)
        self.play(g.animate.add_edges(("r", "a"), ("r", "b"), edge_config=ecfg), run_time=self.fit(0.5, "s2"))

        # s2: four leaves
        tex = {}
        for (i, j), key in zip(LEAVES, ["a1", "a2", "b1", "b2"]):
            tex[key] = node(rf"v_{{{i}1}}v_{{{j}2}}\det(E_{i}, E_{j})", size=30)
            tex[key][1][0][0:6].set_color(AMBER)
        self.at("12.96s")
        self.play(g.animate.add_vertices(*tex.keys(), positions={k: pos[k] for k in tex}, vertex_mobjects=tex), run_time=0.6)
        self.play(g.animate.add_edges(("a", "a1"), ("a", "a2"), ("b", "b1"), ("b", "b2"), edge_config=ecfg),
                  run_time=self.fit(0.6, "14.92s"))
        cnt = T("four leaves", size=22, color=DIM).move_to([0, -2.15, 0])
        self.at("14.92s")
        self.play(FadeIn(cnt), run_time=0.4)
        for e in g.edges.values():
            e.set_z_index(-1)

        # s3: repeated unit vectors die
        def es(key):   # the E_i, E_j glyphs inside a leaf's det(...)
            t = g.vertices[key][1][0]
            return VGroup(t[10:12], t[13:15])
        self.at("17.40s")
        self.play(es("a1").animate.set_color(RED), es("b2").animate.set_color(RED), run_time=0.4)
        self.at("18.96s")
        self.play(g.edges[("a", "a1")].animate.set_stroke(RED), g.edges[("b", "b2")].animate.set_stroke(RED), run_time=0.3)
        self.play(g.vertices["a1"].animate.shift(0.5 * DOWN).set_opacity(0), g.vertices["b2"].animate.shift(0.5 * DOWN).set_opacity(0),
                  g.edges[("a", "a1")].animate.set_stroke(opacity=0), g.edges[("b", "b2")].animate.set_stroke(opacity=0),
                  run_time=self.fit(0.6, "20.16s"))
        g.remove_vertices("a1", "b2")
        self.at("20.16s")
        self.play(card_.light(1), FadeOut(cnt), run_time=0.6)

        # s4: the survivors are orderings, worth +1 and -1
        self.at("24.24s")
        self.play(es("a2").animate.set_color(BLUE), es("b1").animate.set_color(BLUE), run_time=0.4)
        p1 = X(r"\det(E_1, E_2) = 1", size=30, color=GOLD).next_to(g.vertices["a2"], DOWN, buff=0.3)
        m1 = X(r"\det(E_2, E_1) = -1", size=30, color=RED).next_to(g.vertices["b1"], DOWN, buff=0.3)
        self.at("25.40s")
        self.play(FadeIn(p1, shift=0.15 * UP), run_time=0.3)
        self.at("25.68s")
        self.play(FadeIn(m1, shift=0.15 * UP), run_time=0.3)
        self.at("27.92s")
        self.play(card_.light(2), run_time=0.6)
        res = X(r"\det(V_1, V_2)", r"=", r"v_{11}v_{22}", r"-\,v_{21}v_{12}", size=40, color=INK)
        res[0].set_color(GOLD); res[2].set_color(AMBER); res[3].set_color(AMBER)
        res.move_to(pos["r"]).shift(0.95 * LEFT)
        rbg = bg_rect(res, buff=0.12, opacity=1).set_z_index(5)
        res.set_z_index(6)
        res[3].set_opacity(0)
        lv2 = g.vertices["a2"][1][0][0:6]
        lv3 = g.vertices["b1"][1][0][0:6]
        self.at("30.80s")
        self.play(FadeIn(rbg), FadeIn(VGroup(res[0], res[1])), TransformFromCopy(lv2, res[2]), run_time=0.7)
        self.at("33.44s")
        tgt = res[3].copy().set_opacity(1).set_z_index(6)
        self.play(TransformFromCopy(lv3, tgt), run_time=0.7)
        cap = mixed("one leaf survives per ordering: 2 of the 4 here, ", "$n!$", " of the ", "$n^n$", " in general",
                    size=24, color=INK).move_to([0, -2.75, 0])
        self.at("36.88s")
        self.play(FadeIn(cap), run_time=0.6)
        self.finish()
