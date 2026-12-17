import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

EPS = 0.75
DV = np.array([1.3, 0.9])     # F(Y) - F(X), drawn for m = 2 (illustration)
assert abs(DV[0]) <= np.linalg.norm(DV) and abs(DV[1]) <= np.linalg.norm(DV)
# every corner of the square of half-side eps lies on the circle of radius sqrt(2) eps
assert abs(math.hypot(EPS, EPS) - math.sqrt(2) * EPS) < 1e-12


class F19(Base):
    """S5.4 One component at a time: the Machine's seams (recalled); a box of side 2 eps inside a ball of radius sqrt(m) eps."""

    def construct(self):
        M = Machine(n_in=1, n_out=3, label="F", w=1.9, h=1.9).move_to([-4.6, 1.55, 0])
        self.add(M)
        seams = M.seams()
        sl = M.split(labels=["f_1", "f_2", "f_3"], size=34)
        self.at("0.56s")
        self.play(Create(seams), run_time=0.4)
        self.remove(M, seams)
        self.add(sl)
        dy = [0.35, 0, -0.35]
        self.play(*[s.animate.shift(dy[i] * UP) for i, s in enumerate(sl)], run_time=self.fit(0.6, "s1"))
        res = mixed("$F$", " continuous ", r"$\iff\ f_1, \dots, f_m$", " continuous", size=28, color=INK, tex_size=40)
        rc = card(res, pad=0.22).move_to([2.2, 2.45, 0])
        self.at("4.40s")
        self.play(FadeIn(rc[0]), Write(rc[1]), run_time=1.0)

        # the planes
        pin = plane((-1.6, 1.6), (-1.6, 1.6), unit=0.85, center=[-4.4, -1.55, 0])
        pout = plane((-1.2, 2.4), (-1.2, 2.0), unit=0.95, center=[0.6, -1.9, 0])
        cin = pin.c2p(0, 0)
        cout = pout.c2p(0, 0)
        Xd, Fd = dot(cin, BLUE, 0.07), dot(cout, AMBER, 0.07)
        Xl = X("X", color=BLUE, size=32).next_to(Xd, DL, buff=0.04)
        Fl = X("F(X)", color=AMBER, size=32).next_to(Fd, DL, buff=0.04)
        nm = note("drawn for m = 2").next_to(pout, DOWN, buff=0.06)
        self.at("s2")
        self.play(FadeIn(VGroup(pin, pout, Xd, Fd, Xl, Fl, nm)), run_time=0.6)
        tip = pout.c2p(*DV)
        arr = vec(cout, tip, color=AMBER, width=5)
        al = X(r"F(Y) - F(X)", color=AMBER, size=30).next_to(arr.get_center(), UL, buff=0.05)
        self.play(GrowArrow(arr), FadeIn(al), run_time=self.fit(0.6, "9.20s"))
        sx = DashedLine(cout, pout.c2p(DV[0], 0), dash_length=0.08).set_stroke(TEAL, 4)
        sy = DashedLine(cout, pout.c2p(0, DV[1]), dash_length=0.08).set_stroke(TEAL, 4)
        gx = DashedLine(tip, pout.c2p(DV[0], 0), dash_length=0.06).set_stroke(DIM, 1.5)
        gy = DashedLine(tip, pout.c2p(0, DV[1]), dash_length=0.06).set_stroke(DIM, 1.5)
        self.at("9.20s")
        self.play(Create(gx), Create(gy), Create(sx), Create(sy), run_time=0.6)
        f1 = X(r"|f_i(Y) - f_i(X)| \le \|F(Y) - F(X)\|", color=INK, size=32).move_to([3.9, 1.1, 0])
        self.at("10.12s")
        self.play(Indicate(sx, color=TEAL), Indicate(sy, color=TEAL), Write(f1), run_time=1.0)

        # s3: the smallest delta; a box inside a ball
        rs = [1.15, 0.8, 0.45]
        dcs = VGroup(*[DashedVMobject(Circle(radius=r).move_to(cin), num_dashes=int(18 + 14 * r)).set_stroke(BLUE, 2.5)
                       for r in rs])
        dls = VGroup(*[X(f"\\delta_{i + 1}", color=BLUE, size=28).move_to(cin + (r + 0.18) * np.array([0.6, 0.8, 0]))
                       for i, r in enumerate(rs)])
        self.at("s3")
        self.play(FadeOut(VGroup(arr, al, sx, sy, gx, gy)), f1.animate.set_opacity(0.35), run_time=0.5)
        self.at("15.52s")
        self.play(Create(dcs), FadeIn(dls), run_time=0.7)
        self.at("16.80s")
        self.play(dcs[0].animate.set_stroke(opacity=0.25), dcs[1].animate.set_stroke(opacity=0.25),
                  dls[0].animate.set_opacity(0.25), dls[1].animate.set_opacity(0.25),
                  dcs[2].animate.set_stroke(width=4.5), run_time=0.5)
        u = 0.95
        box = Square(side_length=2 * EPS * u).move_to(cout).set_stroke(AMBER, 3).set_fill(AMBER, 0.14)
        bl = X(r"\varepsilon", color=AMBER, size=30).next_to(box, DOWN, buff=0.05).shift(0.35 * RIGHT)
        self.at("18.24s")
        self.play(GrowFromCenter(box), FadeIn(bl), run_time=0.6)
        ball = Circle(radius=math.sqrt(2) * EPS * u).move_to(cout).set_stroke(TEAL, 3)
        self.at("20.48s")
        self.play(Create(ball), run_time=0.7)
        rr = Line(cout, cout + math.sqrt(2) * EPS * u * np.array([math.cos(PI / 4), math.sin(PI / 4), 0])).set_stroke(TEAL, 3)
        rl = X(r"\sqrt{m}\,\varepsilon", color=TEAL, size=32).next_to(rr.get_end(), UR, buff=0.04)
        f2 = X(r"\|F(Y) - F(X)\| < \sqrt{m}\,\varepsilon", color=INK, size=34).move_to([3.9, 0.35, 0])
        self.at("21.68s")
        self.play(Create(rr), FadeIn(rl), Write(f2), run_time=0.8)
        grp = VGroup(box, ball, rr)
        self.at("23.96s")
        self.play(grp.animate.scale(0.45, about_point=cout), rl.animate.next_to(cout + 0.45 * (rr.get_end() - cout), UR, buff=0.04),
                  bl.animate.set_opacity(0), run_time=0.8)

        # s4: one output at a time
        self.at("25.72s")
        self.play(sl.animate.arrange(RIGHT, buff=0.3).scale(0.72).move_to([-4.0, 1.6, 0]), run_time=0.6)
        cks = [check().next_to(s, UP, buff=0.12) for s in sl]
        self.at("26.72s")
        self.play(LaggedStart(*[Create(k) for k in cks], lag_ratio=0.35), run_time=0.9)
        self.finish()
