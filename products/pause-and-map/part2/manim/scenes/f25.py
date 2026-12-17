import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc
from f24 import f24_end, stripes_at, brackets_at, DIR

EPS = 0.5                         # for example: g(x, y) = xy, eps = 1/2
PU = 0.93                         # plot unit
PO = np.array([1.05, -1.42, 0])   # plot origin
PMAX = 3.7


def delta(t):
    """The largest disk round (t, t) inside the band |xy - t^2| < eps (both nearest points lie on the diagonal for t >= 1)."""
    up = math.sqrt(2) * (math.sqrt(t * t + EPS) - t)
    lo = math.sqrt(2) * (t - math.sqrt(t * t - EPS))
    return min(up, lo)


assert abs(delta(1) - 0.3178) < 1e-4 and abs(delta(3) - 0.1163) < 1e-4
assert round(delta(1), 2) == 0.32 and round(delta(3), 2) == 0.12


def Pp(x, y):
    return PO + PU * np.array([x, y, 0])


class F25(Base):
    """S12.3 W: (b), add and subtract. Showpiece: ValueTracker -- the band pinches and the delta disk shrinks as t runs from 1 to 3."""

    def construct(self):
        st = qc.s9()
        old = f24_end()
        self.add(st, old)
        self.play(FadeOut(old), run_time=0.5)

        # s1: add and subtract X.V
        x0 = QX + 0.2
        L1 = X(r"X\cdot Y", r"- U\cdot V", color=INK, size=32)
        L1.move_to([x0 + L1.width / 2, 1.88, 0])
        self.at("s1")
        self.play(FadeIn(L1, shift=0.1 * RIGHT), run_time=0.5)
        L1b = X(r"X\cdot Y", r"- X\cdot V + X\cdot V", r"- U\cdot V", color=INK, size=32)
        L1b[1].set_color(AMBER)
        L1b.move_to([x0 + L1b.width / 2, 1.88, 0])
        self.at("3.12s")
        self.play(ReplacementTransform(L1[0], L1b[0]), ReplacementTransform(L1[1], L1b[2]), FadeIn(L1b[1], shift=0.3 * DOWN), run_time=0.5)
        L2 = X(r"= X\cdot(", r"Y - V", r") + (", r"X - U", r")\cdot V", color=INK, size=32)
        L2.move_to([x0 + 0.3 + L2.width / 2, 1.24, 0])
        self.play(TransformFromCopy(L1b, L2), run_time=0.7)
        ul = VGroup(*[Underline(L2[i], buff=0.05).set_stroke(BLUE, 3) for i in (1, 3)])
        self.at("6.64s")
        self.play(*[Create(u) for u in ul], L2[1].animate.set_color(BLUE), L2[3].animate.set_color(BLUE), run_time=0.5)
        L3 = X(r"\le \|X\|\,\|Y - V\| + \|X - U\|\,\|V\|", color=INK, size=32)
        L3.move_to([x0 + 0.3 + L3.width / 2, 0.6, 0])
        self.at("8.80s")
        self.play(FadeIn(L3, shift=0.1 * RIGHT), run_time=0.5)

        # s2: near (U, V)
        L4 = X(r"< \|X\|\,\delta + \delta\,\|V\|", color=INK, size=32)
        L4.move_to([x0 + 0.3 + L4.width / 2, -0.04, 0])
        nr = mixed("within ", "$\\delta$", " of ", "$(U, V)$", size=19, color=DIM, tex_size=26, slant=ITALIC).next_to(L4, RIGHT, buff=0.3)
        self.at("s2")
        self.play(FadeIn(L4, shift=0.1 * RIGHT), FadeIn(nr), run_time=0.5)
        L5 = X(r"\le (\|U\| + \delta)\,\delta + \delta\,\|V\|", color=INK, size=32)
        L5.move_to([x0 + 0.3 + L5.width / 2, -0.68, 0])
        why = mixed("since ", "$\\|X\\| \\le \\|U\\| + \\delta$", size=19, color=DIM, tex_size=26, slant=ITALIC)
        why.next_to(L5, DOWN, buff=0.1).align_to(L5, LEFT).shift(0.3 * RIGHT)
        self.at("13.44s")
        self.play(FadeIn(L5, shift=0.1 * RIGHT), FadeIn(why), run_time=0.5)
        to0 = X(r"\to 0", color=GREEN, size=32).next_to(L5, RIGHT, buff=0.2)
        ok = check(s=0.28).next_to(to0, RIGHT, buff=0.15)
        self.at("18.48s")
        self.play(FadeIn(to0, shift=0.1 * RIGHT), FadeIn(ok), run_time=0.5)

        # s3: the answer
        ab = answer_box(mixed("continuous at every ", "$(U, V)$", size=25, tex_size=34, color=INK), part="b", size=34)
        ab.move_to([QX + 0.05 + ab.width / 2, -1.62, 0])
        self.at("21.48s")
        self.play(FadeIn(ab), run_time=0.5)

        # s4: ValueTracker -- the band |xy - t^2| < eps round (t, t), and the largest delta disk inside it
        t = ValueTracker(1.0)
        axs = VGroup(Line(Pp(0, 0), Pp(PMAX, 0)), Line(Pp(0, 0), Pp(0, PMAX))).set_stroke(AXIS, 2)
        axl = VGroup(X("x", color=DIM, size=26).next_to(Pp(PMAX, 0), UP, buff=0.08).shift(0.35 * LEFT),
                     X("y", color=DIM, size=26).next_to(Pp(0, PMAX), RIGHT, buff=0.1))
        diag = DashedLine(Pp(0, 0), Pp(PMAX, PMAX), dash_length=0.08).set_stroke(HAIR, 1.5)

        def curve(c, x0_=None):
            xa = max(c / PMAX, 0.02)
            xs = np.linspace(xa, PMAX, 80)
            return [Pp(x, min(c / x, PMAX)) for x in xs]

        def band():
            tt = t.get_value()
            up, lo = curve(tt * tt + EPS), curve(tt * tt - EPS)
            poly = Polygon(*lo, *reversed(up)).set_stroke(width=0).set_fill(AMBER, 0.22)
            e1 = VMobject().set_points_smoothly(up).set_stroke(AMBER, 2.5)
            e2 = VMobject().set_points_smoothly(lo).set_stroke(AMBER, 2.5)
            return VGroup(poly, e1, e2)

        def disk():
            tt = t.get_value()
            c = Pp(tt, tt)
            return VGroup(Circle(radius=delta(tt) * PU).move_to(c).set_stroke(BLUE, 2.5).set_fill(BLUE, 0.35),
                          Dot(c, radius=0.045, color=INK))

        bd = always_redraw(band)
        dk = always_redraw(disk)
        tl = always_redraw(lambda: X("(t, t)", color=INK, size=24).next_to(Pp(t.get_value(), t.get_value()), DR, buff=0.12))

        def readout():
            g = VGroup(X(r"\delta \approx", color=INK, size=32), N(f"{delta(t.get_value()):.2f}", size=26, color=INK))
            return g.arrange(RIGHT, buff=0.15).move_to([5.55, 1.0, 0])
        ro = always_redraw(readout)
        tr = always_redraw(lambda: VGroup(X("t =", color=DIM, size=28), N(f"{t.get_value():.2f}", size=22, color=DIM)).arrange(RIGHT, buff=0.12).move_to([5.55, 0.55, 0]))
        fe = VGroup(note("for example:", size=19),
                    mixed("$g(x, y) = xy$", ", ", "$\\varepsilon = \\tfrac12$", size=19, color=DIM, tex_size=26, slant=ITALIC),
                    mixed("band ", "$|xy - t^2| < \\varepsilon$", size=19, color=AMBER, tex_size=26, slant=ITALIC)).arrange(DOWN, buff=0.06, aligned_edge=LEFT)
        fe.move_to([5.4, 1.82, 0]).align_to([4.62, 0, 0], LEFT)
        self.at("s4")
        self.play(FadeIn(VGroup(axs, axl, diag, fe)), FadeIn(bd), FadeIn(dk), FadeIn(tl), FadeIn(ro), FadeIn(tr), run_time=0.6)
        self.at("24.88s")
        self.play(t.animate.set_value(3.0), run_time=1.6, rate_func=smooth)
        for m in (bd, dk, tl, ro, tr):
            m.clear_updaters()

        # s5: banner; the even stripes come back beside the pinched band
        bn = self.banner("A fixed C gives one δ everywhere; with two moving vectors, δ depends on the point.")
        tu, th = 0.33, 2.0
        tc = np.array([5.8, -0.5, 0])
        thumb = VGroup(Square(side_length=2 * th * tu).move_to(tc).set_stroke(HAIR, 1.2),
                       stripes_at(tc, tu, th, width=1.5))
        tbr = brackets_at(tc, tu, 1.2 * DIR, label=False).set_stroke(SLATE, 1.5)
        tcap = mixed("fixed ", "$C$", ": even stripes", size=19, color=DIM, tex_size=26, slant=ITALIC).next_to(thumb, DOWN, buff=0.08)
        tcap.shift((6.55 - tcap.get_right()[0]) * RIGHT)
        self.at("s5")                     # the banner on "A", the thumbnail on "fixed" (26.88 s)
        self.play(FadeIn(bn, run_time=0.5),
                  Succession(Wait(26.88 - self.key_time("s5")), FadeIn(VGroup(thumb, tbr, tcap), shift=0.2 * LEFT, run_time=0.5)),
                  run_time=26.88 - self.key_time("s5") + 0.5)
        self.at("28.80s")
        self.play(tbr.animate.set_stroke(TEAL, 2.5), run_time=0.4)
        self.at("31.76s")
        self.play(ro.animate.set_color(AMBER).scale(1.12), run_time=0.5)
        self.finish()
