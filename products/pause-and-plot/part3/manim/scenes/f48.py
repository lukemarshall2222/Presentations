import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

U, V, W = np.array([2, 0, 0]), np.array([0, 2, 0]), np.array([0, 0, 7])
assert (np.cross(V, W) == np.array([14, 0, 0])).all() and U @ np.cross(V, W) == 28 and -U @ np.cross(V, W) == -28
assert round(np.linalg.det(np.array([U, V, W]).T)) == 28


class F48(Base3D):
    """S24.2 W: (a) and (b), a box either way. The face tiled into unit squares, the box filled layer by layer."""

    def construct(self):
        self.set_camera_orientation(phi=70 * DEGREES, theta=-30 * DEGREES)
        st = strip("Flow rate ", r"$U\cdot(V\times W)$", ": cases (a) and (b)")
        tk = tk_geo().mini()
        self.add_fixed(st, tk)
        u = 0.42
        ax = self.axes3((-3, 3), (-0.5, 3), (-0.5, 7.6), u=u)
        ax.shift(self.screen_vec(3.4, -2.0))
        o = ax.c2p(0, 0, 0)
        self.add(ax)
        av = self.arrow3(o, ax.c2p(*V), BLUE)
        aw = self.arrow3(o, ax.c2p(*W), BLUE)
        lv = self.flabel(X("V", size=30, color=BLUE).move_to(ax.c2p(0, 2.5, -0.4)))
        lw = self.flabel(X("W", size=30, color=BLUE).move_to(ax.c2p(0, -0.5, 7.2)))
        self.at("0.64s")
        self.play(GrowFromPoint(av, o), FadeIn(lv), run_time=0.5)
        self.at("1.28s")
        self.play(GrowFromPoint(aw, o), FadeIn(lw), run_time=0.6)
        face = Polygon(o, ax.c2p(0, 2, 0), ax.c2p(0, 2, 7), ax.c2p(0, 0, 7)).set_stroke(TEAL, 2).set_fill(TEAL, 0.3)
        self.at("2.32s")
        self.play(FadeIn(face), run_time=0.5)
        self.play(tk.glow(TK_GEO["flux"]), run_time=0.3)
        x0 = -6.4
        S = 30
        cr = X(r"V\times W = (2\cdot7 - 0\cdot0,\ 0\cdot0 - 0\cdot7,\ 0\cdot0 - 2\cdot0) = (14, 0, 0)", size=S, color=INK)
        cr.move_to([x0 + cr.width / 2, 1.85, 0])
        self.fix(cr)
        self.at("5.84s")
        self.play(Write(cr), run_time=1.0)
        tiles = VGroup(*[Polygon(ax.c2p(0, y, z), ax.c2p(0, y + 1, z), ax.c2p(0, y + 1, z + 1), ax.c2p(0, y, z + 1))
                         .set_stroke(TEAL, 1.5).set_fill(TEAL, 0.0) for z in range(7) for y in range(2)])
        nrm = self.arrow3(ax.c2p(0, 1, 3.5), ax.c2p(3.2, 1, 3.5), TEAL)
        nl = self.flabel(X("(14, 0, 0)", size=28, color=TEAL).move_to(ax.c2p(3.6, 1, 4.3)))
        ds = note("drawn shortened", size=22).move_to([5.3, 0.9, 0])
        self.fix(ds)
        self.at("6.96s")
        self.play(LaggedStart(*[Create(t) for t in tiles], lag_ratio=0.05), run_time=0.9)
        self.play(GrowFromPoint(nrm, ax.c2p(0, 1, 3.5)), FadeIn(nl), FadeIn(ds), run_time=self.fit(0.6, "s2"))
        # s2: U and the box
        au = self.arrow3(o, ax.c2p(*U), AMBER)
        lu = self.flabel(X("U", size=30, color=AMBER).move_to(ax.c2p(2.4, -0.4, 0)))
        self.at("8.96s")
        self.play(FadeOut(nrm), FadeOut(nl), FadeOut(ds), GrowFromPoint(au, o), FadeIn(lu), run_time=0.6)

        def slab(x0_, color):
            p = Prism(dimensions=[u, 2 * u, 7 * u], fill_color=color, fill_opacity=0.35, stroke_color=color, stroke_width=1)
            p.move_to(ax.c2p(x0_ + 0.5, 1, 3.5))
            return p

        cnt = VGroup(T("unit cubes:", size=24, color=DIM), N("0", size=26, color=GOLD)).arrange(RIGHT, buff=0.15)
        cnt.move_to([x0 + cnt.width / 2, 1.15, 0])
        self.fix(cnt)
        s1, s2 = slab(0, GOLD), slab(1, GOLD)
        self.at("10.32s")
        n14 = N("14", size=26, color=GOLD).move_to(cnt[1], aligned_edge=LEFT)
        self.fix(n14)
        self.play(FadeIn(cnt[0]), FadeIn(s1), FadeIn(n14), run_time=0.6)
        n28 = N("28", size=26, color=GOLD).move_to(cnt[1], aligned_edge=LEFT)
        self.fix(n28)
        self.play(FadeIn(s2), FadeOut(n14), FadeIn(n28), run_time=0.6)
        aa = X(r"U\cdot(V\times W) = 2\cdot14 = 28 = 2\times2\times7", size=S, color=INK)
        aa.move_to([x0 + 0.15 + aa.width / 2, 0.45, 0])
        lab = T("(a)", size=24, color=GREEN)
        self.fix(aa)
        bx = answer(aa, label="(a)")
        self.fix(bx)
        self.at("13.60s")
        self.play(FadeIn(aa), Create(bx), run_time=0.6)
        # s3: U reversed
        au2 = self.arrow3(o, ax.c2p(*(-U)), RED)
        lu2 = self.flabel(X("U", size=30, color=RED).move_to(ax.c2p(-2.5, -0.4, 0)))
        r1, r2 = slab(-1, RED), slab(-2, RED)
        self.at("16.40s")
        self.play(FadeOut(VGroup(s1, s2)), Transform(au, au2), FadeOut(lu), FadeIn(lu2), run_time=0.6)
        self.play(FadeIn(r1), run_time=0.4)
        self.play(FadeIn(r2), run_time=self.fit(0.4, "18.08s"))
        ab = X(r"U\cdot(V\times W) = -2\cdot14 = -28", size=S, color=INK)
        ab.move_to([x0 + 0.15 + ab.width / 2, -0.35, 0])
        self.fix(ab)
        bx2 = answer(ab, label="(b)")
        self.fix(bx2)
        self.at("18.08s")
        self.play(FadeIn(ab), Create(bx2), run_time=0.6)
        flows = VGroup(*[self.arrow3(ax.c2p(-0.7, y, z), ax.c2p(0.7, y, z), BLUE2, thick=0.015) for y, z in ((0.6, 1.8), (1.4, 3.6), (0.8, 5.4))])
        self.play(FadeIn(flows), run_time=self.fit(0.5, "21.28s"))
        self.at("21.28s")
        self.play(*[Rotate(f, PI, axis=OUT, about_point=f.get_center()) for f in flows], run_time=0.9)
        self.finish()
