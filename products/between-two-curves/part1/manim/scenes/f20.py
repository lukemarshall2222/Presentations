"""F20 · Other dialects (S5.2). Device: a comb of infinitely many teeth, picked out of the exponent strip (callback to
S4.4, dots for n = 1 to 200)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

NS = range(1, 201)
UP_N = [n for n in NS if math.sin(n) > 0]          # n^(1 + sin n) >= n: the green teeth
DN_N = [n for n in NS if math.sin(n) < 0]          # n >= n^(1 + sin n): the amber teeth
assert len(UP_N) + len(DN_N) == 200 and len(UP_N) > 90 and len(DN_N) > 90
assert all(n ** (1 + math.sin(n)) >= n for n in UP_N if n > 1) and all(n ** (1 + math.sin(n)) <= n for n in DN_N)
# and they keep coming: both kinds among n = 19,001 .. 20,000
assert any(math.sin(n) > 0 for n in range(19001, 20001)) and any(math.sin(n) < 0 for n in range(19001, 20001))


def dip(x):
    """The illustration's f: dips below zero between about 1.9 and 4.4, then climbs."""
    return 0.45 * x - 2.4 * math.exp(-((x - 3.2) / 1.0) ** 2)


assert min(dip(x) for x in np.linspace(0, 10, 2001)) < -0.8 and dip(10) < 5 and abs(dip(0)) < 1e-3

CARD_Y = 2.38
CARD_X = (-4.3, 0.0, 4.3)


def phrase_card(tex):
    c = card(X(tex, color=AMBER, size=58), pad=0.24, color=AMBER, stroke=2.6)
    return c


class F20(Base):
    def construct(self):
        cards = VGroup(*[phrase_card(t).move_to([x, CARD_Y, 0]) for t, x in
                         zip((r"\overset{\infty}{\Omega}", r"O'", r"\tilde O"), CARD_X)])
        for c in cards:
            c.set_opacity(0.28)
        self.at("w:everyone")
        self.play(LaggedStart(*[FadeIn(c, shift=0.15 * DOWN) for c in cards], lag_ratio=0.25), run_time=0.9)

        def light(c):
            return c.animate.set_opacity(1)

        # s1 · omega-infinity: c g(n) below f(n) only infinitely often
        self.at("s1")
        self.play(light(cards[0]), run_time=0.5)
        cond = X(r"f(n) \ge c\,g(n) \ge 0", r"\text{ for infinitely many } n", size=36).move_to([0, 1.3, 0])
        cond[0].set_color(INK)
        cond[1].set_color(TEAL)
        self.at("w:infinitely")
        self.play(Write(cond), run_time=0.9)
        orl = X(r"f = O(g)", r"\ \text{or}\ ", r"f = \overset{\infty}{\Omega}(g)", size=36).move_to([0, 0.5, 0])
        orl[0].set_color(AMBER)
        orl[1].set_color(INK)
        orl[2].set_color(AMBER)
        self.at("w:compares")
        self.play(Write(orl), run_time=0.8)

        # s2 · the strip from S4.4, n = 1 .. 200; the teeth above the line and the teeth below never run out
        st = ExponentStrip(n_max=200, w=9.6, h=1.8, dot_r=0.04)
        st.shift(np.array([-0.7, -1.05, 0]) - st.frame.get_center())
        for n in NS:
            st.make_dot(n)
        self.at("w:even")
        self.play(FadeIn(st), run_time=0.5)
        self.at("w:plus")
        self.play(st.dots.animate.set_color(SLATE).set_opacity(0.45), run_time=0.5)

        ymid = st.mid.get_center()[1]

        def teeth(ns, color):
            ds = VGroup(*[st.dot_of[n] for n in ns])
            ls = VGroup(*[Line([st.dot_of[n].get_center()[0], ymid, 0], st.dot_of[n].get_center())
                          .set_stroke(color, 1.6) for n in ns])
            return ds, ls

        g_d, g_l = teeth(UP_N, GREEN)
        a_d, a_l = teeth(DN_N, AMBER)
        tg = VGroup(X(r"n^{1+\sin n} = \overset{\infty}{\Omega}(n)", color=GREEN, size=32), check())
        ta = VGroup(X(r"n = \overset{\infty}{\Omega}(n^{1+\sin n})", color=AMBER, size=32), check())
        for t in (tg, ta):
            t.arrange(RIGHT, buff=0.22)
        tg.move_to([-3.2, -2.65, 0])
        ta.move_to([2.6, -2.65, 0])
        self.at("w:each")
        self.play(g_d.animate.set_color(GREEN).set_opacity(1), Create(g_l, lag_ratio=0.01), FadeIn(tg[0]),
                  run_time=0.8)
        self.play(Create(tg[1]), run_time=self.fit(0.3, "w:other"))
        self.at("w:other")
        self.play(a_d.animate.set_color(AMBER).set_opacity(1), Create(a_l, lag_ratio=0.01), FadeIn(ta[0]),
                  Succession(Wait(0.45), Create(ta[1], run_time=0.3)), run_time=self.fit(0.75, "s3"))

        # s3 · O': O applied to absolute values; the dip is reflected up
        ax = fn_axes((0, 10), (-2, 5), 4.6, 2.6, numbers=False)
        ax.shift(np.array([-5.6, -0.55, 0]) - ax.c2p(0, 0))
        f_c = fplot(ax, dip, color=BLUE, width=4)
        f_abs = fplot(ax, lambda x: abs(dip(x)), color=BLUE, width=4)
        f_l = X(r"f(n)", color=BLUE, size=30).next_to(ax.c2p(10, dip(10)), LEFT, buff=0.15).shift(0.25 * UP)
        f_l2 = X(r"|f(n)|", color=BLUE, size=30).move_to(f_l)
        ill = note("illustration").next_to(ax.c2p(10, 0), DOWN, buff=0.22).shift(0.1 * DOWN)
        s12 = VGroup(cond, orl, st, g_l, a_l, tg, ta)
        self.at("s3")
        self.play(Succession(FadeOut(s12, run_time=0.35),
                             AnimationGroup(light(cards[1]), FadeIn(ax), FadeIn(ill), Create(f_c), FadeIn(f_l),
                                            run_time=0.6)), run_time=self.fit(0.95, "w:absolute"))
        self.at("w:absolute")
        self.play(Transform(f_c, f_abs), rewrite(f_l, f_l2, 0.6), run_time=0.6)
        oprime = X(r"f = O'(g)", r"\iff", r"|f| = O(g)", size=40).move_to([2.6, 0.15, 0])
        oprime[0].set_color(AMBER)
        oprime[2].set_color(AMBER)
        self.at("w:values")
        self.play(Write(oprime), run_time=self.fit(0.8, "s4"))

        # s4 · soft-O ignores log factors
        self.at("s4")
        self.play(light(cards[2]), run_time=0.4)
        soft = X(r"n", r"\lg^3 n", r"= \tilde O(n)", size=50).move_to([0.9, -2.35, 0])
        soft[0].set_color(BLUE)
        soft[1].set_color(BLUE)
        soft[2].set_color(AMBER)
        self.at("w:n times")
        self.play(Write(soft), run_time=0.8)
        self.at("w:soft-O#2")
        self.play(soft[1].animate.set_opacity(0.28), run_time=0.5)

        # before trusting a symbol, read its definition
        self.at("w:before")
        self.play(FadeOut(VGroup(ax, ill, f_c, f_l2, oprime, soft)), run_time=0.6)
        row = cards.copy().scale(1.25).arrange(RIGHT, buff=0.6).move_to([0, 0.55, 0])
        self.at("w:symbol")
        self.play(*[c.animate.scale(1.25).move_to(r) for c, r in zip(cards, row)], run_time=0.8)
        tag = T("read the definition", size=34, color=INK).next_to(row, DOWN, buff=0.55)
        self.at("w:definition")
        self.play(FadeIn(tag, shift=0.1 * UP), run_time=0.6)
        self.finish()
