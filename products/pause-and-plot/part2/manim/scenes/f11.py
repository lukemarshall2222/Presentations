import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import f10

# (c1 + c2 + c3, c2 + c3, c3) with c = (x1 - x2, x2 - x3, x3) gives (x1, x2, x3); example (1, 3, 5)
x = (1, 3, 5)
c = (x[0] - x[1], x[1] - x[2], x[2])
assert c == (-2, -2, 5)
assert tuple(sum(ci * ui for ci, ui in zip(c, col)) for col in zip((1, 0, 0), (1, 1, 0), (1, 1, 1))) == x


class F11(Base):
    """S6.2 W: solve from the bottom. A solved left side carried up whole into the row above."""

    def construct(self):
        L = f10.layout()
        tk, q = L["tk"], L["q"]
        rest = VGroup(L["cols"], L["names"], L["tgt"], L["tcap"])
        self.add(tk, q, rest)
        st = strip(mixed("Show every vector in ", r"$\mathbb{R}^3$", " is a combination of ",
                         r"$U_1 = (1, 0, 0),\ U_2 = (1, 1, 0),\ U_3 = (1, 1, 1)$", size=22, color=PAPER))
        self.play(to_strip(q, st), FadeOut(rest), tk.glow(3), run_time=0.5)
        top = X("c_1", "U_1", "+", "c_2", "U_2", "+", "c_3", "U_3", "=", "(", "c_1 + c_2 + c_3", ",\\ ", "c_2 + c_3",
                ",\\ ", "c_3", ")", size=36, color=INK)
        for i in (0, 3, 6, 10, 12, 14):
            top[i].set_color(AMBER)
        for i in (1, 4, 7):
            top[i].set_color(BLUE)
        top.move_to([-6.3, 1.75, 0], aligned_edge=LEFT)
        self.at("0.56s")
        self.play(Write(top), run_time=1.4)
        eqx = X("=", "(x_1, x_2, x_3)", size=36, color=INK).next_to(top, RIGHT, buff=0.15)
        self.at("3.44s")
        self.play(Write(eqx), run_time=0.7)

        # the three equations, right-aligned on '='
        EQ = -1.2
        rows = [X("c_1", "+", "c_2 + c_3", "=", "x_1", size=42, color=INK),
                X("c_2", "+", "c_3", "=", "x_2", size=42, color=INK),
                X("c_3", "=", "x_3", size=42, color=INK)]
        for r, y in zip(rows, (0.75, 0.0, -0.75)):
            eq = r[3] if len(r) == 5 else r[1]
            r.shift(np.array([EQ, y, 0]) - eq.get_center())
            for i, p in enumerate(r):
                if p.get_tex_string().startswith("c"):
                    p.set_color(AMBER)
        srcs = [(top[10], eqx[1]), (top[12], eqx[1]), (top[14], eqx[1])]
        self.at("6.88s")
        self.play(*[TransformFromCopy(s, VGroup(*r[:-2])) for (s, _), r in zip(srcs, rows)],
                  *[FadeIn(r[-2:], shift=0.2 * DOWN) for r in rows], run_time=0.9)
        lefts = [VGroup(*r[:-2]) for r in rows]
        tri = Polygon(lefts[0].get_corner(UL) + [-0.1, 0.1, 0], lefts[0].get_corner(UR) + [0.1, 0.1, 0],
                      lefts[2].get_corner(DR) + [0.1, -0.1, 0], lefts[2].get_corner(DL) + [-0.1, -0.1, 0])
        tri.set_stroke(AMBER, 1, opacity=0.4).set_fill(AMBER, 0.08)
        self.at("7.84s")
        self.play(FadeIn(tri), run_time=0.6)

        def light(r):
            return Indicate(r, color=AMBER, scale_factor=1.06)
        # s1: the last entry
        self.at("9.20s")
        self.play(light(rows[2]), run_time=0.8)
        SX = 1.4
        s3 = X("c_3", "=", "x_3", size=40, color=INK)
        s3[0].set_color(AMBER)
        s3.move_to([SX, rows[2].get_center()[1], 0], aligned_edge=LEFT)
        b3 = boxed(s3, color=AMBER)
        self.at("13.36s")
        self.play(TransformFromCopy(rows[2], s3), Create(b3), run_time=0.6)

        # s2: the middle row; x3 carried up into the c3 slot
        o2 = boxed(rows[1][2], color=AMBER, buff=0.08)
        self.at("14.08s")
        self.play(light(rows[1]), Create(o2), run_time=0.7)
        x3 = rows[2][2].copy()
        self.play(x3.animate.move_to(rows[1][2]), rows[1][2].animate.set_opacity(0), run_time=0.8)
        s2 = X("c_2", "=", "x_2 - x_3", size=40, color=INK)
        s2[0].set_color(AMBER)
        s2.move_to([SX, rows[1].get_center()[1], 0], aligned_edge=LEFT)
        b2 = boxed(s2, color=AMBER)
        self.at("16.64s")
        self.play(TransformFromCopy(VGroup(rows[1], x3), s2), Create(b2), FadeOut(o2), run_time=0.7)
        self.play(FadeOut(x3), rows[1][2].animate.set_opacity(1), run_time=self.fit(0.4, "19.12s"))

        # s3: the top row; row 2's left side, c2 + c3, is x2
        o1 = boxed(rows[0][2], color=AMBER, buff=0.08)
        o1b = boxed(VGroup(rows[1][0], rows[1][1], rows[1][2]), color=AMBER, buff=0.08)
        self.at("19.12s")
        self.play(light(rows[0]), Create(o1), Create(o1b), run_time=0.8)
        x2 = rows[1][4].copy()
        self.at("21.28s")
        self.play(x2.animate.move_to(rows[0][2]), rows[0][2].animate.set_opacity(0), FadeOut(o1), FadeOut(o1b),
                  run_time=0.6)
        s1 = X("c_1", "=", "x_1 - x_2", size=40, color=INK)
        s1[0].set_color(AMBER)
        s1.move_to([SX, rows[0].get_center()[1], 0], aligned_edge=LEFT)
        b1 = boxed(s1, color=AMBER)
        self.at("22.00s")
        self.play(TransformFromCopy(VGroup(rows[0], x2), s1), Create(b1), run_time=0.7)

        # s4: for any x
        ans = X("(x_1, x_2, x_3)", "=", "(x_1 - x_2)", "U_1", "+", "(x_2 - x_3)", "U_2", "+", "x_3", "U_3", size=34,
                color=INK)
        for i in (3, 6, 9):
            ans[i].set_color(BLUE)
        ans.move_to([-6.1, -1.65, 0], aligned_edge=LEFT)
        abx = answer_box(ans)
        xs = VGroup(eqx[1], rows[0][4], rows[1][4], rows[2][2], s3[2], s2[2], s1[2])
        self.at("24.24s")
        self.play(*[m.animate.set_color(AMBER) for m in xs], run_time=0.4)
        self.play(Write(ans), Create(abx[0]), run_time=self.fit(1.2, "s5"))
        # s5: for example
        ex = X(r"\text{for example: }", "(1, 3, 5)", "=", "-2", "U_1", "-2", "U_2", "+5", "U_3", size=32, color=DIM)
        for i in (3, 5, 7):
            ex[i].set_color(AMBER)
        ex.next_to(abx, DOWN, buff=0.2).align_to(abx, LEFT)
        self.at("28.16s")
        self.play(FadeIn(ex[0:3]), run_time=0.5)
        for key, parts in (("30.24s", ex[3:5]), ("31.92s", ex[5:7]), ("33.64s", ex[7:9])):
            self.at(key)
            self.play(FadeIn(parts, shift=0.1 * DOWN), run_time=0.4)
        self.at("s6")
        self.play(rise(banner("A staircase of equations is solved one step at a time, from the bottom up.")))
        self.finish()
