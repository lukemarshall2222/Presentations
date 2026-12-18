"""F08 · Names and rules of logarithms (S3.1). Device: one log curve squashed by a constant into another."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

lg = math.log2
# the outline's numbers: at 256, lg n = 8, lg^2 n = 64, lg lg n = 3, lg n + 2 = 10 (not lg 258 ~ 8.01);
# lg 4096 = 12, log_8 4096 = 12 / 3 = 4
assert (lg(256), lg(256) ** 2, lg(lg(256)), lg(256) + 2) == (8, 64, 3, 10) and f"{lg(258):.2f}" == "8.01"
assert lg(4096) == 12 and lg(8) == 3 and round(math.log(4096, 8), 12) == 4 == lg(4096) / lg(8)
# change of base squashes the whole curve by one factor: log_8 n = lg n / 3 for every n
assert all(abs(math.log(n, 8) - lg(n) / 3) < 1e-12 for n in range(1, 4097, 7))


def token(s, color, size=30, pad=0.16):
    t = N(s, size=size, color=INK)
    box = RoundedRectangle(corner_radius=0.12, width=max(t.width + 2 * pad, 0.62), height=t.height + 2 * pad)
    box.set_stroke(color, 2.6).set_fill(interpolate_color(ManimColor(BG), ManimColor(color), 0.22), 1)
    return VGroup(box, t.move_to(box))


def step_arrow(a, b, tex, side=UP):
    """A lilac arrow from token a to token b, with its operation written beside it."""
    s, e = a.get_center(), b.get_center()
    d = normalize(e - s)
    ra = a.width / 2 if abs(d[0]) > abs(d[1]) else a.height / 2
    rb = b.width / 2 if abs(d[0]) > abs(d[1]) else b.height / 2
    ar = Arrow(s + d * (ra + 0.1), e - d * (rb + 0.1), buff=0, color=LILAC, stroke_width=4,
               max_tip_length_to_length_ratio=0.16)
    lab = X(tex, color=LILAC, size=32).next_to(ar, side, buff=0.1)
    return ar, lab


class F08(Base):
    def construct(self):
        # ---- names: lg and ln
        d1 = X(r"\lg n = \log_2 n", size=40).move_to([-6.3, 2.5, 0], aligned_edge=LEFT)
        d2 = X(r"\ln n = \log_e n", size=40).move_to([-6.3, 1.8, 0], aligned_edge=LEFT)
        cap = note("ln = natural log, base e", size=22).next_to(d2, RIGHT, buff=0.4)
        self.at("w:base two")
        self.play(Write(d1), run_time=self.fit(1.2, "w:name"))
        self.at("w:natural log")
        self.play(Write(d2), FadeIn(cap), run_time=0.8)

        # ---- s1 · lg^2 and lg lg; at 256: 8, 64 and 3
        d3 = X(r"\lg^2 n = (\lg n)^2", size=40).move_to([1.0, 2.5, 0], aligned_edge=LEFT)
        d4 = X(r"\lg\lg n = \lg(\lg n)", size=40).move_to([1.0, 1.8, 0], aligned_edge=LEFT)
        self.at("w:log squared")
        self.play(Write(d3), run_time=0.8)
        self.at("w:log of the log")
        self.play(Write(d4), run_time=0.8)

        t256 = token("256", BLUE).move_to([-4.6, 0.15, 0])
        t8 = token("8", AMBER).move_to([-1.3, 0.15, 0])
        t3 = token("3", AMBER).move_to([2.0, 0.15, 0])
        t64 = token("64", AMBER).move_to([-1.3, -1.35, 0])
        a1, l1 = step_arrow(t256, t8, r"\lg")
        a2, l2 = step_arrow(t8, t64, r"(\cdot)^2", side=RIGHT)
        a3, l3 = step_arrow(t8, t3, r"\lg")
        n8 = X(r"\lg n", color=DIM, size=28).next_to(t8, UP, buff=0.16)
        n64 = X(r"\lg^2 n", color=DIM, size=28).next_to(t64, LEFT, buff=0.2)
        n3 = X(r"\lg\lg n", color=DIM, size=28).next_to(t3, UP, buff=0.16)
        nn = X("n", color=DIM, size=28).next_to(t256, UP, buff=0.16)
        self.at("w:two hundred")
        self.play(FadeIn(t256, scale=0.7), FadeIn(nn), run_time=0.5)
        self.at("w:eight")
        self.play(GrowArrow(a1), FadeIn(l1), FadeIn(t8, shift=0.2 * RIGHT), FadeIn(n8), run_time=0.6)
        self.at("w:sixty-four")
        self.play(GrowArrow(a2), FadeIn(l2), FadeIn(t64, shift=0.2 * DOWN), FadeIn(n64), run_time=0.6)
        self.at("w:three")
        self.play(GrowArrow(a3), FadeIn(l3), FadeIn(t3, shift=0.2 * RIGHT), FadeIn(n3), run_time=0.6)

        # ---- s2 · a log applies only to the next term
        pre = X(r"\lg n", r"\,+\,2", r"= 8 + 2 = 10", size=40).move_to([-6.3, -2.45, 0], aligned_edge=LEFT)
        br = SurroundingRectangle(pre[0], color=TEAL, buff=0.08, corner_radius=0.08, stroke_width=2.6)
        wrong = X(r"\lg 258 \approx 8.01", color=DIM, size=40).next_to(pre, RIGHT, buff=0.9)
        strike = Line(wrong.get_left() + 0.08 * LEFT, wrong.get_right() + 0.08 * RIGHT).set_stroke(RED, 4)
        self.at("w:next term")
        self.play(Write(pre), Create(br), run_time=1.0)
        self.at("w:is ten")
        self.play(FadeIn(wrong), run_time=0.3)
        self.play(Create(strike), run_time=self.fit(0.35, "s3"))

        # ---- s3 · change of base; the curve lg n on [1, 4096]
        old = VGroup(d1, d2, cap, d3, d4, t256, t8, t3, t64, a1, l1, a2, l2, a3, l3, n8, n64, n3, nn, pre, br,
                     wrong, strike)
        self.at("s3")
        self.play(FadeOut(old), run_time=0.5)
        cob = X(r"\log_b a = \dfrac{\log_c a}{\log_c b}", color=AMBER, size=44).move_to([-6.3, 2.2, 0],
                                                                                         aligned_edge=LEFT)
        ax = plot_axes((0, 4096, 1024), (0, 12, 4), 8.0, 3.7, origin=(0, 0), center=[-5.6, -2.55, 0])
        lgc = ax.plot_parametric_curve(lambda t: np.array([2 ** t, t, 0]), t_range=[0, 12, 0.04]).set_stroke(BLUE, 4.5)
        lab = X(r"\lg n", color=BLUE, size=34).next_to(ax.c2p(4096, 12), RIGHT, buff=0.3)
        self.at("w:change of base")
        self.play(Write(cob), run_time=0.9)
        self.play(FadeIn(ax), run_time=0.5)
        self.play(Create(lgc), FadeIn(lab), run_time=self.fit(1.2, "s4"))

        # ---- s4 · a dot rides to (4096, 12); the curve squashes by 3 into log_8 n; the dot drops to 4
        pt = Dot(ax.c2p(1, 0), radius=0.09, color=AMBER)
        path = lgc.copy()
        self.at("w:four thousand")
        self.add(pt)
        self.play(MoveAlongPath(pt, path), run_time=self.fit(1.8, "w:twelve"), rate_func=smooth)
        r12 = X(r"\lg 4096 = 12", color=TEAL, size=34).next_to(pt, UP, buff=0.22)
        self.at("w:twelve")
        self.play(FadeIn(r12, shift=0.1 * UP), run_time=0.5)

        ghost = lgc.copy()
        lab8 = X(r"\log_8 n", color=BLUE, size=34).next_to(ax.c2p(4096, 4), RIGHT, buff=0.3)
        self.at("w:log base eight")
        self.play(lgc.animate.stretch(1 / 3, dim=1, about_edge=DOWN), pt.animate.move_to(ax.c2p(4096, 4)),
                  ReplacementTransform(lab, lab8), run_time=1.0)
        r4 = X(r"\log_8 4096 = 12 / 3 = 4", color=TEAL, size=34).next_to(ax.c2p(4096, 4), UP, buff=0.3)
        r4.shift((pt.get_center()[0] - r4.get_center()[0] + 0.6) * RIGHT)
        self.at("w:four")
        self.play(FadeIn(r4, shift=0.1 * UP), run_time=0.5)

        # ---- s5 · a constant factor everywhere, so inside O the base doesn't matter
        ghost.set_stroke(BLUE, 3, opacity=0.35)
        drops = VGroup()
        for n in (1024, 2048, 3072):
            drops.add(Arrow(ax.c2p(n, lg(n)), ax.c2p(n, lg(n) / 3), buff=0.06, color=TEAL, stroke_width=3,
                            max_tip_length_to_length_ratio=0.12))
        div = mixed("$\\div 3$", " everywhere", size=24, color=TEAL)
        div.move_to([ax.c2p(1300, 0)[0], (ax.c2p(0, 0)[1] + ax.c2p(0, lg(1024) / 3)[1]) / 2, 0], aligned_edge=LEFT)
        assert div.get_top()[1] < ax.c2p(0, lg(1300) / 3)[1] - 0.08 and div.get_bottom()[1] > ax.c2p(0, 0)[1] + 0.08
        self.at("w:constant")
        self.play(FadeIn(ghost), LaggedStart(*[GrowArrow(a) for a in drops], lag_ratio=0.2), FadeIn(div),
                  run_time=0.9)
        oo = X(r"O(\log_8 n) = O(\lg n)", color=AMBER, size=40).move_to([1.2, 2.45, 0], aligned_edge=LEFT)
        base2 = note("base 2 suits problems split in halves", size=22).next_to(oo, DOWN, buff=0.16)
        base2.align_to(oo, LEFT)
        self.at("w:inside")
        self.play(Write(oo), FadeIn(base2), run_time=self.fit(0.9, self.tm["duration"] + 0.25))
        self.finish()
