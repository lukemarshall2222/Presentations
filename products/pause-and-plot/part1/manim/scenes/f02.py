import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *


CARD_W, CARD_H, CARD_C = 12.4, 6.15, np.array([0, -0.17, 0])
KEYX, FX = -5.8, -3.45          # row keyword column, formulas
PX = 4.2                         # pocket pictures


def card_box(title, color=INK):
    box = RoundedRectangle(corner_radius=0.22, width=CARD_W, height=CARD_H).set_stroke(SLATE, 2).set_fill(GRID, 1).move_to(CARD_C)
    t = T(title, size=30, color=color, weight=BOLD).move_to([KEYX, CARD_C[1] + CARD_H / 2 - 0.42, 0], aligned_edge=LEFT)
    return box, t


def rows_y(n, top, bot):
    h = (top - bot) / n
    return [top - h * (i + 0.5) for i in range(n)], h


def rules(ys, h):
    return VGroup(*[Line([-CARD_W / 2 + 0.25, y - h / 2, 0], [CARD_W / 2 - 0.25, y - h / 2, 0]).set_stroke(HAIR, 1.4)
                    for y in ys[:-1]])


def keyword(s, y, color=SLATE):
    m = M(s, size=21, color=color) if "$" in s else T(s, size=21, color=color)
    return m.move_to([KEYX, y, 0], aligned_edge=LEFT)


def F(tex, y, x=FX, size=34, color=INK):
    return X(tex, size=size, color=color).move_to([x, y, 0], aligned_edge=LEFT)


class F02(Base):
    """S1.1 Toolkit: vectors in the plane. Each row arrives with a pocket-size picture that performs its fact once."""

    def construct(self):
        box, title = card_box("Vectors in the plane")
        ys, h = rows_y(4, 2.12, -3.15)
        keys = ["vectors", "picture", "combinations", "linear functions"]
        kws = VGroup(*[keyword(k, y) for k, y in zip(keys, ys)])
        self.at("1.48s")
        self.play(FadeIn(box, scale=0.95), FadeIn(title), Create(rules(ys, h)), FadeIn(kws), run_time=0.7)
        ln = rules(ys, h)
        self.add(ln)

        # row 1: vectors, scaling, adding
        y = ys[0]
        r1a = F(r"U = (u_1,\ u_2)", y + 0.3)
        r1b = F(r"cU = (cu_1,\ cu_2)", y + 0.3, x=-0.6)
        r1b[0][0].set_color(AMBER); r1b[0][5].set_color(AMBER); r1b[0][9].set_color(AMBER)
        r1c = X(r"U + V = (", r"u_1 + v_1", r",\ ", r"u_2 + v_2", ")", size=34, color=INK).move_to([FX, y - 0.3, 0], aligned_edge=LEFT)
        p1 = plane((0, 5), (0, 2), unit=0.24, center=[PX - 0.6, y - 0.32, 0], lines=True)
        a1 = pvec(p1, (2, 1), width=4, tip=0.14)
        a2 = pvec(p1, (4, 2), width=4, tip=0.14)
        self.at("3.28s")
        self.play(Write(r1a), run_time=0.6)
        self.at("4.48s")
        self.play(Write(r1b), FadeIn(p1), GrowArrow(a1), run_time=0.35)
        self.play(ReplacementTransform(a1, a2), run_time=self.fit(0.35, "5.20s"))
        dbl = X(r"\times 2", size=26, color=AMBER).next_to(p1, RIGHT, buff=0.15)
        self.add(dbl)
        self.at("5.20s")
        self.play(Write(r1c), run_time=0.6)
        self.at("6.32s")
        self.play(Indicate(r1c[1], color=BLUE, scale_factor=1.15), run_time=0.45)
        self.play(Indicate(r1c[3], color=BLUE, scale_factor=1.15), run_time=self.fit(0.45, "s2"))

        # row 2: the parallelogram; the arrow from P to Q
        y = ys[1]
        p2 = plane((0, 4), (0, 3), unit=0.25, center=[PX - 0.9, y - 0.4, 0], lines=False)
        U, V = np.array([3, 1]), np.array([1, 2])
        pts = {"0": p2.c2p(0, 0), "U": p2.c2p(*U), "U+V": p2.c2p(*(U + V)), "V": p2.c2p(*V)}
        dirs = {"0": DL, "U": DR, "U+V": UR, "V": UL}
        f2 = F(r"0,\ U,\ U + V,\ V", y + 0.3)
        f2b = T("corners of a parallelogram", size=22, color=DIM).next_to(f2, RIGHT, buff=0.25)
        f2c = mixed("the arrow from ", "$P$", " to ", "$Q$", " is ", "$Q - P$", size=24, color=INK)
        f2c.move_to([FX, y - 0.32, 0], aligned_edge=LEFT)
        self.at("s2")
        self.play(FadeIn(f2), FadeIn(f2b), run_time=0.6)
        for k, key in zip(["0", "U", "U+V", "V"], ["8.48s", "9.36s", "10.08s", "11.28s"]):
            d = dot(pts[k], color=INK if k == "0" else BLUE, r=0.06)
            lab = X(k.replace("+", " + "), size=24, color=INK if k == "0" else BLUE).next_to(pts[k], dirs[k], buff=0.06)
            self.at(key)
            self.play(FadeIn(d, scale=2), FadeIn(lab), run_time=0.35)
        par = Polygon(*pts.values()).set_stroke(BLUE, 2).set_fill(BLUE, 0.18)
        self.at("12.64s")
        self.play(Create(par), run_time=0.8)
        P, Q = np.array([PX + 1.05, y - 0.38, 0]), np.array([PX + 1.6, y + 0.4, 0])
        pq = DashedLine(P, Q, dash_length=0.08).set_stroke(INK, 2.5).add_tip(tip_length=0.14, tip_width=0.14)
        pl = X("P", size=26, color=INK).next_to(P, LEFT, buff=0.08)
        ql_dir = LEFT
        ql = X("Q", size=26, color=INK).next_to(Q, LEFT, buff=0.08)
        fe = note("for example", size=20).move_to([PX + 0.35, y - 0.56, 0])
        self.at("14.16s")
        self.play(Create(pq), FadeIn(pl), FadeIn(ql), FadeIn(fe), FadeIn(f2c[:-1]), run_time=0.7)
        qp = X("Q - P", size=26, color=INK).next_to(pq.get_center(), RIGHT, buff=0.1).shift(0.1 * DOWN)
        self.at("16.24s")
        self.play(FadeIn(qp), FadeIn(f2c[-1]), run_time=0.35)

        # row 3: combinations, independence
        y = ys[2]
        r3 = X("a", "U", "+", "b", "V", size=36, color=INK).move_to([FX, y + 0.2, 0], aligned_edge=LEFT)
        r3[0].set_color(AMBER); r3[3].set_color(AMBER)
        self.at("17.68s")
        self.play(Write(r3), run_time=0.6)
        r3b = X(r"aU + bV = 0", r"\;\Rightarrow\;", "a = b = 0", size=34, color=INK)
        r3b.move_to([FX + 2.2, y + 0.2, 0], aligned_edge=LEFT)
        ind = T("independent:", size=22, color=DIM).next_to(r3b, LEFT, buff=0.2)
        VGroup(ind, r3b).move_to([-0.4, y + 0.2, 0], aligned_edge=LEFT)
        self.at("21.84s")
        self.play(FadeIn(ind), Write(r3b), run_time=0.8)
        r3n = note("otherwise one is a multiple of the other", size=21).move_to([-0.4, y - 0.32, 0], aligned_edge=LEFT)
        self.at("24.80s")
        self.play(FadeIn(r3n), run_time=0.4)

        # row 4: linear functions (lilac)
        y = ys[3]
        r4 = X(r"\ell(cU) = c\,\ell(U)", r"\qquad", r"\ell(U + V) = \ell(U) + \ell(V)", size=34, color=LILAC)
        r4.move_to([FX, y + 0.24, 0], aligned_edge=LEFT)
        self.at("26.08s")
        self.play(Write(r4), run_time=0.9)
        r4b = X(r"\ell(x, y) = ", "p", "x + ", "q", "y", size=34, color=LILAC).move_to([FX, y - 0.3, 0], aligned_edge=LEFT)
        r4b[1].set_color(AMBER); r4b[3].set_color(AMBER)
        self.at("30.24s")
        self.play(Write(r4b), run_time=0.7)

        # s5: the card shrinks into the dock
        dk = dock("A")
        content = VGroup(*[m for m in self.mobjects if isinstance(m, VMobject) and m is not box and m is not self.chrome])
        self.at("33.60s")
        self.play(ReplacementTransform(box, dk.box), FadeTransform(content, dk[1]), run_time=0.8)
        self.finish()
