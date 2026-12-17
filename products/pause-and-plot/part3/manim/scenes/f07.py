import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

P = [3, 2, 4, 1]
INV = [(i, j) for i in range(4) for j in range(i + 1, 4) if P[i] > P[j]]
assert [(P[i], P[j]) for i, j in INV] == [(3, 2), (3, 1), (2, 1), (4, 1)]


class F07(Base):
    """S4.1 Q: count the out-of-order pairs. The Inversion Arcs, born."""

    def construct(self):
        card = qcard("Count the out-of-order pairs")
        self.play(slide_in(card), run_time=0.6)
        dfn = mixed("out of order: ", "the bigger number comes first", size=28, color=PAPER)
        dfn[0].set_color(RED)
        dfn.move_to([-6.0 + dfn.width / 2, 1.45, 0])
        self.at("3.44s")
        self.play(FadeIn(dfn), run_time=0.6)
        row = disc_row(P, gap=0.9).move_to([-3.9, -0.35, 0])
        self.at("5.76s")
        self.play(LaggedStart(*[FadeIn(d, scale=0.6) for d in row], lag_ratio=0.15), run_time=0.7)
        arcs = [inv_arc(row, i, j) for i, j in INV]
        pairs = N("32  31  21  41", size=28, color=RED).next_to(row, DOWN, buff=0.4)
        self.at("7.52s")
        self.play(LaggedStart(*[Create(a) for a in arcs], lag_ratio=0.3), FadeIn(pairs), run_time=1.0)
        cnt = mixed("count ", "$4$", size=28, color=INK).next_to(pairs, DOWN, buff=0.3)
        self.at("8.56s")
        self.play(FadeIn(cnt), run_time=0.4)
        sg = X("s(3241) = +1", size=40, color=GOLD).next_to(cnt, DOWN, buff=0.25)
        self.at("9.68s")
        self.play(Write(sg), run_time=0.7)
        x1 = -0.75
        pa = VGroup(mixed("(a) ", "Prove: ", r"$s(p) = +1$", " for an ", "even", " count,", size=28, color=INK),
                    mixed(r"$s(p) = -1$", " for an ", "odd", " count.", size=28, color=INK)).arrange(DOWN, aligned_edge=LEFT, buff=0.22)
        pa[1].shift(1.05 * RIGHT)
        pa.move_to([x1 + pa.width / 2, 0.45, 0])
        pa[0][0].set_color(SLATE)
        self.at("12.08s")
        self.play(FadeIn(pa), run_time=0.8)
        self.at("15.04s")
        self.play(pa[0][4].animate.set_color(AMBER), run_time=0.4)
        self.at("17.36s")
        self.play(pa[1][2].animate.set_color(AMBER), run_time=0.4)
        pb = mixed("(b) ", r"$s(1237456)$", size=28, color=INK)
        pc = mixed("(c) ", r"$s(1273456)$", size=28, color=INK)
        pb[0].set_color(SLATE); pc[0].set_color(SLATE)
        pb.move_to([x1 + pb.width / 2, -0.85, 0])
        pc.move_to([x1 + pc.width / 2, -1.6, 0])
        self.at("20.72s")
        self.play(FadeIn(pb), FadeIn(pc), run_time=0.7)
        self.pause_beat("s1")
        self.finish()
