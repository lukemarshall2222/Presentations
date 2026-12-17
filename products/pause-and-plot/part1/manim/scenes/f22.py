import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from f20 import question, on_circle, ANG9, NAMES
from f21 import C9, R9, STRIP9, labels_for

TH0 = 20
for th in (0.3, 1.1, 2.0):
    assert abs(sum(math.sin(th + 2 * k * PI / 3) for k in range(3))) < 1e-14
assert abs(sum(math.cos(0.3 + 2 * k * PI / 5) for k in range(1, 6))) < 1e-14


class F22(Base):
    """S10.3 W: (b) and (c). Showpiece: a ValueTracker driving an always_redraw family: theta sweeps a full turn
    under three sine bars whose sum never leaves 0.00; then the turn (callback) for n points."""

    def construct(self):
        c, r = C9, R9
        circ = Circle(radius=r).move_to(c).set_stroke(PAPER, 2.5)
        axis = Line(c + (r + 0.3) * LEFT, c + (r + 0.3) * RIGHT).set_stroke(AXIS, 2)
        # state at the end of F21: the turned points
        dots = VGroup(*[Dot(on_circle(c, r, a + 120), radius=0.1, color=BLUE) for a in ANG9])
        labs = VGroup(*labels_for(dots, c, r))
        cen = Dot(c, radius=0.126, color=GREEN)
        sb, st = strip_box(), strip_text(STRIP9)
        dk = dock("A")
        RX = 0.35
        box_a = answer(X("U + V + W = 0", size=44, color=INK), label="(a)").move_to([0.6, -1.3, 0], aligned_edge=LEFT)
        self.add(sb, st, dk, circ, dots, labs, cen, box_a)
        self.play(glow(dk, "vectors"), FadeOut(VGroup(dots[1], dots[2], labs[1], labs[2])), FadeIn(axis),
                  cen.animate.scale(1 / 1.8).set_color(INK), box_a.animate.scale(0.7).move_to([RX, -2.3, 0], aligned_edge=LEFT),
                  run_time=0.5)

        def P(deg):
            return on_circle(c, r, deg)
        U, Ul = dots[0], labs[0]
        Ul.add_updater(lambda m: m.move_to(c + (r + 0.38) * normalize(U.get_center() - c)))
        th_arc = Arc(radius=0.6, start_angle=0, angle=math.radians(TH0), arc_center=c).set_stroke(TEAL, 4)
        th_l = X(r"\theta", size=30, color=TEAL).move_to(c + 0.85 * np.array([math.cos(math.radians(10)), math.sin(math.radians(10)), 0]))
        fe = note("for example θ = 20°", size=20).move_to(c + (r + 0.8) * DOWN)
        self.at("2.40s")
        self.play(MoveAlongPath(U, Arc(radius=r, start_angle=math.radians(150), angle=math.radians(TH0 + 360 - 150), arc_center=c)),
                  run_time=0.9)
        self.play(Create(th_arc), FadeIn(th_l), FadeIn(fe), run_time=0.4)
        Ul.clear_updaters()
        fU = X(r"U = (\cos\theta,\ \sin\theta)", size=38, color=INK).move_to([RX, 1.45, 0], aligned_edge=LEFT)
        self.at("4.32s")
        self.play(Write(fU), run_time=0.7)

        # s1: V and W a third and two thirds of a turn further round
        Vd = Dot(P(TH0 + 120), radius=0.1, color=BLUE); Wd = Dot(P(TH0 + 240), radius=0.1, color=BLUE)
        Vl = X("V", size=36, color=BLUE).move_to(c + (r + 0.38) * normalize(Vd.get_center() - c))
        Wl = X("W", size=36, color=BLUE).move_to(c + (r + 0.38) * normalize(Wd.get_center() - c))
        av = X(r"\theta + \tfrac{2\pi}{3}", size=26, color=TEAL).next_to(Vl, UP, buff=0.05)
        aw = X(r"\theta + \tfrac{4\pi}{3}", size=26, color=TEAL).next_to(Wl, LEFT, buff=0.1)
        self.at("8.00s")
        self.play(FadeIn(Vd, scale=2), FadeIn(Vl), FadeIn(av), run_time=0.4)
        self.at("8.64s")
        self.play(FadeIn(Wd, scale=2), FadeIn(Wl), FadeIn(aw), run_time=0.4)

        # s2: the tracker
        th = ValueTracker(TH0)
        self.remove(U, Vd, Wd, Ul, Vl, Wl)
        BX = [-1.15, -0.65, -0.15]

        def pts():
            return [P(th.get_value() + 120 * k) for k in range(3)]

        def mk_dots():
            return VGroup(*[Dot(p, radius=0.1, color=BLUE) for p in pts()])

        def mk_labs():
            return VGroup(*[X(n, size=36, color=BLUE).move_to(c + (r + 0.38) * normalize(p - c)) for n, p in zip(NAMES, pts())])

        def mk_bars():
            g = VGroup()
            for k, p in enumerate(pts()):
                h = p[1] - c[1]
                bar = Rectangle(width=0.3, height=max(abs(h), 1e-3)).set_stroke(width=0)
                bar.set_fill(BLUE if h >= 0 else RED, 0.9).move_to([BX[k], c[1] + h / 2, 0])
                g.add(bar)
            return g

        def mk_leads():
            return VGroup(*[DashedLine(p, [BX[k], p[1], 0], dash_length=0.07).set_stroke(SLATE, 1.5, opacity=0.8)
                            for k, p in enumerate(pts())])
        D = always_redraw(mk_dots); L = always_redraw(mk_labs)
        self.add(D, L)
        self.remove(av, aw)
        base = Line([BX[0] - 0.3, c[1], 0], [BX[2] + 0.3, c[1], 0]).set_stroke(AXIS, 2)
        bars = always_redraw(mk_bars); leads = always_redraw(mk_leads)

        def mk_read():
            v = sum(p[1] - c[1] for p in pts()) / r
            v = 0.0 if abs(v) < 0.005 else v
            g = VGroup(T("sum =", size=22, color=INK), DecimalNumber(v, num_decimal_places=2, font_size=30, color=TEAL))
            return g.arrange(RIGHT, buff=0.12).move_to([BX[1], c[1] - r - 0.45, 0])
        read = always_redraw(mk_read)
        self.at("11.20s")
        self.play(Create(base), FadeIn(bars), FadeIn(leads), FadeIn(read), FadeOut(VGroup(av, aw)), run_time=0.6)
        arc_u = always_redraw(lambda: Arc(radius=0.6, start_angle=0, angle=math.radians(th.get_value() % 360 if th.get_value() % 360 > 1 else 0.01),
                                          arc_center=c).set_stroke(TEAL, 4))
        self.remove(th_arc); self.add(arc_u)
        self.at("13.12s")
        self.play(th.animate.set_value(TH0 + 360), run_time=1.6, rate_func=linear)
        for m in (D, L, bars, leads, read, arc_u):
            m.clear_updaters()
        bb = answer(X(r"\sin\theta + \sin(\theta + \tfrac{2\pi}{3}) + \sin(\theta + \tfrac{4\pi}{3}) = 0", size=32, color=INK),
                    label="(b)").move_to([RX, 0.55, 0], aligned_edge=LEFT)
        self.at("14.80s")
        self.play(FadeIn(bb, scale=0.95), run_time=0.5)

        # s3: n points, here 5; the turn of 2 pi / n shuffles them
        self.at("16.00s")
        self.play(FadeOut(VGroup(bars, leads, read, base, D, L, fe)), fU.animate.set_opacity(0.4), run_time=0.5)
        n = 5
        five = VGroup(*[Dot(P(TH0 + 360 * k / n), radius=0.1, color=BLUE) for k in range(1, n + 1)])
        fen = note("for example n = 5", size=20).move_to(c + (r + 0.8) * DOWN)
        self.at("16.84s")
        self.play(LaggedStart(*[FadeIn(d, scale=2) for d in five], lag_ratio=0.15), FadeIn(fen), run_time=0.7)
        ghosts = VGroup(*[Circle(radius=0.17).move_to(d.get_center()).set_stroke(SLATE, 2, opacity=0.8) for d in five])
        a72 = Arc(radius=r + 0.3, start_angle=math.radians(TH0), angle=2 * PI / n, arc_center=c).set_stroke(AMBER, 4)
        a72l = X(r"\tfrac{2\pi}{n}", size=30, color=AMBER).move_to(c + (r + 0.65) * np.array([math.cos(math.radians(TH0 + 36)),
                                                                                              math.sin(math.radians(TH0 + 36)), 0]))
        self.at("19.80s")
        self.play(Create(a72), FadeIn(a72l), FadeIn(ghosts), run_time=0.6)
        self.at("21.44s")
        self.play(Rotate(five, 2 * PI / n, about_point=c), run_time=1.0)
        sm = X(r"\sum_{k=1}^{n}", r"\big(\cos(\theta + \tfrac{2k\pi}{n})", r",\ \sin(\theta + \tfrac{2k\pi}{n})\big)", "= 0",
               size=34, color=INK).move_to([RX, -0.55, 0], aligned_edge=LEFT)
        self.at("23.04s")
        self.play(Write(sm), run_time=0.8)

        # s4: first entries: the cosine sum
        self.at("24.48s")
        self.play(sm[1].animate.set_color(TEAL), run_time=0.4)
        cb = answer(X(r"\cos(\theta + \tfrac{2\pi}{n}) + \dots + \cos(\theta + \tfrac{2n\pi}{n}) = 0", size=32, color=INK),
                    label="(c)").move_to([RX, -1.55, 0], aligned_edge=LEFT)
        self.at("25.52s")
        self.play(FadeIn(cb, scale=0.95), FadeOut(box_a), run_time=0.5)
        nn = mixed("$n \\geq 2$", ", so a turn of ", "$2\\pi/n$", " is not a full turn", size=20, color=DIM, slant=ITALIC)
        nn.next_to(cb, DOWN, buff=0.15).align_to(cb, LEFT)
        self.at("27.76s")
        self.play(FadeIn(nn), run_time=0.4)
        bn = banner("Symmetry did the trigonometry: a sum that a turn can't change must be zero.")
        self.at("s5")
        self.play(rise(bn), run_time=0.6)
        self.finish()
