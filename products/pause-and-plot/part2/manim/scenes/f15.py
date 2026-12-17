import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import f14
from fractions import Fraction as Fr

a, b = Fr(1, 2), Fr(-1)
assert 6 * a + 0 * b == 3 and 4 * a - 5 * b == 7 and 2 - 5 * b == 7
for u, v, t in zip(f14.U, f14.V, f14.TGT):
    assert a * u + b * v == t


class F15(Base):
    """S8.2 W: easy entries first. The zero picks the easy row; a and b are fed to the leftover rows as the test."""

    def construct(self):
        L = f14.layout()
        tk, q = L["tk"], L["q"]
        rest = VGroup(L["Ur"], L["Vr"], L["Tr"], L["Ul"], L["Vl"], L["nums"], L["q2"])
        self.add(tk, q, rest)
        st = strip(mixed("$U = (3, 7, 6, 9, 4),\\ V = (2, 7, 0, 1, -5)$", ":  is ",
                         r"$(-\tfrac12, -\tfrac72, 3, \tfrac72, 7)$", " a combination of ", "$U$", " and ", "$V$", "?",
                         size=22, color=PAPER))
        self.play(to_strip(q, st), tk.glow(0), run_time=0.8)
        self.play(FadeOut(rest), run_time=self.fit(0.5, "2.00s"))
        rhs = [r"-\tfrac12", r"-\tfrac72", "3", r"\tfrac72", "7"]
        sg = ["+", "+", "+", "+", "-"]
        vc = ["2", "7", "0", "1", "5"]
        EQ = -2.3
        rows = []
        for k in range(5):
            m = X(str(f14.U[k]), "a", sg[k], vc[k], "b", "=", rhs[k], size=40, color=INK)
            m[1].set_color(AMBER); m[4].set_color(AMBER)
            m.shift(np.array([EQ, 1.6 - 0.72 * k, 0]) - m[5].get_center())
            rows.append(m)
        self.at("2.00s")
        self.play(LaggedStart(*[FadeIn(r, shift=0.15 * DOWN) for r in rows], lag_ratio=0.12), run_time=1.0)
        stack = VGroup(*rows)
        br = Brace(stack, RIGHT, buff=0.25, color=SLATE)
        bl = T("5 equations, 2 unknowns", size=24, color=DIM).next_to(br, RIGHT, buff=0.2)
        self.at("4.28s")
        self.play(GrowFromCenter(br), FadeIn(bl), run_time=0.6)

        # s1: V's coefficients; its 0 picks the easy row
        self.at("6.40s")
        self.play(*[r[2:4].animate.set_color(BLUE) for r in rows], run_time=0.4)
        ring0 = Circle(radius=0.27).set_stroke(AMBER, 4).move_to(rows[2][3])
        self.at("6.96s")
        self.play(Create(ring0), run_time=0.4)
        OUT = 1.6
        self.at("8.64s")
        self.play(FadeOut(VGroup(br, bl)), VGroup(rows[2], ring0).animate.shift(OUT * RIGHT + 1.95 * RIGHT), run_time=0.7)
        r3 = X("6", "a", "=", "3", size=40, color=INK)
        r3[1].set_color(AMBER)
        r3.shift(rows[2][5].get_center() - r3[2].get_center())
        self.at("10.16s")
        self.play(ReplacementTransform(rows[2], r3), FadeOut(ring0), run_time=0.6)
        ca = X("a", "=", r"\tfrac12", size=40, color=AMBER).next_to(r3, RIGHT, buff=0.7)
        cab = boxed(ca, color=AMBER)
        self.at("12.80s")
        self.play(FadeIn(ca, scale=1.2), Create(cab), run_time=0.5)

        # s2: the last row; the a chip drops in
        self.at("13.92s")
        self.play(rows[4].animate.shift((OUT + 1.95) * RIGHT), run_time=0.7)
        r5 = X("2", "-", "5", "b", "=", "7", size=40, color=INK)
        r5[3].set_color(AMBER); r5[0].set_color(AMBER)
        r5.shift(rows[4][5].get_center() - r5[4].get_center())
        a_drop = ca[2].copy()
        self.at("16.00s")
        self.play(a_drop.animate.move_to(rows[4][0:2]).set_opacity(0.0), ReplacementTransform(rows[4], r5), run_time=0.7)
        self.remove(a_drop)
        cb = X("b", "=", "-1", size=40, color=AMBER).next_to(r5, RIGHT, buff=0.7).align_to(ca, LEFT)
        cbb = boxed(cb, color=AMBER)
        self.at("19.36s")
        self.play(FadeIn(cb, scale=1.2), Create(cbb), run_time=0.5)

        # s3: the test: a and b into rows 1, 2 and 4
        left = [0, 1, 3]
        copies = []
        for k in left:
            copies.append(ca[2].copy())
            copies.append(cb[2].copy())
        moves = []
        for i, k in enumerate(left):
            moves.append(copies[2 * i].animate.scale(0.8).move_to(rows[k][1]))
            moves.append(copies[2 * i + 1].animate.scale(0.8).move_to(rows[k][4]))
        self.at("23.68s")
        self.play(LaggedStart(*moves, lag_ratio=0.2), run_time=self.fit(0.8, "24.52s"))
        ev = [X(r"\tfrac32", "-", "2", "=", r"-\tfrac12", size=40, color=INK),
              X(r"\tfrac72", "-", "7", "=", r"-\tfrac72", size=40, color=INK),
              X(r"\tfrac92", "-", "1", "=", r"\tfrac72", size=40, color=INK)]
        for e, k in zip(ev, left):
            e.shift(rows[k][5].get_center() - e[3].get_center())
        self.at("24.52s")
        self.play(*[ReplacementTransform(VGroup(rows[k], copies[2 * i], copies[2 * i + 1]), ev[i]) for i, k in enumerate(left)],
                  run_time=0.7)
        oks = VGroup(*[check(color=TEAL).next_to(e, RIGHT, buff=0.3) for e in ev])
        self.at("25.68s")
        self.play(LaggedStart(*[Create(o) for o in oks], lag_ratio=0.15), run_time=0.6)
        ans = X(r"\tfrac12\,U - V", size=48, color=INK).move_to([4.3, 1.45, 0])
        self.at("27.28s")
        self.play(Write(ans), Create(answer_box(ans)[0]), run_time=0.8)
        self.at("s5")
        self.play(rise(banner("Find the coefficients from the easy entries, then check the rest. "
                              "With more equations than unknowns, the check is the real test.")))
        self.finish()
