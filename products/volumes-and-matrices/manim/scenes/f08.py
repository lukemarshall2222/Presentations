import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

PAIRS = [(1, 2), (1, 3), (2, 3)]


def factors(p):
    """The factors (x_{p_i} - x_{p_j}), i < j, of a permutation p of 1..3."""
    return [(p[i - 1], p[j - 1]) for i, j in PAIRS]


def inversions(p):
    return sum(1 for i in range(len(p)) for j in range(i + 1, len(p)) if p[i] > p[j])


assert factors((3, 1, 2)) == [(3, 1), (3, 2), (1, 2)] and sum(a > b for a, b in factors((3, 1, 2))) == 2
assert factors((3, 2, 1)) == [(3, 2), (3, 1), (2, 1)] and sum(a > b for a, b in factors((3, 2, 1))) == 3
assert inversions((3, 1, 2)) == 2 and inversions((1, 5, 3, 4, 2)) == 5


def tile(a, b, color=INK, stroke=SLATE):
    t = X(rf"(x_{a} - x_{b})", size=38, color=color)
    return card(t, pad=0.14, color=stroke, r=0.1)


class F08(Base):
    """S3.2 The signature of a permutation: factors re-indexed and tied to their originals; digits sorted by swaps."""

    def construct(self):
        sp = X(r"s(p) = \pm 1", size=46, color=INK).move_to([-4.6, 2.55, 0])
        sp[0][0:4].set_color(GOLD)
        self.at("2.40s")
        self.play(Write(sp), run_time=0.6)
        cap = mixed("permutation: an ordering of ", r"$1, \dots, n$", size=24, color=DIM).next_to(sp, RIGHT, buff=0.6)
        self.at("4.24s")
        self.play(FadeIn(cap), run_time=0.45)

        xs = [-4.4, -1.9, 0.6]
        up = VGroup(*[tile(a, b).move_to([x, 1.05, 0]) for (a, b), x in zip(PAIRS, xs)])
        n3 = note("n = 3", size=20).next_to(up, LEFT, buff=0.25)
        self.at("6.24s")
        self.play(LaggedStart(*[FadeIn(t, shift=0.15 * DOWN) for t in up], lag_ratio=0.2), FadeIn(n3), run_time=0.7)

        def lower_row(p):
            return VGroup(*[tile(a, b).move_to([x, -0.55, 0]) for (a, b), x in zip(factors(p), xs)])

        def links(p, row):
            ls = VGroup()
            for (a, b), t in zip(factors(p), row):
                k = PAIRS.index(tuple(sorted((a, b))))
                ls.add(DashedLine(t.get_top(), up[k].get_bottom(), dash_length=0.08).set_stroke(SLATE, 2))
            return ls

        plab = mixed("$p = 312$", size=26, color=AMBER).next_to(VGroup(*[Dot([xs[0], -0.55, 0])]), LEFT, buff=1.05)
        low = lower_row((3, 1, 2))
        self.at("11.44s")
        self.play(LaggedStart(*[FadeIn(t, shift=0.15 * UP) for t in low], lag_ratio=0.2), FadeIn(plab), run_time=0.7)
        lk = links((3, 1, 2), low)
        self.at("13.56s")
        self.play(Create(lk), run_time=0.45)
        self.at("14.08s")
        self.play(*[low[i][0].animate.set_stroke(RED, 2.5) for i in (0, 1)], *[low[i][1].animate.set_color(RED) for i in (0, 1)],
                  run_time=0.45)
        s312 = X(r"s(312) = (-1)^2 = +1", size=40, color=INK).move_to([4.3, 0.25, 0])
        self.at("16.16s")
        self.play(FadeIn(s312), run_time=0.5)

        # s1: a single swap, p = 321
        low2 = lower_row((3, 2, 1))
        plab2 = mixed("$p = 321$", size=26, color=AMBER).move_to(plab)
        self.at("s1")
        self.play(FadeOut(lk), FadeOut(low), FadeOut(s312), FadeIn(low2), ReplacementTransform(plab, plab2), run_time=0.6)
        lk2 = links((3, 2, 1), low2)
        self.at("18.80s")
        self.play(Create(lk2), *[t[0].animate.set_stroke(RED, 2.5) for t in low2], *[t[1].animate.set_color(RED) for t in low2],
                  run_time=0.45)
        cnt = T("3 reversed: odd", size=26, color=RED).move_to([4.3, 0.6, 0])
        self.at("19.28s")
        self.play(FadeIn(cnt), run_time=0.4)
        sm = X(r"s = -1", size=42, color=RED).next_to(cnt, DOWN, buff=0.3)
        self.at("21.92s")
        self.play(FadeIn(sm), run_time=0.4)
        gen = X(r"s(p) = (-1)^{\text{number of swaps}}", size=42, color=GOLD).move_to([2.8, -1.85, 0])
        self.at("26.32s")
        self.play(Write(gen), run_time=0.8)

        # s2: 312 sorted by two swaps
        def digits(ds):
            return Cells(ds, size=34, h=0.75, w=0.75, gap=0.14)
        d = digits([3, 1, 2]).move_to([-2.2, 0.3, 0])
        counter_lab = T("swaps:", size=26, color=AMBER)
        cval = N("0", size=30, color=AMBER)
        counter = VGroup(counter_lab, cval).arrange(RIGHT, buff=0.2).next_to(d, RIGHT, buff=0.8)
        self.at("27.44s")
        self.play(FadeOut(VGroup(up, low2, lk2, plab2, cnt, sm, n3)), gen.animate.move_to([2.8, -2.45, 0]), FadeIn(d), FadeIn(counter),
                  run_time=0.5)
        cells = list(d)

        def swap(i, j, val, rt):
            cells[i], cells[j] = cells[j], cells[i]
            nv = N(str(val), size=30, color=AMBER).move_to(counter[1])
            old = counter[1]
            counter.remove(old)
            counter.add(nv)
            self.play(Swap(cells[j], cells[i], path_arc=PI * 0.6), FadeOut(old, shift=0.2 * UP), FadeIn(nv, shift=0.2 * UP), run_time=rt)

        self.at("29.12s")
        swap(0, 1, 1, 0.7)     # 3 1 2 -> 1 3 2
        swap(1, 2, 2, self.fit(0.7, "30.88s"))   # 1 3 2 -> 1 2 3
        r1 = X(r"s(312) = +1", size=42, color=GOLD).next_to(counter, RIGHT, buff=0.6)
        self.at("30.88s")
        self.play(FadeIn(r1), run_time=0.45)

        # s3: 15342 sorted by one swap
        d2 = digits([1, 5, 3, 4, 2]).move_to([-2.2, -1.05, 0])
        cells = list(d2)
        cval2 = N("0", size=30, color=AMBER)
        counter2 = VGroup(T("swaps:", size=26, color=AMBER), cval2).arrange(RIGHT, buff=0.2).next_to(d2, RIGHT, buff=0.8)
        self.at("32.12s")
        counter1 = counter
        self.play(FadeIn(d2), FadeIn(counter2), VGroup(d, counter1, r1).animate.set_opacity(0.45), run_time=0.5)
        counter = counter2
        self.at("34.32s")
        swap(1, 4, 1, 0.8)
        r2 = X(r"s(15342) = -1", size=42, color=RED).next_to(counter2, RIGHT, buff=0.6)
        self.at("35.44s")
        self.play(FadeIn(r2), run_time=0.45)

        # s4: the determinant as a sum over permutations
        f = X(r"\det(V_1, \dots, V_n) =", r"\sum_p", r"s(p)", r"\,v_{p_1 1}\, v_{p_2 2} \cdots v_{p_n n}", size=46, color=INK)
        f[0][0:3].set_color(GOLD); f[2].set_color(GOLD)
        f.move_to([0, -2.4, 0])
        f[2].set_opacity(0)
        self.at("36.72s")
        self.play(FadeOut(gen), VGroup(d, counter1, r1, d2, counter2, r2).animate.shift(0.9 * UP), run_time=0.4)
        self.at("37.28s")
        self.play(FadeIn(f[0]), run_time=0.45)
        self.at("38.32s")
        self.play(FadeIn(f[1]), run_time=0.4)
        self.at("40.48s")
        self.play(FadeIn(f[3]), run_time=0.5)
        sg = f[2].copy().set_opacity(1)
        self.at("42.36s")
        self.play(FadeIn(sg, shift=0.4 * DOWN), run_time=0.45)
        self.finish()
