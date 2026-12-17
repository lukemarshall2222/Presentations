import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc
from f14 import U, O, P, PX, PY, tri_axes, triangle

# Appendix A item 6: the three distances and the ball
D_LEFT, D_BOT = PX, PY
D_SLANT = (1 - (PX + PY)) / math.sqrt(2)
RB = 0.00007
assert abs(D_SLANT - 0.0001 / math.sqrt(2)) < 1e-15 and f"{D_SLANT:.7f}" == "0.0000707"
assert RB < min(D_LEFT, D_BOT, D_SLANT) and (D_SLANT - RB) / RB < 0.011

S_END = np.array([1.7, 0.15, 0])     # where P sits on screen when the dive ends
KEND = 1e-4


class F15(BaseMC):
    """S7.2 W: three distances. Showpiece: a MovingCameraScene zoom of ten thousand into the corner; three distances
    and a ball of radius 0.00007 that fits."""

    def construct(self):
        fr = self.camera.frame
        bn0 = self.banner("An interior point only needs a ball, however small.")
        st = qc.s5()
        self.add_chrome(st)
        ax = tri_axes()
        fill, edges = triangle()
        Tl = X("T", color=BLUE, size=36).move_to(P(0.3, 0.3))
        Pp = P(PX, PY)
        pd = dot(Pp, INK, 0.08)
        self.add(ax, fill, edges, Tl, pd)
        self.keep(ax[0])
        self.keep(edges)
        self.keep(pd, dot_radius=0.08)

        # s1: a teal pen runs round the perimeter; the edges are named
        pen = VMobject().set_points_as_corners([P(0, 1), P(0, 0), P(1, 0), P(0, 1)]).set_stroke(TEAL, 5)
        self.keep(pen)
        self.at("0.24s")
        self.play(Create(pen), run_time=1.2)
        el = VGroup(X("x = 0", color=TEAL, size=26).next_to(P(0, 0.5), LEFT, buff=0.12),
                    X("y = 0", color=TEAL, size=26).next_to(P(0.5, 0), DOWN, buff=0.12),
                    X("x + y = 1", color=TEAL, size=26).move_to(P(0.5, 0.5) + 0.55 * np.array([1, 1, 0]) / math.sqrt(2)))
        self.at("1.52s")
        self.play(FadeIn(el), run_time=0.45)
        aa = answer_box(T("the three edges", size=26, color=INK), part="a", size=34)
        aa.move_to([-6.45 + aa.width / 2, 1.55, 0])
        self.at("2.08s")
        self.play(FadeIn(aa, scale=1.1), run_time=0.5)
        self.pin(aa)

        # s2: the dive -- four decades in 2.4 s, one every 0.6 s, exponential in the frame width
        s0 = Pp - fr.get_center()
        dec = ValueTracker(0.0)

        def frame_upd(f):
            t = dec.get_value()
            k = 10 ** (-t)
            s = s0 + (S_END - s0) * (t / 4)
            f.set(width=self.W0 * k)
            f.move_to(Pp - k * s)
            self.sync()
        # the scale bar: a bar for 10^-(d+1) at the current zoom, pinned to the bottom of the frame
        bar_y = -2.45

        def scalebar():
            t = dec.get_value()
            k = 10 ** (-t)
            d = min(int(math.floor(t + 1e-9)), 3)
            v = 10.0 ** (-(d + 1))
            L = U * v / k                                     # screen length of the bar
            c = fr.get_center()
            x0 = c[0] + k * (-1.2)
            y0 = c[1] + k * bar_y
            line = Line([x0, y0, 0], [x0 + k * L, y0, 0]).set_stroke(INK, 4 * k)
            ends = VGroup(*[Line([x, y0 - 0.08 * k, 0], [x, y0 + 0.08 * k, 0]).set_stroke(INK, 3 * k) for x in (x0, x0 + k * L)])
            lab = X(f"{v:.{d + 1}f}", size=30, color=INK).scale(k).next_to([x0 + k * L, y0, 0], RIGHT, buff=0.15 * k)
            return VGroup(line, ends, lab)
        sb = always_redraw(scalebar)
        self.at("s2")
        self.play(FadeOut(el), FadeOut(Tl), FadeOut(ax[1]), run_time=0.5)
        self.at("4.32s")
        self.add(sb)
        fr.add_updater(frame_upd)
        self.add(fr)
        self.play(dec.animate.set_value(4), run_time=2.4, rate_func=linear)
        fr.remove_updater(frame_upd)
        k = KEND
        c = fr.get_center()

        def S(v):                      # a screen position -> scene point, at the final zoom
            return c + k * np.array([v[0], v[1], 0])

        def lab(tex, at, size=28, color=TEAL):
            return X(tex, color=color, size=size).scale(k).move_to(S(at))

        def scr(p):                    # scene point -> screen position
            return (p - c) / k

        # three distances
        Ps = scr(Pp)
        foot_l = P(0, PY)
        d1 = Line(Pp, foot_l).set_stroke(TEAL, 4 * k)
        l1 = lab("0.0001", (scr(foot_l) + Ps) / 2 + np.array([0, 0.32, 0]))
        self.at("6.96s")
        self.play(Create(d1), FadeIn(l1), run_time=0.6)
        bot = S((Ps[0], -2.2))
        d2 = Arrow(Pp, bot, buff=0, color=TEAL, stroke_width=4 * k, tip_length=0.22 * k, max_tip_length_to_length_ratio=0.1)
        d2.set_stroke(width=4 * k)
        l2 = VGroup(X("0.9998", color=TEAL, size=28), note("to y = 0", size=19)).arrange(RIGHT, buff=0.12).scale(k)
        l2.move_to(S((Ps[0] - 1.3, -1.95)))
        sb.clear_updaters()
        self.at("9.52s")
        self.play(GrowArrow(d2), FadeIn(l2), FadeOut(sb), run_time=0.6)
        foot_s = P(PX + 0.00005, PY + 0.00005)
        d3 = Line(Pp, foot_s).set_stroke(TEAL, 4 * k)
        mid3 = (Ps + scr(foot_s)) / 2
        nn = np.array([1, -1, 0]) / math.sqrt(2)
        self.at("11.44s")
        self.play(Create(d3), run_time=0.6)
        l3 = lab(r"0.0001/\sqrt2", (5.3, 2.0), size=28)
        self.at("13.68s")
        self.play(FadeIn(l3), run_time=0.4)
        l3b = lab(r"\approx 0.0000707", (5.3, 1.55), size=28)
        self.at("15.16s")
        self.play(FadeIn(l3b), run_time=0.4)

        # s3: the ball of radius 0.00007, drawn true
        ball = Circle(radius=U * RB).set_stroke(BLUE, 3 * k).set_fill(BLUE, 0.2).move_to(Pp)
        bl = VGroup(note("radius", size=19, color=BLUE), X("0.00007", color=BLUE, size=28)).arrange(DOWN, buff=0.08).scale(k)
        bl.move_to(S((Ps[0] - 0.85, Ps[1] - 0.85)))
        self.at("17.64s")
        self.play(GrowFromCenter(ball), FadeIn(bl), run_time=0.8)
        # outer sides of the edge lines tint red (the third, y < 0, is far below the frame)
        cx, cy = c[0], c[1]
        hw, hh = 7.4 * k, 4.2 * k
        x0l = P(0, 0)[0]
        red1 = Polygon([cx - hw, cy - hh, 0], [x0l, cy - hh, 0], [x0l, cy + hh, 0], [cx - hw, cy + hh, 0])
        # x + y = 1 in scene coordinates: (X - O)/U sums to 1
        def on_slant(xs):
            return O[1] + U * (1 - (xs - O[0]) / U)
        red2 = Polygon([cx - hw, on_slant(cx - hw), 0], [cx + hw, on_slant(cx + hw), 0], [cx + hw, cy + hh, 0], [cx - hw, cy + hh, 0])
        reds = VGroup(red1, red2).set_stroke(width=0).set_fill(RED, 0.08)
        self.at("20.44s")
        self.play(FadeIn(reds), run_time=0.6)
        ab = answer_box(T("interior", size=26, color=INK), part="b", size=34)
        okb = check()
        g = VGroup(ab, okb).arrange(RIGHT, buff=0.2)
        g.move_to([-6.45 + g.width / 2, 0.7, 0])
        g.scale(k, about_point=ORIGIN, scale_stroke=True).shift(c).set_z_index(10)
        self.at("23.80s")
        self.play(FadeIn(g), run_time=0.5)

        # s4: banner; the disk pulses once
        bn = bn0.scale(k, about_point=ORIGIN, scale_stroke=True).shift(c).set_z_index(10)
        self.at("s4")
        self.play(FadeIn(bn), run_time=0.5)
        self.at("27.92s")
        self.play(ball.animate(rate_func=there_and_back).set_fill(BLUE, 0.45), run_time=0.6)
        self.finish()
