"""F08 · Big O, a ceiling only (S2.1). Device and showpiece: a translucent "for all n ≥ n₀" curtain slides in over
100n and n², stops at n₀ = 100, tries 90, and springs back."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# the numbers on screen, checked: 100n <= 1 * n^2 exactly when n >= 100
assert all((100 * n <= n * n) == (n >= 100) for n in range(1, 2001))
assert (100 * 150, 150 * 150) == (15_000, 22_500)
assert 100 * 90 == 9000 > 90 * 90 == 8100

ORIGIN_AT = np.array([-0.45, -2.2, 0])
NMAX, YMAX = 150, 22_500


def line(n):
    return 100 * n


def sq(n):
    return n * n


class F08(Base):
    def construct(self):
        # Theta bounds from both sides; with only the ceiling, big O
        icon = Rails.icon(w=1.6).move_to([-4.9, 2.3, 0])
        th = X(r"\Theta", color=AMBER, size=44).next_to(icon, LEFT, buff=0.35)
        self.at("w:theta")
        self.play(FadeIn(icon), FadeIn(th), run_time=0.6)
        self.at("w:above")
        self.play(FadeOut(icon[0][:7]), run_time=0.5)

        short = SetDef("O", lead=False, cond=False, size=34)
        full = SetDef("O", size=34)
        short.move_to([0, 2.65, 0]).to_edge(LEFT, buff=0.7)
        full.shift(short.head[0].get_center() - full.head[0].get_center())
        self.at("w:big")
        self.play(FadeOut(VGroup(icon, th)), Write(short.head), run_time=0.7)

        # s1 · for some positive c and n0 ... at most c g(n)
        self.at("w:positive")
        self.play(*[FadeIn(p, shift=0.3 * DOWN) for p in full.lead],
                  ReplacementTransform(short.tail, full.tail), run_time=0.6)
        self.at("w:at most")
        self.play(Write(full.cond), run_time=1.0)

        # s2 · is 100n O(n^2)? try c = 1
        ax = fn_axes((0, NMAX), (0, YMAX), 5.4, 4.3, xt=(50, 100, 150), yt=(5000, 10000, 15000, 20000), xl=(50, 150))
        ax.shift(ORIGIN_AT - ax.c2p(0, 0))
        assert ax.y_axis.get_left()[0] > full.cond.get_right()[0] + 0.3   # the y-axis tip clears the condition
        f = fplot(ax, line, color=BLUE).set_z_index(3)
        g = fplot(ax, sq, color=TEAL).set_z_index(2)
        f_lbl = X("100n", color=BLUE, size=34).next_to(ax.c2p(45, line(45)), UL, buff=0.08)
        g_lbl = X("n^2", color=TEAL, size=36).move_to(ax.c2p(118, 19_500))
        self.at("w:a hundred n")
        self.play(FadeIn(ax), Create(f), FadeIn(f_lbl), run_time=0.9)
        self.at("w:n squared")
        self.play(Create(g), FadeIn(g_lbl), run_time=0.8)
        c1 = X("c = 1", color=TEAL, size=42).move_to([-4.6, 1.0, 0])
        self.at("w:one")
        self.play(Write(c1), run_time=0.6)

        # s3 · for small n the line is on top: the gap fills faint red
        xs = np.linspace(0, 100, 81)
        gap = Polygon(*[ax.c2p(x, line(x)) for x in xs], *[ax.c2p(x, sq(x)) for x in xs[::-1]])
        gap.set_stroke(width=0).set_fill(RED, 0.16).set_z_index(1)
        self.at("w:small")
        self.play(FadeIn(gap), run_time=0.6)

        # s4 · the showpiece: the curtain "for all n >= n0" glides in from the right and stops at n0 = 100
        def curtain(x0):
            a, b = ax.c2p(x0, 0), ax.c2p(NMAX, YMAX)
            w = max(b[0] - a[0], 0.01)
            panel = Rectangle(width=w, height=b[1] - a[1]).set_stroke(width=0).set_fill(TEAL, 0.18)
            panel.move_to([a[0] + w / 2, (a[1] + b[1]) / 2, 0])
            edge = Line(a, [a[0], b[1], 0]).set_stroke(TEAL, 4.5)
            cap = X(r"\text{for all } n \ge n_0", color=TEAL, size=28).next_to(edge.get_top(), UP, buff=0.1)
            return VGroup(panel, edge, cap).set_z_index(2.5)
        cur = curtain(NMAX)
        assert curtain(100)[2].get_top()[1] < full.head.get_bottom()[1] - 0.1
        self.at("w:from")
        self.add(cur)
        self.play(UpdateFromAlphaFunc(cur, lambda m, a: m.become(curtain(NMAX - 50 * a))),
                  run_time=1.15, rate_func=smooth)

        # it tries to go on to 90, where the line pokes above n^2, and springs back
        poke = ax.plot(line, x_range=[90, 100], color=RED, stroke_width=7).set_z_index(4).set_stroke(opacity=0)
        self.add(poke)

        def nudge(m, a):
            k = there_and_back(a)
            m.become(curtain(100 - 10 * k))
            poke.set_stroke(opacity=min(1.0, 2.2 * k))
        self.at("w:on")
        self.play(UpdateFromAlphaFunc(cur, nudge), run_time=0.8, rate_func=linear)
        self.remove(poke)

        ms = Milestone(ax, 100, value=100)
        self.at("w:top")
        self.play(ms.plant(run_time=0.75))
        y_mid = YMAX * 0.42
        onward = Arrow(ax.c2p(NMAX, y_mid), ax.c2p(NMAX, y_mid) + 0.75 * RIGHT, buff=0, color=TEAL, stroke_width=5,
                       tip_length=0.18, max_tip_length_to_length_ratio=0.5)
        self.at("w:stays")
        self.play(GrowArrow(onward), run_time=0.45)

        # s5 · every Theta bound is an O bound (rails => ceiling); O claims nothing about tightness
        both = Rails.icon(w=1.3)
        ceil = Rails.icon(w=1.3, lower=False)
        imp = X(r"\Rightarrow", color=INK, size=40)
        inset = VGroup(both, imp, ceil).arrange(RIGHT, buff=0.4).move_to([-4.2, -0.75, 0])
        sub = X(r"\Theta(g(n)) \subseteq O(g(n))", color=AMBER, size=36).next_to(inset, DOWN, buff=0.4)
        self.at("w:theta")
        self.play(FadeIn(inset, shift=0.15 * UP), Write(sub), run_time=1.0)

        br = BraceBetweenPoints(ax.c2p(NMAX, line(NMAX)), ax.c2p(NMAX, sq(NMAX)), direction=RIGHT, color=TEAL)
        br.shift(0.06 * RIGHT)
        top_r = N(grouped(sq(NMAX)), size=20, color=TEAL).next_to(br, RIGHT, buff=0.1).align_to(br, UP)
        bot_r = N(grouped(line(NMAX)), size=20, color=BLUE).next_to(br, RIGHT, buff=0.1).align_to(br, DOWN)
        nt = T("not tight", size=22, color=TEAL).next_to(br, RIGHT, buff=0.1)
        assert nt.get_right()[0] < SAFE_X and top_r.get_right()[0] < SAFE_X
        self.at("w:tightness")
        self.play(GrowFromCenter(br), FadeIn(top_r), FadeIn(bot_r), FadeIn(nt, shift=0.1 * LEFT), run_time=0.7)
        self.finish()
