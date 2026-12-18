"""F16 · Your turn: log of star, or star of log? (S5.4, pause beat). Device: the same two machines, lg and lg*, chained in
opposite orders, one chain under each expression; the five-storey tower (callback to F14) feeds both."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *


def lg_star_pow2(L):
    """lg* of 2^L, for an integer L >= 0 (exact, by repeated lg on exponents)."""
    i, v = 1 if L > 0 else 0, L          # one lg takes 2^L to L
    if L == 0:
        return 0                          # 2^0 = 1 is already <= 1
    while v > 1:
        v = math.log2(v)
        i += 1
    return i


# the outline's numbers: at n = 2^65,536, lg* n = 5, lg*(lg n) = lg* 65,536 = 4, lg(lg* n) = lg 5 ~ 2.32
LG_STAR_N = lg_star_pow2(65536)
LG_STAR_LG_N = lg_star_pow2(16)          # lg n = 65,536 = 2^16
assert (LG_STAR_N, LG_STAR_LG_N) == (5, 4)
LG5 = math.log2(5)
assert f"{LG5:.2f}" == "2.32"
# lg*(lg n) = lg* n - 1 for every n = 2^L with 1 <= L <= 5000
for L in range(1, 5001):
    lgn_star = 0
    v = L
    while v > 1:
        v = math.log2(v)
        lgn_star += 1
    assert lgn_star == lg_star_pow2(L) - 1

LX, RX, TXX = -3.9, 2.4, -0.75      # left chain, right chain, the tower
Y_IN, Y_B1, Y_B2, Y_OUT = 1.4, 0.35, -0.9, -1.95


def machine(tex):
    box = RoundedRectangle(corner_radius=0.1, width=1.5, height=0.7).set_stroke(LILAC, 2.4).set_fill(LILAC, 0.14)
    return VGroup(box, X(tex, color=LILAC, size=42).move_to(box))


def link(a, b):
    return Arrow(a, b, buff=0.08, stroke_width=3, color=SLATE, max_tip_length_to_length_ratio=0.3, tip_length=0.16)


class F16(Base):
    def construct(self):
        def chain(x, first, second):
            n = X("n", color=BLUE, size=40).move_to([x, Y_IN, 0])
            b1, b2 = machine(first).move_to([x, Y_B1, 0]), machine(second).move_to([x, Y_B2, 0])
            a0 = link(n.get_bottom(), b1.get_top())
            a1 = link(b1.get_bottom(), b2.get_top())
            a2 = link(b2.get_bottom(), [x, Y_OUT + 0.3, 0])
            return VGroup(n, a0, b1, a1, b2, a2)

        el = X(r"\lg(\lg^* n)", color=BLUE, size=46).move_to([LX, 2.4, 0])
        er = X(r"\lg^*(\lg n)", color=BLUE, size=46).move_to([RX, 2.4, 0])
        cl = chain(LX, r"\lg^*", r"\lg")       # inner first: lg* then lg
        cr = chain(RX, r"\lg", r"\lg^*")       # inner first: lg then lg*
        self.at("w:log star n")
        self.play(Write(el), FadeIn(cl, shift=0.1 * DOWN), run_time=0.8)
        q = question_card("Which is larger?")
        self.at("w:log n")
        self.play(Write(er), FadeIn(cr, shift=0.1 * DOWN), FadeIn(q), run_time=0.8)

        # ---- s1 · the pause: only the ring moves
        ring = self.ring()
        self.at("w:turn")
        self.play(FadeIn(ring), run_time=0.4)
        self.countdown()

        # ---- s2 · taking one log first uses up one step: the right chain folds into lg* n - 1
        self.at("s2")
        self.play(FadeOut(ring), FadeOut(q), run_time=0.4)
        b1r = cr[2]
        self.at("w:one log first")
        self.play(b1r[0].animate.set_fill(LILAC, 0.45), Indicate(b1r[1], color=LILAC, scale_factor=1.2), run_time=0.6)
        fold_box = RoundedRectangle(corner_radius=0.12, width=2.4, height=Y_B1 - Y_B2 + 0.7)
        fold_box.set_stroke(TEAL, 2.6).set_fill(TEAL, 0.07).move_to([RX, (Y_B1 + Y_B2) / 2, 0])
        fold = VGroup(fold_box, X(r"\lg^* n - 1", color=TEAL, size=44).move_to(fold_box))
        self.at("w:minus one")
        self.play(ReplacementTransform(VGroup(cr[2], cr[3], cr[4]), fold), run_time=0.7)

        # ---- s3 · n = 2^65,536: the tower from before feeds both chains
        tw = Tower(5, s=0.4)
        tw.move_to([TXX, -0.2, 0])
        assert int(56 * 0.4) >= 20
        tl = X(r"n = 2^{65{,}536}", color=BLUE, size=34).move_to([TXX, 1.4, 0])
        self.at("w:two to the sixty-five")
        self.play(FadeIn(tw, shift=0.3 * DOWN), FadeIn(tl), run_time=0.5)
        inl = X(r"2^{65{,}536}", color=BLUE, size=32).move_to(cl[0])
        inr = inl.copy().move_to(cr[0])
        self.play(TransformFromCopy(tl[0][2:], inl), TransformFromCopy(tl[0][2:], inr),
                  FadeOut(cl[0]), FadeOut(cr[0]), run_time=0.8)

        # lg* n: five knocks on the tower, and the left chain's lg* box puts out 5
        self.at("w:log star n is five")
        self.play(Succession(*[tw.knock(run_time=0.17) for _ in range(5)]), Indicate(cl[2], color=LILAC, scale_factor=1.1),
                  run_time=self.fit(0.9, "w:five"))
        v5 = N(str(LG_STAR_N), size=30, color=TEAL).next_to(cl[3], RIGHT, buff=0.18)
        self.at("w:five")
        self.play(FadeIn(v5, scale=0.6), FadeOut(tw), run_time=0.4)

        out_r = N(str(LG_STAR_LG_N), size=34, color=TEAL).move_to([RX, Y_OUT, 0])
        self.at("w:four")
        self.play(Indicate(fold, color=TEAL, scale_factor=1.06), FadeIn(out_r, shift=0.15 * DOWN), run_time=0.6)

        out_l = X(rf"\approx {LG5:.2f}", color=TEAL, size=36).move_to([LX, Y_OUT, 0])
        self.at("w:two point three")
        self.play(Indicate(cl[4], color=LILAC, scale_factor=1.1), FadeIn(out_l, shift=0.15 * DOWN), run_time=0.7)

        # ---- s4 · lg*(lg n) is larger
        ok = check(s=0.36).next_to(out_r, RIGHT, buff=0.22)
        ans = X(r"\lg^*(\lg n) = \omega(\lg(\lg^* n))", color=AMBER, size=42).move_to([-0.6, -2.75, 0])
        self.at("w:asymptotically")
        self.play(Create(ok), Write(ans), run_time=self.fit(1.0, self.tm["duration"] + 0.25))
        self.finish()
