import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

# the illustration map: image = F(X) + A (Y - X), with ||A|| = 1.6 < 2, so delta = eps/2 always lands inside eps
ANG = 25 * DEGREES
A = 1.6 * np.array([[math.cos(ANG), -math.sin(ANG), 0], [math.sin(ANG), math.cos(ANG), 0], [0, 0, 1]])
assert 1.6 * 0.5 < 1
rng = np.random.default_rng(4)
SAMPLES = [(0.9 * math.sqrt(rng.uniform(0.05, 1)), rng.uniform(0, TAU)) for _ in range(12)]
assert all(r < 1 for r, _ in SAMPLES)


class F16(Base):
    """S5.1 Close in, close out: the tolerance game. Showpiece: a ValueTracker driving an always_redraw family."""

    def construct(self):
        rd = X(r"X = (1.41421\ldots,\ 2.71828\ldots)", color=BLUE, size=44).move_to([-2.2, 1.9, 0])
        fe = note("for example").next_to(rd, DOWN, buff=0.15)
        self.at("1.28s")
        self.play(Write(rd), FadeIn(fe), run_time=0.9)
        rd2 = X(r"X \approx (1.41,\ 2.72)", color=BLUE, size=44).move_to(rd)
        self.at("3.04s")
        self.play(ReplacementTransform(rd, rd2), run_time=0.7)
        haze_in = VGroup(*[Ellipse(width=rd2.width + 0.6 + 0.35 * k, height=1.0 + 0.3 * k).set_stroke(width=0)
                           .set_fill(BLUE, 0.09).move_to(rd2) for k in range(3)])
        self.at("6.88s")
        self.play(FadeIn(haze_in), run_time=0.6)
        fo = X(r"F(X) \approx\ ?", color=AMBER, size=44).move_to([3.6, 1.9, 0])
        haze_out = VGroup(*[Ellipse(width=fo.width + 0.6 + 0.35 * k, height=1.0 + 0.3 * k).set_stroke(width=0)
                            .set_fill(AMBER, 0.09).move_to(fo) for k in range(3)])
        self.at("8.24s")
        self.play(FadeIn(fo), FadeIn(haze_out), run_time=0.6)

        # the board
        U = 2.2
        pin = plane((-1.6, 1.6), (-1.6, 1.6), unit=0.95, center=[-4.25, -0.35, 0], lines=True)
        pout = plane((-1.6, 1.6), (-1.6, 1.6), unit=0.95, center=[4.25, -0.35, 0], lines=True)
        cin, cout = pin.c2p(0, 0), pout.c2p(0, 0)
        M = Machine(n_in=2, n_out=2, label="F", w=1.4, h=1.3, label_size=40).move_to([0, -0.35, 0])
        Xd = dot(cin, color=BLUE, r=0.08)
        Fd = dot(cout, color=AMBER, r=0.08)
        Xl = X("X", color=BLUE, size=36).next_to(Xd, DL, buff=0.06)
        Fl = X("F(X)", color=AMBER, size=36).next_to(Fd, DR, buff=0.06)
        self.at("10.48s")
        self.play(FadeOut(VGroup(rd2, fe, haze_in, fo, haze_out)), FadeIn(pin), FadeIn(pout), FadeIn(M),
                  FadeIn(Xd), FadeIn(Fd), FadeIn(Xl), FadeIn(Fl), run_time=0.8)

        # s1-s2: the tolerance pair (debut)
        e0 = 0.5
        E = eps_disc(cout, e0 * U)
        el = X(r"\varepsilon", color=AMBER, size=36)
        eline = Line(cout, cout + e0 * U * RIGHT).set_stroke(AMBER, 2)
        el.next_to(eline, UP, buff=0.05)
        self.at("12.08s")
        self.play(GrowFromCenter(E), Create(eline), FadeIn(el), run_time=0.7)
        D = delta_disc(cin, e0 / 2 * U)
        dlab = X(r"\delta", color=BLUE, size=36)
        dline = Line(cin, cin + e0 / 2 * U * RIGHT).set_stroke(BLUE, 2)
        dlab.next_to(dline, UP, buff=0.05)
        self.at("15.72s")
        self.play(GrowFromCenter(D), Create(dline), FadeIn(dlab), run_time=0.7)

        # s3: twelve samples carried across through the Machine
        def ins(eps):
            d = eps / 2 * U
            return [cin + d * r * np.array([math.cos(a), math.sin(a), 0]) for r, a in SAMPLES]

        def outs(eps):
            return [cout + A @ (q - cin) for q in ins(eps)]
        sin_ = VGroup(*[Dot(q, radius=0.05, color=BLUE) for q in ins(e0)])
        sout = VGroup(*[Dot(q, radius=0.05, color=AMBER) for q in outs(e0)])
        self.at("18.16s")
        self.play(LaggedStart(*[FadeIn(d, scale=0.5) for d in sin_], lag_ratio=0.05), run_time=0.6)
        self.play(LaggedStart(*[TransformFromCopy(a, b, path_arc=-0.6) for a, b in zip(sin_, sout)], lag_ratio=0.08),
                  run_time=self.fit(1.6, "20.40s"))
        ck = check().move_to(cout + np.array([1.25, 1.25, 0]))
        self.at("20.40s")
        self.play(Create(ck), run_time=0.3)

        # s4: the showpiece. eps becomes a tracker; everything is rebuilt from it each frame.
        eps = ValueTracker(e0)
        self.remove(E, D, eline, el, dline, dlab, sin_, sout)
        E2 = always_redraw(lambda: eps_disc(cout, eps.get_value() * U))
        D2 = always_redraw(lambda: delta_disc(cin, eps.get_value() / 2 * U))
        S_in = always_redraw(lambda: VGroup(*[Dot(q, radius=0.05, color=BLUE) for q in ins(eps.get_value())]))
        S_out = always_redraw(lambda: VGroup(*[Dot(q, radius=0.05, color=AMBER) for q in outs(eps.get_value())]))
        self.add(E2, D2, S_in, S_out, Xd, Fd)

        def readout(tex, fn, color, y):
            def build():
                g = VGroup(X(tex, color=color, size=38), DecimalNumber(fn(), num_decimal_places=2, font_size=38, color=color))
                g.arrange(RIGHT, buff=0.15).move_to([0, y, 0])
                return g
            return always_redraw(build)
        re = readout(r"\varepsilon =", lambda: eps.get_value(), AMBER, 2.35)
        rdl = readout(r"\delta =", lambda: eps.get_value() / 2, BLUE, 1.7)
        il = note("illustration: here δ = ε/2").move_to([0, 1.15, 0])
        self.play(FadeIn(re), FadeIn(rdl), FadeIn(il), FadeOut(ck), run_time=self.fit(0.6, "24.32s"))
        self.at("24.32s")
        self.play(eps.animate.set_value(0.05), run_time=2.2, rate_func=smooth)
        df = X(r"\|X - Y\| < \delta \Rightarrow \|F(X) - F(Y)\| < \varepsilon", color=INK, size=42).move_to([-0.9, -2.85, 0])
        dt = T("continuous at X", size=26, color=GREEN).next_to(df, RIGHT, buff=0.35)
        self.at("27.36s")
        self.play(Write(df), FadeIn(dt), run_time=1.0)

        # one variable: two sides; then every direction at once
        o1 = cin + np.array([0, 2.55, 0])
        nl = Line(o1 + 1.5 * LEFT, o1 + 1.5 * RIGHT).set_stroke(AXIS, 2.5)
        x1 = dot(o1, color=BLUE, r=0.07)
        iv = Line(o1 + 0.55 * LEFT, o1 + 0.55 * RIGHT).set_stroke(BLUE, 6, opacity=0.6)
        ol = T("one variable: two sides", size=24, color=DIM).next_to(nl, DOWN, buff=0.15)
        self.at("31.12s")
        self.play(FadeIn(VGroup(nl, iv, x1, ol)), eps.animate.set_value(0.4), run_time=1.0)
        r = 0.2 * U
        spokes = VGroup(*[Line(cin, cin + r * np.array([math.cos(TAU * k / 16), math.sin(TAU * k / 16), 0]))
                          .set_stroke(TEAL, 3) for k in range(16)])
        sl = T("distance looks in every direction", size=24, color=TEAL).move_to(cin + np.array([0, -1.85, 0]))
        self.at("36.24s")
        self.play(FadeIn(spokes, rate_func=there_and_back_with_pause), FadeIn(sl), run_time=1.0)
        self.finish()
