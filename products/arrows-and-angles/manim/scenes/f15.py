import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def coord(name, a, b, size=24):
    lab = X(name, color=BLUE, size=size * 1.45)
    nums = N(f"= ({a:.2f}, {b:.2f})", size=size, color=PAPER)
    nums.next_to(lab, RIGHT, buff=0.12)
    return VGroup(lab, nums)


def identity(size=32):
    m = MathTex(r"\|U - V\|^2", "=", r"\|U\|^2", "+", r"\|V\|^2", "-", r"2\,U\cdot V", font_size=size)
    m.set_color(INK)
    return m


class F15(Base):
    """S4.1 Turning the axes changes nothing: a compass card of axes turning under fixed distance rings."""

    def construct(self):
        Uv, Vv = np.array([2.4, 0.8]), np.array([0.6, 2.2])
        th = 30 * DEGREES
        e1, e2 = np.array([math.cos(th), math.sin(th)]), np.array([-math.sin(th), math.cos(th)])
        Un, Vn = (Uv @ e1, Uv @ e2), (Vv @ e1, Vv @ e2)
        assert [f"{x:.2f}" for x in Un] == ["2.48", "-0.51"] and [f"{x:.2f}" for x in Vn] == ["1.62", "1.61"]
        nU2, nV2, nD2, uv = Uv @ Uv, Vv @ Vv, (Uv - Vv) @ (Uv - Vv), Uv @ Vv
        assert [f"{x:.2f}" for x in (nU2, nV2, nD2, uv)] == ["6.40", "5.20", "5.20", "3.20"]
        assert abs((Un[0] * Vn[0] + Un[1] * Vn[1]) - uv) < 1e-12

        S = 0.8
        p = plane((-3, 3), (-3, 3), unit=S, center=[-4.4, -0.55, 0])
        O = p.c2p(0, 0)
        U = pvec(p, tuple(Uv))
        V = pvec(p, tuple(Vv))
        Ul = coord("U", *Uv).next_to(p.c2p(*Uv), RIGHT, buff=0.15)
        Vl = coord("V", *Vv).next_to(p.c2p(*Vv), RIGHT, buff=0.2).shift(0.3 * UP)
        fe = note("for example").move_to([-4.4, -3.05, 0]).align_to(p, LEFT).shift(0.1 * RIGHT)
        self.at("0.24s")
        self.play(FadeIn(p), GrowArrow(U), GrowArrow(V), FadeIn(Ul), FadeIn(Vl), FadeIn(fe), run_time=1.0)

        # s1: a new perpendicular pair turns in
        R = 2.8 * S
        ax2 = VGroup(DashedLine(O - R * RIGHT, O + R * RIGHT, dash_length=0.12),
                     DashedLine(O - R * UP, O + R * UP, dash_length=0.12)).set_stroke(SLATE, 2.5)
        xl = X("x'", color=SLATE, size=34).move_to(O + (R + 0.3) * RIGHT)
        yl = X("y'", color=SLATE, size=34).move_to(O + (R + 0.3) * UP)
        axes2 = VGroup(ax2, xl, yl)
        self.at("2.56s")
        self.play(FadeIn(axes2), run_time=0.35)
        self.play(Rotate(ax2, th, about_point=O), Rotate(xl, th, about_point=O), Rotate(yl, th, about_point=O),
                  run_time=0.9)
        for lab in (xl, yl):
            lab.rotate(-th)

        def sc(v):
            return O + (p.c2p(*v) - O)
        perps = VGroup()
        for w in (Uv, Vv):
            for e in (e1, e2):
                foot = (w @ e) * e
                perps.add(DashedLine(p.c2p(*w), p.c2p(*foot), dash_length=0.07).set_stroke(SLATE, 1.6))
        Ul2 = coord("U", *Un).move_to(Ul, aligned_edge=LEFT)
        Vl2 = coord("V", *Vn).move_to(Vl, aligned_edge=LEFT)
        approx = note("≈ in the turned axes", size=18).next_to(Vl2, UP, buff=0.08).align_to(Vl2, LEFT)
        self.at("4.52s")
        self.play(Create(perps), run_time=0.6)
        self.play(ReplacementTransform(Ul, Ul2), ReplacementTransform(Vl, Vl2), FadeIn(approx), run_time=0.7)

        # s2: distances don't change
        ringU = Circle(radius=math.sqrt(nU2) * S).move_to(O).set_stroke(TEAL, 2.5)
        ringV = Circle(radius=math.sqrt(nV2) * S).move_to(O).set_stroke(TEAL, 2.5)
        self.at("7.16s")
        self.play(Create(ringU), Create(ringV), FadeOut(perps), run_time=0.9)
        self.at("8.32s")
        self.play(Rotate(axes2, 40 * DEGREES, about_point=O, rate_func=there_and_back), run_time=1.0)

        # s3: the identity in both systems
        c1 = identity().move_to([4.05, 1.9, 0])
        c2 = identity().move_to([4.05, 0.05, 0])
        k1 = card(c1, pad=0.22)
        k2 = card(c2, pad=0.22)
        h1 = X("x, y", color=DIM, size=30).next_to(k1, UP, buff=0.08).align_to(k1, LEFT)
        h2 = X("x', y'", color=DIM, size=30).next_to(k2, UP, buff=0.08).align_to(k2, LEFT)
        self.at("10.32s")
        self.play(FadeIn(k1), FadeIn(h1), FadeIn(k2), FadeIn(h2), run_time=1.0)
        ymid = (k1.get_bottom()[1] + h2.get_top()[1]) / 2
        eqs = VGroup(*[X("=", color=TEAL, size=34).move_to([c1[i].get_x(), ymid, 0]) for i in (0, 2, 4)])
        self.at("13.72s")
        self.play(*[c[i].animate.set_color(TEAL) for c in (c1, c2) for i in (0, 2, 4)], FadeIn(eqs), run_time=0.7)
        vals = VGroup(*[N(f"{v:.2f}", size=22, color=TEAL).next_to(c2[i], DOWN, buff=0.38)
                        for i, v in zip((0, 2, 4), (nD2, nU2, nV2))])
        tipU, tipV = p.c2p(*Uv), p.c2p(*Vv)
        seg = DashedLine(tipU, tipV, dash_length=0.08).set_stroke(TEAL, 2.5)
        targets = [(tipU + tipV) / 2, O + ringU.radius * np.array([math.cos(-40 * DEGREES), math.sin(-40 * DEGREES), 0]),
                   O + ringV.radius * np.array([math.cos(-62 * DEGREES), math.sin(-62 * DEGREES), 0])]
        leaders = VGroup(*[Line(v.get_bottom() + 0.06 * DOWN, t).set_stroke(TEAL, 1.4, opacity=0.6)
                           for v, t in zip(vals, targets)])
        self.at("15.12s")
        self.play(Create(seg), FadeIn(vals), Create(leaders), run_time=0.9)

        # s4: so the fourth term can't change
        self.at("17.60s")
        self.play(c1[6].animate.set_color(AMBER), c2[6].animate.set_color(AMBER), run_time=0.6)
        eq4 = X("=", color=AMBER, size=34).move_to([c1[6].get_x(), eqs[0].get_y(), 0])
        uvl = VGroup(X(r"U\cdot V", color=AMBER, size=32), N("= 3.20", size=22, color=AMBER)).arrange(RIGHT, buff=0.12)
        uvl.move_to([0, -1.75, 0]).align_to(k2, RIGHT)
        self.at("19.44s")
        self.play(FadeIn(eq4, shift=0.2 * DOWN), FadeIn(uvl), run_time=0.7)
        cap = T("it measures something real", size=28, color=INK).move_to([4.05, -2.6, 0])
        self.at("26.56s")
        self.play(FadeIn(cap), run_time=0.6)
        self.finish()
