import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc
from f26 import C as C26, U as U26, RINGS

GO = np.array([0.85, -1.35, 0])    # graph origin
RU, FU = 0.74, 2.5                # scene units per unit of r and of f
RMAX, FMAX = 7.0, 1.15
DEL, EPS = 0.4, 0.1               # for example: eps = 0.1, delta = 4 eps
assert abs(DEL - 4 * EPS) < 1e-12
# the window leaves through its sides at r >= 2.4 (slope * delta < eps) and through its top at r = 1
assert (1 / 2.0 - 1 / 2.4) <= EPS and (1 / 2.4 - 1 / 2.8) <= EPS
assert (1 / 0.6 - 1) > EPS


def G(r, f):
    return GO + np.array([r * RU, f * FU, 0])


def window(r):
    f = 1 / r
    w = Rectangle(width=2 * DEL * RU, height=2 * EPS * FU).move_to(G(r, f)).set_stroke(INK, 2.5).set_fill(BLUE, 0.15)
    return w


class F27(Base):
    """S13.2 W: the bottom is at least 4. The device: a rigid delta-by-eps window slid along the graph."""

    def construct(self):
        # the state F26 ends in
        cd = qc.q10()
        cd.parts["idn"][2].set_color(AMBER)
        fill = Circle(radius=4.3 * U26).move_to(C26).set_stroke(width=0).set_fill(BLUE, 0.1)
        ax0 = VGroup(Line(C26 + 4.5 * U26 * LEFT, C26 + 4.5 * U26 * RIGHT), Line(C26 + 4.5 * U26 * DOWN, C26 + 4.5 * U26 * UP)).set_stroke(AXIS, 1.6)
        rings = VGroup(*[Circle(radius=r * U26).move_to(C26).set_stroke(AMBER, 2.2) for r, _ in RINGS])
        old = VGroup(fill, ax0, rings, Circle(radius=2 * U26).move_to(C26).set_stroke(width=0).set_fill(GRID, 0.9),
                     Circle(radius=2 * U26).move_to(C26).set_stroke(TEAL, 4))
        self.add(cd, old)

        # s1: strip; the difference written over one denominator
        st = qc.s10()
        fm = X(r"\Big|\tfrac{1}{\|X\|} - \tfrac{1}{\|Y\|}\Big| = ", r"\frac{\big|\,\|Y\| - \|X\|\,\big|}{", r"\|X\|", r"\,", r"\|Y\|", r"}",
               color=INK, size=38)
        fm.move_to([QX + 0.2 + fm.width / 2, 0.75, 0])
        self.play(FadeOut(cd), FadeOut(old), FadeIn(st), FadeIn(fm), run_time=0.3)
        g2 = VGroup(*[X(r"\ge 2", color=TEAL, size=24).next_to(fm[i], DOWN, buff=0.1) for i in (2, 4)])
        self.at("0.32s")
        self.play(FadeIn(g2, shift=0.1 * UP), run_time=0.4)
        br = Brace(VGroup(fm[2], fm[4], g2), DOWN, buff=0.06, color=TEAL)
        g4 = X(r"\ge 4", color=TEAL, size=30).next_to(br, DOWN, buff=0.06)
        self.at("3.76s")
        self.play(GrowFromCenter(br), FadeIn(g4), run_time=0.5)

        # s2: the top, by the reverse triangle inequality
        top = fm[1]
        self.at("4.80s")
        self.play(top.animate.set_color(AMBER), run_time=0.3)
        tl = X(r"\le \|X - Y\|", color=AMBER, size=30).next_to(top, UP, buff=0.18)
        self.at("6.20s")
        self.play(FadeIn(tl, shift=0.1 * DOWN), run_time=0.4)
        # the thumbnail of S10.1's swing (callback)
        o = tl.get_left() + np.array([-1.35, -0.25, 0])
        xv, yv = np.array([0.75, 0.22, 0]), np.array([0.28, 0.45, 0])
        th = VGroup(Line(o, o + xv).set_stroke(BLUE, 3), Line(o, o + yv).set_stroke(LILAC, 3),
                    Line(o + xv, o + yv).set_stroke(TEAL, 2))
        thb = SurroundingRectangle(th, buff=0.12, corner_radius=0.08).set_stroke(HAIR, 1.2)
        self.add(thb, th)
        nx, ny = np.linalg.norm(xv), np.linalg.norm(yv)
        ang = math.atan2(xv[1], xv[0]) - math.atan2(yv[1], yv[0])
        self.at("8.36s")
        self.play(self.dock.glow(3, run_time=0.9), FadeIn(thb), FadeIn(th), run_time=0.3)
        self.play(Rotate(th[1], ang, about_point=o), th[2].animate.set_stroke(opacity=0.3), run_time=0.6)

        # s3: the result, and the graph of 1/r
        res = X(r"|f(X) - f(Y)| \le \tfrac14\,\|X - Y\|", color=INK, size=34)
        res.move_to([QX + 0.2 + res.width / 2, -1.0, 0])
        axg = VGroup(Line(G(0, 0), G(RMAX + 0.25, 0)), Line(G(0, 0), G(0, FMAX + 0.08))).set_stroke(AXIS, 2)
        axl = VGroup(X("r", color=DIM, size=26).next_to(G(RMAX + 0.25, 0), UP, buff=0.06),
                     X(r"1/r", color=DIM, size=26).next_to(G(0, FMAX + 0.08), RIGHT, buff=0.08))
        good = ParametricFunction(lambda r: G(r, 1 / r), t_range=[2, RMAX]).set_stroke(AMBER, 3)
        bad = DashedVMobject(ParametricFunction(lambda r: G(r, 1 / r), t_range=[1 / FMAX, 2]).set_stroke(RED, 3), num_dashes=22)
        rim = DashedLine(G(2, 0), G(2, FMAX), dash_length=0.06).set_stroke(TEAL, 1.5)
        rl = X("2", color=TEAL, size=24).next_to(G(2, 0), DOWN, buff=0.06)
        exc = note("excluded", size=19, color=RED).move_to(G(1.3, 0.3))
        self.at("s3")
        self.play(FadeIn(res, shift=0.1 * RIGHT), FadeIn(VGroup(axg, axl, rim, rl)), Create(good), Create(bad), FadeIn(exc), run_time=0.9)
        ab = answer_box(X(r"\delta = 4\varepsilon", color=INK, size=36))
        ok = check()
        ga = VGroup(ab, ok).arrange(RIGHT, buff=0.2)
        ga.move_to([QX + 0.1 + ga.width / 2, -1.85, 0])
        self.at("14.04s")
        self.play(FadeIn(ga), run_time=0.5)

        # the rigid window: half-width delta = 0.4, half-height eps = 0.1 (for example)
        r0 = ValueTracker(6.0)
        win = always_redraw(lambda: window(r0.get_value()))
        fe = mixed("for example: ", "$\\varepsilon = 0.1$", ", ", "$\\delta = 0.4$", size=19, color=DIM, tex_size=26, slant=ITALIC)
        fe.move_to(G(4.6, 1.1))
        self.at("14.80s")
        self.play(FadeIn(win), FadeIn(fe), run_time=0.4)
        self.at("16.00s")
        self.play(r0.animate.set_value(2.4), run_time=1.0, rate_func=smooth)

        # s4: into the red part, where the graph leaves through the top
        self.at("s4")
        self.play(r0.animate.set_value(1.0), run_time=1.0, rate_func=smooth)
        win.clear_updaters()
        topx = Line(win.get_corner(UL), win.get_corner(UR)).set_stroke(RED, 5)
        cx = cross(s=0.24).next_to(win, RIGHT, buff=0.15)
        self.at("18.64s")
        self.play(ShowPassingFlash(topx.copy(), time_width=1.0), FadeIn(topx), FadeIn(cx), run_time=0.5)
        win.add_updater(lambda m: m.become(window(r0.get_value())))
        self.at("20.00s")
        self.play(r0.animate.set_value(2.4), FadeOut(topx), FadeOut(cx), run_time=0.9, rate_func=smooth)
        win.clear_updaters()

        # s5: banner; the red part dims; the window pulses
        bn = self.banner("Keep away from where a function gets steep, and one δ works everywhere.")
        self.at("s5")
        self.play(FadeIn(bn), run_time=0.5)
        self.at("22.84s")
        self.play(bad.animate.set_stroke(opacity=0.3), exc.animate.set_opacity(0.4), run_time=0.5)
        self.at("24.52s")
        self.play(win.animate(rate_func=there_and_back).set_stroke(TEAL, 5).set_fill(BLUE, 0.35), run_time=0.6)
        self.finish()
