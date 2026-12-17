import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

EX, EY, EZ = np.array([-0.5, -0.42, 0]), np.array([1.0, 0, 0]), np.array([0, 1.0, 0])


def obl(x, y, z, o=ORIGIN, s=1.0):
    """Oblique sketch of a point of R^3 (illustration)."""
    return np.array(o) + s * (x * EX + y * EY + z * EZ)


def badge(k, color=AMBER):
    c = Circle(radius=0.2).set_stroke(color, 2.2).set_fill(BG, 1)
    return VGroup(c, N(str(k), size=22, color=color).move_to(c))


def panel(w=3.7, h=2.7):
    return RoundedRectangle(corner_radius=0.14, width=w, height=h).set_stroke(HAIR, 1.6).set_fill(GRID, 0.5)


class F12(Base):
    """S5.1 Simplices: the simplex filled in by its own coefficients, dot by dot."""

    def construct(self):
        p = plane((-0.4, 1.5), (-0.4, 1.5), unit=2.3, center=[-2.6, -1.7, 0])
        o = p.c2p(0, 0)
        od = dot(o, color=INK)
        self.at("2.00s")
        self.play(FadeIn(p), FadeIn(od, scale=2), run_time=0.5)
        v1, v2 = pvec(p, (1, 0)), pvec(p, (0, 1))
        l1 = X("V_1", size=34, color=BLUE).next_to(v1.get_end(), DOWN, buff=0.12)
        l2 = X("V_2", size=34, color=BLUE).next_to(v2.get_end(), LEFT, buff=0.12)
        self.at("3.52s")
        self.play(GrowArrow(v1), GrowArrow(v2), FadeIn(l1), FadeIn(l2), run_time=0.5)
        rd = VGroup(X(r"c_1V_1 + c_2V_2", size=38, color=INK), X(r"c_1 \ge 0,\ c_2 \ge 0", size=36, color=AMBER)).arrange(DOWN, buff=0.2, aligned_edge=LEFT)
        rd[0][0][0:2].set_color(AMBER); rd[0][0][5:7].set_color(AMBER)
        rd.move_to([2.4, 0.6, 0])
        self.at("4.88s")
        self.play(FadeIn(rd), run_time=0.45)
        rng = np.random.default_rng(3)
        cs = rng.uniform(0, 1.08, size=(120, 2))
        anims, keep = [], VGroup()
        for c1, c2 in cs:
            if c1 + c2 <= 1:
                d = Dot(p.c2p(c1, c2), radius=0.045, color=GOLD)
                keep.add(d)
                anims.append(FadeIn(d, scale=2))
            else:
                d = Dot(p.c2p(c1, c2), radius=0.045, color=RED).set_opacity(0.6)
                anims.append(Succession(FadeIn(d, scale=2), FadeOut(d), lag_ratio=1))
        self.at("5.84s")
        self.play(LaggedStart(*anims, lag_ratio=0.06), run_time=2.6)
        edge = Line(p.c2p(1, 0), p.c2p(0, 1)).set_stroke(GOLD, 3)
        tri_fill = Polygon(o, p.c2p(1, 0), p.c2p(0, 1)).set_stroke(GOLD, 2).set_fill(GOLD, 0.15)
        ineq = X(r"c_1 + c_2 \le 1", size=38, color=AMBER).next_to(rd, DOWN, buff=0.3).align_to(rd, LEFT)
        self.at("8.64s")
        self.play(Create(edge), FadeIn(tri_fill), FadeIn(ineq), run_time=0.6)

        # s1: three panels
        P1, P2, P3 = panel().move_to([-4.45, 0.9, 0]), panel().move_to([0, 0.9, 0]), panel().move_to([4.45, 0.9, 0])
        fig1 = VGroup(p, od, v1, v2, keep, edge, tri_fill)
        self.at("s1")
        self.play(FadeOut(VGroup(rd, ineq, l1, l2)), fig1.animate.scale(0.5).move_to(P1).shift(0.05 * DOWN), FadeIn(P1), run_time=0.6)
        c2 = P2.get_center() + np.array([-0.4, -0.85, 0])
        A, B, C, Oo = obl(1, 0, 0, c2, 1.45), obl(0, 1, 0, c2, 1.45), obl(0, 0, 1, c2, 1.45), c2
        tet_faces = VGroup(Polygon(Oo, A, B), Polygon(Oo, B, C), Polygon(Oo, A, C), Polygon(A, B, C)).set_stroke(width=0).set_fill(SLATE, 0.14)
        tet_edges = VGroup(*[Line(Oo, q).set_stroke(BLUE, 3) for q in (A, B, C)], Line(A, B), Line(B, C), Line(C, A)).set_stroke(width=3)
        for e in tet_edges[3:]:
            e.set_stroke(SLATE, 2)
        el = VGroup(X("E_1", size=28, color=BLUE).next_to(A, DL, buff=0.05), X("E_2", size=28, color=BLUE).next_to(B, RIGHT, buff=0.08),
                    X("E_3", size=28, color=BLUE).next_to(C, UP, buff=0.06))
        tet = VGroup(tet_faces, tet_edges, el)
        self.at("10.48s")
        self.play(FadeIn(P2), FadeIn(tet), run_time=0.6)
        c3 = P3.get_center() + np.array([-0.2, -0.85, 0])
        ax3 = VGroup(*[Line(c3, obl(*v, c3, 1.6)).set_stroke(AXIS, 1.5) for v in ((1, 0, 0), (0, 1, 0), (0, 0, 1))])
        st = Polygon(c3, obl(0, 1, 0, c3, 1.45), obl(0, 0, 1, c3, 1.45)).set_stroke(GOLD, 2.5).set_fill(GOLD, 0.2)
        stl = note("standing in ℝ³", size=20).next_to(P3.get_bottom(), UP, buff=0.12)
        self.at("12.24s")
        self.play(FadeIn(P3), Create(ax3), DrawBorderThenFill(st), FadeIn(stl), run_time=0.7)

        # s2: face and height
        g2 = VGroup(P2, tet)
        g1 = VGroup(P1, fig1)
        self.at("s2")
        self.play(g2.animate.scale(1.25).move_to([0.6, 0.55, 0]), g1.animate.scale(0.9).move_to([-4.6, 0.55, 0]),
                  FadeOut(VGroup(P3, ax3, st, stl)), run_time=0.5)
        self.play(tet_edges[2].animate.set_stroke(opacity=0.3), el[2].animate.set_opacity(0.4), run_time=self.fit(0.4, "15.84s"))
        Oo, A, B, C = tet_edges[0].get_start(), tet_edges[0].get_end(), tet_edges[1].get_end(), tet_edges[2].get_end()
        face = Polygon(Oo, A, B).set_stroke(GOLD, 2.5).set_fill(GOLD, 0.35)
        self.at("15.84s")
        self.play(FadeIn(face), run_time=0.5)
        h = Line(C, Oo).set_stroke(TEAL, 5)
        mk = ral(Oo, C - Oo, B - Oo, s=0.2)
        hl = T("distance", size=24, color=TEAL).next_to(h, LEFT, buff=0.12).shift(0.2 * UP)
        self.at("19.36s")
        self.play(Create(h), Create(mk), FadeIn(hl), run_time=0.6)
        vf = X(r"\text{volume} = \tfrac{1}{n} \times \text{face} \times \text{distance}", size=40, color=INK).move_to([0, -1.75, 0])
        self.at("21.12s")
        self.play(Write(vf), run_time=0.9)
        hf = X(r"\tfrac12\,\text{base} \times \text{height}", size=34, color=GOLD).next_to(P1, DOWN, buff=0.2).shift(0 * UP)
        P1r = g1[0]
        hf.next_to(P1r, DOWN, buff=0.15)
        self.at("22.96s")
        self.play(Indicate(g1, color=GOLD, scale_factor=1.04), FadeIn(hf), run_time=0.7)
        tf = X(r"\tfrac13\,\text{base} \times \text{height}", size=34, color=GOLD).next_to(g2[0], RIGHT, buff=0.2)
        self.at("25.44s")
        self.play(Indicate(g2, color=GOLD, scale_factor=1.03), FadeIn(tf), run_time=0.7)

        # s3: signed volume
        sv = X(r"S(V_1, \dots, V_n) =", r"\pm", r"\,\text{volume}", size=42, color=INK).move_to([0, -2.6, 0])
        sv[0][0].set_color(GOLD)
        self.at("28.32s")
        self.play(Write(sv), run_time=0.8)
        self.at("30.40s")
        self.play(sv[1].animate.set_color(RED), run_time=0.4)
        # the triangle panel's edges take the order badges, the other way round
        pv1, pv2 = fig1[2], fig1[3]
        b2 = badge(2).scale(0.85).next_to(pv1.get_end(), UP, buff=0.08)
        b1 = badge(1).scale(0.85).next_to(pv2.get_end(), RIGHT, buff=0.08)
        neg = T("negatively oriented", size=24, color=RED).next_to(hf, DOWN, buff=0.12)
        self.at("31.84s")
        self.play(FadeIn(b1, scale=1.5), FadeIn(b2, scale=1.5), fig1[6].animate.set_fill(RED, 0.4).set_stroke(RED),
                  fig1[4].animate.set_color(RED), fig1[5].animate.set_stroke(RED), FadeIn(neg), run_time=0.7)
        self.finish()
