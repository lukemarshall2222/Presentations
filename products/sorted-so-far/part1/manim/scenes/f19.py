"""F19 · Lower order wins on large inputs (S6.2). Device: each term drawn at a size set by its value (its height grows
with the number of digits in its value), swelling and shrinking with n."""
import sys
from fractions import Fraction
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

READ_Y = 2.5            # the teal n readout
ROW_Y = 0.55            # the terms
VAL_Y = -1.3            # each term's value, under it
TOT_Y = -2.35           # the four-term total
PAIR_X = 3.2            # the pair sits at -PAIR_X and +PAIR_X


def digits(v):
    return len(str(abs(int(v))))


def size1(v):
    """Pair: the expression's font size from its value's digits."""
    return 8.5 * digits(v)


def size2(v):
    """Four terms: the font size from the value's digits (never below 30)."""
    return max(30.0, 6.2 * digits(v))


def tex_num(v, powers=False):
    """A value as MathTex: a power of ten as 10^k (from a million up, or from ten up with powers=True), anything
    else with comma groups."""
    v = int(v)
    if str(v).strip("0") == "1" and v >= (10 if powers else 10 ** 6):
        return f"10^{{{digits(v) - 1}}}"
    return f"{v:,}".replace(",", "{,}")


def f221(n):
    return Fraction(n ** 3, 1000) - 100 * n * n - 100 * n + 3


class F19(Base):
    def construct(self):
        # the numbers the scene shows
        assert 1000 * 10 ** 2 == 100_000 and 10 ** 3 == 1_000
        assert 1000 * (10 ** 4) ** 2 == 10 ** 11 and (10 ** 4) ** 3 == 10 ** 12
        terms_at = {n: [Fraction(n ** 3, 1000), 100 * n * n, 100 * n, 3] for n in (1000, 10 ** 6)}
        assert terms_at[1000] == [10 ** 6, 10 ** 8, 10 ** 5, 3] and f221(1000) == -99_099_997
        assert terms_at[10 ** 6] == [10 ** 15, 10 ** 14, 10 ** 8, 3]
        assert f221(10 ** 6) == 899_999_900_000_003 and round(float(f221(10 ** 6)) / 1e14, 1) == 9.0
        ratio = Fraction(10 ** 15) / (10 ** 14 + 10 ** 8 - 3)
        assert 9.9999 < ratio < 10

        # A lower order of growth: two methods' running times (for example), the same size
        A = X(r"1000\,n^2", size=46).move_to([-PAIR_X, ROW_Y, 0])
        B = X(r"n^3", size=46).move_to([PAIR_X, ROW_Y, 0])
        self.at("w:lower")
        self.play(FadeIn(A, shift=0.1 * UP), FadeIn(B, shift=0.1 * UP), run_time=0.6)
        cap = VGroup(T("time taken by two methods", size=24, color=SLATE), note("for example"))
        cap.arrange(RIGHT, buff=0.3).move_to([0, -2.85, 0])
        self.at("w:efficient")
        self.play(FadeIn(cap), run_time=0.4)

        def resized(m, tex, v, x):
            new = X(tex, size=size1(v)).move_to([x, ROW_Y, 0])
            return Transform(m, new)

        def value(v, x, color=PAPER):
            return X("=", tex_num(v), color=color, size=40).move_to([x, VAL_Y, 0])

        def less_time(x):
            g = VGroup(check(s=0.34), T("less time", size=22, color=GREEN)).arrange(RIGHT, buff=0.14)
            return g.move_to([x, VAL_Y - 0.75, 0])

        # s1 · at ten: n = 10; a hundred thousand: 1000n^2 swells; only a thousand: n^3 shrinks, less time
        rd = X(r"n = 10", color=TEAL, size=42).move_to([0, READ_Y, 0])
        self.at("w:ten")
        self.play(FadeIn(rd, shift=0.1 * DOWN), run_time=0.4)
        va = value(1000 * 10 ** 2, -PAIR_X)
        self.at("w:hundred")
        self.play(resized(A, r"1000\,n^2", 10 ** 5, -PAIR_X), FadeIn(va), run_time=0.5)
        vb = value(10 ** 3, PAIR_X)
        ok = less_time(PAIR_X)
        self.at("w:only")
        self.play(resized(B, r"n^3", 10 ** 3, PAIR_X), FadeIn(vb), run_time=0.5)
        self.play(FadeIn(ok, shift=0.1 * UP), run_time=0.35)

        # s2 · ten thousand: the readout; ten to the eleven: 1000n^2 at its new size; ten to the twelve: n^3 swells past
        rd2 = X(r"n = 10{,}000", color=TEAL, size=42).move_to([0, READ_Y, 0])
        self.at("w:ten thousand")
        self.play(ReplacementTransform(rd, rd2), run_time=0.45)
        va2 = value(10 ** 11, -PAIR_X)
        self.at("w:ten to the eleven")
        self.play(resized(A, r"1000\,n^2", 10 ** 11, -PAIR_X), ReplacementTransform(va, va2), run_time=0.5)
        vb2 = value(10 ** 12, PAIR_X)
        self.at("w:ten to the twelve")
        self.play(resized(B, r"n^3", 10 ** 12, PAIR_X), ReplacementTransform(vb, vb2),
                  ok.animate.move_to([-PAIR_X, ok.get_y(), 0]), run_time=0.5)
        assert size1(10 ** 12) > size1(10 ** 11)

        # s3 · n^3/1000 - 100n^2 - 100n + 3: each term in its own slate box, all one size; then = Theta(n^3)
        texs = [r"n^3/1000", r"-\,100n^2", r"-\,100n", r"+\,3"]     # inline, so every term's height follows its size

        def term(tex, size):
            m = X(tex, size=size)
            box = RoundedRectangle(corner_radius=0.08, width=m.width + 0.36, height=m.height + 0.3)
            box.set_stroke(SLATE, 1.8).set_fill(GRID, 1).move_to(m)
            return VGroup(box, m)

        def row(sizes):
            g = VGroup(*[term(t, s) for t, s in zip(texs, sizes)]).arrange(RIGHT, buff=0.16)
            th = X(r"= \Theta(n^3)", color=AMBER, size=44).next_to(g, RIGHT, buff=0.3)
            full = VGroup(g, th)
            if full.width > 12.9:
                full.scale(12.9 / full.width)
            return full.move_to([0, ROW_Y, 0])

        r0 = row([44] * 4)
        boxes, theta = r0
        # (each term's box writes as its term is spoken)
        self.at("w:n cubed over")
        self.play(FadeOut(VGroup(A, B, va2, vb2, ok, rd2, cap)), run_time=0.4)
        self.play(FadeIn(boxes[0][0]), Write(boxes[0][1]), run_time=0.6)
        for k, key in ((1, "w:minus"), (2, "w:minus"), (3, "w:plus")):
            self.at(key)
            self.play(FadeIn(boxes[k][0]), Write(boxes[k][1]), run_time=0.5)
        self.at("w:theta")
        self.play(Write(theta), run_time=0.6)

        # s4 · at a thousand: each box re-sizes to its value's digits; the -100n^2 box is biggest; below zero
        def step(n, words_key):
            vals = terms_at[n]
            r = row([size2(v) for v in vals])
            labels = VGroup(*[X(tex_num(v, powers=True), color=PAPER, size=34).move_to([b.get_x(), VAL_Y, 0]) for b, v in zip(r[0], vals)])
            return r, labels

        rdA = X(r"n = 1000", color=TEAL, size=42).move_to([0, READ_Y, 0])
        r1, lab1 = step(1000, None)
        assert max(range(4), key=lambda k: r1[0][k].height) == 1          # -100n^2 is the biggest box
        self.at("w:at a thousand")
        self.play(FadeIn(rdA, shift=0.1 * DOWN), *[Transform(boxes[k], r1[0][k]) for k in range(4)],
                  Transform(theta, r1[1]), FadeIn(lab1), run_time=0.6)
        tot_lab = T("total", size=22, color=DIM)
        tot1 = N("-99,099,997", size=34, color=RED)
        VGroup(tot_lab, tot1).arrange(RIGHT, buff=0.3).move_to([0, TOT_Y, 0])
        self.at("w:below")
        self.play(FadeIn(tot_lab), FadeIn(tot1, shift=0.1 * UP), run_time=0.45)

        # a million: the n^3/1000 box swells over the others; the total turns paper, about 9.0 x 10^14
        rdM = X(r"n = 10^6", color=TEAL, size=42).move_to([0, READ_Y, 0])
        r2, lab2 = step(10 ** 6, None)
        assert max(range(4), key=lambda k: r2[0][k].height) == 0
        tot2 = X(r"\approx 9.0 \times 10^{14}", color=PAPER, size=42)
        tot2.next_to(tot_lab, RIGHT, buff=0.3)
        self.at("w:million")
        self.play(ReplacementTransform(rdA, rdM), *[Transform(boxes[k], r2[0][k]) for k in range(4)],
                  Transform(theta, r2[1]), ReplacementTransform(lab1, lab2), ReplacementTransform(tot1, tot2), run_time=0.6)

        # nearly ten times: a teal tag between the first box and the rest
        b1, b2 = boxes[0], boxes[1]
        tag_t = X(r"\approx 10\times", color=TEAL, size=36)
        tag_b = RoundedRectangle(corner_radius=0.08, width=tag_t.width + 0.3, height=tag_t.height + 0.22)
        tag_b.set_stroke(TEAL, 1.8).set_fill(BG, 1)
        tag = VGroup(tag_b, tag_t.move_to(tag_b))
        tag.move_to([(b1.get_right()[0] + b2.get_left()[0]) / 2, max(b1.get_top()[1], b2.get_top()[1]) + 0.42, 0])
        self.at("w:nearly")
        self.play(FadeIn(tag, shift=0.1 * DOWN), run_time=0.45)
        self.finish()
