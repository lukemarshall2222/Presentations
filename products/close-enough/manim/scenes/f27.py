import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

U = 1.2
G0 = np.array([-6.2, -2.2, 0])          # lower-left corner of the 4 x 4 grid of unit squares
BC, BRX, BRY = np.array([-3.8, 0.2, 0]), 1.6, 1.45


def blob_pt(t):
    w = 1 + 0.06 * math.sin(3 * t + 0.4) + 0.04 * math.cos(5 * t)
    return BC + np.array([BRX * w * math.cos(t), BRY * w * math.sin(t), 0])


BLOB = [blob_pt(t) for t in np.linspace(0, TAU, 120, endpoint=False)]


def inside(p, poly=BLOB):
    x, y = p[0], p[1]
    c = False
    for i in range(len(poly)):
        (x1, y1), (x2, y2) = poly[i][:2], poly[i - 1][:2]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            c = not c
    return c


def cell_meets(i, j, n=12):
    lo = G0 + U * np.array([i, j, 0])
    for a in np.linspace(0, 1, n):
        for b in np.linspace(0, 1, n):
            if inside(lo + U * np.array([a, b, 0])):
                return True
    return False


# the nested squares: start in cell (2, 2), then take quarters (0,0), (1,1), (0,1), (1,0)
C0 = (2, 2)
QUARTERS = [(0, 0), (1, 1), (0, 1), (1, 0)]
SQ = [(G0 + U * np.array([C0[0], C0[1], 0]), U)]          # (lower-left, side)
for qx, qy in QUARTERS:
    lo, s = SQ[-1]
    SQ.append((lo + s / 2 * np.array([qx, qy, 0]), s / 2))
Y = SQ[-1][0] + SQ[-1][1] / 2 * np.array([1, 1, 0])
for lo, s in SQ:
    assert lo[0] < Y[0] < lo[0] + s and lo[1] < Y[1] < lo[1] + s

# the unbounded sequence X_k, crowding toward Y (illustration)
XS = [Y + 0.9 * np.array([math.cos(math.radians(200)), math.sin(math.radians(200)), 0]),
      Y + 0.7 * np.array([math.cos(math.radians(-60)), math.sin(math.radians(-60)), 0]),
      Y + 0.55 * np.array([math.cos(math.radians(135)), math.sin(math.radians(135)), 0])]
for k in range(4, 46):
    r = 0.45 * 0.8 ** (k - 4)
    a = 2.39996 * k
    XS.append(Y + r * np.array([math.cos(a), math.sin(a), 0]))
assert all(inside(p) for p in XS)
# every nested square holds all but finitely many X_k
for lo, s in SQ:
    assert sum(1 for p in XS if lo[0] < p[0] < lo[0] + s and lo[1] < p[1] < lo[1] + s) >= 10

# the trapped maximum point W and points Z_k creeping to it (illustration)
W = np.array([-4.5, -0.45, 0])
ZS = [W + 0.75 * 0.6 ** k * np.array([math.cos(1.1 + 2.2 * k), math.sin(1.1 + 2.2 * k), 0]) for k in range(7)]
assert inside(W) and all(inside(p) for p in ZS)


class F27(BaseCam):
    """S8.2 Why it's true: halving squares. Showpiece: MovingCameraScene zoom, one halving at a time."""

    def hs(self, m, w):
        m.set_stroke(width=w * self.zoom_k())
        return self.hold_stroke(m, w)

    def pin(self, m, pt):
        """Keep m at screen size, at its screen offset from the world point pt."""
        k0 = self.zoom_k()
        base = m.copy().scale(1 / k0, scale_stroke=True)
        off = (m.get_center() - pt) / k0
        base.move_to(ORIGIN)

        def upd(mm):
            k = self.zoom_k()
            mm.become(base.copy().scale(k, scale_stroke=True).move_to(pt + off * k))
        m.add_updater(upd)
        return m

    def construct(self):
        frame = self.camera.frame
        # grid of unit squares and the grey set
        grid = VGroup(*[Line(G0 + U * np.array([i, 0, 0]), G0 + U * np.array([i, 4, 0])) for i in range(5)],
                      *[Line(G0 + U * np.array([0, j, 0]), G0 + U * np.array([4, j, 0])) for j in range(5)])
        grid.set_stroke(HAIR, 1.5)
        self.hs(grid, 1.5)
        blob = Polygon(*BLOB).set_stroke(SLATE, 2).set_fill(SLATE, 0.22)
        self.hs(blob, 2)
        self.at("2.96s")
        self.play(FadeIn(grid), FadeIn(blob), run_time=0.8)

        # X1, X2, X3 and their tags
        xd = [self.pin(dot(p, BLUE, 0.06), p) for p in XS]
        dirs = [LEFT, RIGHT, UP]
        tags = VGroup()
        for i, key in enumerate(("6.16s", "6.88s", "7.44s")):
            tg = X(rf"|f(X_{i + 1})| > {i + 1}", color=BLUE, size=28).next_to(XS[i], dirs[i], buff=0.12)
            tg = VGroup(bg_rect(tg, buff=0.05, opacity=0.8), tg)
            tags.add(tg)
            self.at(key)
            self.play(FadeIn(xd[i], scale=2), FadeIn(tg), run_time=0.4)
        self.at("8.16s")
        self.play(LaggedStart(*[FadeIn(d, scale=2) for d in xd[3:]], lag_ratio=0.12), run_time=self.fit(0.85, "s1"))
        ill = note("illustration").move_to([-3.8, -2.55, 0])
        self.add(ill)

        # s1: finitely many unit squares; one holds infinitely many
        cells = VGroup(*[Square(side_length=U).move_to(G0 + U * np.array([i + 0.5, j + 0.5, 0]))
                         for i in range(4) for j in range(4) if cell_meets(i, j)])
        assert 6 <= len(cells) <= 14
        cells.set_stroke(SLATE, 2.5).set_fill(opacity=0)
        self.hs(cells, 2.5)
        self.at("11.04s")
        self.play(Create(cells), run_time=0.9)
        sq0 = Square(side_length=U).move_to(SQ[0][0] + U / 2 * np.array([1, 1, 0])).set_stroke(AMBER, 3.5).set_fill(AMBER, 0.18)
        self.hs(sq0, 3.5)
        inf = mixed("infinitely many ", "$X_k$", size=26, color=AMBER, tex_size=38)
        inf.move_to([-1.05, 0.85, 0], aligned_edge=LEFT)
        cub = mixed("in ", r"$\mathbb{R}^n$", ": cubes", size=22, color=DIM, tex_size=32, slant=ITALIC).next_to(inf, DOWN, buff=0.2).align_to(inf, LEFT)
        self.at("14.80s")
        self.play(FadeIn(sq0), FadeIn(inf), FadeIn(cub), run_time=0.6)

        # s2: halve, zoom; halve, zoom ...
        nest = VGroup(sq0)

        def cut(i):
            lo, s = SQ[i]
            c = lo + s / 2 * np.array([1, 1, 0])
            g = VGroup(Line(c + s / 2 * LEFT, c + s / 2 * RIGHT), Line(c + s / 2 * DOWN, c + s / 2 * UP)).set_stroke(AMBER, 2, opacity=0.8)
            return self.hs(g, 2)

        def quarter(i):
            lo, s = SQ[i]
            q = Square(side_length=s).move_to(lo + s / 2 * np.array([1, 1, 0])).set_stroke(AMBER, 3.5).set_fill(AMBER, 0.18)
            return self.hs(q, 3.5)

        def zoom(i, rt):
            lo, s = SQ[i]
            self.play(frame.animate.set(width=W0 * s / U).move_to(lo + s / 2 * np.array([1, 1, 0])),
                      run_time=rt)

        c1 = cut(0)
        self.at("17.12s")
        self.play(Create(c1), FadeOut(tags), FadeOut(inf), FadeOut(cub), FadeOut(ill), run_time=0.5)
        cuts = VGroup(c1)
        q = quarter(1)
        self.at("18.32s")
        sq0.set_fill(opacity=0)
        self.add(q)
        nest.add(q)
        zoom(1, 0.8)
        self.at("20.96s")
        for i, (crt, zrt) in zip((2, 3, 4), ((0.2, 0.6), (0.12, 0.45), (0.12, 0.45))):
            if i == 3:
                self.at("22.08s")
            c = cut(i - 1)
            cuts.add(c)
            self.play(Create(c), run_time=crt)
            nest[-1].set_fill(opacity=0)
            q = quarter(i)
            self.add(q)
            nest.add(q)
            zoom(i, zrt)

        # a single point Y
        yd = self.pin(Circle(radius=0.09).move_to(Y).set_stroke(BLUE, 3.5).set_fill(BG, 1).scale(self.zoom_k(), scale_stroke=True), Y)
        self.at("24.48s")
        self.play(FadeIn(yd), run_time=0.4)
        yl = X("Y", color=BLUE, size=40).scale(self.zoom_k()).next_to(Y, UR, buff=0.1 * self.zoom_k())
        self.pin(yl, Y)
        self.at("25.60s")
        self.play(FadeIn(yl), run_time=0.4)

        # s3: pull back; one point from each square runs into Y
        nest[-1].set_fill(opacity=0)
        self.at("26.48s")
        self.play(frame.animate.set(width=W0).move_to(ORIGIN), cuts.animate.set_stroke(opacity=0.35), run_time=1.2)
        for m in [*xd, yd, yl]:
            m.clear_updaters()
        picks = []
        for i, (lo, s) in enumerate(SQ[:-1]):
            qx, qy = QUARTERS[i]
            opp = lo + s / 2 * np.array([1 - qx, 1 - qy, 0]) + s / 4 * np.array([1, 1, 0])
            picks.append(opp)
        assert all(not (SQ[i + 1][0][0] < p[0] < SQ[i + 1][0][0] + SQ[i + 1][1] and SQ[i + 1][0][1] < p[1] < SQ[i + 1][0][1] + SQ[i + 1][1])
                   for i, p in enumerate(picks))
        pdots = VGroup(*[dot(p, TEAL, 0.055) for p in picks])
        path = VMobject().set_points_as_corners([*picks, Y])
        path = DashedVMobject(path, num_dashes=26, dashed_ratio=0.55).set_stroke(TEAL, 3)
        self.at("28.84s")
        self.play(FadeIn(pdots), Create(path), run_time=0.9)
        cl = T("Y is in the set, because it is closed", size=24, color=BLUE).move_to([-3.8, -2.6, 0])
        self.at("32.96s")
        self.play(yd.animate.set_fill(BLUE, 1), FadeIn(cl), run_time=0.5)

        # s4: the value column
        ax = Line([4.3, -2.55, 0], [4.3, 2.45, 0]).set_stroke(AXIS, 2.5)
        fl = X("f", color=DIM, size=34).next_to(ax, UP, buff=0.08)
        fy = -1.3
        win = Rectangle(width=0.8, height=0.8).move_to([4.3, fy, 0]).set_stroke(AMBER, 2.5).set_fill(AMBER, 0.15)
        fyd = dot([4.3, fy, 0], BLUE, 0.08)
        fyl = X("f(Y)", color=BLUE, size=32).next_to(win, RIGHT, buff=0.12)
        self.at("34.32s")
        self.play(FadeIn(ax), FadeIn(fl), FadeIn(win), FadeIn(fyd), FadeIn(fyl), run_time=0.7)
        hs_ = [-0.4, 0.35, 1.05, 1.75]
        climb = VGroup(*[dot([4.3, h, 0], TEAL, 0.07) for h in hs_])
        upa = Arrow([4.3, 1.95, 0], [4.3, 2.95, 0], buff=0, color=TEAL, stroke_width=4, tip_length=0.18)
        cll = X(r"f(X_k) > k", color=TEAL, size=30).next_to(climb[2], RIGHT, buff=0.2)
        self.at("40.08s")
        self.play(LaggedStart(*[FadeIn(d, shift=0.3 * UP) for d in climb], GrowArrow(upa), lag_ratio=0.25), FadeIn(cll), run_time=1.0)
        xx = cross(s=0.3).move_to([3.65, -0.55, 0])
        self.at("41.28s")
        self.play(Create(xx), run_time=0.4)
        bd = VGroup(mixed("$f$", " is bounded", size=28, color=INK, tex_size=40), check(s=0.3)).arrange(RIGHT, buff=0.15).move_to([0.75, 2.3, 0])
        self.at("43.44s")
        self.play(FadeIn(bd), run_time=0.5)

        # s5: the least upper bound M, reached
        mh = 1.5
        self.at("s5")
        self.play(FadeOut(VGroup(climb, upa, cll, xx, win, fyd, fyl)), run_time=0.4)
        ceil = Line([3.65, mh, 0], [4.95, mh, 0]).set_stroke(AMBER, 4)
        ml = X("M", color=AMBER, size=36).next_to(ceil, RIGHT, buff=0.12)
        self.at("45.68s")
        self.play(Create(ceil), FadeIn(ml), run_time=0.5)
        bn = note("least upper bound: a basic fact about real numbers", size=20).next_to(bd, DOWN, buff=0.22)
        self.at("47.84s")
        self.play(FadeIn(bn), run_time=0.5)
        zv = VGroup(*[dot([4.3, mh - 1.9 * 0.55 ** k, 0], LILAC, 0.065) for k in range(7)])
        zd = VGroup(*[dot(p, LILAC, 0.055) for p in ZS])
        zl = X(r"f(Z_k)", color=LILAC, size=30).next_to(zv[1], LEFT, buff=0.2)
        self.at("51.28s")
        self.play(LaggedStart(*[AnimationGroup(FadeIn(a, shift=0.2 * UP), FadeIn(b, scale=2)) for a, b in zip(zv, zd)], lag_ratio=0.18),
                  FadeIn(zl), run_time=1.1)
        self.at("52.48s")
        self.play(ShowPassingFlash(nest.copy().set_stroke(AMBER, 5), time_width=0.6),
                  nest.animate.set_stroke(opacity=0.35), cuts.animate.set_stroke(opacity=0.15), run_time=0.8)
        wd = Circle(radius=0.1).move_to(W).set_stroke(GREEN, 3.5).set_fill(GREEN, 1)
        mdot = dot([4.3, mh, 0], GREEN, 0.09)
        wl = VGroup(X("f = M", color=GREEN, size=32), check(s=0.26)).arrange(RIGHT, buff=0.1)
        wl = VGroup(bg_rect(wl, buff=0.06, opacity=0.85), wl).next_to(wd, DL, buff=0.06)
        self.at("54.88s")
        self.play(FadeIn(wd, scale=2), FadeIn(mdot, scale=2), FadeIn(wl), run_time=0.5)
        bw = T("bounded", size=28, color=AMBER).move_to([-3.8, 2.85, 0])
        self.at("56.16s")
        self.play(FadeIn(bw), cells.animate.set_stroke(AMBER), run_time=0.6)
        cw = T("closed", size=28, color=AMBER).next_to(wl, DOWN, buff=0.1)
        cw = VGroup(bg_rect(cw, buff=0.05, opacity=0.85), cw)
        self.at("59.76s")
        self.play(FadeIn(cw), Indicate(wd, color=GREEN, scale_factor=1.6), run_time=0.6)
        self.finish()
