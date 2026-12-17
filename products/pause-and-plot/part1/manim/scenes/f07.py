import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
from fractions import Fraction as Fr
from f06 import STRIP, end_picture, O_P, S_P, M_UV

# (c): a = (x - y)/2, b = (x + y)/2; checks at (2, 4) and at the sample point (3, 1)
ab = lambda x, y: (Fr(x - y, 2), Fr(x + y, 2))
assert ab(2, 4) == (-1, 3) and ab(3, 1) == (1, 2)
assert tuple(1 * np.array([1, -1]) + 2 * np.array([1, 1])) == (3, 1)


class F07(Base):
    """S3.3 W: (c), any point. Two equations stacked and fused (added, then subtracted); the address grid (callback)."""

    def construct(self):
        pic = end_picture()
        dk = dock("A")
        glow(dk, "combinations")
        dk[-1].set_opacity(0); dk.labels["combinations"].set_color(PAPER)
        sb, st = strip_box(), strip_text(STRIP)
        LX = QX0 + 0.25
        ans_b = answer(X("(2, 4) = -U + 3V", size=38, color=INK), label="(b)").move_to([LX, -1.8, 0], aligned_edge=LEFT)
        self.add(sb, st, dk, *pic.values(), ans_b)
        # the dock row this slide uses
        hl = SurroundingRectangle(dk.labels["combinations"], buff=0.05, corner_radius=0.06).set_stroke(AMBER, 1.5).set_fill(AMBER, 0.16)
        self.play(FadeIn(hl), dk.labels["combinations"].animate.set_color(AMBER), FadeOut(ans_b), run_time=0.4)

        def pair(top, bot, y0):
            e1 = X(*top, size=40, color=INK); e2 = X(*bot, size=40, color=INK)
            e1.move_to([LX + 1.6, y0, 0]); e2.move_to([LX + 1.6, y0 - 0.55, 0])
            e1.shift((e2[1].get_x() - e1[1].get_x()) * RIGHT)
            return e1, e2
        e1, e2 = pair(("a + b", "=", "x"), ("-a + b", "=", "y"), 1.6)
        self.at("1.84s")
        self.play(FadeIn(e1, shift=0.15 * DOWN), FadeIn(e2, shift=0.15 * DOWN), run_time=0.6)

        # s1: adding: the lower slides up into the upper and the pair fuses
        sum_b = X("2b", "=", "x + y", size=40, color=INK).move_to([LX + 1.6, 1.33, 0])
        sum_b.shift((e1[1].get_x() - sum_b[1].get_x()) * RIGHT)
        pl = X("+", size=36, color=AMBER).next_to(e2, LEFT, buff=0.2)
        self.at("4.88s")
        self.play(FadeIn(pl, run_time=0.2), e2.animate.move_to(e1), e1.animate.set_opacity(0.6), run_time=0.6)
        self.play(ReplacementTransform(VGroup(e1, e2, pl), sum_b), run_time=0.5)
        res_b = X("b", "=", r"\tfrac12(x + y)", size=40, color=INK).move_to(sum_b, aligned_edge=LEFT)
        self.at("6.72s")
        self.play(ReplacementTransform(sum_b, res_b), run_time=0.6)

        # s2: subtracting: a fresh copy, the lower one's signs flip, and it fuses again
        f1, f2 = pair(("a + b", "=", "x"), ("-a + b", "=", "y"), 0.75)
        self.at("8.88s")
        self.play(FadeIn(f1, shift=0.3 * DOWN), FadeIn(f2, shift=0.3 * DOWN), run_time=0.4)
        f2n = X("a - b", "=", "-y", size=40, color=INK).move_to(f2)
        f2n.shift((f2[1].get_x() - f2n[1].get_x()) * RIGHT)
        sweep = X(r"\times(-1)", size=30, color=AMBER).next_to(f2, LEFT, buff=0.2)
        band = Rectangle(width=0.18, height=0.55).set_stroke(width=0).set_fill(AMBER, 0.45).move_to(f2.get_left() + 0.1 * LEFT)
        self.play(FadeIn(sweep), band.animate.move_to(f2.get_right() + 0.1 * RIGHT), ReplacementTransform(f2, f2n),
                  run_time=0.6)
        self.remove(band)
        dif = X("2a", "=", "x - y", size=40, color=INK).move_to([LX + 1.6, 0.48, 0])
        dif.shift((f1[1].get_x() - dif[1].get_x()) * RIGHT)
        self.play(f2n.animate.move_to(f1), FadeOut(sweep), run_time=0.4)
        self.play(ReplacementTransform(VGroup(f1, f2n), dif), run_time=self.fit(0.4, "10.88s"))
        res_a = X("a", "=", r"\tfrac12(x - y)", size=40, color=INK).move_to(dif, aligned_edge=LEFT)
        self.at("10.88s")
        self.play(ReplacementTransform(dif, res_a), run_time=0.5)
        box = answer(X(r"(x, y) = \tfrac12(x - y)\,U + \tfrac12(x + y)\,V", size=38, color=INK)).move_to([LX, -0.45, 0], aligned_edge=LEFT)
        self.play(FadeIn(box, scale=0.95), run_time=self.fit(0.5, "13.52s"))

        # s3: every point has an address: the sample point (3, 1)
        P = O_P + S_P * np.array([3, 1, 0])
        dp = Dot(P, radius=0.09, color=AMBER)
        lp = VGroup(X("(x, y)", size=30, color=AMBER), M("for example $(3, 1)$", size=20, color=AMBER, slant=ITALIC))
        lp.arrange(DOWN, aligned_edge=LEFT, buff=0.08).next_to(P, RIGHT, buff=0.18).shift(0.42 * UP)
        self.at("13.52s")
        self.play(FadeIn(dp, scale=2.5), FadeIn(lp), run_time=0.5)
        self.sfx("pop", -0.3, gain=-16)
        A1 = O_P + S_P * np.array([1, -1, 0])          # 1U
        B2 = O_P + S_P * np.array([2, 2, 0])           # 2V
        par1 = DashedLine(P, B2, dash_length=0.08).set_stroke(AMBER, 3)
        par2 = DashedLine(P, A1, dash_length=0.08).set_stroke(AMBER, 3)
        m1 = Dot(A1, radius=0.07, color=AMBER); m2 = Dot(B2, radius=0.07, color=AMBER)
        t1 = X("1U", size=28, color=AMBER).next_to(A1, DOWN, buff=0.12)
        t2 = X("2V", size=28, color=AMBER).next_to(B2, LEFT, buff=0.12)
        ab12 = X("a = 1,\\ b = 2", size=30, color=AMBER).next_to(lp, DOWN, buff=0.12).align_to(lp, LEFT)
        self.at("15.60s")
        self.play(Create(par1), Create(par2), FadeIn(m1), FadeIn(m2), FadeIn(t2), FadeIn(ab12), run_time=0.8)

        # s4: put in 2 and 4: back come -1 and 3, the answer to (b)
        chk_a = X(r"\tfrac12(", "2", "-", "4", ")", "=", "-1", size=38, color=INK)
        chk_b = X(r"\tfrac12(", "2", "+", "4", ")", "=", "3", size=38, color=INK)
        chk_a.move_to([LX, -1.55, 0], aligned_edge=LEFT)
        chk_b.next_to(chk_a, RIGHT, buff=0.6)
        for c in (chk_a, chk_b):
            c[1].set_color(GREEN); c[3].set_color(GREEN)
        src = pic["l24"]
        self.at("17.56s")
        self.play(FadeIn(VGroup(chk_a[0], chk_a[2], chk_a[4], chk_b[0], chk_b[2], chk_b[4])),
                  TransformFromCopy(src[0][1], chk_a[1]), TransformFromCopy(src[0][3], chk_a[3]),
                  TransformFromCopy(src[0][1], chk_b[1]), TransformFromCopy(src[0][3], chk_b[3]), run_time=0.8)
        self.at("19.44s")
        self.play(FadeIn(VGroup(chk_a[5], chk_a[6])), run_time=0.4)
        self.at("20.56s")
        self.play(FadeIn(VGroup(chk_b[5], chk_b[6])), run_time=0.4)
        ok = check(color=DIM, s=0.26).next_to(chk_b, RIGHT, buff=0.3)
        okn = note("as in (b)", size=20).next_to(ok, RIGHT, buff=0.1)
        self.at("21.28s")
        self.play(Create(ok), FadeIn(okn), run_time=0.4)
        bn = banner("Two independent vectors give every point of the plane exactly one address.")
        self.at("s5")
        self.play(rise(bn), run_time=0.6)
        self.finish()
