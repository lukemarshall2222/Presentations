import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

# Appendix A 16
Uv, Vv = np.array([3.0, 1.0]), np.array([-1.0, 2.0])
W = Uv + Vv
assert tuple(W) == (2, 3)
LD = float(np.linalg.norm(W))                                  # sqrt 13
LT = float(np.linalg.norm(Uv) + np.linalg.norm(Vv))            # sqrt 10 + sqrt 5
assert f"{LD:.2f}" == "3.61" and f"{LT:.2f}" == "5.40"
SPEED = 1.5
assert abs(LD / SPEED - 2.40) < 0.01 and abs(LT / SPEED - 3.60) < 0.01


class F25(Base):
    """S7.3 The triangle inequality: a race between two pulses (showpiece: ShowPassingFlash)."""

    def construct(self):
        u = 1.2                                     # scene units per maths unit
        S = np.array([-6.0, -2.35, 0])
        P = lambda v: S + u * np.array([v[0], v[1], 0])
        A, F = P(Uv), P(W)
        Ua = vec(S, A, color=BLUE, width=7)
        Va = vec(A, F, color=BLUE, width=7)
        Wa = vec(S, F, color=GREEN, width=7)
        lab = VGroup(X("U", color=BLUE, size=38).next_to(Ua.get_center(), DR, buff=0.12),
                     X("V", color=BLUE, size=38).next_to(Va.get_center(), RIGHT, buff=0.15),
                     X("U + V", color=GREEN, size=38).next_to(Wa.get_center(), LEFT, buff=0.2))
        st = T("start", size=20, color=DIM).next_to(S, DOWN, buff=0.15)
        fi = T("finish", size=20, color=DIM).next_to(F, UP, buff=0.15)
        fe = mixed("for example: ", r"$U = (3, 1),\ V = (-1, 2)$", size=20, color=DIM, slant=ITALIC).move_to([-3.9, 2.6, 0])
        self.at("1.44s")
        self.play(GrowArrow(Ua), run_time=0.6)
        self.play(GrowArrow(Va), run_time=0.5)
        self.play(GrowArrow(Wa), FadeIn(lab), FadeIn(st), FadeIn(fi), FadeIn(fe), run_time=self.fit(0.6, "3.36s"))

        # the race: same speed, 1.5 units a second
        pulse = 0.5
        direct = Line(S, F)
        detour = VMobject().set_points_as_corners([S, A, F])
        twd, twt = pulse / LD, pulse / LT
        rtd, rtt = LD / SPEED * (1 + twd), LT / SPEED * (1 + twt)   # head reaches the end at L/SPEED
        fd = ShowPassingFlash(direct.copy().set_stroke(INK, 12), time_width=twd, run_time=rtd, rate_func=linear)
        ft = ShowPassingFlash(detour.copy().set_stroke(INK, 12), time_width=twt, run_time=rtt, rate_func=linear)
        l1 = X(r"\sqrt{13} \approx 3.61", color=GREEN, size=34).next_to(lab[2], UP, buff=0.32).shift(0.1 * LEFT)
        l2 = X(r"\sqrt{10} + \sqrt5 \approx 5.40", color=BLUE, size=34).next_to(Ua, DOWN, buff=0.45).shift(0.8 * RIGHT)
        t0 = self.at("3.36s")
        dl = self.key_time("6.40s") - t0                       # the labels set on "detour." while the detour pulse runs
        labs = Succession(Wait(dl), FadeIn(VGroup(l1, l2), run_time=0.5), Wait(rtt - dl - 0.5))
        self.play(Succession(fd, Wait(rtt - rtd)), ft, labs, run_time=rtt)
        # s1: expand
        x0 = 1.0
        L1 = X(r"\|U + V\|^2", "=", r"\|U\|^2", "+", r"2\,U\cdot V", "+", r"\|V\|^2", size=42, color=INK)
        L1[0].set_color(GREEN)
        L1.move_to([2.75, 2.1, 0])
        self.at("s1")
        self.play(Write(L1), run_time=1.2)
        # s2: Cauchy-Schwarz on the middle term
        fr = SurroundingRectangle(L1[4], color=AMBER, buff=0.08, corner_radius=0.06, stroke_width=3)
        csb = X(r"|U\cdot V| \le \|U\|\,\|V\|", size=34, color=TEAL)
        csb = VGroup(csb, boxed(csb, color=TEAL, buff=0.1, stroke=2)).move_to([2.4, -1.6, 0])
        L2 = X(r"\le", r"\|U\|^2", "+", r"2\|U\|\,\|V\|", "+", r"\|V\|^2", size=42, color=INK)
        L2[3].set_color(AMBER)
        L2.next_to(L1, DOWN, buff=0.45)
        L2.shift((L1[1].get_center()[0] - L2[0].get_center()[0]) * RIGHT)
        self.at("12.44s")
        self.play(Create(fr), FadeIn(csb, shift=0.2 * UP), run_time=0.6)
        self.play(csb.animate.next_to(L2, DOWN, buff=0.2).align_to(L2[3], LEFT), FadeIn(L2), run_time=self.fit(1.0, "14.24s"))
        L3 = X("=", r"(\|U\| + \|V\|)^2", size=42, color=INK).next_to(L2, DOWN, buff=0.95)
        L3.shift((L1[1].get_center()[0] - L3[0].get_center()[0]) * RIGHT)
        self.at("14.24s")
        self.play(FadeIn(L3, shift=0.15 * DOWN), run_time=0.7)
        # s3: take square roots
        R = X(r"\|U + V\|", r"\le", r"\|U\| + \|V\|", size=46, color=INK)
        R[0].set_color(GREEN)
        R.move_to([2.75, -2.15, 0])
        Rb = boxed(R, color=GREEN, buff=0.16)
        self.at("17.84s")
        self.play(FadeOut(csb), FadeIn(R, shift=0.15 * DOWN), Create(Rb), run_time=0.8)
        s = 0.42
        g1 = Line(ORIGIN, s * LD * RIGHT).set_stroke(GREEN, 6)
        g2 = VGroup(Line(ORIGIN, s * np.linalg.norm(Uv) * RIGHT).set_stroke(BLUE, 6),
                    Line(s * np.linalg.norm(Uv) * RIGHT, s * LT * RIGHT).set_stroke(BLUE, 6))
        g2[1].set_stroke(opacity=0.6)
        g1.move_to([R[0].get_center()[0], -2.95, 0])
        g2.next_to(g1, RIGHT, buff=0.6)
        g2.match_y(g1)
        g2.set_x(max(R[2].get_center()[0], g1.get_right()[0] + 0.6 + g2.width / 2))
        b1 = Brace(g1, DOWN, buff=0.06, color=GREEN)
        self.at("19.36s")
        self.play(GrowFromEdge(g1, LEFT), GrowFromEdge(g2, LEFT), run_time=self.fit(0.7, 20.24))
        self.finish()
