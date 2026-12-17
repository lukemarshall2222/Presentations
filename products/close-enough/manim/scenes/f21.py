import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

V = 0.3      # the guess (for example)
assert abs(1 - (-1)) == 2 and 2 > 2 * 0.5      # 1 and -1 are 2 apart, so no window of half-width 1/2 covers both
LEVELS = [(0.0, False, "1"), (None, True, "-1"), (1.0, False, "0"), (-1.0, False, "0"),
          (0.5, False, r"\tfrac35"), (-0.5, False, r"\tfrac35"), (math.sqrt(3), False, r"-\tfrac12"), (-math.sqrt(3), False, r"-\tfrac12")]
assert abs(crease_f(1, 0.5) - 0.6) < 1e-12 and abs(crease_f(1, math.sqrt(3)) + 0.5) < 1e-12


class F21(Base):
    """S6.2 No value fits at the centre: an eps-window hunting along a number line for a spot covering both 1 and -1."""

    def construct(self):
        p = plane((-2.6, 2.6), (-2.6, 2.6), unit=0.95, center=[-3.75, -0.25, 0])
        O = p.c2p(0, 0)

        def ll(m, vert, color=AMBER, op=0.55, width=3):
            if vert:
                R = 2.6
            else:
                R = min(2.6 * math.sqrt(1 + m * m), 2.6 * math.sqrt(1 + m * m) / max(abs(m), 1e-9))
            return level_line(p, slope=m, vertical=vert, R=R, color=color, width=width, opacity=op, gap=0.15)
        lines = VGroup(*[ll(m, v) for m, v, _ in LEVELS])
        hole = hole_ring(O, r=0.14)
        self.at("0.48s")
        self.play(FadeIn(p), Create(lines), FadeIn(hole), run_time=0.9)
        num = X(r"x^2 - y^2", color=INK, size=44)
        den = X(r"x^2 + y^2", color=INK, size=44)
        bar = Line(LEFT, RIGHT).set_stroke(INK, 2.5).set_width(num.width + 0.1)
        q = VGroup(num, bar, den).arrange(DOWN, buff=0.1).move_to([2.6, 2.05, 0])
        tn = T("continuous", size=22, color=GREEN).next_to(num, RIGHT, buff=0.3)
        td = T("continuous", size=22, color=GREEN).next_to(den, RIGHT, buff=0.3)
        self.at("2.56s")
        self.play(Write(q), run_time=0.9)
        self.play(FadeIn(tn), FadeIn(td), run_time=self.fit(0.5, "6.48s"))
        ex = T("except the origin", size=24, color=RED).next_to(O, DR, buff=0.12)
        exb = bg_rect(ex, buff=0.06)
        self.at("6.48s")
        self.play(FadeIn(exb), FadeIn(ex), run_time=0.5)
        qm = T("?", size=36, color=INK, weight=BOLD).next_to(O, UL, buff=0.08)
        self.at("9.92s")
        self.play(FadeIn(qm, scale=1.5), run_time=0.4)

        # s1: a guess and its window
        nl = NumberLine(x_range=[-1.5, 1.5, 0.5], length=5.0, include_tip=False, stroke_width=2.5, color=AXIS, tick_size=0.08)
        nl.move_to([3.4, -0.35, 0])
        nums = VGroup(*[X(s, color=DIM, size=28).next_to(nl.n2p(v), DOWN, buff=0.14) for v, s in ((-1, "-1"), (0, "0"), (1, "1"))])
        g = Dot(nl.n2p(V), radius=0.08, color=AMBER)
        gl = X("v", color=AMBER, size=32).next_to(g, UP, buff=0.12)
        fe = note("for example v = 0.3").move_to([3.4, 0.55, 0])
        self.at("10.96s")
        self.play(Create(nl), FadeIn(nums), FadeIn(g), FadeIn(gl), FadeIn(fe), run_time=0.6)
        win = Rectangle(width=nl.n2p(0.5)[0] - nl.n2p(-0.5)[0], height=0.42).set_stroke(AMBER, 2).set_fill(AMBER, 0.25)
        win.move_to(nl.n2p(V))
        wl = X(r"(v - \tfrac12,\ v + \tfrac12)", color=AMBER, size=30).move_to([3.4, -1.45, 0])
        self.at("13.52s")
        self.play(GrowFromCenter(win), FadeIn(wl), run_time=0.6)

        # s2: every ball holds points of both axes
        dd = delta_disc(O, 0.95)
        self.at("14.88s")
        self.play(GrowFromCenter(dd), FadeOut(ex), FadeOut(exb), FadeOut(qm), run_time=0.6)
        xs = VGroup(*[Dot(p.c2p(s * d, 0), radius=0.05, color=AMBER) for d in (0.35, 0.6, 0.85) for s in (1, -1)])
        ys = VGroup(*[Dot(p.c2p(0, s * d), radius=0.05, color=AMBER) for d in (0.35, 0.6, 0.85) for s in (1, -1)])
        one = Dot(nl.n2p(1), radius=0.09, color=INK)
        mone = Dot(nl.n2p(-1), radius=0.09, color=INK)
        self.at("17.28s")
        self.play(FadeIn(xs, scale=2), run_time=0.4)
        self.at("18.88s")
        self.play(FadeIn(one, scale=2), nums[2].animate.set_color(INK), run_time=0.4)
        self.at("20.32s")
        self.play(FadeIn(ys, scale=2), run_time=0.4)
        self.at("21.52s")
        self.play(FadeIn(mone, scale=2), nums[0].animate.set_color(INK), run_time=0.4)
        br = BraceBetweenPoints(nl.n2p(-1), nl.n2p(1), direction=UP, color=TEAL).shift(0.25 * UP)
        bl = T("2 apart", size=24, color=TEAL).next_to(br, UP, buff=0.06)
        self.at("23.20s")
        self.play(GrowFromCenter(br), FadeIn(bl), FadeOut(fe), run_time=0.5)
        self.at("24.40s")
        self.play(win.animate.move_to(nl.n2p(0.75)), g.animate.move_to(nl.n2p(0.75)), gl.animate.next_to(nl.n2p(0.75), UP, buff=0.2),
                  mone.animate.set_color(RED), run_time=0.7)
        self.at("26.48s")
        x1 = cross(s=0.3).next_to(wl, RIGHT, buff=0.3)
        self.play(win.animate.move_to(nl.n2p(-0.75)), g.animate.move_to(nl.n2p(-0.75)), gl.animate.next_to(nl.n2p(-0.75), UP, buff=0.2),
                  mone.animate.set_color(INK), one.animate.set_color(RED), Create(x1), run_time=0.7)

        # s3: however small the ball
        self.at("27.60s")
        self.play(dd.animate.scale(0.5), run_time=0.5)
        self.at("28.36s")
        self.play(dd.animate.scale(0.5), xs.animate.scale(0.25, about_point=O), ys.animate.scale(0.25, about_point=O), run_time=0.5)
        vals = VGroup()
        for m, vert, s in LEVELS:
            if vert:
                d = np.array([0, 1, 0.0])
            else:
                d = normalize(np.array([1, m, 0.0]))
            end = p.c2p(*(2.25 * d[:2]))
            vals.add(X(s, color=AMBER, size=28).move_to(end + 0.3 * np.array([-d[1], d[0], 0])))
        self.at("29.44s")
        self.play(lines.animate.set_stroke(opacity=1), FadeIn(vals), run_time=0.6)
        seg = Line(nl.n2p(-1), nl.n2p(1)).set_stroke(AMBER, 7)
        wt = T("every value is waiting at the origin", size=26, color=AMBER).move_to([3.4, -2.3, 0])
        self.at("31.84s")
        self.play(Create(seg), FadeIn(wt), run_time=0.8)

        # s4: no fix
        self.at("36.16s")
        self.play(FadeOut(win), FadeOut(g), FadeOut(gl), run_time=0.5)
        nx = cross(s=0.3).next_to(O, DR, buff=0.2)
        nv = T("no value fits", size=26, color=RED).next_to(nx, RIGHT, buff=0.12)
        nb = bg_rect(VGroup(nx, nv), buff=0.08)
        self.at("39.28s")
        self.play(hole.animate.set_stroke(width=8), FadeIn(nb), Create(nx), FadeIn(nv), run_time=0.6)
        self.finish()
