"""F17 · Rules that carry over (S4.3). Device: relations drawn as lilac arrows between blue function tiles, which
chain, loop and turn round (first use of the five relation pairs, recalled in S6.1)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# the transitivity example, checked with c = 1 from n0 = 2: n <= n lg n <= n^2, so n <= n^2
for n in range(2, 5001):
    assert n <= n * math.log2(n) <= n * n

ROW_Y = 0.55
ROW_X = (-4.0, 0.0, 4.0)
PAIR_Y = -2.1


def tile(tex, size=46):
    m = X(tex, color=BLUE, size=size)
    box = RoundedRectangle(corner_radius=0.12, width=max(0.85, m.width + 0.44), height=m.height + 0.36)
    box.set_stroke(BLUE, 2.4).set_fill(BLUE, 0.12).move_to(m)
    return VGroup(box, m)


def rel_arrow(a, b, y=None, double=False):
    p, q = a.get_right(), b.get_left()
    if y is not None:
        p, q = np.array([p[0], y, 0]), np.array([q[0], y, 0])
    cls = DoubleArrow if double else Arrow
    return cls(p, q, buff=0.14, color=LILAC, stroke_width=4.5, tip_length=0.2, max_tip_length_to_length_ratio=0.3)


def sym(tex, size=38):
    return X(tex, color=AMBER, size=size)


class F17(Base):
    def construct(self):
        tiles = VGroup(*[tile(t).move_to([x, ROW_Y, 0]) for t, x in zip((r"n", r"n \lg n", r"n^2"), ROW_X)])
        self.at("w:relations")
        self.play(LaggedStart(*[FadeIn(t, shift=0.2 * UP) for t in tiles], lag_ratio=0.3), run_time=1.0)

        # the rule's name, re-written in place as each rule is named
        def rule(s):
            return T(s, size=28, color=INK).move_to([-6.1, 2.55, 0], aligned_edge=LEFT)
        name = rule("transitivity")
        self.at("s1")
        self.play(FadeIn(name, shift=0.1 * DOWN), run_time=0.5)

        # s1 · transitivity: two O arrows join into one
        a1 = rel_arrow(tiles[0], tiles[1])
        a2 = rel_arrow(tiles[1], tiles[2])
        l1 = sym("O").next_to(a1, UP, buff=0.12)
        l2 = sym("O").next_to(a2, UP, buff=0.12)
        self.at("w:log")
        self.play(GrowArrow(a1), FadeIn(l1), run_time=0.6)
        self.at("w:squared")
        self.play(GrowArrow(a2), FadeIn(l2), run_time=0.6)
        arch = CurvedArrow(tiles[0].get_top() + 0.1 * UP, tiles[2].get_top() + 0.1 * UP, angle=-PI / 3,
                           color=LILAC, stroke_width=4.5, tip_length=0.22)
        apex = arch.point_from_proportion(0.5)
        l3 = sym("O", size=40).next_to(apex, UP, buff=0.1)
        self.at("w:so")
        self.play(ReplacementTransform(VGroup(a1, a2), arch), ReplacementTransform(VGroup(l1, l2), l3), run_time=0.9)
        self.remove(a1, a2, l1, l2)
        five = VGroup(*[sym(t, size=34) for t in (r"\Theta", "O", r"\Omega", "o", r"\omega")]).arrange(RIGHT, buff=0.32)
        five.move_to([0, (apex[1] + tiles[1].get_top()[1]) / 2 - 0.05, 0])
        self.at("w:all")
        self.play(LaggedStart(*[FadeIn(t, shift=0.15 * UP) for t in five], lag_ratio=0.2), run_time=0.7)

        # s2 · reflexivity: every tile loops back into itself
        self.at("s2")
        new = rule("reflexivity")
        self.play(rewrite(name, new, 0.6))
        name = new
        loops, lls = VGroup(), VGroup()
        for t in tiles:
            b = t.get_bottom() + 0.06 * DOWN
            lp = CurvedArrow(b + 0.26 * LEFT, b + 0.26 * RIGHT, angle=1.45 * PI, color=LILAC, stroke_width=4,
                             tip_length=0.16)
            loops.add(lp)
            lls.add(sym(r"\Theta", size=34).next_to(lp, DOWN, buff=0.08))
        self.at("w:itself")
        self.play(LaggedStart(*[Create(lp) for lp in loops], lag_ratio=0.2), FadeIn(lls), run_time=0.8)

        # s3 · symmetry: f and g, both ways
        self.at("s3")
        new = rule("symmetry")
        self.play(rewrite(name, new, 0.6))
        name = new
        fa, ga = tile("f").move_to([-5.0, PAIR_Y, 0]), tile("g").move_to([-2.1, PAIR_Y, 0])
        both = rel_arrow(fa, ga, double=True)
        lb = sym(r"\Theta").next_to(both, UP, buff=0.12)
        self.at("w:exactly")
        self.play(FadeIn(fa), FadeIn(ga), GrowFromCenter(both), FadeIn(lb), run_time=0.8)

        # s4 · transpose symmetry: an arrow turns round and changes its name
        self.at("s4")
        new = rule("transpose symmetry")
        fb, gb = tile("f").move_to([1.2, PAIR_Y, 0]), tile("g").move_to([4.6, PAIR_Y, 0])
        self.play(rewrite(name, new, 0.6), FadeIn(fb), FadeIn(gb), run_time=0.8)
        name = new
        up_y, dn_y = PAIR_Y + 0.17, PAIR_Y - 0.19
        ob = rel_arrow(fb, gb, y=up_y)
        lo = sym("O").next_to(ob, UP, buff=0.1)
        self.at("w:O")
        self.play(GrowArrow(ob), FadeIn(lo), run_time=0.5)
        lw = sym(r"\Omega").move_to(lo)
        self.at("w:omega")
        self.play(Rotate(ob, PI, about_point=ob.get_center()), rewrite(lo, lw, 0.8), run_time=0.8)
        sb = rel_arrow(fb, gb, y=dn_y)
        ls = sym("o").next_to(sb, DOWN, buff=0.1)
        ls2 = sym(r"\omega").move_to(ls)
        self.at("w:little")
        self.play(Succession(AnimationGroup(GrowArrow(sb), FadeIn(ls), run_time=0.45),
                             AnimationGroup(Rotate(sb, PI, about_point=sb.get_center()), rewrite(ls, ls2, 0.75),
                                            run_time=0.75)), run_time=1.2)

        # s5 · read them as number comparisons
        everything = VGroup(tiles, name, arch, l3, five, loops, lls, fa, ga, both, lb, fb, gb, ob, lw, sb, ls2)
        row = VGroup(*[sym(s, size=60) for s, _, _ in RELATIONS]).arrange(RIGHT, buff=1.0).move_to([0, 2.4, 0])
        pairs = relation_rows(size=46, buff=0.22).move_to([-1.0, -0.65, 0])
        words = VGroup(*[T(w, size=30, color=INK).next_to(p, RIGHT, buff=0.6) for p, (_, _, w) in zip(pairs, RELATIONS)])
        words.align_to(pairs.get_right() + 0.6 * RIGHT, LEFT)
        self.at("s5")
        self.play(LaggedStart(FadeOut(everything), LaggedStart(*[FadeIn(s, shift=0.15 * DOWN) for s in row],
                                                               lag_ratio=0.15), lag_ratio=0.4),
                  run_time=self.fit(0.9, "w:at most"))
        for key, i in (("w:at most", 0), ("w:at least", 1), ("w:theta", 2), ("w:strictly less", 3),
                       ("w:strictly more", 4)):
            p = pairs[i]
            self.at(key)
            self.play(TransformFromCopy(row[i], p.sym), GrowArrow(p.arrow), FadeIn(p.rel), FadeIn(words[i]),
                      run_time=0.8)
        self.finish()
