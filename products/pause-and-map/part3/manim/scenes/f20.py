import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

W = 8 * complex(math.cos(math.radians(120)), math.sin(math.radians(120)))
Z = 2 * complex(math.cos(math.radians(40)), math.sin(math.radians(40)))
assert abs(Z ** 3 - W) < 1e-12 and abs(W - complex(-4, 4 * math.sqrt(3))) < 1e-12
assert [r ** 3 for r in (1, 1.5, 2)] == [1, 3.375, 8]


class F20(Base):
    """S10.2 W1: (a)-(c) the tools. Showpiece: the complex map z -> z^3 applied to a wedge (the video's only
    function pushed through a shape): a 40 deg wedge of radius 2 fans open to 120 deg and radius 8."""

    def construct(self):
        st = strip("Problem 7: every polynomial ", r"$p(z) = p_0 + \dots + p_nz^n$", " has a root")
        dk = cpx_dock()
        stones = Stones(small=True)
        self.add(st, dk, stones)
        x0 = QX + 0.2
        S = 32
        r1 = X(r"(x+iy)(u+iv) =", r"(xu - yv,", r"\ yu + xv)", size=S, color=INK).move_to([x0, 1.9, 0], aligned_edge=LEFT)
        tags = T("products and sums", size=16, color=DIM, slant=ITALIC).next_to(VGroup(r1[1], r1[2]), DOWN, buff=0.1)
        self.at("1.68s")
        self.play(FadeIn(r1), FadeIn(tags), glow(dk, 0), run_time=0.7)
        c1 = VGroup(check(), T("continuous", size=22, color=GREEN)).arrange(RIGHT, buff=0.15).move_to([x0 + 0.1, 0.8, 0], aligned_edge=LEFT)
        self.at("4.16s")
        self.play(Create(c1[0]), FadeIn(c1[1]), run_time=0.5)
        c2 = VGroup(X(r"z^2,\ z^3,\ \dots,\ p(z)", size=S, color=INK), T("continuous", size=22, color=GREEN)).arrange(RIGHT, buff=0.3)
        c2.move_to([x0 + 0.1, 0.15, 0], aligned_edge=LEFT)
        self.at("6.08s")
        self.play(FadeIn(c2), stones.fill(0), run_time=0.6)

        # s2: k-th roots on a complex plane: w = 8(cos 120 + i sin 120), k = 3
        U = 0.3
        p = ComplexPlane(x_range=[-4.5, 8.5, 1], y_range=[-2, 8.5, 1], x_length=13 * U, y_length=10.5 * U,
                         background_line_style={"stroke_color": GRID, "stroke_width": 1.2, "stroke_opacity": 1},
                         axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False, "include_tip": False},
                         faded_line_ratio=1)
        p.shift(np.array([3.35, -0.8, 0]) - p.n2p(0))
        O = p.n2p(0)
        fe = mixed("for example ", "$k = 3,\\ w = 8(\\cos 120^\\circ + i\\sin 120^\\circ)$", size=18, color=DIM, slant=ITALIC, tex_size=28)
        fe.next_to(p, UP, buff=0.1).align_to(p, RIGHT).shift(0.2 * RIGHT)
        self.at("s2")
        self.play(FadeIn(p), FadeIn(fe), glow(dk, 0, on=False), glow(dk, 2), run_time=0.7)
        wa = Arrow(O, p.n2p(W), buff=0, color=AMBER, stroke_width=5, tip_length=0.2, max_tip_length_to_length_ratio=0.2)
        wl = X("w", size=32, color=AMBER).next_to(p.n2p(W), LEFT, buff=0.12)
        self.at("8.24s")
        self.play(GrowArrow(wa), FadeIn(wl), run_time=0.6)
        tick = Line(p.n2p(2) + 0.12 * UP, p.n2p(2) + 0.12 * DOWN).set_stroke(TEAL, 4)
        tl = X(r"\sqrt[3]{8} = 2", size=28, color=TEAL).next_to(p.n2p(2), DOWN, buff=0.15)
        self.at("10.08s")
        self.play(Create(tick), FadeIn(tl), run_time=0.5)

        # the wedge: arcs of radius 1, 1.5, 2 and rays every 10 deg from 0 to 40 deg
        def arc(r, a0, a1):
            return ParametricFunction(lambda t: p.n2p(r * complex(math.cos(t), math.sin(t))), t_range=[a0, a1]).insert_n_curves(40)

        def ray(a, r):
            return ParametricFunction(lambda t: p.n2p(t * complex(math.cos(a), math.sin(a))), t_range=[0, r]).insert_n_curves(40)
        A = math.radians(40)
        wedge = VGroup(*[arc(r, 0, A) for r in (1, 1.5, 2)], *[ray(math.radians(d), 2) for d in (0, 10, 20, 30)]).set_stroke(LILAC, 2)
        zline = ray(A, 2).set_stroke(LILAC, 5)
        ztip = Dot(p.n2p(Z), radius=0.08, color=LILAC)
        zl = X(r"z,\ 40^\circ = 120^\circ/3", size=26, color=LILAC).next_to(p.n2p(Z), RIGHT, buff=0.12)
        self.at("11.52s")
        self.play(Create(wedge), Create(zline), FadeIn(ztip), FadeIn(zl), run_time=self.fit(0.8, "12.40s"))
        # the showpiece: z -> z^3 applied to the wedge and to z
        cube = lambda q: p.n2p(p.p2n(q) ** 3)
        self.at("12.40s")
        self.play(ApplyPointwiseFunction(cube, VGroup(wedge, zline)), ztip.animate.move_to(p.n2p(W)), FadeOut(zl), run_time=2.0)
        arcs3 = VGroup(*[Arc(radius=r, start_angle=math.radians(40 * k), angle=math.radians(40), arc_center=O).set_stroke(TEAL, 5)
                         for k, r in zip(range(3), (0.62, 0.72, 0.82))])
        a3l = X(r"40^\circ + 40^\circ + 40^\circ = 120^\circ", size=24, color=TEAL)
        a3l.move_to(O + np.array([-0.38, 0.27, 0]), aligned_edge=RIGHT)
        a3l.add_to_back(bg_rect(a3l, buff=0.05))
        self.at("15.12s")
        self.play(LaggedStart(*[Create(a) for a in arcs3], lag_ratio=0.5), FadeIn(a3l), stones.fill(1), run_time=self.fit(1.2, "s3"))

        # s3: sizes
        n1 = X(r"|z| = \|(x, y)\|", size=S, color=INK).move_to([x0, -0.65, 0], aligned_edge=LEFT)
        self.at("s3")
        self.play(glow(dk, 2, on=False), glow(dk, 1), run_time=0.4)
        self.at("18.32s")
        self.play(FadeIn(n1), run_time=0.5)
        n1c = VGroup(check(), T("continuous", size=22, color=GREEN)).arrange(RIGHT, buff=0.15).next_to(n1, RIGHT, buff=0.35)
        self.at("19.60s")
        self.play(Create(n1c[0]), FadeIn(n1c[1]), run_time=0.5)
        n2 = X(r"|zw| = r_1r_2 = |z|\,|w|", size=S, color=INK).move_to([x0, -1.45, 0], aligned_edge=LEFT)
        self.at("21.12s")
        self.play(FadeIn(n2), stones.fill(2), run_time=0.6)
        self.finish()
