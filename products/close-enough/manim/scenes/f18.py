import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

K = 14
R0, Q, W = 1.6, 0.82, 0.9
dist = [R0 * Q ** k for k in range(1, K + 1)]
# first index inside the circles used below
first = lambda r: next(k for k in range(1, K + 1) if dist[k - 1] < r)
assert first(0.9) == 3 and first(0.45) == 7 and first(0.5) == 6
ANG = -40 * DEGREES
A = 1.3 * np.array([[math.cos(ANG), -math.sin(ANG), 0], [math.sin(ANG), math.cos(ANG), 0], [0, 0, 1]])
assert 1.3 * 0.5 < 0.7


class F18(Base):
    """S5.3 Sequences follow along: two spirals, linked point by point through the Machine."""

    def construct(self):
        pin = plane((-2, 2), (-2, 2), unit=0.9, center=[-4.2, -0.5, 0])
        pout = plane((-2, 2), (-2, 2), unit=0.9, center=[4.2, -0.5, 0])
        cin, cout = pin.c2p(0, 0), pout.c2p(0, 0)
        Xd = dot(cin, color=BLUE, r=0.08)
        Xl = X("X", color=BLUE, size=36).next_to(Xd, DOWN + 0.3 * LEFT, buff=0.08)
        self.at("0.40s")
        self.play(FadeIn(pin), FadeIn(Xd), FadeIn(Xl), run_time=0.4)
        pts = [cin + d * np.array([math.cos(W * k), math.sin(W * k), 0]) for k, d in zip(range(1, K + 1), dist)]
        seq = VGroup(*[Dot(q, radius=0.075 * (0.93 ** k) + 0.02, color=BLUE) for k, q in enumerate(pts)])
        path = DashedVMobject(VMobject().set_points_smoothly(pts), num_dashes=40).set_stroke(BLUE, 1.5, opacity=0.4)
        labs = VGroup(X("X_1", color=BLUE, size=28).next_to(pts[0], UR, buff=0.04),
                      X("X_2", color=BLUE, size=28).next_to(pts[1], UP, buff=0.06))
        self.at("0.80s")
        self.play(LaggedStart(*[FadeIn(s, scale=0.5) for s in seq], lag_ratio=0.12), Create(path), FadeIn(labs),
                  run_time=self.fit(2.2, "s1"))

        # s1: converges
        cv = X(r"X_k \to X", color=INK, size=42).move_to([-4.2, 2.55, 0])
        self.at("3.80s")
        self.play(Write(cv), run_time=0.6)
        circ = DashedVMobject(Circle(radius=0.9).move_to(cin), num_dashes=30).set_stroke(TEAL, 3)
        el = X(r"\varepsilon", color=TEAL, size=32).next_to(circ, LEFT, buff=0.05)
        self.at("6.12s")
        self.play(Create(circ), FadeIn(el), run_time=0.6)
        N1 = first(0.9)
        nl = X("N", color=AMBER, size=30).next_to(pts[N1 - 1], RIGHT, buff=0.06)
        self.at("7.88s")
        self.play(*[seq[k].animate.set_color(AMBER) for k in range(N1 - 1, K)], FadeIn(nl), run_time=0.6)
        N2 = first(0.45)
        circ2 = DashedVMobject(Circle(radius=0.45).move_to(cin), num_dashes=20).set_stroke(TEAL, 3)
        nl2 = X("N", color=AMBER, size=30).next_to(pts[N2 - 1], DOWN, buff=0.05)
        self.at("9.44s")
        self.play(ReplacementTransform(circ, circ2), el.animate.next_to(circ2, LEFT, buff=0.05),
                  *[seq[k].animate.set_color(BLUE) for k in range(N1 - 1, N2 - 1)], ReplacementTransform(nl, nl2),
                  run_time=0.7)

        # s2: through the Machine
        M = Machine(n_in=2, n_out=2, label="F", w=1.4, h=1.3, label_size=40).move_to([0, -0.5, 0])
        Fd = dot(cout, color=AMBER, r=0.08)
        Fl = X("F(X)", color=AMBER, size=34).next_to(Fd, DOWN + 0.3 * RIGHT, buff=0.08)
        self.at("10.88s")
        self.play(FadeIn(M), FadeIn(pout), FadeIn(Fd), FadeIn(Fl), FadeOut(circ2), FadeOut(el), FadeOut(nl2),
                  *[s.animate.set_color(BLUE) for s in seq], run_time=0.7)
        res = X(r"X_k \to X\ \Rightarrow\ F(X_k) \to F(X)", color=INK, size=42).move_to([0, 2.55, 0])
        self.at("12.16s")
        self.play(ReplacementTransform(cv, res), run_time=0.8)

        # s3: the images spiral in too
        ipts = [cout + A @ (q - cin) for q in pts]
        imgs = VGroup(*[Dot(q, radius=s.radius, color=AMBER) for q, s in zip(ipts, seq)])
        ipath = DashedVMobject(VMobject().set_points_smoothly(ipts), num_dashes=40).set_stroke(AMBER, 1.5, opacity=0.4)
        ilabs = VGroup(X("F(X_1)", color=AMBER, size=26).next_to(ipts[0], UP, buff=0.06),
                       X("F(X_2)", color=AMBER, size=26).next_to(ipts[1], UL, buff=0.04))
        self.at("18.08s")
        self.play(LaggedStart(*[TransformFromCopy(a, b, path_arc=-0.5) for a, b in zip(seq, imgs)], lag_ratio=0.15),
                  run_time=self.fit(1.5, "s4"))
        self.play(Create(ipath), FadeIn(ilabs), run_time=self.fit(0.4, "s4"))

        # s4: the game again
        E = eps_disc(cout, 0.7)
        D = delta_disc(cin, 0.5)
        tl = T("the game again", size=26, color=DIM).move_to([0, 1.6, 0])
        self.at("21.04s")
        self.play(FadeIn(tl), run_time=0.4)
        self.at("22.64s")
        self.play(GrowFromCenter(E), run_time=0.5)
        self.play(GrowFromCenter(D), run_time=self.fit(0.5, "24.48s"))
        N3 = first(0.5)
        nl3 = X("N", color=BLUE, size=30).next_to(pts[N3 - 1], UP, buff=0.04)
        self.at("24.48s")
        self.play(*[seq[k].animate.scale(1.5).set_color(TEAL) for k in range(N3 - 1, K)], FadeIn(nl3), run_time=0.6)
        k2 = check().move_to(cout + np.array([1.3, 1.3, 0]))
        self.at("27.04s")
        self.play(*[imgs[k].animate.scale(1.5).set_color(GREEN) for k in range(N3 - 1, K)], Create(k2), run_time=0.6)
        self.finish()
