import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F02(Base):
    """S1.1 Toolkit: continuity. Each row brings its own pocket picture; the first is the
    debut of the delta ball and epsilon band."""

    def construct(self):
        r1 = VGroup(mixed("for every tolerance ", "$\\varepsilon > 0$", " there is", size=22, tex_size=31),
                    mixed("a precision ", "$\\delta > 0$", " with", size=22, tex_size=31),
                    X(r"\|Y - X\| < \delta \Rightarrow \|F(Y) - F(X)\| < \varepsilon", size=31, color=INK)
                    ).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
        r2 = VGroup(mixed("$F = (f_1, \\dots, f_m)$", " is continuous", size=22, tex_size=31),
                    mixed("exactly when every ", "$f_j$", " is", size=22, tex_size=31)).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
        r3 = VGroup(T("the usual functions, and sums, products,", size=22, color=INK),
                    T("quotients (bottom ≠ 0) and composites", size=22, color=INK)).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
        r4 = X(r"|x - a| \le \|(x, y) - (a, b)\|", size=31, color=INK)
        rows = [row(r1, head="Continuous at X", width=6.0), row(r2, head="One component at a time", width=6.0),
                row(r3, head="Building blocks", width=6.0), row(r4, head="Each coordinate moves at most the distance", width=6.0)]
        tc = ToolCard("Continuity", rows, width=6.5, gap=0.2)
        for r in tc.rows:
            r.set_opacity(0)
        self.at("0.32s")
        self.play(FadeIn(VGroup(tc.box, tc.title), shift=0.3 * DOWN), run_time=0.6)

        def show_row(i, rt=0.8):
            r = tc.rows[i]
            r.set_opacity(1)
            return FadeIn(r, shift=0.1 * RIGHT, run_time=rt)

        # ---- row 1 pocket: graph, band, exits, interval
        ax = axes((0, 5.6), (0, 3.6), 5.0, 3.3, center=[0.95, -1.35, 0], origin=(0, 0))
        f = lambda x: 0.8 + 0.12 * x * x
        Xv, eps = 3.0, 0.5
        fx = f(Xv)
        xr, xl = math.sqrt((fx + eps - 0.8) / 0.12), math.sqrt((fx - eps - 0.8) / 0.12)
        dl = min(xr - Xv, Xv - xl)
        assert abs(xr - 3.628) < 1e-3 and abs(xl - 2.198) < 1e-3 and abs(dl - (xr - Xv)) < 1e-12
        gr = ax.plot(f, x_range=[0.2, 5.0], color=AMBER, stroke_width=4)
        ill = note("illustration").move_to([5.6, 2.4, 0])
        xl_lab = X("X", color=BLUE, size=30).next_to(ax.c2p(Xv, 0), DOWN, buff=0.14)
        fl = X("f(X)", color=AMBER, size=28).next_to(ax.c2p(0, fx), LEFT, buff=0.12)
        pocket1 = VGroup(ax, gr, ill, xl_lab, fl)
        self.at("2.24s")
        self.play(show_row(0), FadeIn(ax), Create(gr), FadeIn(ill), FadeIn(xl_lab), FadeIn(fl), run_time=0.9)
        x0, x1 = ax.c2p(0, 0)[0], ax.c2p(5.2, 0)[0]
        bnd = band(x0, x1, ax.c2p(0, fx - eps)[1], ax.c2p(0, fx + eps)[1])
        flat = band(x0, x1, ax.c2p(0, fx)[1] - 0.005, ax.c2p(0, fx)[1] + 0.005)
        el = X(r"\varepsilon", color=AMBER, size=30).next_to(ax.c2p(5.2, fx + eps / 2), RIGHT, buff=0.1)
        self.at("4.72s")
        self.play(ReplacementTransform(flat, bnd), FadeIn(el), run_time=0.7)
        ex = VGroup(dot(ax.c2p(xl, fx - eps), AMBER, 0.07), dot(ax.c2p(xr, fx + eps), AMBER, 0.07))
        drops = VGroup(DashedLine(ax.c2p(xl, fx - eps), ax.c2p(xl, 0), dash_length=0.07),
                       DashedLine(ax.c2p(xr, fx + eps), ax.c2p(xr, 0), dash_length=0.07)).set_stroke(DIM, 2)
        self.at("7.28s")
        self.play(FadeIn(ex, scale=2), Create(drops), run_time=0.5)
        iv = Line(ax.c2p(Xv - dl, 0), ax.c2p(Xv + dl, 0)).set_stroke(BLUE, 8)
        ivd = dot(ax.c2p(Xv, 0), BLUE, 0.07)
        dlab = X(r"\delta", color=BLUE, size=30).next_to(ax.c2p(Xv - dl / 2, 0), UP, buff=0.1)
        self.at("7.84s")
        self.play(GrowFromCenter(iv), FadeIn(ivd), FadeIn(dlab), run_time=0.5)
        piece = ax.plot(f, x_range=[Xv - dl, Xv + dl], color="#ffe0a8", stroke_width=8)
        self.at("9.48s")
        self.play(Create(piece), run_time=0.7)
        pocket1.add(bnd, el, ex, drops, iv, ivd, dlab, piece)

        # ---- row 2 pocket: an output plane, F(X), its disk and two shadows
        pl = axes((0, 4), (0, 3), 4.4, 3.3, center=[1.0, -1.3, 0], origin=(0, 0))
        P = (2.4, 1.7)
        e2 = 0.7
        Pp = pl.c2p(*P)
        un = pl.x_length / 4
        disk = Circle(radius=e2 * un).set_stroke(AMBER, 2).set_fill(AMBER, 0.15).move_to(Pp)
        Fd = dot(Pp, AMBER, 0.08)
        Fl = X("F(X)", color=AMBER, size=28).next_to(disk, UR, buff=-0.1)
        sh = VGroup(DashedLine(Pp, pl.c2p(P[0], 0), dash_length=0.07), DashedLine(Pp, pl.c2p(0, P[1]), dash_length=0.07)).set_stroke(DIM, 2)
        sx, sy = dot(pl.c2p(P[0], 0), PAPER, 0.07), dot(pl.c2p(0, P[1]), PAPER, 0.07)
        lab2 = VGroup(X("f_1", color=PAPER, size=28).next_to(sx, DOWN, buff=0.12), X("f_2", color=PAPER, size=28).next_to(sy, LEFT, buff=0.12))
        pocket2 = VGroup(pl, disk, Fd, Fl, sh, sx, sy, lab2)
        self.at("s2")
        self.play(FadeOut(pocket1), run_time=0.24)
        self.at("12.32s")
        self.play(show_row(1), FadeIn(pocket2), run_time=0.8)
        ivx = Line(pl.c2p(P[0] - e2, 0), pl.c2p(P[0] + e2, 0)).set_stroke(AMBER, 8)
        ivy = Line(pl.c2p(0, P[1] - e2), pl.c2p(0, P[1] + e2)).set_stroke(AMBER, 8)
        self.at("14.88s")
        self.play(GrowFromCenter(ivx), GrowFromCenter(ivy), run_time=0.45)
        self.at("15.36s")
        self.play(LaggedStart(Indicate(VGroup(sx, lab2[0]), color=AMBER, scale_factor=1.5),
                              Indicate(VGroup(sy, lab2[1]), color=AMBER, scale_factor=1.5), lag_ratio=0.5), run_time=1.0)
        pocket2.add(ivx, ivy)

        # ---- row 3 pocket: building-block chips joined by connectors
        def tchip(tex, color=INK):
            return chip(X(tex, color=color, size=34), pad=(0.2, 0.12))
        blocks = VGroup(*[tchip(t) for t in ("x", r"\sin", r"\cos", "e^x")]).arrange(RIGHT, buff=0.5).move_to([3.4, 0.1, 0])
        conn = VGroup(*[tchip(t, LILAC) for t in ("+", r"\times", r"\div", r"\circ")]).arrange(RIGHT, buff=0.75).move_to([3.4, -1.0, 0])
        bot = T("bottom ≠ 0", size=18, color=DIM).next_to(conn[2], DOWN, buff=0.12)
        self.at("s3")
        self.play(FadeOut(pocket2), run_time=0.15)
        self.at("17.04s")
        self.play(show_row(2), LaggedStart(*[FadeIn(b, shift=0.15 * DOWN) for b in blocks], lag_ratio=0.2), run_time=0.8)
        for i, w in enumerate(("19.60s", "20.16s", "20.88s", "21.68s")):
            self.at(w)
            extra = [FadeIn(bot)] if i == 2 else []
            self.play(FadeIn(conn[i], scale=1.4), *extra, run_time=0.35)
        expr = X(r"e^{\sin x} + x^2", color=INK, size=48).move_to([3.4, -0.4, 0])
        fe = note("for example").next_to(expr, DOWN, buff=0.2)
        self.at("22.48s")
        self.play(ReplacementTransform(VGroup(blocks, conn, bot), expr), FadeIn(fe), run_time=0.8)

        # ---- row 4 pocket: the shadow swung onto the hypotenuse
        A = np.array([1.2, -1.9, 0])
        Xp = A + np.array([3.4, 1.9, 0])
        arr = vec(A, Xp, color=TEAL, width=5)
        Ad, Xd = dot(A, BLUE, 0.08), dot(Xp, BLUE, 0.08)
        Al = X("(a, b)", color=BLUE, size=28).next_to(A, DL, buff=0.06)
        Xl = X("(x, y)", color=BLUE, size=28).next_to(Xp, UR, buff=0.06)
        shad = Line(A, A + 3.4 * RIGHT).set_stroke(AMBER, 6)
        shl = X(r"|x - a|", color=AMBER, size=28).next_to(shad, DOWN, buff=0.12)
        ill4 = note("illustration").move_to([5.6, 1.4, 0])
        pocket4 = VGroup(arr, Ad, Xd, Al, Xl, shad, shl, ill4)
        self.at("s4")
        self.play(FadeOut(VGroup(expr, fe)), run_time=0.3)
        self.at("23.76s")
        self.play(show_row(3), FadeIn(VGroup(Ad, Xd, Al, Xl, ill4)), GrowArrow(arr), Create(shad), FadeIn(shl), run_time=0.8)
        ang = math.atan2(1.9, 3.4)
        self.at("26.00s")
        self.play(Rotate(shad, ang, about_point=A), shl.animate.shift(0.2 * DOWN), run_time=0.9)

        # s5: the card shrinks into the dock
        dock = Dock("D")
        self.at("27.44s")
        self.play(FadeOut(pocket4), tc.to_dock(dock, run_time=0.7), run_time=0.7)
        self.add(dock)
        self.finish()
