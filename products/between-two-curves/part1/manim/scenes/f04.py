"""F04 · Theta, defined (S1.2). Device: two guard rails along a road, f driving between them (first use)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

N0 = 3.0                      # the illustration's n0
C1, C2 = 0.5, 1.15            # its constants


def g(x):
    return 0.9 + 0.22 * x + 0.018 * x * x


def bump(x):
    return 0.9 * math.exp(-((x - 1.3) / 0.7) ** 2)


def f(x):
    """Wavers between the rails from n0 on; dips under the lower rail before it."""
    return (C1 + C2) / 2 * g(x) + 0.2 * g(x) * math.sin(2.2 * x) - bump(x)


# the picture must be what it claims: inside the rails from n0 on, under the lower one somewhere before, never < 0
_xs = np.linspace(N0, 10, 2001)
assert all(C1 * g(x) < f(x) < C2 * g(x) for x in _xs)
assert min(f(x) - C1 * g(x) for x in np.linspace(0, N0, 601)) < -0.2
assert min(f(x) for x in np.linspace(0, 10, 2001)) > 0


class F04(Base):
    def construct(self):
        # the definition: name, then the set, then the constants drop in, then the condition
        short = SetDef("Theta", lead=False, cond=False, size=38)
        full = SetDef("Theta", size=38, cond_size=36)
        short.move_to([0, 2.66, 0]).to_edge(LEFT, buff=0.7)
        full.shift(short.head[0].get_center() - full.head[0].get_center())
        name = short.head[0][:7]
        self.at("w:theta")
        self.play(Write(name), run_time=0.7)
        self.at("w:set")
        self.play(Write(VGroup(short.head[0][7:], *short.head[1:])), run_time=0.8)

        lead = full.lead
        self.at("w:c one")
        self.play(short.tail.animate.align_to(full.tail, RIGHT),
                  FadeIn(lead[0], shift=0.2 * DOWN), FadeIn(lead[1], shift=0.5 * DOWN), run_time=0.45)
        self.at("w:c two")
        self.play(FadeIn(lead[2], shift=0.2 * DOWN), FadeIn(lead[3], shift=0.5 * DOWN), run_time=0.45)
        self.at("w:n nought")
        self.play(FadeIn(lead[4], shift=0.2 * DOWN), FadeIn(lead[5], shift=0.5 * DOWN),
                  ReplacementTransform(short.tail, full.tail), run_time=0.45)

        # s2 · the condition, then the picture (illustration, after the source's figure)
        self.at("s2")
        self.play(Write(full.cond), run_time=1.0)

        ax = fn_axes((0, 10), (0, 6), 8.2, 3.85, numbers=False)
        ax.shift(np.array([-6.3, -2.45, 0]) - ax.c2p(0, 0))
        ill = note("illustration").next_to(ax.c2p(10, 0), DOWN, buff=0.25)
        self.at("w:every")
        self.play(FadeIn(ax), FadeIn(ill), run_time=0.6)
        ms = Milestone(ax, N0)
        self.at("w:n nought on")
        self.play(ms.plant())

        rails = Rails(ax, lambda x: C1 * g(x), lambda x: C2 * g(x))
        self.at("w:between")
        self.play(rails.draw(run_time=0.9))
        fc = fplot(ax, f, color=BLUE).set_z_index(3)
        self.at("w:g")
        self.play(Create(fc), run_time=1.2)

        # s3 · before n0, anything goes: the strip left of it dims
        lo, hi = ax.c2p(0, 0), ax.c2p(N0, 6.3)
        shade = Rectangle(width=hi[0] - lo[0], height=hi[1] - lo[1]).set_stroke(width=0)
        shade.set_fill(BG, 0.62).move_to((lo + hi) / 2).set_z_index(4)
        tint = shade.copy().set_fill(SLATE, 0.07).set_z_index(4)
        self.at("w:anything")
        self.play(FadeIn(shade), FadeIn(tint), run_time=0.6)

        # s4 · f = Theta(g), and the = means "is a member of"
        eq = X("f(n)", "=", r"\Theta(g(n))", size=46)
        eq[0].set_color(BLUE)
        eq[2].set_color(AMBER)
        eq.move_to([4.6, -0.15, 0])
        self.at("w:equals")
        self.play(Write(eq), run_time=0.7)
        mem = member_in(eq[1])
        self.at("w:member")
        self.play(FadeIn(mem, shift=0.25 * UP), run_time=0.5)
        tight = T("g is an asymptotically\ntight bound for f", size=24, color=INK).next_to(eq, DOWN, buff=0.45)
        self.at("w:tight")
        self.play(FadeIn(tight, shift=0.1 * UP), run_time=0.6)

        # s5 · nonnegative once n is large: the n-axis right of n0 glows, and f stays above it
        glow = Line(ax.c2p(N0, 0), ax.c2p(10, 0)).set_stroke(TEAL, 9, opacity=0.9).set_z_index(2)
        self.at("w:nonnegative")
        self.play(FadeIn(glow, rate_func=there_and_back), run_time=1.2)
        self.remove(glow)
        self.finish()
