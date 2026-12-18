"""F02 · Four times the work (S0.2). Device: a square of felt that quadruples when its edge doubles."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

KEYS = [6, 5, 4, 3, 2, 1]          # for example: reverse order, the worst case


def frac(num, den, size=40, color=TEAL, pad=0.16):
    """A built fraction (so single parts of it can be rewritten): VGroup(numerator, bar, denominator)."""
    n = X(*num, color=color, size=size)
    d = X(den, color=color, size=size)
    w = n.width + pad
    bar = Line(LEFT * w / 2, RIGHT * w / 2).set_stroke(color, 2.6)
    n.next_to(bar, UP, buff=0.1)
    d.next_to(bar, DOWN, buff=0.1)
    return VGroup(n, bar, d)


class F02(Base):
    def construct(self):
        # every pair of the reversed keys is an inversion, and each move removes exactly one
        pairs = [(a, b) for k, a in enumerate(KEYS) for b in KEYS[k + 1:]]
        assert len(pairs) == 15 and all(a > b for a, b in pairs)
        passes, final = insertion_passes(KEYS)
        moves = [m for *_, m in passes]
        assert moves == [1, 2, 3, 4, 5] and sum(moves) == 15 == 6 * 5 // 2 and final == sorted(KEYS)
        big, bigger = 1000 * 999 // 2, 2000 * 1999 // 2
        assert (big, bigger) == (499_500, 1_999_000) and round(bigger / big, 3) == 4.002

        # the reversed strip, the worst case
        a = ArrayStrip(KEYS, cell=0.9, name="A").at([-0.5, 0.55, 0])
        self.at("w:how long")
        self.play(FadeIn(a, shift=0.15 * DOWN), run_time=0.5)
        worst = VGroup(T("worst case", size=26, color=DIM), T("keys in reverse order", size=20, color=DIM))
        worst.arrange(DOWN, buff=0.1, aligned_edge=LEFT).next_to(a.cells, RIGHT, buff=0.5)
        ex = note("for example").next_to(worst, DOWN, buff=0.2).align_to(worst, LEFT)
        self.at("w:reverse")
        self.play(FadeIn(worst[0]), FadeIn(worst[1]), FadeIn(ex), run_time=0.45)

        # s1 · one inversion, fixed by one move
        self.at("w:every pair")
        br = a.bracket(1, 2)
        self.play(Create(br), run_time=0.4)
        inv = mixed("inversion: ", "the bigger key first", size=22, color=TEAL)
        inv[1].set_color(DIM)
        inv.next_to(br, DOWN, buff=0.14).align_to(a.cells, LEFT)
        self.at("w:bigger")
        self.play(FadeIn(inv, shift=0.1 * DOWN), run_time=0.4)
        self.at("w:fixes")
        anim, mv = a.insertion_pass(2)
        self.play(anim, Restyle(br, lambda m: m.set_stroke(GREEN)), run_time=0.6)
        assert mv == 1 and a.values() == passes[1][1]
        pad = Tally(["moves"])
        self.play(FadeOut(br), FadeOut(inv), FadeIn(pad), run_time=0.35)
        self.play(pad.mark("moves", 1), run_time=0.25)

        # s2 · fifteen pairs, fifteen moves; then n(n-1)/2
        f = frac(["6", r"\cdot", "5"], "2", size=44)
        eq = X("= 15", color=TEAL, size=44).next_to(f[1], RIGHT, buff=0.2)
        eq.shift(UP * (f[1].get_center()[1] - eq[0][0].get_center()[1]))
        rd = VGroup(f, eq).move_to([-0.5, 2.25, 0])
        self.at("w:fifteen pairs")
        self.play(Write(rd), run_time=0.6)
        self.at("w:fifteen moves")
        rt = self.fit(1.2, "w:n times") / 4
        for j in range(3, 7):
            anim, mv = a.insertion_pass(j)
            self.play(anim, pad.mark("moves", mv, run_time=rt), run_time=rt)
            assert mv == j - 1
        assert a.values() == final and pad.counts["moves"] == 15
        self.at("w:n times")
        nn = X("n", "(n-1)", color=TEAL, size=44)
        w2 = nn.width + 0.16
        bar2 = Line(LEFT * w2 / 2, RIGHT * w2 / 2).set_stroke(TEAL, 2.6).move_to(f[1])
        nn.next_to(bar2, UP, buff=0.1)
        self.play(ReplacementTransform(f[0][0], nn[0]), ReplacementTransform(f[0][2], nn[1]), FadeOut(f[0][1]),
                  Transform(f[1], bar2), FadeOut(eq), run_time=0.6)
        gen = VGroup(nn, f[1], f[2])

        # s3 · grows like n squared: the felt square, then double the keys
        self.at("w:grows")
        self.play(a.animate.scale(0.55).move_to([-4.25, 2.45, 0]), gen.animate.scale(0.7).move_to([-1.45, 2.45, 0]),
                  pad.animate.scale(0.75).move_to([1.75, 2.45, 0]), FadeOut(worst), FadeOut(ex), run_time=0.55)
        sq = FeltSquare(6, 0.34)
        sq.shift(np.array([-5.4, -3.0, 0]) - sq.patch.get_corner(DL))
        self.at("w:n squared")
        self.play(FadeIn(sq, shift=0.15 * UP), run_time=0.5)
        th = X(r"\Theta(n^2)", color=INK, size=52).move_to([1.9, 0.4, 0])
        gl = mixed("$\\Theta$", ", used informally: grows like", size=22, color=DIM).next_to(th, DOWN, buff=0.22)
        self.at("w:theta")
        self.play(Write(th), FadeIn(gl), run_time=0.6)
        self.at("w:double")
        self.play(sq.double("2n"), run_time=0.6)

        def line(nv, mv):
            return VGroup(X(f"n = {nv}", color=TEAL, size=34), N(f"{mv:,}", size=28, color=TEAL),
                          T("moves", size=22, color=DIM)).arrange(RIGHT, buff=0.25)
        r1, r2 = line(1000, big), line(2000, bigger)
        rows = VGroup(r1, r2).arrange(DOWN, buff=0.28, aligned_edge=LEFT).move_to([1.6, -1.75, 0])
        x0 = rows.get_left()[0]
        for r in (r1, r2):                       # numbers right-aligned in one column
            r[1].align_to([x0 + 3.85, 0, 0], RIGHT)
            r[2].next_to(r[1], RIGHT, buff=0.25)
        four = X(r"\approx 4\times", color=TEAL, size=40).next_to(rows, RIGHT, buff=0.45)
        anim, quarters = sq.quarters()
        self.at("w:four")
        self.play(anim, FadeIn(rows), FadeIn(four), run_time=0.8)

        # s4 · is there a faster way?
        qm = T("?", size=96, color=TEAL).move_to([1.9, -1.35, 0])
        self.at("w:faster")
        self.play(sq.animate.set_opacity(0.3), quarters.animate.set_opacity(0.3), FadeOut(rows), FadeOut(four),
                  FadeIn(qm, scale=0.8), run_time=0.5)
        dc = T("divide and conquer", size=30, color=LILAC).next_to(qm, DOWN, buff=0.3)
        self.at("w:cutting")
        self.play(Write(dc), run_time=0.7)
        self.finish()
