import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def lock():
    body = RoundedRectangle(corner_radius=0.04, width=0.3, height=0.24).set_fill(SLATE, 1).set_stroke(SLATE, 1)
    sh = Arc(radius=0.1, start_angle=0, angle=PI).set_stroke(SLATE, 3).next_to(body, UP, buff=-0.01)
    return VGroup(sh, body)


class F18(Base):
    """S5.1 Bilinear: linear in each slot. Two inputs trade slots over a two-slot machine;
    the output stays or flips."""

    def construct(self):
        b = lambda U, V: U[0] * V[1] - U[1] * V[0]
        assert np.dot((1, 2), (3, 1)) == np.dot((3, 1), (1, 2)) == 5
        assert b((1, 0), (0, 1)) == 1 and b((0, 1), (1, 0)) == -1

        m = Machine(label="b", slots=2, w=3.9, h=2.4).move_to([-2.2, 0.45, 0])
        sl = VGroup(X("U", color=BLUE, size=36).next_to(m.slots[0], LEFT, buff=0.15),
                    X("V", color=BLUE, size=36).next_to(m.slots[1], LEFT, buff=0.15))
        self.at("1.20s")
        self.play(FadeIn(m, shift=0.2 * UP), FadeIn(sl), run_time=0.8)

        # holding either input fixed, linear in the other
        lk = lock().move_to(m.slots[0].get_center() + 0.32 * RIGHT)
        self.at("4.64s")
        self.play(FadeIn(lk, shift=0.2 * DOWN), run_time=0.5)
        capV = mixed("linear in ", "$V$", size=22, color=LILAC).next_to(m, DOWN, buff=0.3)
        self.at("6.64s")
        self.play(m.slots[1].animate.set_fill(LILAC, 0.9), FadeIn(capV), run_time=0.5)
        capU = mixed("linear in ", "$U$", size=22, color=LILAC).move_to(capV)
        self.at("7.36s")
        self.play(lk.animate.move_to(m.slots[1].get_center() + 0.32 * RIGHT), m.slots[1].animate.set_fill(BG, 1),
                  m.slots[0].animate.set_fill(LILAC, 0.9), ReplacementTransform(capV, capU), run_time=0.7)

        # s1: one of them
        side1 = X(r"b(U, V) = u_1 v_1", color=INK, size=36).move_to(m.side() + 0.15 * DOWN)
        self.at("s1")
        self.play(FadeOut(lk), m.slots[0].animate.set_fill(BG, 1), FadeOut(capU), Write(side1), run_time=0.8)

        # s2: the product grid (born here; returns larger in S6.4)
        gx, gy = 3.9, 1.15
        cw, ch = 1.55, 0.72
        cells = VGroup()
        texts = VGroup()
        coef = ["e", "f", "g", "h"]
        for i in range(2):
            for j in range(2):
                c = RoundedRectangle(corner_radius=0.08, width=cw, height=ch).set_stroke(SLATE, 1.6).set_fill(GRID, 1)
                c.move_to([gx + (j - 0.5) * (cw + 0.1), gy - (i - 0.5) * (ch + 0.1), 0])
                cells.add(c)
                t = X(coef[2 * i + j], rf"\,u_{i + 1}v_{j + 1}", size=34, color=INK)
                t[0].set_color(AMBER)
                texts.add(t.move_to(c))
        heads = VGroup(*[X(f"v_{j + 1}", color=DIM, size=32).next_to(cells[j], UP, buff=0.12) for j in range(2)],
                       *[X(f"u_{i + 1}", color=DIM, size=32).next_to(cells[2 * i], LEFT, buff=0.15) for i in range(2)])
        form = X(r"e\,u_1v_1", "+", r"f\,u_1v_2", "+", r"g\,u_2v_1", "+", r"h\,u_2v_2", size=36, color=INK)
        for k in (0, 2, 4, 6):
            form[k][0].set_color(AMBER)
        form.move_to([gx - 0.25, gy - 1.55, 0])
        self.at("16.92s")
        self.play(FadeIn(cells), FadeIn(heads), run_time=0.6)
        self.at("17.60s")
        self.play(LaggedStart(*[FadeIn(t, scale=0.8) for t in texts], lag_ratio=0.3), run_time=1.0)
        self.play(Write(form), run_time=self.fit(1.0, "s3"))

        # s3: the dot product is symmetric
        grid = VGroup(cells, texts, heads, form)
        self.at("s3")
        side2 = X(r"U\cdot V", color=INK, size=40).move_to(m.side())
        a_in = X("(1, 2)", color=BLUE, size=36).next_to(m.slots[0], LEFT, buff=0.15)
        b_in = X("(3, 1)", color=BLUE, size=36).next_to(m.slots[1], LEFT, buff=0.15)
        out = Cells(["5"], size=28).next_to(m.chute, RIGHT, buff=0.25)
        self.play(FadeOut(grid, shift=1.5 * RIGHT),
                  ReplacementTransform(side1, side2), FadeOut(sl), FadeIn(a_in), FadeIn(b_in), run_time=0.9)
        self.play(FadeIn(out, shift=0.3 * RIGHT), run_time=0.5)
        self.at("24.08s")
        self.play(Swap(a_in, b_in), run_time=1.0)
        sym = T("symmetric", size=26, color=TEAL).next_to(out, DOWN, buff=0.25).align_to(out, LEFT)
        self.at("25.44s")
        self.play(Indicate(out, color=TEAL, scale_factor=1.2), FadeIn(sym), run_time=0.8)

        # s4: another one flips sign
        side3 = X(r"u_1v_2 - u_2v_1", color=INK, size=40).move_to(m.side())
        self.at("27.04s")
        self.play(ReplacementTransform(side2, side3), FadeOut(VGroup(a_in, b_in, out, sym)), run_time=0.8)
        flip = X(r"b(V, U) = -\,b(U, V)", color=INK, size=40).next_to(m, DOWN, buff=0.4)
        self.at("32.80s")
        self.play(Write(flip), run_time=0.9)
        e1 = X("E_1", color=BLUE, size=38).next_to(m.slots[0], LEFT, buff=0.15)
        e2 = X("E_2", color=BLUE, size=38).next_to(m.slots[1], LEFT, buff=0.15)
        self.at("34.32s")
        self.play(FadeIn(e1, shift=0.3 * RIGHT), FadeIn(e2, shift=0.3 * RIGHT), run_time=0.6)
        out2 = Cells(["1"], size=28).next_to(m.chute, RIGHT, buff=0.25)
        self.at("36.00s")
        self.play(FadeIn(out2, shift=0.3 * RIGHT), run_time=0.5)
        self.at("36.96s")
        self.play(Swap(e1, e2), run_time=1.0)
        anti = T("antisymmetric", size=26, color=RED).next_to(out2, DOWN, buff=0.25).align_to(out2, LEFT)
        self.at("38.56s")
        self.play(out2.set_to(0, "-1", color=RED), out2[0][0].animate.set_stroke(RED), FadeIn(anti), run_time=0.6)
        cap = T("it notices the order", size=28, color=INK).move_to([3.6, -2.55, 0])
        self.at("41.76s")
        self.play(FadeIn(cap), run_time=0.6)
        self.finish()
