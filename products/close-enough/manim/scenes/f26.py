import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def bump(x, y):
    # illustration surface over the unit disk: one top and one bottom
    return 0.7 * math.sin(1.4 * x) * math.cos(0.9 * y) + 0.15


def chip(s):
    t = T(s, size=28, color=AMBER)
    b = RoundedRectangle(corner_radius=0.12, width=t.width + 0.36, height=0.56).set_stroke(AMBER, 2.5).set_fill(AMBER, 0.15)
    b.move_to(t)
    return VGroup(b, t)


def strike(c):
    return Line(c.get_left() + 0.05 * RIGHT + 0.12 * DOWN, c.get_right() + 0.05 * LEFT + 0.12 * UP).set_stroke(RED, 5)


def panel(cx):
    return RoundedRectangle(corner_radius=0.12, width=3.9, height=2.75).move_to([cx, -1.6, 0]).set_stroke(SLATE, 1.4)


class F26(Base):
    """S8.1 The Extreme Value Theorem: each failure knocks one word off the card."""

    def construct(self):
        # result card with two separate chips
        cc, cb = chip("closed"), chip("bounded")
        r1 = VGroup(T("continuous on a", size=28), cc, T("and", size=28), cb, T("set", size=28)).arrange(RIGHT, buff=0.18)
        r2 = T("⇒ reaches a highest and a lowest value", size=28)
        body = VGroup(r1, r2).arrange(DOWN, buff=0.28, aligned_edge=LEFT)
        rc = card(body, pad=0.26).move_to([-2.3, 2.05, 0])
        box = rc[0]
        self.at("1.68s")
        self.play(FadeIn(box), FadeIn(r1), FadeIn(r2), run_time=0.8)

        # top and bottom on a small surface (illustration)
        P = view(phi=58, theta=-60, s=1.2, o=[4.6, 1.75, 0])
        R = 1.25
        mesh = VGroup()
        for rr in (0.42, 0.84, 1.25):
            mesh.add(ParametricFunction(lambda t, rr=rr: P(rr * math.cos(t), rr * math.sin(t), bump(rr * math.cos(t), rr * math.sin(t))),
                                        t_range=[0, TAU, TAU / 60]))
        for k in range(12):
            a = TAU * k / 12
            mesh.add(ParametricFunction(lambda r, a=a: P(r * math.cos(a), r * math.sin(a), bump(r * math.cos(a), r * math.sin(a))),
                                        t_range=[0, R, R / 16]))
        mesh.set_stroke(AMBER, 1.6, opacity=0.8)
        floor = ParametricFunction(lambda t: P(R * math.cos(t), R * math.sin(t), -0.6), t_range=[0, TAU, TAU / 60]).set_stroke(BLUE, 2)
        floor_f = Polygon(*[P(R * math.cos(t), R * math.sin(t), -0.6) for t in np.linspace(0, TAU, 48)]).set_stroke(width=0).set_fill(BLUE, 0.15)
        ill = note("illustration").move_to([4.6, 0.06, 0])
        self.play(FadeIn(floor_f), Create(floor), Create(mesh), FadeIn(ill), run_time=self.fit(1.2, "5.88s"))
        g = [(R * r * math.cos(a), R * r * math.sin(a)) for r in np.linspace(0, 1, 30) for a in np.linspace(0, TAU, 90)]
        top = max(g, key=lambda q: bump(*q))
        bot = min(g, key=lambda q: bump(*q))
        assert bump(*top) > 0.7 and bump(*bot) < -0.4
        td = dot(P(*top, bump(*top)), GREEN, 0.09)
        bd = dot(P(*bot, bump(*bot)), RED, 0.09)
        self.at("5.88s")
        self.play(FadeIn(td, scale=2), run_time=0.4)
        self.at("7.36s")
        self.play(FadeIn(bd, scale=2), run_time=0.4)
        self.at("9.04s")
        self.play(Indicate(cc, color=AMBER, scale_factor=1.12), Indicate(cb, color=AMBER, scale_factor=1.12), run_time=0.7)

        # s1: 1/x on (0, 1)
        f1 = panel(-4.35)
        ax1 = Axes(x_range=[0, 1, 1], y_range=[0, 5, 5], x_length=2.9, y_length=2.05, tips=False,
                   axis_config={"color": AXIS, "stroke_width": 2, "include_ticks": False}).move_to(f1).shift(0.1 * DOWN + 0.1 * RIGHT)
        e0 = Circle(radius=0.07).move_to(ax1.c2p(0, 0)).set_stroke(BLUE, 3).set_fill(BG, 1)
        e1 = Circle(radius=0.07).move_to(ax1.c2p(1, 0)).set_stroke(BLUE, 3).set_fill(BG, 1)
        seg1 = Line(ax1.c2p(0, 0), ax1.c2p(1, 0)).set_stroke(BLUE, 4)
        l0 = N("0", size=22, color=DIM).next_to(e0, DOWN, buff=0.08)
        l1 = N("1", size=22, color=DIM).next_to(e1, DOWN, buff=0.08)
        self.at("10.64s")
        self.play(Create(f1), FadeIn(ax1), Create(seg1), FadeIn(e0), FadeIn(e1), FadeIn(l0), FadeIn(l1), run_time=0.6)
        ga = ax1.plot(lambda x: 1 / x, x_range=[1, 0.4, -0.01]).set_stroke(AMBER, 4)
        gb = ax1.plot(lambda x: 1 / x, x_range=[0.4, 0.2, -0.005]).set_stroke(AMBER, 4)
        lab = X(r"\tfrac{1}{x}", color=AMBER, size=36).move_to(ax1.c2p(0.75, 3.1))
        self.at("12.96s")
        self.play(Create(ga), FadeIn(lab), run_time=0.8, rate_func=linear)
        upa = Arrow(ax1.c2p(0.2, 4.6), ax1.c2p(0.2, 4.6) + 0.55 * UP, buff=0, color=AMBER, stroke_width=4, tip_length=0.16)
        self.at("13.92s")
        self.play(Create(gb, rate_func=linear), GrowArrow(upa), run_time=0.6)

        # s2: x on (0, 1)
        f2 = panel(0.0)
        ax2 = Axes(x_range=[0, 1, 1], y_range=[0, 1, 1], x_length=2.9, y_length=2.05, tips=False,
                   axis_config={"color": AXIS, "stroke_width": 2, "include_ticks": False}).move_to(f2).shift(0.1 * DOWN + 0.1 * RIGHT)
        ln = Line(ax2.c2p(0, 0), ax2.c2p(1, 1)).set_stroke(TEAL, 4)
        h0 = Circle(radius=0.08).move_to(ax2.c2p(0, 0)).set_stroke(TEAL, 3).set_fill(BG, 1)
        h1 = Circle(radius=0.08).move_to(ax2.c2p(1, 1)).set_stroke(TEAL, 3).set_fill(BG, 1)
        lx = X("x", color=TEAL, size=36).move_to(ax2.c2p(0.3, 0.72))
        self.at("15.76s")
        self.play(Create(f2), FadeIn(ax2), Create(ln), FadeIn(h0), FadeIn(h1), FadeIn(lx), run_time=0.6)
        d1 = dot(ax2.c2p(0.5, 0.5), INK, 0.07)
        d2 = dot(ax2.c2p(0.5, 0.5), INK, 0.07)
        self.at("16.64s")
        self.add(d1, d2)
        self.play(d1.animate.move_to(ax2.c2p(0.08, 0.08)), d2.animate.move_to(ax2.c2p(0.92, 0.92)), run_time=2.2, rate_func=rush_from)
        s_c = strike(cc)
        self.at("19.28s")
        self.play(Create(s_c), cc.animate.set_color(RED), run_time=0.5)

        # s3: z = x over the whole plane
        f3 = panel(4.35)
        o3 = np.array([4.55, -1.85, 0])
        s3 = 0.8
        fl = Polygon(iso(-1.2, -1.3, 0, s3, o3), iso(1.2, -1.3, 0, s3, o3), iso(1.2, 1.3, 0, s3, o3), iso(-1.2, 1.3, 0, s3, o3))
        fl.set_stroke(SLATE, 1.4).set_fill(SLATE, 0.08)
        k = 1.0
        tp = Polygon(*[iso(x, y, k * x, s3, o3) for x, y in ((-1.2, -1.3), (1.2, -1.3), (1.2, 1.3), (-1.2, 1.3))])
        tp.set_stroke(BLUE, 2.5).set_fill(BLUE, 0.22)
        zl = X("z = x", color=BLUE, size=34).move_to([3.1, -2.62, 0])
        self.at("20.88s")
        self.play(Create(f3), FadeIn(fl), FadeIn(tp), FadeIn(zl), run_time=0.7)
        t1 = VGroup(T("closed", size=22, color=INK), check(s=0.24)).arrange(RIGHT, buff=0.1).move_to([4.95, -0.72, 0])
        self.at("22.00s")
        self.play(FadeIn(t1), run_time=0.35)
        t2 = T("not bounded", size=22, color=RED).next_to(t1, DOWN, buff=0.1).align_to(t1, LEFT)
        self.at("22.80s")
        self.play(FadeIn(t2), run_time=0.35)
        climb = Arrow(iso(-0.4, 0, -0.4 * k, s3, o3), iso(2.6, 0, 2.6 * k, s3, o3), buff=0, color=AMBER, stroke_width=5, tip_length=0.2)
        s_b = strike(cb)
        self.at("25.36s")
        self.play(GrowArrow(climb), Create(s_b), cb.animate.set_color(RED), run_time=0.6)

        # s4: drop either word
        self.at("26.48s")
        self.play(VGroup(cc, s_c).animate.shift(0.45 * UP), VGroup(cb, s_b).animate.shift(0.45 * UP),
                  box.animate.set_opacity(0.35), r1[0].animate.set_opacity(0.35), r1[2].animate.set_opacity(0.35),
                  r1[4].animate.set_opacity(0.35), r2.animate.set_opacity(0.35), run_time=0.6)
        self.at("28.56s")
        self.play(VGroup(cc, s_c).animate.shift(0.45 * DOWN), VGroup(cb, s_b).animate.shift(0.45 * DOWN),
                  box.animate.set_opacity(1), r1[0].animate.set_opacity(1), r1[2].animate.set_opacity(1),
                  r1[4].animate.set_opacity(1), r2.animate.set_opacity(1), run_time=0.6)
        self.finish()
