import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

z, w = 1 + 1j, 1 + 2j
assert z * w == -1 + 3j and z + w == 2 + 3j
assert abs(abs(z * w) - math.sqrt(10)) < 1e-12 and abs(z + w) <= abs(z) + abs(w)
aw = math.degrees(math.atan2(2, 1))
assert f"{aw:.1f}" == "63.4" and f"{aw + 45:.1f}" == "108.4" and abs(math.degrees(np.angle(z * w)) - (aw + 45)) < 1e-9


class F18(Base):
    """S9.1 Toolkit: complex numbers as points. Multiplying by z as a stretch and a turn, landing on the rule's answer."""

    def construct(self):
        S = 30
        r1a = mixed("$z = x + iy$", " is the point ", "$(x, y)$", size=22, color=INK)
        r1b = X(r"(x+iy)(u+iv) = (xu - yv) + i(yu + xv)", size=S, color=INK)
        r1c = X(r"(1+i)(1+2i) = (1 - 2) + i(1 + 2) = -1 + 3i", size=S - 2, color=PAPER)
        row1 = VGroup(r1a, r1b, r1c).arrange(DOWN, buff=0.12, aligned_edge=LEFT)
        row2 = VGroup(mixed("Size: ", r"$|z| = \|(x, y)\|$", size=22, color=INK),
                      mixed("triangle inequality: ", r"$|z + w| \le |z| + |w|$", size=22, color=INK)).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
        row3 = VGroup(mixed("Polar form ", r"$z = r(\cos\theta + i\sin\theta)$", ":", size=22, color=INK),
                      T("multiplying: lengths multiply, angles add", size=22, color=INK)).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
        row4 = VGroup(T("Extreme Value Theorem", size=22, color=INK, weight=BOLD),
                      T("A continuous function on a closed,", size=22, color=INK),
                      T("bounded set has a minimum there.", size=22, color=INK)).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
        row4[0].shift(0.05 * UP)
        card_ = toolkit_card("Complex numbers as points", [row1, row2, row3, row4], width=6.55, row_buff=0.3)
        p = plane((-1.5, 2.5), (-0.5, 3.5), unit=0.92, center=[2.05, -1.55, 0])
        p.shift([2.05, -1.55, 0] - p.c2p(0, 0) + np.array([0, 0, 0]))
        O = p.c2p(0, 0)
        re_l = T("Re", size=18, color=DIM).next_to(p.c2p(2.5, 0), DOWN, buff=0.08)
        im_l = T("Im", size=18, color=DIM).next_to(p.c2p(0, 3.5), RIGHT, buff=0.1)
        self.at("0.48s")
        self.play(FadeIn(card_.box), FadeIn(card_.title), FadeIn(p), FadeIn(re_l), FadeIn(im_l), run_time=0.8)

        def P(c):
            return p.c2p(c.real, c.imag)
        self.at("s1")
        self.play(FadeIn(r1a), run_time=0.6)
        zd = dot(P(z), color=INK, r=0.08)
        zl = X("1 + i", size=28, color=INK).next_to(zd, RIGHT, buff=0.12)
        fe = note("for example").move_to(p.c2p(1.4, -0.35))
        self.at("6.68s")
        self.play(FadeIn(zd, scale=2), FadeIn(zl), FadeIn(fe), run_time=0.5)
        self.at("8.32s")
        self.play(Write(r1b), run_time=0.8)
        self.play(FadeIn(r1c), run_time=self.fit(0.6, "s2"))

        # s2: size and the triangle
        self.at("s2")
        self.play(FadeIn(row2[0]), run_time=0.5)
        arm = vec(O, P(z), color=TEAL, width=5)
        arml = X(r"|1+i| = \sqrt2", size=26, color=TEAL).next_to(P(z), DR, buff=0.05).shift(0.15 * DOWN)
        self.at("11.24s")
        self.play(GrowArrow(arm), FadeIn(arml), FadeOut(zl), run_time=0.6)
        wz = vec(P(z), P(z + w), color=LILAC, width=5)
        sm = vec(O, P(z + w), color=TEAL, width=6)
        tri = X(r"\sqrt{13} \le \sqrt2 + \sqrt5", size=28, color=TEAL).next_to(P(z + w), RIGHT, buff=0.15)
        self.at("13.84s")
        self.play(FadeIn(row2[1]), GrowArrow(wz), run_time=0.5)
        self.play(GrowArrow(sm), FadeIn(tri), run_time=self.fit(0.6, "s3"))

        # s3: multiplying by z as a stretch and a turn
        wa = vec(O, P(w), color=LILAC, width=5)
        wl = X("w = 1 + 2i", size=26, color=LILAC).next_to(P(w), LEFT, buff=0.1)
        self.at("s3")
        self.play(FadeIn(row3), FadeOut(VGroup(wz, sm, tri, arml)), FadeIn(wa), FadeIn(wl), run_time=0.8)
        aw_arc = Arc(radius=0.55, start_angle=0, angle=math.radians(aw), arc_center=O).set_stroke(LILAC, 3)
        zarc = Arc(radius=0.4, start_angle=0, angle=PI / 4, arc_center=O).set_stroke(TEAL, 4)
        stl = X(r"\sqrt5\cdot\sqrt2 = \sqrt{10}", size=26, color=LILAC).move_to(p.c2p(2.2, 2.6))
        self.at("17.44s")
        self.play(wa.animate.scale(math.sqrt(2), about_point=O), wl.animate.shift(P(w * math.sqrt(2)) - P(w)), FadeIn(stl),
                  FadeIn(aw_arc), Create(zarc), run_time=0.9)
        zarc2 = Arc(radius=0.4, start_angle=math.radians(aw), angle=PI / 4, arc_center=O).set_stroke(TEAL, 4)
        lab = VGroup(X(r"-1 + 3i", size=26, color=LILAC).next_to(P(z * w), UP, buff=0.1),
                     X(r"\approx 108.4^\circ", size=26, color=LILAC).move_to(O + np.array([-0.8, 0.28, 0])))
        self.at("19.00s")
        self.play(Rotate(wa, PI / 4, about_point=O), FadeOut(wl), TransformFromCopy(zarc, zarc2), run_time=0.9)
        self.play(FadeIn(lab), Indicate(r1c[0][-5:], color=LILAC, scale_factor=1.1), run_time=self.fit(0.35, "s4", margin=0))

        # s4: the Extreme Value Theorem
        self.at("s4")
        self.play(FadeIn(row4), run_time=0.6)
        dc = np.array([5.65, 1.1, 0])
        disk = Circle(radius=0.6, arc_center=dc).set_stroke(BLUE, 3).set_fill(BLUE, 0.15)
        self.at("22.04s")
        self.play(Create(disk), run_time=0.6)
        md = dot(dc + 0.9 * UP, color=AMBER, r=0.08).set_opacity(0)
        ill = note("illustration").next_to(disk, DOWN, buff=0.1)
        self.add(md)
        self.at("23.88s")
        self.play(md.animate.move_to(dc + 0.6 * DOWN).set_opacity(1), FadeIn(ill), run_time=0.6, rate_func=rush_into)
        # s5: into the corner
        dk = cpx_dock()
        sk = VGroup(p, re_l, im_l, zd, fe, arm, wa, stl, aw_arc, zarc, zarc2, lab, disk, md, ill)
        self.at("25.12s")
        self.play(FadeOut(sk), to_dock(card_, dk), run_time=0.8)
        self.finish()
