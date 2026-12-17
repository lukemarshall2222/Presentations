import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

D = DEGREES


def frame_at(t):
    """(angle1, angle2, length1, length2, sign) of the deforming pair at tracker time t (illustration)."""
    if t <= 1:
        return 14 + 50 * t, 66 + 50 * t - 37 * math.sin(PI * t), 2.0, 2.0
    if t <= 2:
        s = t - 1
        return 64 * (1 - s), 116 - 26 * s, 2 - s, 2 - s
    s = min(t - 2, 1)
    return 30 * (1 - s), -40 - 50 * s, 1.5 - 0.5 * s, 1.5 - 0.5 * s


def det_at(t):
    a1, a2, l1, l2 = frame_at(t)
    return l1 * l2 * math.sin((a2 - a1) * D)


ts = np.linspace(0, 1, 401)
assert abs(det_at(0) - 3.152) < 1e-3 and abs(det_at(1) - 3.152) < 1e-3
assert abs(min(det_at(t) for t in ts) - 1.035) < 1e-3
assert min(det_at(1 + t) for t in ts) >= 1 - 1e-9 and abs(det_at(2) - 1) < 1e-9
assert abs(det_at(2.0000001) + 2.114) < 1e-3 and max(det_at(2.0000001 + t * 0.9999998) for t in ts) <= -1 + 1e-6


class F11(Base):
    """S4.2 You can't wiggle across: a frame deforming while its determinant gauge never reaches 0
    (showpiece: one ValueTracker driving an always_redraw family)."""

    def construct(self):
        p = plane((-2.6, 2.6), (-1.6, 3.9), unit=0.7, center=[-3.9, 0.15, 0])
        o = p.c2p(0, 0)
        t = ValueTracker(0.0)

        def tip(a, l):
            return p.c2p(l * math.cos(a * D), l * math.sin(a * D))

        def pair_parts():
            tv = t.get_value()
            a1, a2, l1, l2 = frame_at(tv)
            neg = tv > 2
            col = RED if neg else GOLD
            P1, P2 = tip(a1, l1), tip(a2, l2)
            par = Polygon(o, P1, P1 + P2 - o, P2).set_stroke(col, 1.5, opacity=0.6).set_fill(col, 0.28)
            v1 = vec(o, P1, color=RED if neg else BLUE)
            v2 = vec(o, P2, color=RED if neg else BLUE)
            l1m = X("V_1", size=32, color=v1.get_color()).move_to(o + (P1 - o) * 1.18 + 0.05 * UP)
            l2m = X("V_2", size=32, color=v2.get_color()).move_to(o + (P2 - o) * 1.2)
            return VGroup(par, v1, v2, l1m, l2m)

        pair = always_redraw(pair_parts)
        ill = note("illustration", size=20).next_to(p, DOWN, buff=0.08)

        # the gauge: -4 .. 4
        gx, gy0, gu = 0.9, -0.1, 0.62

        def gy(v):
            return gy0 + gu * v
        scale = Line([gx, gy(-4), 0], [gx, gy(4), 0]).set_stroke(SLATE, 3)
        ticks = VGroup(*[Line([gx - 0.1, gy(v), 0], [gx + 0.1, gy(v), 0]).set_stroke(SLATE, 2) for v in range(-4, 5)])
        tl = VGroup(*[N(v, size=22, color=DIM).next_to([gx + 0.12, gy(v), 0], RIGHT, buff=0.08) for v in (-4, -2, 2, 4)])
        zero = Line([gx - 0.45, gy(0), 0], [gx + 0.45, gy(0), 0]).set_stroke(RED, 3)
        zl = N("0", size=22, color=RED).next_to(zero, RIGHT, buff=0.1)
        gt = X(r"\det", size=36, color=GOLD).next_to(scale, UP, buff=0.12)

        def needle_parts():
            v = det_at(t.get_value())
            y = gy(v)
            col = RED if v < 0 else GOLD
            tri = Triangle().scale(0.13).rotate(-PI / 2).set_fill(col, 1).set_stroke(width=0).move_to([gx - 0.24, y, 0])
            rd = DecimalNumber(v, num_decimal_places=2, font_size=36, color=col).next_to(tri, LEFT, buff=0.15)
            return VGroup(tri, rd)
        needle = always_redraw(needle_parts)
        gauge = VGroup(scale, ticks, tl, zero, zl, gt)

        self.at("1.12s")
        self.play(FadeIn(p), FadeIn(pair), FadeIn(ill), FadeIn(gauge), FadeIn(needle), run_time=0.6)
        self.at("1.92s")
        self.play(t.animate.set_value(1), run_time=3.4, rate_func=linear)

        # s1: the needle's path, never reaching 0
        tx0, tx1 = gx + 1.1, gx + 3.6
        trace = ParametricFunction(lambda s: np.array([tx0 + (tx1 - tx0) * s, gy(det_at(s)), 0]), t_range=[0, 1]).set_stroke(GOLD, 3)
        tax = DashedLine([tx0, gy(0), 0], [tx1 + 0.3, gy(0), 0], dash_length=0.08).set_stroke(RED, 1.5, opacity=0.6)
        self.at("6.80s")
        self.play(Create(trace), FadeIn(tax), run_time=0.8)
        gap = Line([tx0 + (tx1 - tx0) * 0.5, gy(0), 0], [tx0 + (tx1 - tx0) * 0.5, gy(1.035), 0]).set_stroke(GOLD, 7, opacity=0.8)
        gl = N("1.04", size=22, color=GOLD).next_to(gap, RIGHT, buff=0.1)
        self.at("8.40s")
        self.play(Create(gap), FadeIn(gl), run_time=0.5)

        # s2: the ghost that would have to cross
        ghost = DashedVMobject(ParametricFunction(lambda s: np.array([tx0 + (tx1 - tx0) * (0.5 + 0.5 * s), gy(1.035 - 3.6 * s * s), 0]),
                                                  t_range=[0, 1]), num_dashes=18).set_stroke(RED, 3)
        self.at("11.04s")
        self.play(Create(ghost), run_time=0.8)
        sx = 0.5 + 0.5 * math.sqrt(1.035 / 3.6)
        cross_pt = np.array([tx0 + (tx1 - tx0) * sx, gy(0), 0])
        self.at("12.48s")
        self.play(Flash(cross_pt, color=RED, flash_radius=0.3, line_length=0.18), run_time=0.6)
        a1, a2, l1, l2 = frame_at(1)
        g1 = vec(o, tip(a1, 2.0), color=RED).set_opacity(0.55)
        g2 = vec(o, tip(a1 + 180, 1.3), color=RED).set_opacity(0.55)
        flat = Line(tip(a1 + 180, 1.3), tip(a1, 2.0)).set_stroke(RED, 7, opacity=0.5)
        gtag = VGroup(X(r"\det = 0", size=32, color=RED), T("dependent", size=24, color=RED), cross(s=0.24)).arrange(RIGHT, buff=0.18)
        gtag.move_to(p.c2p(1.15, -1.15))
        gbg = bg_rect(gtag)
        self.at("14.80s")
        self.play(FadeIn(VGroup(flat, g1, g2)), FadeIn(gbg), FadeIn(gtag), run_time=0.6)

        # s3: the Intermediate Value Theorem
        self.at("s3")
        self.play(FadeOut(VGroup(flat, g1, g2, gbg, gtag, ghost)), run_time=0.4)
        ivt = VGroup(T("Intermediate Value Theorem:", size=26, color=TEAL),
                     T("a continuous function can't change sign", size=24, color=INK),
                     T("without passing through 0", size=24, color=INK)).arrange(DOWN, buff=0.12, aligned_edge=LEFT)
        ivt.move_to([0, -2.25, 0]).align_to([-6.4, 0, 0], LEFT)
        self.at("18.00s")
        self.play(FadeIn(ivt), run_time=0.6)
        nv = T("the sign never changes", size=28, color=GOLD).move_to([(tx0 + tx1) / 2 + 0.3, gy(4.45), 0])
        self.at("20.40s")
        self.play(FadeIn(nv), run_time=0.45)

        # s4: settle onto E1, E2; a negative frame settles onto E1, -E2
        self.at("25.92s")
        self.play(t.animate.set_value(2), run_time=2.0, rate_func=smooth)
        self.at("28.56s")
        self.play(t.animate.set_value(2.0001), run_time=0.15)   # the red pair takes the gold pair's place
        self.play(t.animate.set_value(3), run_time=2.4, rate_func=smooth)
        pos = T("positive frames", size=24, color=GOLD).move_to([(tx0 + tx1) / 2, gy(2.2), 0])
        negl = T("negative frames", size=24, color=RED).move_to([(tx0 + tx1) / 2, gy(-2.2), 0])
        self.at("33.68s")
        self.play(FadeOut(VGroup(trace, gap, gl, nv)), FadeIn(pos), FadeIn(negl), run_time=0.6)
        wall = Rectangle(width=3.9, height=0.16).set_stroke(RED, 1).set_fill(RED, 0.7).move_to([gx + 1.35, gy(0), 0])
        self.at("37.72s")
        self.play(GrowFromCenter(wall), FadeOut(tax), run_time=0.7)
        self.finish()
