import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

STEPS = [(1 - 2 ** -k, 1 - 2 ** -k) for k in range(1, 5)]
assert STEPS == [(0.5, 0.5), (0.75, 0.75), (0.875, 0.875), (0.9375, 0.9375)]


def ring_dotted(c, r, color=BLUE, width=3, n=None):
    return DashedVMobject(Circle(radius=r).move_to(c), num_dashes=n or max(14, int(34 * r)), dashed_ratio=0.45).set_stroke(color, width)


class F25(Base):
    """S7.4 Bounded, and keeping limits: footprints marching to a corner that may or may not be there."""

    def construct(self):
        O1 = np.array([-5.0, 1.45, 0])
        bpts = [O1 + np.array(v) for v in [(-0.2, 0.6, 0), (0.6, 0.75, 0), (0.95, 0.1, 0), (0.55, -0.55, 0), (-0.3, -0.4, 0),
                                          (-0.75, 0.15, 0), (-0.2, 0.6, 0)]]
        blob = VMobject().set_points_smoothly(bpts).set_stroke(BLUE, 2.5).set_fill(BLUE, 0.2)
        od = dot(O1, SLATE, 0.05)
        ol = X("O", color=SLATE, size=26).next_to(od, DL, buff=0.02)
        self.at("0.72s")
        self.play(DrawBorderThenFill(blob), FadeIn(od), FadeIn(ol), run_time=0.7)
        bc = DashedVMobject(Circle(radius=1.25).move_to(O1), num_dashes=40).set_stroke(TEAL, 3)
        self.at("2.72s")
        bc.scale(0.25)
        self.add(bc)
        self.play(bc.animate.scale(4), run_time=1.0)
        D = np.array([-1.7, 1.45, 0])
        u = 0.62
        dd = ring_dotted(D, u)
        df = Circle(radius=u).move_to(D).set_stroke(width=0).set_fill(BLUE, 0.2)
        dl = T("open unit disk", size=22, color=BLUE).next_to(df, DOWN, buff=0.95)
        self.at("4.72s")
        self.play(FadeIn(df), Create(dd), FadeIn(dl), run_time=0.6)
        c2 = Circle(radius=2 * u).move_to(D).set_stroke(TEAL, 3)
        c2l = X("2", color=TEAL, size=28).next_to(c2, UR, buff=-0.15)
        k1 = check().next_to(c2, RIGHT, buff=0.1)
        self.at("6.08s")
        self.play(Create(c2), FadeIn(c2l), Create(k1), run_time=0.7)

        # s1: the solid cylinder, in an oblique inset
        o = np.array([2.6, 1.45, 0])
        s = 0.85
        frame = Rectangle(width=3.6, height=2.9).move_to([2.6, 1.45, 0]).set_stroke(SLATE, 1.4)

        def cyl(h, op=1.0):
            top = ParametricFunction(lambda t: iso(math.cos(t), math.sin(t), h, s, o), t_range=[0, TAU, TAU / 48])
            bot = ParametricFunction(lambda t: iso(math.cos(t), math.sin(t), -h, s, o), t_range=[0, TAU, TAU / 48])
            # silhouette lines where the projected circle is widest
            a = math.atan2(ISO_Y[0], ISO_X[0])
            sides = VGroup()
            for t in (a, a + PI):
                sides.add(DashedLine(iso(math.cos(t), math.sin(t), -h, s, o), iso(math.cos(t), math.sin(t), h, s, o), dash_length=0.08))
            body = Polygon(*[iso(math.cos(t), math.sin(t), h, s, o) for t in np.linspace(a, a + PI, 24)],
                           *[iso(math.cos(t), math.sin(t), -h, s, o) for t in np.linspace(a + PI, a, 24)])
            body.set_stroke(width=0).set_fill(BLUE, 0.15)
            g = VGroup(body, top, bot, sides)
            top.set_stroke(BLUE, 2.5, opacity=op)
            bot.set_stroke(BLUE, 2.5, opacity=op)
            sides.set_stroke(BLUE, 2.5)
            return g
        c1 = cyl(0.55)
        zax = DashedLine(iso(0, 0, -1.5, s, o), iso(0, 0, 1.5, s, o), dash_length=0.06).set_stroke(AXIS, 1.6)
        zl = X("z", color=DIM, size=26).next_to(iso(0, 0, 1.5, s, o), UP, buff=0.04)
        self.at("7.68s")
        self.play(Create(frame), FadeIn(zax), FadeIn(zl), FadeIn(c1), run_time=0.7)
        c2_ = cyl(1.4, op=0.15)
        up = Arrow(iso(0, 0, 1.0, s, o) + 0.9 * RIGHT, iso(0, 0, 1.75, s, o) + 0.9 * RIGHT, buff=0, color=BLUE, stroke_width=4, tip_length=0.16)
        dn = Arrow(iso(0, 0, -1.0, s, o) + 0.9 * RIGHT, iso(0, 0, -1.75, s, o) + 0.9 * RIGHT, buff=0, color=BLUE, stroke_width=4, tip_length=0.16)
        self.at("11.32s")
        self.play(Transform(c1, c2_), GrowArrow(up), GrowArrow(dn), run_time=0.9)
        x1 = cross(s=0.28).move_to([5.0, 2.3, 0])
        xt = VGroup(T("open,", size=24, color=RED), T("not bounded", size=24, color=RED)).arrange(DOWN, buff=0.08, aligned_edge=LEFT)
        xt.next_to(frame, RIGHT, buff=0.2).shift(0.1 * DOWN)
        x1.next_to(xt, UP, buff=0.15)
        self.at("13.88s")
        self.play(Create(x1), FadeIn(xt), run_time=0.5)

        # s2: why closed sets matter
        res = T("a sequence in a closed set can only converge to a point of the set", size=28, color=INK)
        rc = card(res, pad=0.22).move_to([0, -0.95, 0])
        self.at("15.52s")
        self.play(FadeIn(rc), run_time=0.8)

        # s3: footprints to the corner
        S = 1.75
        lo = np.array([-3.6, -2.3, 0])
        ro = np.array([1.2, -2.3, 0])
        to = lambda base, x, y: base + S * np.array([x - 0.5, y - 0.5, 0])
        so = DashedVMobject(Square(side_length=S).move_to(lo), num_dashes=40, dashed_ratio=0.4).set_stroke(BLUE, 3)
        sof = Square(side_length=S).move_to(lo).set_stroke(width=0).set_fill(BLUE, 0.18)
        cor = Circle(radius=0.08).move_to(to(lo, 1, 1)).set_stroke(RED, 3).set_fill(BG, 1)
        sl = T("open", size=24, color=BLUE).next_to(sof, LEFT, buff=0.2)
        self.at("22.88s")
        self.play(FadeIn(sof), Create(so), FadeIn(cor), FadeIn(sl), FadeOut(rc), run_time=0.6)

        def foot(c, k):
            e = Ellipse(width=0.13, height=0.2).set_stroke(width=0).set_fill(INK, 0.9).rotate(-PI / 4)
            return e.move_to(c + (0.05 if k % 2 else -0.05) * np.array([1, -1, 0]) / math.sqrt(2))
        fl = VGroup(*[foot(to(lo, x, y), k) for k, (x, y) in enumerate(STEPS)])
        self.at("24.56s")
        self.play(LaggedStart(*[FadeIn(f, scale=0.5) for f in fl], lag_ratio=0.3), run_time=self.fit(1.2, "25.92s"))
        miss = T("the limit is missing", size=24, color=RED).next_to(cor, UP, buff=0.12)
        self.at("25.92s")
        self.play(Indicate(cor, color=RED, scale_factor=1.8), FadeIn(miss), run_time=0.6)
        sc = Square(side_length=S).move_to(ro).set_stroke(BLUE, 3).set_fill(BLUE, 0.18)
        cc = Dot(to(ro, 1, 1), radius=0.08, color=BLUE)
        scl = T("closed", size=24, color=BLUE).next_to(sc, LEFT, buff=0.2)
        fr = VGroup(*[foot(to(ro, x, y), k) for k, (x, y) in enumerate(STEPS)])
        self.at("27.36s")
        self.play(FadeIn(sc), FadeIn(cc), FadeIn(scl), FadeIn(fr), run_time=0.6)
        last = foot(to(ro, 1, 1), 4)
        k2 = check().next_to(cc, UR, buff=0.08)
        self.at("29.84s")
        self.play(FadeIn(last, scale=0.5), cc.animate.set_color(GREEN), Create(k2), run_time=0.35)
        self.finish()
