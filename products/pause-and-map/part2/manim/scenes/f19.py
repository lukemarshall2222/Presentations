import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc
from f18 import flag, claims_layout, U as U0, C as C0, D as D0

U = 1.3
C = np.array([3.55, 0.45, 0])
K = 320 / 17


def D(x, y):
    return C + U * np.array([x, y, 0])


def fval(x, y):
    return 10 - K * ((x - 1) ** 2 + y ** 2)


# the counterexample meets every fact
assert abs(fval(1, 0) - 10) < 1e-12 and abs(fval(0, 0.25) + 10) < 1e-12
assert abs(fval(-1, 0) + 1110 / 17) < 1e-9 and abs(-1110 / 17 + 65.29) < 0.01
LEVELS = (0, -10, -30, -50)
RADII = [math.sqrt((10 - L) / K) for L in LEVELS]
assert all(abs(a - b) < 1e-3 for a, b in zip(RADII, (0.7289, 1.0308, 1.4577, 1.7854)))


def g(t):                      # f along the segment (illustration: any such f)
    return 10 - 20 * t + 3 * math.sin(TAU * t)


class F19(Base):
    """S9.2 W: three yes, one not necessarily. The device: the counterexample's level rings spreading out from (1, 0)."""

    def construct(self):
        # the state F18 ends in
        cd = qc.q7()
        cs, col = claims_layout(cd.get_bottom()[1] - 0.25)
        for c in cs:
            c.verdict.set_stroke(INK, 2.6)
        ax = VGroup(Line(D0(-1.3, 0), D0(1.3, 0)), Line(D0(0, -1.25), D0(0, 1.25))).set_stroke(AXIS, 2)
        disk = Circle(radius=U0).move_to(C0).set_stroke(BLUE, 3).set_fill(BLUE, 0.16)
        cl = note("closed", size=21, color=BLUE).next_to(D0(-0.72, -0.72), DL, buff=0.08)
        f1 = flag(D0(1, 0))
        l1 = VGroup(N("10", size=24, color=AMBER), note("(max)", size=19)).arrange(RIGHT, buff=0.1).next_to(f1[1], RIGHT, buff=0.1)
        f2 = flag(D0(0, 0.25), color=RED)
        l2 = N("−10", size=24, color=RED).next_to(f2[1], RIGHT, buff=0.1)
        world = VGroup(ax, disk, cl, f1, l1, f2, l2)
        self.add(cd, col, world)

        # s1: card to strip; claims up; the disk resettles
        st = qc.s7()
        top = st.get_bottom()[1] - 0.22
        s = U / U0
        cs2, col2 = claims_layout(top, size=20, tex=28, w=5.7)
        for c in cs2:
            c.verdict.set_stroke(INK, 2.6)
        self.play(FadeOut(cd), FadeIn(st), ReplacementTransform(col, col2),
                  world.animate.scale(s, about_point=C0).shift(C - C0), run_time=0.6)
        cs = cs2
        seg = Line(D(1, 0), D(0, 0.25)).set_stroke(AMBER, 4)
        self.at("1.84s")
        self.play(Create(seg), run_time=0.5)

        # the inset: f along the segment (illustration)
        ia = axes((0, 1), (-12, 12), 1.9, 0.95, center=[-0.35, 1.72, 0], origin=(0, 0))
        zero = DashedLine(ia.c2p(0, 0), ia.c2p(1, 0), dash_length=0.06).set_stroke(DIM, 1.5)
        il = VGroup(N("10", size=19, color=AMBER).next_to(ia.c2p(0, 10), LEFT, buff=0.08),
                    N("−10", size=19, color=RED).next_to(ia.c2p(0, -10), LEFT, buff=0.08),
                    N("0", size=19, color=DIM).next_to(ia.c2p(0, 0), LEFT, buff=0.08))
        cap = note("any such f (illustration)", size=18).next_to(ia, DOWN, buff=0.12)
        curve = ia.plot(g, x_range=[0, 1], color=AMBER, stroke_width=3)
        self.add(ia, zero, il, cap)
        self.at("3.92s")
        self.play(FadeIn(VGroup(ia, zero, il, cap)), Create(curve), run_time=1.4)
        lo, hi = 0.0, 1.0
        for _ in range(60):
            mid = (lo + hi) / 2
            lo, hi = (mid, hi) if g(mid) > 0 else (lo, mid)
        t0 = (lo + hi) / 2
        cx = Dot(ia.c2p(t0, 0), radius=0.06, color=INK)
        cxs = Dot(D(1, 0) + t0 * (D(0, 0.25) - D(1, 0)), radius=0.07, color=INK)
        self.at("6.68s")
        self.play(FadeIn(cx, scale=2), FadeIn(cxs, scale=2), run_time=0.3)
        ks = [None] * 4

        def mark(i, m):
            m.move_to(cs[i].verdict).scale_to_fit_height(0.32)
            ks[i] = m
            return m
        dock = self.dock
        self.at("7.04s")
        self.play(FadeIn(mark(0, check())), dock.glow(3, run_time=1.0), run_time=1.0)

        # s2: closed and bounded
        self.at("9.88s")
        self.play(disk.animate.set_stroke("#a9ccff", 5), run_time=0.4)
        enc = Circle(radius=U + 0.16).move_to(C).set_stroke(TEAL, 3)
        self.at("11.44s")
        self.play(Create(enc), FadeIn(mark(1, check())), dock.glow(2, run_time=1.0), run_time=1.0)

        # s3: one f that fits, and its level rings
        fx = X(r"f = 10 - \tfrac{320}{17}\big((x-1)^2 + y^2\big)", color=INK, size=30)
        fx.move_to([C[0] - 0.05, C[1] - U - 0.5, 0])
        fn = note("one f that fits", size=19).next_to(fx, DOWN, buff=0.06).align_to(fx, LEFT)
        self.at("14.56s")
        self.play(FadeIn(fx), FadeIn(fn), FadeOut(enc), FadeOut(cl), run_time=0.5)
        rings, rlabs = VGroup(), VGroup()
        cols = [INK, RED, "#ff8a8a", "#ffa8a8"]
        for L, r, c in zip(LEVELS, RADII, cols):
            p0 = math.acos(-r / 2)
            arc = Arc(radius=r * U, start_angle=p0, angle=TAU - 2 * p0, arc_center=D(1, 0)).set_stroke(c, 2.6)
            rings.add(arc)
            q = D(1, 0) + r * U * np.array([math.cos(PI + 0.35), math.sin(PI + 0.35), 0])
            rlabs.add(N(str(L).replace("-", "−"), size=19, color=c).move_to(q + 0.0 * UP).set_z_index(3))
        for lb in rlabs:
            lb.add_background_rectangle(color=BG, opacity=0.75, buff=0.03)
        self.at("15.60s")
        self.play(LaggedStart(*[AnimationGroup(Create(a), FadeIn(lb)) for a, lb in zip(rings, rlabs)], lag_ratio=0.45), run_time=1.6)
        far = Dot(D(-1, 0), radius=0.08, color=RED)
        fl = VGroup(X(r"f(-1, 0) = -\tfrac{1110}{17}", color=RED, size=30), X(r"\approx -65.3", color=RED, size=30)).arrange(DOWN, buff=0.08, aligned_edge=RIGHT)
        fl.next_to(D(-1, 0), LEFT, buff=0.12).shift(0.85 * DOWN)
        self.at("17.76s")
        self.play(FadeIn(far, scale=2), FadeIn(fl), run_time=0.5)
        nn = note("not necessarily", size=19, color=RED).next_to(cs[2], RIGHT, buff=0.15)
        self.at("19.52s")
        self.play(FadeIn(mark(2, cross())), FadeIn(nn), run_time=0.45)

        # s4: continuity at (0, 1/4) with tolerance 0.02
        tiny = Circle(radius=0.13).move_to(D(0, 0.25)).set_stroke(INK, 2).set_fill(BLUE, 0.7)
        self.at("20.80s")
        self.play(GrowFromCenter(tiny), rings.animate.set_stroke(opacity=0.45), run_time=0.5)
        x0, x1, sy = -4.75, -1.95, -1.9          # a horizontal value scale, -10.03 .. -9.97

        def vx(v):
            return x0 + (v + 10.03) / 0.06 * (x1 - x0)
        vl = Line([x0, sy, 0], [x1, sy, 0]).set_stroke(AXIS, 2)
        bandr = Rectangle(width=vx(-9.98) - vx(-10.02), height=0.3).move_to([(vx(-9.98) + vx(-10.02)) / 2, sy, 0])
        bandr.set_stroke(AMBER, 2).set_fill(AMBER, 0.2)
        inner = Line([vx(-10.008), sy, 0], [vx(-9.992), sy, 0]).set_stroke(BLUE, 7)
        tk = VGroup(*[N(s, size=19, color=c).next_to([vx(v), sy + 0.15, 0], UP, buff=0.06)
                      for s, v, c in (("−10.02", -10.02, AMBER), ("−10", -10.0, INK), ("−9.98", -9.98, AMBER))])
        vn = mixed("$f$", " near ", "$(0, \\tfrac14)$", ":", size=19, color=BLUE, tex_size=26, slant=ITALIC)
        vn.next_to([x0, sy, 0], LEFT, buff=0.2)
        self.at("24.80s")
        self.play(FadeIn(VGroup(vl, bandr, tk, vn)), Create(inner), run_time=0.6)
        self.at("25.68s")
        self.play(FadeIn(mark(3, check())), run_time=0.4)

        # s5: banner; the verdicts light in turn
        bn = self.banner("Continuity guarantees crossings, extremes and nearby values, but not where the minimum is.")
        self.at("s5")
        self.play(FadeIn(bn), run_time=0.5)
        for key, i in (("28.32s", 0), ("29.12s", 1), ("30.00s", 3), ("32.32s", 2)):
            self.at(key)
            self.play(Indicate(ks[i], scale_factor=1.35, color=ks[i].get_color()), run_time=0.45)
        self.finish()
