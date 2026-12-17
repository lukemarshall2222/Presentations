import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F05(Base):
    """S1.3 Adding: a parallelogram. A copy of U carried to V's tip."""

    def construct(self):
        U, V = np.array([3, 5]), np.array([7, 2])
        assert tuple(U + V) == (10, 7) and tuple(-U) == (-3, -5) and tuple(V - U) == (4, -3)
        cx = -3.75
        f = X("U", "+", "V", "=", "(u_1 + v_1,\ u_2 + v_2)", size=44)
        f[0].set_color(BLUE); f[2].set_color(BLUE)
        f.move_to([cx, 2.3, 0])
        self.at("1.52s")
        self.play(Write(f), run_time=1.0)
        inst = X("(3, 5) + (7, 2) =", "(", "10", ",", "7", ")", size=44, color=PAPER)
        inst.move_to([cx, 1.35, 0])
        self.at("s1")
        self.play(FadeIn(VGroup(inst[0], inst[1], inst[3], inst[5])), run_time=0.6)
        self.at("6.24s")
        self.play(FadeIn(inst[2], shift=0.15 * DOWN), run_time=0.4)
        self.at("7.08s")
        self.play(FadeIn(inst[4], shift=0.15 * DOWN), run_time=0.4)

        # s2: the plane; a copy of U carried to V's tip
        p = plane((-3, 10), (-5, 7), unit=0.47, center=[1.62, -0.75, 0])
        u = pvec(p, U, width=6)
        v = pvec(p, V, width=6)
        ul = X("U", color=BLUE, size=36).next_to(u.get_center(), LEFT, buff=0.15)
        vl = X("V", color=BLUE, size=36).next_to(v.get_center(), DOWN, buff=0.12)
        self.at("s2")
        self.play(FadeIn(p), GrowArrow(u), GrowArrow(v), FadeIn(ul), FadeIn(vl), run_time=0.8)
        cp = u.copy().set_color("#8fc0ff")
        trail = DashedLine(p.c2p(*U), p.c2p(*U) + 0.001 * RIGHT, dash_length=0.08).set_stroke(SLATE, 2, opacity=0.6)
        start_tip = p.c2p(*U)
        trail.add_updater(lambda m: m.become(DashedLine(start_tip, cp.get_end() + 0.001 * RIGHT, dash_length=0.08)
                                             .set_stroke(SLATE, 2, opacity=0.6)))
        self.add(trail, cp)
        self.at("8.88s")
        self.play(cp.animate.shift(p.c2p(*V) - p.c2p(0, 0)), run_time=2.0)
        trail.clear_updaters()
        sd = dot(p.c2p(*(U + V)), color=INK, r=0.1)
        self.at("12.64s")
        self.play(FadeIn(sd, scale=2.5), run_time=0.3)
        self.sfx("pop", -0.3, gain=-14)

        # s3: the parallelogram and its diagonal
        par = Polygon(p.c2p(0, 0), p.c2p(*U), p.c2p(*(U + V)), p.c2p(*V)).set_stroke(BLUE, 1.5, opacity=0.5).set_fill(BLUE, 0.16)
        self.at("15.72s")
        self.play(DrawBorderThenFill(par), run_time=0.9)
        sm = pvec(p, U + V, width=7, color=INK)
        sml = X("U + V = (10, 7)", color=INK, size=34).next_to(p.c2p(*(U + V)), UP, buff=0.1).shift(1.3 * LEFT)
        self.at("17.76s")
        self.play(GrowArrow(sm), FadeIn(sml), run_time=0.8)
        self.at("22.44s")
        self.play(Indicate(cp, color=AMBER, scale_factor=1.08), Indicate(u, color=AMBER, scale_factor=1.08), run_time=0.7)
        same = T("the same arrow, another start", size=24, color=INK).move_to([cx, 0.1, 0])
        fe = note("for example").next_to(same, DOWN, buff=0.1)
        self.at("23.32s")
        self.play(cp.animate(rate_func=there_and_back).shift(p.c2p(-3, -6) - p.c2p(0, 0)), FadeIn(same), FadeIn(fe),
                  run_time=1.45)

        # s4: zero, minus U, V minus U
        self.at("s4")
        self.play(par.animate.set_fill(BLUE, 0.05).set_stroke(opacity=0.2), sm.animate.set_opacity(0.3),
                  cp.animate.set_opacity(0.3), trail.animate.set_opacity(0.2), run_time=0.4)
        z = dot(p.c2p(0, 0), color=INK, r=0.1)
        zl = X("0 = (0, 0)", color=PAPER, size=36).move_to([cx, -1.05, 0])
        self.at("25.36s")
        self.play(FadeIn(z, scale=2), FadeIn(zl), run_time=0.5)
        mu = pvec(p, -U, width=6)
        mul = X("-U", "= (-3, -5)", size=36)
        mul[0].set_color(BLUE)
        mul.move_to([cx, -1.85, 0])
        mut = X("-U", color=BLUE, size=34).next_to(mu.get_center(), LEFT, buff=0.12)
        self.at("26.68s")
        self.play(GrowArrow(mu), FadeIn(mul), FadeIn(mut), run_time=0.8)
        vu = vec(p.c2p(*U), p.c2p(*V), color="#8fc0ff", width=6)
        vul = X("V - U", "= (4, -3)", size=36)
        vul[0].set_color(BLUE)
        vul.move_to([cx, -2.65, 0])
        vut = X("V - U", color=BLUE, size=32).move_to(p.c2p(5.3, 4.5))
        self.at("31.12s")
        self.play(GrowArrow(vu), FadeIn(vul), FadeIn(vut), run_time=0.8)
        self.finish()
