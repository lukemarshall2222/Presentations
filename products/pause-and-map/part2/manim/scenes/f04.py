import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc
from f03 import A3, cos_axes, slope_angle, bowtie


class F04(Base):
    """S2.2 W: (a) and (b), a slope bound. The bow tie as a gauge: a band in, an interval out (eps/2), and back (3 delta)."""

    def construct(self):
        cd = qc.q1()
        ax = cos_axes()
        gr = ax.plot(lambda x: math.cos(2 * x), x_range=[0, 3.2], color=AMBER, stroke_width=4)
        gl = X(r"\cos 2x", color=AMBER, size=30).move_to(ax.c2p(1.95, 1.25))
        cl = note("c = 2").next_to(gl, DOWN, buff=0.08)
        fa = math.cos(2 * A3)
        P = ax.c2p(A3, fa)
        th2, th3 = slope_angle(ax, 2), slope_angle(ax, 3)
        bt = bowtie(P, th2)
        pd = dot(P, AMBER, 0.07)
        self.add(cd, ax, gr, gl, cl, bt, pd)

        # s1: the card shrinks to the strip; the slope fact
        st = qc.s1()
        self.play(ReplacementTransform(cd, st), run_time=0.5)
        f = X(r"|\cos cx - \cos ca|", r"\;\le\; c\,", r"|x - a|", size=40, color=INK).move_to([-3.4, 1.0, 0])
        self.at("1.92s")
        self.play(Write(f), run_time=self.fit(1.0, "2.40s"))
        self.at("2.40s")
        self.play(f[0].animate.set_color(AMBER), run_time=0.4)
        self.at("5.84s")
        self.play(f[2].animate.set_color(BLUE), run_time=0.4)

        # s2: (a) an eps band in, an interval of half-width eps/2 out
        eps = 0.5
        y0, y1 = ax.c2p(0, fa - eps)[1], ax.c2p(0, fa + eps)[1]
        xa = ax.c2p(0, 0)[0]
        seg = Line([xa, y0, 0], [xa, y1, 0]).set_stroke(AMBER, 8)
        el = X(r"\varepsilon", color=AMBER, size=30).next_to(seg, LEFT, buff=0.12).shift(0.3 * UP)
        self.at("7.60s")
        self.play(GrowFromCenter(seg), FadeIn(el), run_time=0.4)
        xl, xr = A3 - eps / 2, A3 + eps / 2
        e_top = Line([xa, y1, 0], ax.c2p(xr, fa + eps)).set_stroke(AMBER, 2)
        e_bot = Line([xa, y0, 0], ax.c2p(xr, fa - eps)).set_stroke(AMBER, 2)
        fill = Polygon([xa, y0, 0], ax.c2p(xr, fa - eps), ax.c2p(xr, fa + eps), [xa, y1, 0]).set_stroke(width=0).set_fill(AMBER, 0.1)
        cr = VGroup(*[dot(ax.c2p(x, fa + s * eps), INK, 0.055) for x in (xl, xr) for s in (-1, 1)])
        # the slope-2 lines meet the band at a +- eps/2 (checked)
        assert abs(2 * (xr - A3) - eps) < 1e-12
        drops = VGroup(DashedLine(ax.c2p(xl, fa - eps), ax.c2p(xl, 0), dash_length=0.07),
                       DashedLine(ax.c2p(xr, fa - eps), ax.c2p(xr, 0), dash_length=0.07)).set_stroke(DIM, 2)
        iv = Line(ax.c2p(xl, 0), ax.c2p(xr, 0)).set_stroke(BLUE, 8)
        il = X(r"\varepsilon/2", color=BLUE, size=28).next_to(ax.c2p(xr, 0), UR, buff=0.08)
        al = X("a", color=BLUE, size=28).next_to(ax.c2p(A3, 0), UP, buff=0.12)
        self.at("8.24s")
        self.play(Create(e_top), Create(e_bot), FadeIn(fill), run_time=0.4)
        self.play(FadeIn(cr), Create(drops), GrowFromCenter(iv), FadeIn(il), FadeIn(al), run_time=0.5)
        ba = answer_box(r"|x - a| < \varepsilon/2", part="a").move_to([-4.6, -0.3, 0])
        self.at("9.36s")
        self.play(FadeIn(ba, scale=1.1), run_time=0.5)

        # s3: (b) relabel to cos 3y, steeper lines; an interval delta in, a band 3 delta out
        gr3 = ax.plot(lambda x: math.cos(3 * x), x_range=[0, 3.2], color=AMBER, stroke_width=4)
        gl3 = X(r"\cos 3y", color=AMBER, size=30).move_to(gl)
        cl3 = note("c = 3").move_to(cl)
        bl = X("b", color=BLUE, size=28).move_to(al)
        bt3 = bowtie(P, th3)
        self.at("10.56s")
        self.play(FadeOut(VGroup(seg, el, e_top, e_bot, fill, cr, drops, iv, il)),
                  Transform(gr, gr3), Transform(gl, gl3), Transform(cl, cl3), Transform(al, bl),
                  Transform(bt, bt3), run_time=0.5)
        d = 0.2
        ivb = Line(ax.c2p(A3 - d, 0), ax.c2p(A3 + d, 0)).set_stroke(BLUE, 8)
        dl = X(r"\delta", color=BLUE, size=28).next_to(ax.c2p(A3 + d, 0), UP, buff=0.12).shift(0.3 * RIGHT)
        ups = VGroup(DashedLine(ax.c2p(A3 - d, 0), ax.c2p(A3 - d, fa - 3 * d), dash_length=0.07),
                     DashedLine(ax.c2p(A3 + d, 0), ax.c2p(A3 + d, fa - 3 * d), dash_length=0.07)).set_stroke(DIM, 2)
        acr = VGroup(Line(ax.c2p(A3 - d, fa + 3 * d), [xa, ax.c2p(0, fa + 3 * d)[1], 0]),
                     Line(ax.c2p(A3 + d, fa - 3 * d), [xa, ax.c2p(0, fa - 3 * d)[1], 0])).set_stroke(AMBER, 2)
        segb = Line(ax.c2p(0, fa - 3 * d), ax.c2p(0, fa + 3 * d)).set_stroke(AMBER, 8)
        sl = X(r"3\delta", color=AMBER, size=28).next_to(segb, LEFT, buff=0.12).shift(0.3 * UP)
        self.at("11.52s")
        self.play(GrowFromCenter(ivb), FadeIn(dl), run_time=0.3)
        self.play(Create(ups), run_time=0.3)
        self.play(Create(acr), GrowFromCenter(segb), FadeIn(sl), run_time=0.3)
        bb = answer_box(r"3\delta", part="b").next_to(ba, DOWN, buff=0.35).align_to(ba, LEFT)
        self.at("12.48s")
        self.play(FadeIn(bb, scale=1.1), run_time=0.5)
        self.finish()
