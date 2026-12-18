"""F12 · A recurrence (S4.1). Device: a fill-in form for divide and conquer, its blanks filled by merge sort's tiles."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from kit import *
from _s2a import Stage

FS = 42                       # the form's maths size
XL = -5.05                    # left edge of the form's two rows
XC = 3.7                      # left edge of the condition column
Y1, Y2 = 0.05, -1.0           # the two rows


def tile(tex, w, h):
    """A teal tile carrying a filled-in value."""
    lab = X(tex, color=TEAL, size=FS)
    box = RoundedRectangle(corner_radius=0.08, width=max(w, lab.width + 0.2), height=max(h, lab.height + 0.16))
    box.set_stroke(TEAL, 2.4).set_fill(blend(BG, TEAL, 0.2), 1)
    return VGroup(box, lab.move_to(box))


class F12(Stage, Base):
    def construct(self):
        # merge sort's recurrence, checked on powers of two: T(n) = 2T(n/2) + n with T(1) = 1 grows as n lg n + n
        def T_(n):
            return 1 if n == 1 else 2 * T_(n // 2) + n
        assert all(T_(2 ** k) == 2 ** k * k + 2 ** k for k in range(0, 12))

        # T(n) = ... T(smaller) ...
        tn = X("T(n)", color=INK, size=48).move_to([0, 2.35, 0]).align_to([XL, 0, 0], LEFT)
        dots = X(r"= \dots\, T(\text{smaller})\, \dots", color=DIM, size=48).next_to(tn, RIGHT, buff=0.2)
        dots.align_to(tn, DOWN)
        self.at("w:calls")
        self.play(Write(tn), run_time=0.5)
        self.at("w:recurrence")
        self.play(*self.stage("recurrence: the time on size n, in terms of the time on smaller sizes", rt=0.4),
                  run_time=0.4)
        self.at("w:smaller")
        self.play(Write(dots), run_time=0.6)

        # s1 · the form: a slate card with two rows
        card_ = RoundedRectangle(corner_radius=0.16, width=11.9, height=2.75).set_stroke(SLATE, 1.8)
        card_.set_fill(GRID, 1).move_to([0, (Y1 + Y2) / 2 + 0.05, 0])
        tab_t = T("divide and conquer", size=22, color=LILAC)
        tab = RoundedRectangle(corner_radius=0.07, width=tab_t.width + 0.36, height=tab_t.height + 0.22)
        tab.set_stroke(LILAC, 1.8).set_fill(blend(BG, LILAC, 0.16), 1)
        tab.move_to(card_.get_corner(UL) + RIGHT * (0.3 + tab.width / 2))
        tab_t.move_to(tab)
        self.at("s1")
        self.play(FadeIn(card_), FadeIn(tab), FadeIn(tab_t), VGroup(tn, dots).animate.set_opacity(0.45),
                  *self.stage("divide and conquer, as a recurrence", rt=0.5), run_time=0.5)

        r1 = X("T(n) =", r"\Theta(1)", color=INK, size=FS)
        r1.move_to([0, Y1, 0]).align_to([XL, 0, 0], LEFT)
        c1 = X(r"\text{if }", r"n \le c", color=INK, size=FS)
        c1.move_to([0, Y1, 0]).align_to([XC, 0, 0], LEFT)
        c1.shift(UP * (r1[0][0].get_bottom()[1] - c1[1][0].get_bottom()[1]))
        self.at("w:constant")
        self.play(Write(r1), Write(c1), run_time=0.7)

        # the second row, with four blanks, written as the voice names them
        sp = r"\;\,"
        r2 = X("T(n) =", sp + "a" + sp, "T(n/", sp + "b" + sp, ")", sp + "+" + sp, sp + "D(n)" + sp, sp + "+" + sp,
               sp + "C(n)", color=INK, size=FS)
        r2.move_to([0, Y2, 0]).align_to([XL, 0, 0], LEFT)
        for k in (1, 3, 6, 8):
            r2[k].set_color(DIM)
        blanks = {k: DashedVMobject(SurroundingRectangle(r2[k], buff=0.09, corner_radius=0.06), num_dashes=22)
                  .set_stroke(SLATE, 2.2) for k in (1, 3, 6, 8)}
        c2 = X(r"\text{otherwise}", color=INK, size=FS)
        c2.move_to([0, Y2, 0]).align_to([XC, 0, 0], LEFT)
        c2.shift(UP * (r2[0][0].get_bottom()[1] - c2[0][0].get_bottom()[1]))
        for key, parts, extra in (("w:a pieces", (0, 1), []), ("w:n over b", (2, 3, 4), []),
                                  ("w:to divide", (5, 6), []), ("w:to combine", (7, 8), [c2])):
            self.at(key)
            self.play(*[FadeIn(r2[k]) for k in parts], *[Create(blanks[k]) for k in parts if k in blanks],
                      *[FadeIn(m) for m in extra], run_time=0.45)

        def drop(k, tex):
            """A teal tile drops into blank k; the blank's placeholder goes."""
            b = blanks[k]
            t = tile(tex, b.width, b.height).move_to(b.get_center() + UP * 1.1)
            return t, [FadeIn(t, rate_func=squish_rate_func(smooth, 0, 0.3)), Slide(t, b.get_center()),
                       FadeOut(r2[k], rate_func=squish_rate_func(smooth, 0.6, 1.0)),
                       FadeOut(b, rate_func=squish_rate_func(smooth, 0.6, 1.0))]

        # s2 · merge sort, n a power of two: dividing finds the middle, constant time
        self.at("w:power")
        self.play(*self.stage(mixed("merge sort, with n a power of two: ", "$n = 2^k$", size=22, color=DIM),
                              rt=0.4), run_time=0.4)
        tD, an = drop(6, r"\Theta(1)")
        self.at("w:constant")
        self.play(*an, run_time=0.6)

        # s3 · conquering solves two halves: 2 and 2
        ta, an_a = drop(1, "2")
        tb, an_b = drop(3, "2")
        self.at("w:two halves")
        self.play(*an_a, *an_b, run_time=0.6)

        # s4 · combining is the merge: Theta(n)
        tC, an = drop(8, r"\Theta(n)")
        self.at("w:the merge")
        self.play(*an, run_time=0.6)

        # s5 · the clean form: changed parts only
        n1 = X("T(n) =", r"\Theta(1)", color=INK, size=FS).move_to(r1).align_to(r1, LEFT)
        n1c = X(r"\text{if }", "n = 1", color=INK, size=FS).move_to(c1).align_to(c1, LEFT)
        n2 = X("T(n) =", "2", "T(n/", "2", ")", "+", r"\Theta(n)", color=INK, size=FS)
        n2.move_to([0, Y2, 0]).align_to([XL, 0, 0], LEFT)
        n2[6].set_color(TEAL)
        n2c = X(r"\text{if }", "n > 1", color=INK, size=FS).move_to(c2).align_to(c2, LEFT)
        n2c.shift(UP * (n2[0][0].get_bottom()[1] - n2c[1][0].get_bottom()[1]))
        n1c.shift(UP * (n1[0][0].get_bottom()[1] - n1c[1][0].get_bottom()[1]))
        self.at("w:so")
        self.play(ReplacementTransform(c1[1][0], n1c[1][0]), FadeOut(c1[1][1:]), FadeIn(n1c[1][1:]),
                  ReplacementTransform(ta[1], n2[1]), ReplacementTransform(tb[1], n2[3]), FadeOut(ta[0]), FadeOut(tb[0]),
                  ReplacementTransform(r2[2], n2[2]), ReplacementTransform(r2[4], n2[4]),
                  ReplacementTransform(r2[5], n2[5]), ReplacementTransform(tC[1], n2[6]),
                  ReplacementTransform(tD[1], n2[6].copy()), FadeOut(tC[0]), FadeOut(tD[0]), FadeOut(r2[7]),
                  FadeOut(c2), FadeIn(n2c), *self.unstage(rt=0.45), run_time=0.45)
        assert n1c[1].tex_string == "n = 1" and n2.tex_string.replace(" ", "") == r"T(n)=2T(n/2)+\Theta(n)"
        self.finish()
