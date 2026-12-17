import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
import random
random.seed(1)
for _ in range(20):
    u1, u2, v1, v2 = [random.randint(-9, 9) for _ in range(4)]
    assert (u1 ** 2 + u2 ** 2) * (v1 ** 2 + v2 ** 2) - (u1 * v1 + u2 * v2) ** 2 == (u1 * v2 - u2 * v1) ** 2


class F17(Base):
    """S8.3 W: (d), a perfect square. Product tile grids, cancelled pairwise and rebuilt as a square."""

    def construct(self):
        self.add(strip("Prove: the triangle ", "$0, U, V$", " has area ", r"$\tfrac12\,|u_1v_2 - u_2v_1|$"))
        tk = tk_vol().mini()
        self.add(tk)
        # the triangle, carried over, small at the right
        o = np.array([3.4, -2.0, 0])
        U, V = np.array([2.0, 0.5, 0]), np.array([0.8, 1.6, 0])
        tri = Polygon(o, o + U, o + V).set_stroke(GOLD, 3).set_fill(GOLD, 0.25)
        tl = VGroup(X("U", size=30, color=BLUE).next_to(o + U, RIGHT, buff=0.08), X("V", size=30, color=BLUE).next_to(o + V, UP, buff=0.08))
        self.add(tri, tl)
        x0 = -6.4
        e1 = X(r"\|U\|^2\|V\|^2 - (U\cdot V)^2 = ", r"(u_1^2 + u_2^2)(v_1^2 + v_2^2)", "-", r"(u_1v_1 + u_2v_2)^2", size=36, color=INK)
        e1.move_to([x0 + e1.width / 2, 1.75, 0])
        self.at("1.12s")
        self.play(Write(e1), run_time=0.9)
        TW, TH = 1.55, 0.55

        def tile(tex, x, y, red=False, color=PAPER):
            b = Rectangle(width=TW, height=TH).set_stroke(RED if red else SLATE, 2).set_fill(RED if red else SLATE, 0.12)
            b.move_to([x, y, 0])
            return VGroup(b, X(tex, size=27, color=color).move_to(b))

        def grid(texs, cx, cy, rl, cl, red=False):
            ts = VGroup()
            for i in range(2):
                for j in range(2):
                    ts.add(tile(texs[i][j], cx + (j - 0.5) * TW, cy - (i - 0.5) * TH, red))
            rls = VGroup(*[X(r, size=26, color=DIM).move_to([cx - TW - 0.4, cy - (i - 0.5) * TH, 0]) for i, r in enumerate(rl)])
            cls = VGroup(*[X(c, size=26, color=DIM).move_to([cx + (j - 0.5) * TW, cy + TH + 0.2, 0]) for j, c in enumerate(cl)])
            return ts, VGroup(rls, cls)

        gy = 0.05
        A, Al = grid([["u_1^2v_1^2", "u_1^2v_2^2"], ["u_2^2v_1^2", "u_2^2v_2^2"]], -4.15, gy, ["u_1^2", "u_2^2"], ["v_1^2", "v_2^2"])
        B, Bl = grid([["u_1^2v_1^2", "u_1v_1u_2v_2"], ["u_1v_1u_2v_2", "u_2^2v_2^2"]], 0.35, gy, ["u_1v_1", "u_2v_2"], ["u_1v_1", "u_2v_2"], red=True)
        minus = X("-", size=48, color=RED).move_to([-2.0, gy, 0])
        self.at("2.24s")
        self.play(*[FadeIn(t, shift=0.3 * DOWN) for t in list(A) + list(B)], FadeIn(Al), FadeIn(Bl), FadeIn(minus),
                  e1[1].animate.set_color(PAPER), e1[3].animate.set_color(RED), run_time=1.0)
        self.at("4.08s")
        self.play(A[0].animate.move_to(B[0]), run_time=0.6)
        self.play(FadeOut(A[0]), FadeOut(B[0]), run_time=self.fit(0.4, "5.92s"))
        self.at("5.92s")
        self.play(A[3].animate.move_to(B[3]), run_time=0.5)
        self.play(FadeOut(A[3]), FadeOut(B[3]), run_time=self.fit(0.35, "7.20s"))
        # s2: the four left settle into a square
        cx, cy = -3.6, gy
        R = VGroup(tile("u_1^2v_2^2", cx - TW / 2, cy + TH / 2), tile("u_1v_2u_2v_1", cx + TW / 2, cy + TH / 2, red=True),
                   tile("u_1v_2u_2v_1", cx - TW / 2, cy - TH / 2, red=True), tile("u_2^2v_1^2", cx + TW / 2, cy - TH / 2))
        Rl = VGroup(X("u_1v_2", size=26, color=DIM).move_to([cx - TW - 0.4, cy + TH / 2, 0]),
                    X("-u_2v_1", size=26, color=DIM).move_to([cx - TW - 0.45, cy - TH / 2, 0]),
                    X("u_1v_2", size=26, color=DIM).move_to([cx - TW / 2, cy + TH + 0.2, 0]),
                    X("-u_2v_1", size=26, color=DIM).move_to([cx + TW / 2, cy + TH + 0.2, 0]))
        self.at("7.20s")
        self.play(A[1].animate.move_to(R[0]), A[2].animate.move_to(R[3]), B[1].animate.move_to(R[1]), B[2].animate.move_to(R[2]),
                  FadeOut(Al), FadeOut(Bl), FadeOut(minus), run_time=0.75)
        eqs = X(r"= (u_1v_2 - u_2v_1)^2", size=38, color=INK).next_to(R, RIGHT, buff=0.4)
        self.at("8.12s")
        self.play(Transform(A[1], R[0]), Transform(A[2], R[3]), Transform(B[1], R[1]),
                  Transform(B[2], R[2]), FadeIn(Rl), FadeIn(eqs), run_time=0.9)
        # s3
        r1 = X(r"\sqrt{(u_1v_2 - u_2v_1)^2} = |u_1v_2 - u_2v_1|", size=38, color=INK)
        r1.move_to([x0 + r1.width / 2, -1.35, 0])
        self.at("10.08s")
        self.play(Write(r1), run_time=0.9)
        ans = X(r"\text{area} = \tfrac12\,|u_1v_2 - u_2v_1| = \tfrac12\,|\det[U\ V]|", size=40, color=INK)
        ans.move_to([x0 + 0.15 + ans.width / 2, -2.15, 0])
        self.at("14.32s")
        self.play(FadeIn(ans), Create(answer(ans)), tk.glow(TK_VOL["tri"]), run_time=0.7)
        partner = DashedVMobject(Polygon(o + U, o + U + V, o + V), num_dashes=24).set_stroke(GOLD, 2.5)
        hl = X(r"\tfrac12", size=34, color=GOLD).move_to(o + (U + V) / 3)
        self.at("16.88s")
        self.play(Create(partner), FadeIn(hl), run_time=0.8)
        bn = banner("A triangle's area is half the absolute value of a 2 × 2 determinant.")
        self.at("18.24s")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
