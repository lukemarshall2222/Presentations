import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

LINK = "#8fc0ff"


class F07(Base):
    """S2.1 Linear combinations: a surveyor's chain, four links forward, one turned end for end."""

    def construct(self):
        assert tuple(4 * np.array([1, 1]) - np.array([-1, 1])) == (5, 3)
        cx = -3.9
        f = X("a", "U", "+", "b", "V", size=60)
        f[0].set_color(AMBER); f[3].set_color(AMBER); f[1].set_color(BLUE); f[4].set_color(BLUE)
        f.move_to([cx, 2.15, 0])
        self.at("2.72s")
        self.play(Write(f), run_time=0.8)
        co = T("coefficients", size=22, color=AMBER).move_to([cx, 1.25, 0])
        ptr = VGroup(*[Arrow(co.get_top() + 0.02 * UP, f[k].get_bottom() + 0.05 * DOWN, buff=0.06, color=AMBER,
                             stroke_width=2.5, tip_length=0.12) for k in (0, 3)])
        self.at("5.92s")
        self.play(FadeIn(co), GrowArrow(ptr[0]), GrowArrow(ptr[1]), run_time=0.6)

        p = plane((-2, 6), (-1, 5), unit=0.8, center=[1.5, -2.1, 0])
        a = pvec(p, (1, 1), width=6)
        b = pvec(p, (-1, 1), width=6)
        al = X("(1, 1)", color=BLUE, size=32).next_to(a.get_end(), RIGHT, buff=0.1)
        bl = X("(-1, 1)", color=BLUE, size=32).next_to(b.get_end(), LEFT, buff=0.1)
        self.at("s1")
        self.play(FadeIn(p), run_time=0.45)
        self.at("7.60s")
        self.play(GrowArrow(a), FadeIn(al), run_time=0.6)
        self.at("8.88s")
        self.play(GrowArrow(b), FadeIn(bl), run_time=0.6)

        # s2: four links of (1, 1), end to end
        links = VGroup(*[pvec(p, (k + 1, k + 1), start=(k, k), color=LINK, width=6) for k in range(4)])
        joints = VGroup(*[Dot(p.c2p(k, k), radius=0.06, color=INK) for k in range(1, 5)])
        cnt = [N(str(k + 1), size=30, color=AMBER).move_to(p.c2p(k + 1, k + 1) + np.array([0.45, -0.3, 0]))
               for k in range(4)]
        steps = []
        for k in range(4):
            g = [GrowArrow(links[k]), FadeIn(joints[k]), FadeIn(cnt[k])]
            if k:
                g.append(FadeOut(cnt[k - 1]))
            steps.append(AnimationGroup(*g))
        self.at("s2")
        self.play(a.animate.set_opacity(0.35), b.animate.set_opacity(0.35), al.animate.set_opacity(0.35),
                  bl.animate.set_opacity(0.35), LaggedStart(*steps, lag_ratio=0.25), run_time=1.35)

        # s3: one link of (-1, 1), turned end for end, settled at (5, 3)
        back = pvec(p, (3, 5), start=(4, 4), color=LINK, width=6)
        self.at("12.96s")
        self.play(GrowArrow(back), FadeOut(cnt[3]), run_time=0.35)
        self.play(Rotate(back, PI, about_point=p.c2p(3.5, 4.5)), run_time=0.6)
        self.play(back.animate.shift(p.c2p(1, -1) - p.c2p(0, 0)), run_time=0.6)
        end = Dot(p.c2p(5, 3), radius=0.1, color=INK)
        eq = X("(5, 3)", "=", "4", "(1, 1)", "-", "(-1, 1)", size=42, color=PAPER)
        eq[2].set_color(AMBER); eq[4].set_color(AMBER)
        eq.move_to([cx, 0.25, 0])
        self.at("15.36s")
        self.play(FadeIn(end, scale=2.5), Write(eq), run_time=0.8)
        self.sfx("pop", -0.8, gain=-14)

        # s4: every (x, y) is x(1, 0) + y(0, 1)
        self.at("s4")
        self.play(FadeOut(VGroup(links, joints, back, end, a, b, al, bl)), run_time=0.5)
        P = (4.4, 2.6)
        gp = Dot(p.c2p(*P), radius=0.1, color=INK)
        gpl = X("(x, y)", color=INK, size=36).next_to(gp, UR, buff=0.08)
        self.at("17.76s")
        self.play(FadeIn(gp, scale=2), FadeIn(gpl), run_time=0.5)
        lx = pvec(p, (P[0], 0), color=LINK, width=6)
        lxl = X("x", "(1, 0)", size=32, color=BLUE).next_to(lx, DOWN, buff=0.12)
        lxl[0].set_color(AMBER)
        self.at("19.84s")
        self.play(GrowArrow(lx), FadeIn(lxl), run_time=0.8)
        ly = pvec(p, P, start=(P[0], 0), color=LINK, width=6)
        lyl = X("y", "(0, 1)", size=32, color=BLUE).next_to(ly, RIGHT, buff=0.12)
        lyl[0].set_color(AMBER)
        geq = X("(x, y)", "=", "x", "(1, 0)", "+", "y", "(0, 1)", size=42, color=PAPER)
        geq[2].set_color(AMBER); geq[5].set_color(AMBER)
        geq.move_to([cx, -0.75, 0])
        self.at("20.92s")
        self.play(GrowArrow(ly), FadeIn(lyl), Write(geq), run_time=1.0)

        # s5: the question
        qtxt = T("Can any two vectors reach every point?", size=24, color=INK)
        q = card(qtxt, pad=0.25).move_to([cx, -2.25, 0])
        self.at("23.92s")
        self.play(FadeIn(q, shift=0.15 * UP), run_time=0.6)
        rng = np.random.default_rng(3)
        rings = VGroup()
        for xy in [(-1.3, 3.6), (0.6, 4.3), (2.6, 3.9), (5.2, 4.4), (5.4, 0.8), (2.1, 1.1), (-1.2, 0.9), (3.4, -0.5)]:
            rings.add(VGroup(Circle(radius=0.16).set_stroke(SLATE, 2, opacity=0.6),
                             Circle(radius=0.06).set_stroke(SLATE, 2, opacity=0.6)).move_to(p.c2p(*xy)))
        self.at("26.64s")
        self.play(LaggedStart(*[FadeIn(r, scale=0.5) for r in rings], lag_ratio=0.1), run_time=0.7)
        self.finish()
