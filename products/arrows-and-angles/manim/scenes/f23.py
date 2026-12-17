import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def identity_card(size=40):
    eq = X(r"\|U - V\|^2", "=", r"\|U\|^2", "+", r"\|V\|^2", "-", r"2\,U\cdot V", size=size, color=INK)
    for i in (0, 2, 4):
        eq[i].set_color(TEAL)
    head = T("the identity", size=20, color=DIM)
    head.next_to(eq, UP, buff=0.22).align_to(eq, LEFT)
    c = card(VGroup(head, eq), pad=0.28)
    c.eq = eq
    return c


def open_up(scene, a, b, mapping, new, run_time):
    """a's glyphs glide to b's places (mapping a-index -> b-index); b's other glyphs open in the gap."""
    anims = [ReplacementTransform(a[0][i], b[0][j]) for i, j in mapping.items()]
    anims += [FadeIn(b[0][j], scale=0.6) for j in new]
    scene.play(*anims, run_time=run_time)


class F23(Base):
    """S7.1 Norm and dot product, in n dimensions: the plane's formulas open at their last plus sign."""

    def construct(self):
        nA = X(r"\|U\| = \sqrt{u_1^2 + u_2^2}", size=48, color=INK)
        nB = X(r"\|U\| = \sqrt{u_1^2 + \dots + u_n^2}", size=48, color=INK)
        dA = X(r"U\cdot V = u_1v_1 + u_2v_2", size=48, color=INK)
        dB = X(r"U\cdot V = u_1v_1 + \dots + u_nv_n", size=48, color=INK)
        for m in (nA, nB):
            VGroup(*m[0][:3]).set_color(TEAL)
        for m in (dA, dB):
            m[0][1].set_color(TEAL)
        nB.move_to([-1.8, 2.3, 0])
        nA.align_to(nB, LEFT).match_y(nB)
        dB.move_to([-1.8, 1.15, 0]).align_to(nB, LEFT)
        dA.align_to(dB, LEFT).match_y(dB)
        self.at("0.00s")
        self.play(FadeIn(nA), FadeIn(dA), run_time=0.8)
        self.at("3.28s")
        open_up(self, nA, nB, {**{i: i for i in range(10)}, 10: 14, 11: 15, 12: 16}, range(10, 14), run_time=1.2)
        # s1: the dot product opens the same way
        self.at("6.48s")
        open_up(self, dA, dB, {**{i: i for i in range(9)}, 9: 13, 10: 14, 11: 15, 12: 16}, range(9, 13), run_time=1.2)
        ul = VGroup(Underline(VGroup(*dB[0][4:8]), buff=0.06), Underline(VGroup(*dB[0][13:17]), buff=0.06)).set_stroke(TEAL, 4)
        self.at("8.40s")
        self.play(LaggedStart(*[Create(u) for u in ul], lag_ratio=0.4), run_time=0.8)

        # s2: the identity card (callback to S3.3) carries over
        idc = identity_card(size=42).move_to([-1.7, -0.55, 0])
        self.at("10.16s")
        self.play(FadeIn(idc, shift=0.8 * RIGHT), run_time=0.8)

        def pin(txt, pos, color=SLATE):
            t = txt if isinstance(txt, Mobject) else T(txt, size=22, color=INK)
            c = card(t, pad=0.14, color=color, r=0.12)
            return c.move_to(pos)
        t1 = pin("distributive", [-3.55, -2.35, 0])
        t2 = pin("commutative", [-1.15, -2.35, 0])
        t3 = pin(mixed("holds in ", r"$\mathbb{R}^n$", ", word for word", size=22, color=INK), [2.35, -2.35, 0], color=GREEN)
        self.at("11.44s")
        self.play(FadeIn(t1, shift=0.2 * UP), run_time=0.5)
        self.at("12.24s")
        self.play(FadeIn(t2, shift=0.2 * UP), run_time=0.5)
        self.at("14.24s")
        self.play(FadeIn(t3, shift=0.2 * UP), run_time=0.6)

        # s3: every linear function is a dot product
        m = Machine(w=3.2, h=1.6).move_to([4.4, 1.75, 0])
        dc = mixed("dot with ", "$C$", size=24, color=LILAC).move_to(m.side() + 0.1 * DOWN)
        self.at("16.16s")
        self.play(FadeIn(m, shift=0.4 * LEFT), FadeIn(dc), run_time=0.8)
        f = X(r"\ell(U) = C\cdot U", size=46, color=INK)
        f[0][:4].set_color(LILAC)
        f[0][5].set_color(BLUE)
        f.move_to([4.4, 0.25, 0])
        cc = X(r"C = (c_1, \dots, c_n)", size=38, color=PAPER).next_to(f, DOWN, buff=0.22)
        cc[0][0].set_color(BLUE)
        self.at("19.36s")
        self.play(Write(f), FadeIn(cc), run_time=self.fit(0.9, 20.4))
        self.finish()
