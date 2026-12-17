import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

# product strips: f(g - g') + g'(f - f') = fg - f'g'
f, g, f_, g_ = 2.8, 2.0, 2.2, 1.5
assert abs(f * (g - g_) + g_ * (f - f_) - (f * g - f_ * g_)) < 1e-12
# cusp: (t^3, t^2) satisfies x^2 = y^3
assert all(abs((t ** 3) ** 2 - (t ** 2) ** 3) < 1e-12 for t in (-1.2, -0.3, 0.5, 1.1))


class F20(Base):
    """S6.1 Sums, products, quotients, composites: a rectangle fg whose growth is two thin strips; chained machines (recalled)."""

    def construct(self):
        items = [("sums", "2.80s"), ("products", "3.56s"), ("$1/g$|  where |$g \\neq 0$", "7.04s"), ("composites", "10.80s")]
        lx = -6.3
        lst = VGroup()
        for i, (s, key) in enumerate(items):
            parts = [q for q in s.split("|")]
            m = mixed(*parts, size=28, color=INK, tex_size=40) if "$" in s else T(s, size=28, color=INK)
            m.move_to([lx, 2.4 - 0.6 * i, 0], aligned_edge=LEFT)
            k = check(s=0.24).next_to(m, RIGHT, buff=0.2)
            self.at(key)
            self.play(FadeIn(m, shift=0.15 * RIGHT), Create(k), run_time=0.5)
            lst.add(VGroup(m, k))

        # s1: the product rectangle
        U = 1.0
        o = np.array([-1.6, -0.1, 0])     # bottom-left corner
        r0 = Rectangle(width=f_ * U, height=g_ * U).set_stroke(AMBER, 2.5).set_fill(AMBER, 0.3)
        r0.move_to(o, aligned_edge=DL)
        lf_ = X("f'", color=AMBER, size=34).next_to(r0, DOWN, buff=0.08)
        lg_ = X("g'", color=AMBER, size=34).next_to(r0, LEFT, buff=0.08)
        self.at("11.84s")
        self.play(FadeIn(r0), FadeIn(lf_), FadeIn(lg_), run_time=0.6)
        top = Rectangle(width=f * U, height=(g - g_) * U).set_stroke(TEAL, 2.5).set_fill(TEAL, 0.25)
        top.move_to(o + g_ * U * UP, aligned_edge=DL)
        side = Rectangle(width=(f - f_) * U, height=g_ * U).set_stroke(TEAL, 2.5).set_fill(TEAL, 0.25)
        side.move_to(o + f_ * U * RIGHT, aligned_edge=DL)
        lf = X("f", color=AMBER, size=34).next_to(top, UP, buff=0.08)
        lg = X("g", color=AMBER, size=34).next_to(VGroup(top, side), RIGHT, buff=0.08)
        self.at("12.88s")
        self.play(GrowFromEdge(top, DOWN), GrowFromEdge(side, LEFT), FadeIn(lf), FadeIn(lg), run_time=0.8)
        tl = X(r"f\,(g - g')", color=TEAL, size=34)
        sl = X(r"g'\,(f - f')", color=TEAL, size=34)
        self.at("13.88s")
        self.play(top.animate.shift(0.45 * UP), side.animate.shift(0.45 * RIGHT),
                  lf.animate.shift(0.45 * UP), lg.animate.shift(0.45 * RIGHT), run_time=0.6)
        tl.next_to(lf, RIGHT, buff=0.3)
        sl.next_to(side, RIGHT, buff=0.15).shift(0.5 * DOWN)
        lg.next_to(VGroup(top, side), RIGHT, buff=0.08)
        self.play(FadeIn(tl), FadeIn(sl), run_time=self.fit(0.5, "15.36s"))
        longs = VGroup(Line(top.get_corner(UL), top.get_corner(UR)), Line(side.get_corner(UR), side.get_corner(DR))).set_stroke(INK, 5)
        fx = T("fixed", size=24, color=INK).next_to(longs[0], UP, buff=0.05).shift(1.2 * LEFT)
        self.at("15.36s")
        self.play(Create(longs), FadeIn(fx), run_time=0.5)
        thins = VGroup(Line(top.get_corner(UR), top.get_corner(DR)), Line(side.get_corner(DL), side.get_corner(DR))).set_stroke(RED, 5)
        sm = T("small", size=24, color=RED).next_to(thins[1], DOWN, buff=0.08)
        eq = X(r"fg - f'g' = f(g - g') + g'(f - f')", color=INK, size=38).move_to([0.6, -2.55, 0])
        self.at("16.64s")
        self.play(Create(thins), FadeIn(sm), Write(eq), run_time=0.8)
        s1grp = VGroup(r0, top, side, lf_, lg_, lf, lg, tl, sl, longs, fx, thins, sm, eq)

        # s2: reading continuity off a formula
        self.at("s2")
        self.play(FadeOut(s1grp), run_time=0.4)
        qn = X(r"x^2 + xy - 2x + z + 7", color=INK, size=48)
        qd = X(r"x^2 - y^3", color=INK, size=48)
        qb = Line(LEFT, RIGHT).set_stroke(INK, 2.5).set_width(qn.width + 0.1)
        q = VGroup(qn, qb, qd).arrange(DOWN, buff=0.12).move_to([0.4, 1.4, 0])
        self.at("20.32s")
        self.play(Write(q), run_time=0.9)
        self.at("22.64s")
        self.play(Indicate(q[0], color=AMBER, scale_factor=1.05), Indicate(q[2], color=AMBER, scale_factor=1.05), run_time=0.8)
        self.at("26.24s")
        self.play(q[2].animate.set_color(RED), run_time=0.4)
        p = plane((-1.6, 1.6), (-0.6, 1.8), unit=0.95, center=[4.0, -1.4, 0])
        xl = X("x", color=DIM, size=28).next_to(p.c2p(1.6, 0), DOWN, buff=0.06)
        yl = X("y", color=DIM, size=28).next_to(p.c2p(0, 1.8), LEFT, buff=0.06)
        cusp = ParametricFunction(lambda t: p.c2p(t ** 3, t ** 2), t_range=[-1.15, 1.15, 0.02]).set_stroke(RED, 4)
        self.at("28.08s")
        self.play(FadeIn(p), FadeIn(xl), FadeIn(yl), Create(cusp), run_time=0.9)
        ct = mixed(r"$x^2 = y^3$", ",  for every ", "$z$", size=24, color=RED, tex_size=36).next_to(p, DOWN, buff=0.15)
        self.at("30.00s")
        self.play(FadeIn(ct), run_time=0.5)
        s2grp = VGroup(q, p, xl, yl, cusp, ct)

        # s3: a composite of simple pieces (chained machines, recalled from S1.2)
        tr = X(r"(", r"\sin(x + y)", r",\ ", r"e^{xz + y^2}", r",\ ", r"\log(xz)", r")", color=INK, size=44).move_to([0.9, 1.55, 0])
        self.at("31.44s")
        self.play(FadeOut(s2grp), run_time=0.25)
        self.play(Write(tr), run_time=self.fit(0.45, "32.16s"))
        for i, key in ((1, "32.16s"), (3, "32.72s"), (5, "33.68s")):
            self.at(key)
            self.play(tr[i].animate.set_color(AMBER), run_time=0.4)
        H = Machine(n_in=3, n_out=3, label="H", w=2.6, h=1.6, label_size=34).move_to([-1.4, -1.1, 0])
        G = Machine(n_in=3, n_out=3, label="G", w=2.6, h=1.6, label_size=34).move_to([2.6, -1.1, 0])
        H.label.move_to(H.body.get_top() + 0.25 * DOWN)
        G.label.move_to(G.body.get_top() + 0.25 * DOWN)
        hf = X(r"(x + y,\ xz + y^2,\ xz)", color=LILAC, size=26).move_to(H.body.get_center() + 0.2 * DOWN)
        gf = X(r"(\sin u,\ ", r"e^v,\ ", r"\log w", ")", color=LILAC, size=28).move_to(G.body.get_center() + 0.2 * DOWN)
        pipes = VGroup(*[Line(H.spout_pt(i), G.slot_pt(i)).set_stroke(SLATE, 4, opacity=0.6) for i in range(3)])
        xyz = VGroup(*[X(v, color=BLUE, size=28).next_to(H.slots[i], LEFT, buff=0.1) for i, v in enumerate("xyz")])
        self.at("34.76s")
        self.play(FadeIn(H), FadeIn(G), FadeIn(hf), FadeIn(gf), Create(pipes), FadeIn(xyz), run_time=0.9)
        cp = X(r"G \circ H", color=LILAC, size=36).next_to(VGroup(H, G), DOWN, buff=0.15)
        self.play(FadeIn(cp), run_time=self.fit(0.4, "38.92s"))
        pz = plane((-1.2, 1.2), (-1.2, 1.2), unit=0.75, center=[-5.0, -1.6, 0])
        qs = VGroup(Square(1.2 * 0.75).move_to(pz.c2p(0.6, 0.6)), Square(1.2 * 0.75).move_to(pz.c2p(-0.6, -0.6)))
        qs.set_stroke(width=0).set_fill(BLUE, 0.4)
        pxl = X("x", color=DIM, size=26).next_to(pz.c2p(1.2, 0), DOWN, buff=0.05)
        pzl = X("z", color=DIM, size=26).next_to(pz.c2p(0, 1.2), LEFT, buff=0.05)
        pc = mixed("$xz > 0$", ",  for every ", "$y$", size=22, color=BLUE, tex_size=32).next_to(pz, DOWN, buff=0.12)
        self.at("38.92s")
        self.play(FadeIn(pz), FadeIn(qs), FadeIn(pxl), FadeIn(pzl), FadeIn(pc), run_time=0.7)
        self.at("40.08s")
        self.play(Indicate(gf[2], color=AMBER, scale_factor=1.3), run_time=0.6)
        gf[2].set_color(AMBER)
        self.finish()
