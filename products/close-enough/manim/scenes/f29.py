import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

# ||X||^2 at (1000, 0) and (1001, 0)
assert 1000 ** 2 == 1_000_000 and 1001 ** 2 == 1_002_001 and 1_002_001 - 1_000_000 == 2001

DEL = 0.18                                  # the fixed delta on the parabola sketch (axis units)
XS = [0.45, 1.1, 1.7, 2.1]
assert all(abs(((x + DEL) ** 2 - (x - DEL) ** 2) - 4 * x * DEL) < 1e-12 for x in XS)


def steep(x):
    return 1.5 + 1.25 * math.tanh(3.2 * (x - 2.7))


class F29(Base):
    """S9.1 One delta for everywhere: a delta ball of fixed size skating across the set."""

    def ball(self, c, r):
        circ = DashedVMobject(Circle(radius=r), num_dashes=22, dashed_ratio=0.55).set_stroke(BLUE, 3)
        fill = Circle(radius=r).set_stroke(width=0).set_fill(BLUE, 0.15)
        rad = Line(ORIGIN, r * RIGHT).set_stroke(BLUE, 2.5)
        lab = X(r"\delta", color=BLUE, size=30).move_to(0.5 * r * RIGHT + 0.17 * UP)
        return VGroup(fill, circ, rad, lab).move_to(c)

    def construct(self):
        # ordinary continuity: delta depends on the point
        ax = Axes(x_range=[0, 4.2, 1], y_range=[0, 3, 1], x_length=4.8, y_length=2.3, tips=False,
                  axis_config={"color": AXIS, "stroke_width": 2, "include_ticks": False}).move_to([-3.75, 1.45, 0])
        gr = ax.plot(steep, x_range=[0, 4.2, 0.02]).set_stroke(AMBER, 4)
        fe = note("illustration").move_to(ax.c2p(1.0, 2.6))
        self.at("1.84s")
        self.play(FadeIn(ax), Create(gr), FadeIn(fe), run_time=0.8)

        def bracket(x, d):
            y0 = ax.c2p(0, 0)[1]
            seg = Line(ax.c2p(x - d, 0), ax.c2p(x + d, 0)).set_stroke(BLUE, 6)
            ends = VGroup(*[Line(ax.c2p(e, 0) + 0.09 * DOWN, ax.c2p(e, 0) + 0.09 * UP).set_stroke(BLUE, 3) for e in (x - d, x + d)])
            dl = X(r"\delta", color=BLUE, size=28).move_to([ax.c2p(x, 0)[0], y0 - 0.25, 0])
            return VGroup(seg, ends, dl)
        b1 = bracket(1.0, 0.45)
        b2 = bracket(2.7, 0.45)
        self.at("3.20s")
        self.play(FadeIn(b1), FadeIn(b2), run_time=0.5)
        self.at("4.16s")
        self.play(Transform(b2, bracket(2.7, 0.09)), run_time=0.6)
        cap = mixed("uniformly continuous: one ", r"$\delta$", " for the whole set", size=28, color=INK, tex_size=40)
        cap.move_to([0, -0.55, 0])
        self.at("6.88s")
        self.play(FadeIn(cap), run_time=0.6)

        # s1: a ball that may not shrink as it slides
        sc = np.array([3.4, 1.35, 0])
        bpts = [sc + np.array(v) for v in [(-2.3, 0.2, 0), (-1.3, 1.1, 0), (0.6, 0.95, 0), (2.4, 0.6, 0), (2.5, -0.5, 0),
                                          (1.0, -1.0, 0), (-0.7, -0.75, 0), (-2.1, -0.7, 0), (-2.3, 0.2, 0)]]
        st = VMobject().set_points_smoothly(bpts).set_stroke(SLATE, 2).set_fill(SLATE, 0.18)
        r = 0.42
        p0 = sc + np.array([-1.5, 0.1, 0])
        bl = self.ball(p0, r)
        self.at("11.96s")
        self.play(FadeIn(st), FadeIn(bl, scale=0.7), run_time=0.5)
        path = VMobject().set_points_smoothly([p0, sc + np.array([-0.4, 0.35, 0]), sc + np.array([0.7, -0.25, 0]),
                                               sc + np.array([1.6, 0.05, 0])])
        self.at("13.52s")
        self.play(MoveAlongPath(bl, path), run_time=1.4)
        grpA = VGroup(ax, gr, fe, b1, b2, cap, st, bl)

        # s2: the squared length fails
        self.at("s2")
        self.play(FadeOut(grpA), run_time=0.15)
        fx = X(r"f(X) = \|X\|^2", color=INK, size=44).move_to([-3.6, 2.35, 0])
        self.play(Write(fx), run_time=self.fit(0.8, "17.68s"))
        cx, cy = -5.3, -2.15

        def row(inp, out, y):
            a = N(inp, size=30, color=TEAL).move_to([cx, y, 0])
            m = X(r"\mapsto", color=DIM, size=40).move_to([-3.85, y, 0])
            b = N(out, size=30, color=AMBER).move_to([cy, y, 0])
            return VGroup(a, m, b)
        r1 = row("(1000, 0)", "1 000 000", 1.35)
        r2 = row("(1001, 0)", "1 002 001", 0.6)
        self.at("17.68s")
        self.play(FadeIn(r1, shift=0.15 * RIGHT), run_time=0.5)
        self.at("19.24s")
        self.play(FadeIn(r2, shift=0.15 * RIGHT), run_time=0.5)
        a1 = T("1 apart", size=26, color=TEAL).next_to(r2[0], DOWN, buff=0.3)
        self.at("22.40s")
        self.play(FadeIn(a1), Indicate(VGroup(r1[0], r2[0]), color=TEAL, scale_factor=1.06), run_time=0.6)
        a2 = T("2001 apart", size=26, color=RED).next_to(r2[2], DOWN, buff=0.3)
        self.at("24.72s")
        self.play(FadeIn(a2), Indicate(VGroup(r1[2], r2[2]), color=RED, scale_factor=1.06), run_time=0.6)

        # the parabola, not to scale, and the same ball sliding out
        pa = Axes(x_range=[0, 2.4, 1], y_range=[0, 5.2, 1], x_length=4.6, y_length=4.4, tips=False,
                  axis_config={"color": AXIS, "stroke_width": 2, "include_ticks": False}).move_to([3.45, -0.45, 0])
        par = pa.plot(lambda x: x * x, x_range=[0, 2.3, 0.02]).set_stroke(AMBER, 4)
        pl = X("y = x^2", color=AMBER, size=34).next_to(pa.c2p(1.25, 1.56), UL, buff=0.1)
        nts = note("not to scale").next_to(pa.c2p(0, 5.0), RIGHT, buff=0.25)
        rr = pa.c2p(DEL, 0)[0] - pa.c2p(0, 0)[0]

        def rise(x):
            p, q = pa.c2p(x - DEL, (x - DEL) ** 2), pa.c2p(x + DEL, (x + DEL) ** 2)
            return VGroup(DashedLine(p, [q[0], p[1], 0], dash_length=0.06).set_stroke(SLATE, 2),
                          Line([q[0], p[1], 0], q).set_stroke(RED, 5))
        pb = self.ball(pa.c2p(XS[0], 0), rr)
        rs = rise(XS[0])
        self.play(FadeIn(pa), Create(par), FadeIn(pl), FadeIn(nts), run_time=self.fit(0.9, "26.64s"))
        self.at("26.64s")
        self.play(FadeIn(pb), FadeIn(rs), run_time=0.3)
        for x in XS[1:]:
            self.play(pb.animate.move_to(pa.c2p(x, 0)), Transform(rs, rise(x)), run_time=0.6)
        xx = cross(s=0.34).next_to(rs, RIGHT, buff=0.25)
        self.at("29.28s")
        self.play(Create(xx), run_time=0.4)
        grpB = VGroup(fx, r1, r2, a1, a2, pa, par, pl, nts, pb, rs, xx)

        # s3: closed and bounded rescues us
        self.at("s3")
        self.play(FadeOut(grpB), run_time=0.4)
        res = mixed("continuous on a closed, bounded set ", r"$\Rightarrow$", " uniformly continuous", size=30, color=INK, tex_size=42)
        rc = card(res, pad=0.26).move_to([0, 2.2, 0])
        self.at("30.96s")
        self.play(FadeIn(rc), run_time=0.8)

        # s4: xy on the closed unit square
        sq = Square(side_length=2.8).move_to([-0.4, -0.7, 0]).set_stroke(BLUE, 3.5).set_fill(BLUE, 0.15)
        fl = X("f(x, y) = xy", color=INK, size=40).next_to(sq, LEFT, buff=0.6)
        cl = T("closed unit square", size=24, color=BLUE).next_to(sq, DOWN, buff=0.15)
        self.at("38.80s")
        self.play(FadeIn(sq), FadeIn(fl), FadeIn(cl), run_time=0.6)
        sb = self.ball(sq.get_corner(DL) + 0.55 * np.array([1, 1, 0]), 0.42)
        self.add(sb)
        self.at("40.92s")
        self.play(sb.animate.move_to(sq.get_corner(UR) + 0.55 * np.array([-1, -1, 0])), run_time=0.7)
        ok = VGroup(check(s=0.3), mixed("one ", r"$\delta$", " for the whole square", size=26, color=GREEN, tex_size=38))
        ok.arrange(RIGHT, buff=0.15).next_to(sq, RIGHT, buff=0.35)
        self.at("41.68s")
        self.play(FadeIn(ok), run_time=0.5)
        self.finish()
