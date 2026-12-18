"""F01 · The leading term takes over (S0.1). Device: one bar split among 2n², 3n and 1, re-proportioned at each n."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

BAR_LEFT, BAR_Y, BAR_W, BAR_H = -6.1, -0.85, 10.0, 0.9
SLOT_Y = BAR_Y - 1.2                 # the readouts' row
F_Y = 1.2                             # the formula
CAP_Y = 2.4


def share(n):
    """The leading term's share of 2n² + 3n + 1, in percent, as the outline rounds it."""
    t = LeadBar.terms(n)
    return 100 * t[0] / sum(t)


# every figure on screen, checked
assert [sum(LeadBar.terms(n)) for n in (10, 100, 1000)] == [231, 20301, 2003001]
assert [f"{share(10):.1f}", f"{share(100):.1f}", f"{share(1000):.2f}"] == ["86.6", "98.5", "99.85"]


def formula():
    f = X("2", "n^2", "+", "3n", "+", "1", size=72)
    for i, c in enumerate((BLUE_DEEP, BLUE_DEEP, DIM, BLUE, DIM, BLUE_PALE)):
        f[i].set_color(c)
    return f.move_to([0, F_Y, 0])


def bar(n=10):
    b = LeadBar(n=n, width=BAR_W, height=BAR_H)
    b.move_to([BAR_LEFT + BAR_W / 2, BAR_Y, 0])
    return b


def readouts(n, b):
    """The three term values under the bar: the first under its segment, the slivers' in two slots at the right."""
    t = LeadBar.terms(n)
    slots = [b.segs[0].get_center()[0], BAR_LEFT + BAR_W - 1.15, BAR_LEFT + BAR_W + 0.05]
    cols = (BLUE_DEEP, BLUE, BLUE_PALE)
    return VGroup(*[N(grouped(v), size=24, color=c).move_to([x, SLOT_Y, 0]) for v, x, c in zip(t, slots, cols)])


def end_state():
    """F01's last frame, rebuilt (F02 opens on it)."""
    f = formula()
    f[0].set_color(SLATE)
    for i in (2, 3, 4, 5):
        f[i].set_color(SLATE)
    f[1].set_color(AMBER)
    tag = note("only scales", size=22).next_to(f[0], DOWN, buff=0.3)
    b = bar(1000)
    seg = b.segs[0]
    r1 = readouts(1000, b)[0]
    shape = growth_shape(seg.get_right())
    return dict(formula=f, tag=tag, seg=seg, r1=r1, shape=shape)


class F01(Base):
    def construct(self):
        # the exact count, written term by term
        cap = T("an algorithm's exact step count", size=26, color=DIM).move_to([0, CAP_Y, 0])
        self.at("w:algorithm")
        self.play(FadeIn(cap, shift=0.15 * DOWN), run_time=0.6)
        f = formula()
        self.at("w:two")
        self.play(Write(f[0:2]), run_time=0.6)
        self.at("w:three")
        self.play(Write(f[2:4]), run_time=0.5)
        self.at("w:one")
        self.play(Write(f[4:6]), run_time=0.4)

        # s1 · n = 10: the bar sets, 200 : 30 : 1
        b = bar(10)
        ntag = X(r"n = 10", color=PAPER, size=34).next_to([BAR_LEFT, BAR_Y + BAR_H / 2, 0], UP, buff=0.18, aligned_edge=LEFT)
        ntag.align_to([BAR_LEFT, 0, 0], LEFT)
        self.at("w:ten")
        self.add(b)
        self.play(LaggedStart(*[GrowFromEdge(s, LEFT) for s in b.segs], lag_ratio=0.5), FadeIn(ntag), run_time=0.8)

        r = readouts(10, b)
        leaders = VGroup()
        for k in (1, 2):
            seg, slot = b.segs[k], r[k]
            ld = Line(seg.get_bottom(), slot.get_top() + 0.08 * UP).set_stroke(SLATE, 1.6)
            ld.add_updater(lambda m, seg=seg, p=slot.get_top() + 0.08 * UP:
                           m.put_start_and_end_on(seg.get_bottom() + 0.04 * DOWN, p))
            leaders.add(ld)
        total = N("= 231", size=28, color=PAPER).next_to(b, RIGHT, buff=0.25)
        self.at("w:thirty-one")
        self.play(FadeIn(r, shift=0.1 * UP), Create(leaders), FadeIn(total), run_time=0.6)

        def pct(s):
            return N(s, size=32, color=INK, weight=BOLD).move_to(b.segs[0].get_left() + 1.15 * RIGHT)
        p = pct("86.6 %")
        self.at("w:eighty-seven")
        self.play(FadeIn(p, scale=0.8), run_time=0.5)

        # s2, s3 · n = 100, then 1000: the segments re-proportion, the readouts roll
        for n, key_n, key_p, ptxt, ttxt in ((100, "w:hundred#2", "w:half", "98.5 %", "= 20,301"),
                                            (1000, "w:thousand", "w:eight five", "99.85 %", "= 2,003,001")):
            r_new = readouts(n, b)
            t_new = N(ttxt, size=28, color=PAPER).move_to(total, aligned_edge=LEFT)
            n_new = X(rf"n = {grouped(n).replace(',', '{,}')}", color=PAPER, size=34).move_to(ntag, aligned_edge=LEFT)
            self.at(key_n)
            r_new[0].move_to([BAR_LEFT + b.widths(n, BAR_W)[0] / 2, SLOT_Y, 0])
            self.play(b.animate.set_n(n), ReplacementTransform(r, r_new), ReplacementTransform(total, t_new),
                      ReplacementTransform(ntag, n_new), FadeOut(p), run_time=1.0)
            r, total, ntag = r_new, t_new, n_new
            p_new = pct(ptxt)
            self.at(key_p)
            self.play(FadeIn(p_new, scale=0.8), run_time=0.45)
            p = p_new

        # s4 · the small terms drop off; the constant only scales; the shape is what's left
        for ld in leaders:
            ld.clear_updaters()
        self.at("w:smaller")
        self.play(b.drop_slivers(), FadeOut(r[1:], leaders, total, p, ntag),
                  *[f[i].animate.set_color(SLATE) for i in (2, 3, 4, 5)], run_time=1.0)
        tag = note("only scales", size=22).next_to(f[0], DOWN, buff=0.3)
        self.at("w:constant")
        self.play(f[0].animate.set_color(SLATE), FadeIn(tag, shift=0.1 * UP), FadeOut(cap), run_time=0.6)
        shape = growth_shape(b.segs[0].get_right())
        self.at("w:shape")
        self.play(f[1].animate.set_color(AMBER), Create(shape), run_time=0.9)
        self.finish()
