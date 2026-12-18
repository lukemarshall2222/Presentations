"""F02 · Strictly smaller, strictly larger, and what's ahead (S0.2).
Device: two ratio panels, n/n^2 sinking onto the zero line and n^2/n running off the top; a pile of family tags beside
an empty ladder."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# the outline's numbers: n/n^2 = 1/n is 0.1 at 10 and 0.01 at 100; n^2/n = n is 10 at 10, 100 at 100, 20 at the top
assert (10 / 10 ** 2, 100 / 100 ** 2) == (0.1, 0.01) and (10 ** 2 / 10, 100 ** 2 / 100) == (10, 100)


class F02(Base):
    def construct(self):
        # ---- the three lines from the clamp, small at the top-left; o and omega beside them, dim
        lines = VGroup(*[X(rf"n^2 + 6n = {s}(n^2)", color=AMBER, size=30) for s in (r"\Theta", "O", r"\Omega")])
        lines.arrange(DOWN, buff=0.16, aligned_edge=LEFT).move_to([-6.5, 2.32, 0], aligned_edge=LEFT)
        ticks = VGroup(*[check(s=0.24).next_to(m, RIGHT, buff=0.14) for m in lines])
        o = X("o", color=AMBER, size=60)
        w = X(r"\omega", color=AMBER, size=60)
        ow = VGroup(o, w).arrange(RIGHT, buff=0.5).move_to([-2.5, 2.3, 0])
        w.align_to(o, DOWN)
        self.at("w:two")
        self.play(FadeIn(lines), FadeIn(ticks), run_time=0.5)
        self.at("w:strict")
        self.play(FadeIn(o.set_opacity(0.3), scale=0.7), FadeIn(w.set_opacity(0.3), scale=0.7), run_time=0.5)

        # ---- s1 · little o: the ratio n/n^2 sinks onto the zero line
        def panel(ax):
            r = ax.get_corner(DL), ax.get_corner(UR)
            fr = RoundedRectangle(corner_radius=0.14, width=r[1][0] - r[0][0] + 0.5, height=r[1][1] - r[0][1] + 0.45)
            return fr.set_stroke(HAIR, 1.6).set_fill(BG, 0).move_to(ax)

        axl = plot_axes((0, 100, 25), (0, 1, 0.5), 4.3, 2.8, origin=(0, 0), center=[-5.6, -1.45, 0], zero_line=True)
        frl = panel(axl)
        cl = curve(axl, lambda n: 1 / n, (1, 100), color=BLUE, width=4)
        ll = X(r"n / n^2 = 1/n", color=BLUE, size=30).move_to(axl.c2p(62, 0.82))
        self.at("s1")
        self.play(o.animate.set_opacity(1).scale(1.15), FadeIn(frl), FadeIn(axl), run_time=0.6)
        self.at("w:heads")
        self.play(Create(cl), FadeIn(ll), run_time=self.fit(1.1, "w:a tenth"))
        d10 = dot(axl.c2p(10, 0.1), color=BLUE, r=0.075)
        r10 = N("0.1", size=24, color=TEAL).next_to(d10, UR, buff=0.08)
        self.at("w:a tenth")
        self.play(FadeIn(d10, scale=0.5), FadeIn(r10), run_time=0.5)
        d100 = dot(axl.c2p(100, 0.01), color=BLUE, r=0.075)
        r100 = N("0.01", size=24, color=TEAL).next_to(d100, UP, buff=0.14)
        tl = X(r"n = o(n^2)", color=AMBER, size=36).next_to(frl, DOWN, buff=0.18)
        self.at("w:a hundredth")
        self.play(FadeIn(d100, scale=0.5), FadeIn(r100), run_time=0.5)
        self.play(Write(tl), run_time=self.fit(0.6, "s2"))

        # ---- s2 · little omega: the ratio n^2/n runs off the top
        axr = plot_axes((0, 30, 10), (0, 20, 10), 4.3, 2.8, origin=(0, 0), center=[1.25, -1.45, 0], zero_line=True)
        frr = panel(axr)
        cr = Line(axr.c2p(0, 0), axr.c2p(20, 20)).set_stroke(BLUE, 4)
        top = axr.c2p(20, 20)
        tip = Arrow(top, top + 0.62 * normalize(np.array([axr.x_axis.get_unit_size(), axr.y_axis.get_unit_size(), 0])),
                    buff=0, color=BLUE, stroke_width=4, max_tip_length_to_length_ratio=0.45)
        lr = X(r"n^2 / n = n", color=BLUE, size=30).move_to(axr.c2p(9, 16))
        self.at("s2")
        self.play(w.animate.set_opacity(1).scale(1.15), o.animate.scale(1 / 1.15), FadeIn(frr), FadeIn(axr), run_time=0.6)
        self.at("w:grows")
        self.play(Create(cr), FadeIn(lr), run_time=0.8)
        self.play(GrowArrow(tip), run_time=self.fit(0.4, "w:ten at ten"))
        e10 = dot(axr.c2p(10, 10), color=BLUE, r=0.075)
        s10 = N("10", size=24, color=TEAL).next_to(e10, RIGHT, buff=0.14).shift(0.1 * DOWN)
        self.at("w:ten at ten")
        self.play(FadeIn(e10, scale=0.5), FadeIn(s10), run_time=0.5)
        big = N("100", size=30, color=TEAL)
        bign = note("at n = 100")
        bg = VGroup(big, bign).arrange(RIGHT, buff=0.2).next_to(tip.get_end(), UP, buff=0.12)
        tr = X(r"n^2 = \omega(n)", color=AMBER, size=36).next_to(frr, DOWN, buff=0.18)
        self.at("w:a hundred")
        self.play(FadeIn(bg, shift=0.2 * UP), run_time=0.5)
        self.play(Write(tr), run_time=self.fit(0.6, "s3"))

        # ---- s3 · panels shrink and lift; the families ahead drop into a pile; an empty ladder
        left = VGroup(frl, axl, cl, ll, d10, r10, d100, r100, tl)
        right = VGroup(frr, axr, cr, tip, lr, e10, s10, bg, tr)
        small = [*axl.xnums.values(), *axl.ynums.values(), *axr.xnums.values(), *axr.ynums.values(), axl.xlab, axr.xlab,
                 ll, r10, r100, lr, s10, bg]
        self.at("w:with")
        gone = {id(m) for s_ in small for m in s_.get_family()}   # numbers and notes: under size 20 once shrunk
        tgts = []
        for g, p in ((left, [-0.35, 1.5, 0]), (right, [3.75, 1.42, 0])):
            t = g.copy().scale(0.6).move_to(p)
            for m in t[:-1]:
                m.fade(0.45)                  # dim everything but the amber tag
            for mo, mc in zip(g.get_family(), t.get_family()):
                if id(mo) in gone:
                    mc.set_opacity(0)
            tgts.append(t)
        self.play(Transform(left, tgts[0]), Transform(right, tgts[1]), run_time=self.fit(0.7, "w:five"))
        five = VGroup(lines, o, w)
        self.at("w:five")
        self.play(Indicate(five, color=AMBER, scale_factor=1.06), run_time=0.7)

        fams = [("floors", r"\lfloor x \rfloor", (-0.2, -2.6), 0.07), ("polynomials", "n^2", (1.45, -2.66), -0.09),
                ("exponentials", "2^n", (3.05, -2.55), 0.05), ("logarithms", r"\lg n", (0.55, -1.68), -0.06),
                ("factorials", "n!", (2.3, -1.74), 0.11), ("stranger", r"\lg^* n", (1.2, -0.78), -0.08),
                (None, "F_n", (2.95, -0.85), 0.06)]
        pile = []
        for word, tex, (x, y), rot in fams:
            tg = slate_tag(f"${tex}$", size=32).rotate(rot).move_to([x, y, 0])
            pile.append(tg)
            if word:
                self.at(f"w:{word}")
            anims = [FadeIn(tg, shift=0.9 * DOWN, rate_func=rush_from)]
            if word == "logarithms":
                lgc = note("lg = log base 2", size=24).next_to(tg, LEFT, buff=0.45)
                anims.append(FadeIn(lgc))
            if word == "stranger":
                self.play(*anims, run_time=0.45)
                continue
            self.play(*anims, run_time=0.45 if word != "logarithms" else 0.5)

        rails = VGroup(Line([4.75, -3.05, 0], [4.75, -0.05, 0]), Line([5.95, -3.05, 0], [5.95, -0.05, 0]))
        rungs = VGroup(*[Line([4.75, y, 0], [5.95, y, 0]) for y in np.arange(-2.7, -0.2, 0.42)])
        ladder = VGroup(rails, rungs).set_stroke(SLATE, 3, opacity=0.5)
        self.at("w:rung")
        self.play(Create(rails), LaggedStart(*[Create(r) for r in rungs], lag_ratio=0.25),
                  run_time=self.fit(1.0, self.tm["duration"] + 0.25))
        self.finish()
