"""F13 · The recursion tree (S4.2), Figure 2.5 drawn for n = 8. Showpiece: a Graph, T(n) growing into its recursion
tree level by level, each level's sum at its right (the only scene with a Graph)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from kit import *

N_ = 8                                   # drawn for n = 8: 15 vertices, 4 levels
CX = -2.25                               # the tree's centre
STEP = 0.98                              # leaf spacing
LY = [1.8, 0.6, -0.6, -1.8]              # level heights
SX = 2.45                                # left edge of the level sums
PS = 36                                  # vertex label size
LABELS = {0: "T(n)", 1: "T(n/2)", 2: "T(n/4)", 3: "c"}


def level_of(v):
    return v.bit_length() - 1


def vpos(v):
    """Heap numbering: v's children are 2v and 2v + 1; leaves left to right."""
    l = level_of(v)
    i = v - 2 ** l
    span = 2 ** (3 - l)                  # leaves under v
    x = CX + (i * span + (span - 1) / 2 - 3.5) * STEP
    return np.array([x, LY[l], 0])


class F13(Base):
    def construct(self):
        verts = list(range(1, 2 * N_))
        edges = [(v, 2 * v) for v in range(1, N_)] + [(v, 2 * v + 1) for v in range(1, N_)]
        levels = [[v for v in verts if level_of(v) == l] for l in range(4)]
        assert len(verts) == 15 and [len(l) for l in levels] == [1, 2, 4, 8]
        # each level sums to cn (in units of c, n = 8): 8, 2 * 4, 4 * 2, 8 * 1; four levels, total 32c = 8c * 3 + 8c
        costs = [N_ // 2 ** l for l in range(4)]
        assert [len(levels[l]) * costs[l] for l in range(4)] == [8, 8, 8, 8]
        assert sum(len(levels[l]) * costs[l] for l in range(4)) == 32 == 8 * 3 + 8 and math.log2(N_) + 1 == 4

        # the recurrence, then c for its constant
        rec = X("T(n) =", "2T(n/2)", "+", r"\Theta(n)", color=INK, size=56).move_to([0, 0.6, 0])
        self.at("w:call")
        self.play(FadeIn(rec, shift=0.12 * DOWN), run_time=0.5)
        self.at("w:constant")
        self.play(rec[3].animate.set_color(TEAL), run_time=0.4)
        cn = X("cn", color=TEAL, size=56).move_to(rec[3]).align_to(rec[3], LEFT)
        cn.align_to(rec[0][0], DOWN)
        base = X("T(1) = c", color=DIM, size=40).next_to(rec, DOWN, buff=0.35).align_to(rec, LEFT)
        self.at("w:plus c n")
        self.play(ReplacementTransform(rec[3], cn), FadeIn(base), run_time=0.45)
        head = VGroup(rec[0], rec[1], rec[2], cn, base)
        self.remove(rec, *head)
        self.add(head)
        tgt = head.copy().scale(40 / 56)
        tgt.move_to([0, 0, 0]).align_to([-6.45, 0, 0], LEFT).align_to([0, 2.85, 0], UP)
        tgt[4].next_to(tgt[:4], DOWN, buff=0.18).align_to(tgt[0], LEFT)
        self.play(Transform(head, tgt), run_time=self.fit(0.5, "w:as a tree"))

        # the showpiece: the graph, built once at its final layout, revealed level by level
        vm = {v: pill(LABELS[level_of(v)], size=PS) if level_of(v) < 3 else
              pill("c", color=TEAL, size=PS, text_color=TEAL) for v in verts}
        g = Graph(verts, edges, layout={v: vpos(v) for v in verts}, vertex_mobjects=vm,
                  edge_config={"stroke_color": SLATE, "stroke_width": 2.4})
        for e in g.edges.values():
            e.set_z_index(-1)
        leaf_x = [g.vertices[v].get_center()[0] for v in levels[3]]
        assert leaf_x == sorted(leaf_x)                        # leaves left to right, in heap order
        box = {v: g.vertices[v][0] for v in verts}
        lab = {v: g.vertices[v][1] for v in verts}

        def reveal(vs):
            anims = []
            for v in vs:
                anims += [FadeIn(box[v], scale=0.6), FadeIn(lab[v], scale=0.6)]
                if v > 1:
                    anims.append(Create(g.edges[(v // 2, v)]))
            return anims

        def relabel(vs, tex):
            anims = []
            for v in vs:
                new = pill(tex, size=PS).move_to(box[v])
                anims += [Transform(box[v], new[0]), ReplacementTransform(lab[v], new[1])]
                lab[v] = new[1]
            return anims

        # s1 · the root costs cn and has two children of size n/2
        self.at("w:as a tree")
        self.play(*reveal(levels[0]), run_time=0.45)
        self.at("w:costs")
        self.play(*relabel(levels[0], "cn"), run_time=0.45)
        self.at("w:two children")
        self.play(*reveal(levels[1]), run_time=0.55)

        # s2 · expand each child: cn/2, with two children of size n/4
        self.at("w:expand")
        self.play(*relabel(levels[1], "cn/2"), run_time=0.45)
        self.at("w:n over four")
        self.play(LaggedStart(*[AnimationGroup(*reveal([v])) for v in levels[2]], lag_ratio=0.15), run_time=0.6)

        # s3 · keep going until the problems have size one, each costing c
        self.at("w:keep")
        self.play(*relabel(levels[2], "cn/4"), run_time=0.45)
        self.at("w:size one")
        self.play(LaggedStart(*[AnimationGroup(*reveal([v])) for v in levels[3]], lag_ratio=0.12), run_time=0.8)

        # s4 · add across each level: a dotted teal line to each level's sum
        lines = VGroup()
        for l in range(4):
            right = max(box[v].get_right()[0] for v in levels[l])
            lines.add(DashedLine([right + 0.15, LY[l], 0], [SX - 0.2, LY[l], 0], dash_length=0.08,
                                 dashed_ratio=0.45).set_stroke(TEAL, 2.4))
        self.at("w:add")
        self.play(LaggedStart(*[Create(ln) for ln in lines], lag_ratio=0.2), run_time=0.8)

        def sum_at(l, tex):
            m = X(tex, color=TEAL, size=44)
            return m.move_to([SX + m.width / 2, LY[l], 0])
        sums = [sum_at(0, "cn"), sum_at(1, r"2 \cdot \tfrac{cn}{2} = cn"), sum_at(2, r"4 \cdot \tfrac{cn}{4} = cn"),
                sum_at(3, r"8 \cdot c = cn")]
        for l, key in ((0, "w:top"), (1, "w:c n again"), (2, "w:c n over four")):
            self.at(key)
            self.play(Write(sums[l]), run_time=0.5)

        # s5 · every level costs cn, all the way down to the n leaves
        here = note("n = 8 here").next_to(sums[3], RIGHT, buff=0.3)
        self.at("w:every level")
        self.play(Write(sums[3]), FadeIn(here), run_time=0.5)
        self.play(*[Indicate(s, color=TEAL, scale_factor=1.12) for s in sums], run_time=0.6)
        lb = levels[3]
        y = box[lb[0]].get_bottom()[1] - 0.12
        br = bracket([box[lb[0]].get_left()[0], y, 0], [box[lb[-1]].get_right()[0], y, 0], color=SLATE, side=DOWN)
        nl = X("n", color=INK, size=36).next_to(br, DOWN, buff=0.12)
        self.at("w:n leaves")
        self.play(Create(br), FadeIn(nl), run_time=0.5)
        self.finish()
