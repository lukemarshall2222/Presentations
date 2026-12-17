import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F20(Base):
    """S6.2 Too many vectors must depend: drop a column, settle it in one dimension, then rewind."""

    def construct(self):
        U1, U2, U3 = np.array([1, 2]), np.array([3, 1]), np.array([2, 2])
        A, B = U1 - U3, U2 - 0.5 * U3
        assert list(A) == [-1, 0] and list(B) == [2, 0]
        assert 2 * A[0] + 1 * B[0] == 0
        assert list(2 * U1 + U2 - 2.5 * U3) == [0, 0]

        res = mixed("in ", r"$\mathbb{R}^n$", ", any ", "$n + 1$", " vectors are dependent", size=28, color=INK)
        rc = card(res, pad=0.25, color=SLATE).move_to([0, 2.35, 0])
        self.at("0.48s")
        self.play(FadeIn(rc, shift=0.15 * DOWN), run_time=0.7)
        self.at("5.76s")
        self.play(res[3].animate.set_color(AMBER), run_time=0.5)

        ind = mixed("by induction on ", "$n$", size=22, color=DIM).next_to(rc, DOWN, buff=0.2).align_to(rc, RIGHT)
        self.at("7.88s")
        self.play(FadeIn(ind), run_time=0.5)

        rows = VGroup(*[Cells([str(v) for v in u], size=30, h=0.66) for u in (U1, U2, U3)])
        rows.arrange(DOWN, buff=0.2).move_to([-3.0, -0.05, 0])
        names = VGroup(*[named(f"U_{i + 1}", rows[i]) for i in range(3)])
        fe = mixed("for example: three vectors in ", r"$\mathbb{R}^2$", size=20, color=DIM, slant=ITALIC)
        fe.next_to(VGroup(names, rows), UP, buff=0.25).align_to(names, LEFT)
        self.at("11.76s")
        self.play(LaggedStart(*[FadeIn(VGroup(names[i], rows[i]), shift=0.2 * DOWN) for i in range(3)], lag_ratio=0.3),
                  FadeIn(fe), run_time=1.0)
        ring = SurroundingRectangle(rows[2][1], color=AMBER, buff=0.07, corner_radius=0.12, stroke_width=4)
        self.at("14.64s")
        self.play(Create(ring), run_time=0.6)

        # s2: Clear a Component (callback to S2.4)
        block = VGroup(names, rows)
        block.save_state()
        op1 = X("U_1 - U_3", color=INK, size=36).next_to(rows[0], RIGHT, buff=0.45)
        op2 = X(r"U_2 - \tfrac12 U_3", color=INK, size=36).next_to(rows[1], RIGHT, buff=0.45)
        self.at("18.32s")
        self.sfx("blip", 0.2)
        self.play(FadeIn(op1), rows[0].set_to(0, "-1"), rows[0].set_to(1, "0"), run_time=0.6)
        self.at("19.76s")
        self.sfx("blip", 0.2)
        self.play(FadeIn(op2), rows[1].set_to(0, "2"), rows[1].set_to(1, "0"), run_time=0.6)

        # s3: drop the zeros; two numbers in R^1
        zeros = VGroup(rows[0][1], rows[1][1])
        r1tag = X(r"\mathbb{R}^1", color=INK, size=40).next_to(VGroup(rows[0][0], rows[1][0]), LEFT, buff=1.3)
        self.at("20.64s")
        self.play(zeros.animate.shift(4.2 * DOWN).set_opacity(0), FadeOut(ring),
                  VGroup(names[2], rows[2]).animate.set_opacity(0.25), run_time=1.0)
        self.play(FadeIn(r1tag), run_time=0.4)
        dep = X(r"2(-1) + 1(2) = 0", color=INK, size=42).move_to([3.2, -0.05, 0])
        self.at("25.36s")
        self.play(Write(dep), run_time=0.8)

        # s4: rewind; a dependence among the originals
        self.at("26.40s")
        self.play(Restore(block), FadeOut(VGroup(op1, op2, r1tag, dep)), run_time=1.2)
        fin = X(r"2(U_1 - U_3) + (U_2 - \tfrac12 U_3)", "=", r"2U_1 + U_2 - 2.5\,U_3", "=", "0", color=INK, size=38)
        fin.move_to([0, -2.0, 0])
        self.at("28.08s")
        self.play(Write(fin), run_time=0.9)
        sums = VGroup(N("2 + 3 - 5 = 0", size=22, color=PAPER), N("4 + 1 - 5 = 0", size=22, color=PAPER))
        sums.arrange(RIGHT, buff=0.9).next_to(fin, DOWN, buff=0.28)
        ok = check().next_to(sums, RIGHT, buff=0.3)
        self.at("29.28s")
        self.play(FadeIn(sums, shift=0.15 * UP), Create(ok), run_time=0.6)
        self.finish()
