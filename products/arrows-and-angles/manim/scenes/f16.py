import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F16(Base):
    """S4.2 The angle. Showpiece: a ValueTracker driving an always_redraw family:
    theta opens to a right angle, and V, its arc and the readouts follow it down to 0."""

    def construct(self):
        Uv, Vv = np.array([2.4, 0.8]), np.array([0.6, 2.2])
        nU, nV = float(np.linalg.norm(Uv)), float(np.linalg.norm(Vv))
        aU = math.degrees(math.atan2(Uv[1], Uv[0]))
        aV = math.degrees(math.atan2(Vv[1], Vv[0]))
        th0 = aV - aU
        assert f"{aU:.1f}" == "18.4" and f"{th0:.1f}" == "56.3"
        assert f"{math.cos(math.radians(th0)):.2f}" == "0.55" and f"{nU * nV * math.cos(math.radians(th0)):.2f}" == "3.20"

        S = 0.9
        p = plane((-3, 4), (-1, 3), unit=S, center=[-4.1, -1.9, 0])
        O = p.c2p(0, 0)
        ud = np.array([math.cos(math.radians(aU)), math.sin(math.radians(aU)), 0])

        def tip(deg_from_x, r):
            a = math.radians(deg_from_x)
            return O + S * r * np.array([math.cos(a), math.sin(a), 0])
        U = vec(O, tip(aU, nU))
        Vs = vec(O, tip(aV, nV))
        Ul = X("U", color=BLUE, size=36).next_to(U.get_end(), DOWN, buff=0.1)
        Vl = X("V", color=BLUE, size=36).next_to(Vs.get_end(), LEFT, buff=0.1)
        fe = note("for example").move_to([-4.6, -3.05, 0])
        self.add(p, U, Vs, Ul, Vl, fe)

        # the axes turn until x' runs along U
        R = 2.4
        ax2 = VGroup(DashedLine(O - R * RIGHT, O + 3.0 * RIGHT, dash_length=0.12),
                     DashedLine(O - 1.0 * UP, O + R * UP, dash_length=0.12)).set_stroke(SLATE, 2.5)
        xl = X("x'", color=SLATE, size=34).move_to(O + 3.3 * RIGHT)
        yl = X("y'", color=SLATE, size=34).move_to(O + (R + 0.3) * UP)
        def follow(lab, k, r):
            lab.add_updater(lambda m: m.move_to(O + r * normalize(ax2[k].get_end() - O)))
        follow(xl, 0, 3.3)
        follow(yl, 1, R + 0.3)
        self.at("2.72s")
        self.play(FadeIn(ax2), FadeIn(xl), FadeIn(yl), run_time=0.3)
        self.play(Rotate(ax2, aU * DEGREES, about_point=O), run_time=2.2)
        xl.clear_updaters(); yl.clear_updaters()

        # s1: coordinates in the turned axes
        Ul2 = X(r"(\|U\|,\ 0)", color=BLUE, size=36).next_to(U.get_end(), RIGHT, buff=0.12).shift(0.3 * DOWN)
        self.at("7.60s")
        self.play(ReplacementTransform(Ul, Ul2), run_time=0.6)
        Vl2 = X(r"(\|V\|\cos\theta,\ \|V\|\sin\theta)", color=BLUE, size=34)
        Vl2.next_to(Vs.get_end(), RIGHT, buff=0.15).shift(0.25 * UP)
        self.at("9.20s")
        self.play(ReplacementTransform(Vl, Vl2), run_time=0.8)

        th = ValueTracker(th0)
        V = always_redraw(lambda: vec(O, tip(aU + th.get_value(), nV)))
        arc = always_redraw(lambda: Arc(radius=0.6, start_angle=aU * DEGREES, angle=th.get_value() * DEGREES,
                                        arc_center=O).set_stroke(TEAL, 4))
        thl = always_redraw(lambda: X(r"\theta", color=TEAL, size=34).move_to(
            O + 0.95 * np.array([math.cos(math.radians(aU + th.get_value() / 2)),
                                 math.sin(math.radians(aU + th.get_value() / 2)), 0])))

        def place_vl(m):
            m.next_to(V.get_end(), RIGHT, buff=0.15).shift(0.25 * UP)
        self.remove(Vs)
        self.add(V)
        self.at("14.72s")
        self.play(Create(arc), FadeIn(thl), run_time=0.7)

        # s2: the dot product of the coordinate pairs
        f1 = X(r"U\cdot V", "=", r"\|U\|\,\|V\|\cos\theta", "+", r"0\cdot\|V\|\sin\theta", size=40, color=INK)
        f1.move_to([3.4, 2.35, 0])
        f2 = X(r"U\cdot V", "=", r"\|U\|\,\|V\|\cos\theta", size=44, color=INK).move_to([3.4, 2.35, 0])
        for f in (f1, f2):
            f[2].set_color(TEAL)
        self.at("16.48s")
        self.play(Write(f1), run_time=1.2)
        self.at("20.08s")
        self.play(ReplacementTransform(f1, f2), run_time=0.7)

        # readouts, rebuilt every frame from the tracker
        def readout(tex, fn, deg=False, places=2):
            def build():
                v = fn(th.get_value())
                lab = X(tex, color=INK, size=36)
                num = DecimalNumber(abs(v) if abs(v) < 5e-4 else v, num_decimal_places=places, font_size=36,
                                    color=TEAL)
                g = VGroup(lab, num).arrange(RIGHT, buff=0.18)
                if deg:
                    g.add(X(r"^\circ", color=TEAL, size=36).next_to(num, RIGHT, buff=0.03).align_to(num, UP))
                g.move_to([1.2, 0, 0], aligned_edge=LEFT)
                return g
            return build
        r_th = always_redraw(lambda: readout(r"\theta \approx", lambda t: t, deg=True, places=1)().shift(1.25 * UP))
        r_cos = always_redraw(lambda: readout(r"\cos\theta \approx", lambda t: math.cos(math.radians(t)))().shift(0.45 * UP))
        r_uv = always_redraw(lambda: readout(r"U\cdot V \approx", lambda t: nU * nV * math.cos(math.radians(t)))()
                             .shift(0.35 * DOWN))
        self.play(FadeIn(r_th), FadeIn(r_cos), FadeIn(r_uv), run_time=self.fit(0.6, "s3"))

        # s3: theta opens to 90 degrees
        Vl2.add_updater(place_vl)
        self.at("s3")
        self.play(th.animate.set_value(90), run_time=2.4, rate_func=smooth)
        Vl2.clear_updaters()
        ra = RightAngle(Line(O, O + ud), Line(O, O + np.array([-ud[1], ud[0], 0])), length=0.35,
                        color=TEAL, stroke_width=4)
        for r in (r_th, r_cos, r_uv):
            r.clear_updaters()
        cz = VGroup(X(r"\cos\theta =", color=INK, size=36), DecimalNumber(0, num_decimal_places=2, font_size=36, color=TEAL)
                    ).arrange(RIGHT, buff=0.18).move_to(r_cos, aligned_edge=LEFT)
        uz = VGroup(X(r"U\cdot V =", color=INK, size=36), DecimalNumber(0, num_decimal_places=2, font_size=36, color=TEAL)
                    ).arrange(RIGHT, buff=0.18).move_to(r_uv, aligned_edge=LEFT)
        tz = VGroup(X(r"\theta =", color=INK, size=36), DecimalNumber(90, num_decimal_places=1, font_size=36, color=TEAL)
                    ).arrange(RIGHT, buff=0.18).move_to(r_th, aligned_edge=LEFT)
        tz.add(X(r"^\circ", color=TEAL, size=36).next_to(tz[1], RIGHT, buff=0.03).align_to(tz[1], UP))
        self.at("24.00s")
        self.play(FadeOut(arc), FadeOut(thl), Create(ra), ReplacementTransform(r_th, tz),
                  ReplacementTransform(r_cos, cz), ReplacementTransform(r_uv, uz), run_time=0.6)
        orth = T("orthogonal", size=28, color=TEAL).move_to([1.2, -1.25, 0], aligned_edge=LEFT)
        orth2 = note("perpendicular  ⇔  dot product 0", size=20, color=DIM).next_to(orth, DOWN, buff=0.1).align_to(orth, LEFT)
        self.at("29.92s")
        self.play(FadeIn(orth), FadeIn(orth2), run_time=0.6)

        # s4: back to the pair; the identity gives the Law of Cosines
        self.at("s4")
        arc2 = Arc(radius=0.6, start_angle=aU * DEGREES, angle=th0 * DEGREES, arc_center=O).set_stroke(TEAL, 4)
        thl2 = X(r"\theta", color=TEAL, size=34).move_to(
            O + 0.95 * np.array([math.cos(math.radians(aU + th0 / 2)), math.sin(math.radians(aU + th0 / 2)), 0]))
        Vl2.add_updater(place_vl)
        self.play(FadeOut(VGroup(tz, cz, uz, orth, orth2)), FadeOut(ra), th.animate.set_value(th0), run_time=0.9)
        Vl2.clear_updaters()
        self.play(FadeIn(arc2), FadeIn(thl2), FadeOut(Vl2), run_time=0.25)
        idn = X(r"\|U - V\|^2", "=", r"\|U\|^2", "+", r"\|V\|^2", "-", "2", r"\,U\cdot V", size=32, color=INK)
        idf = X(r"\|U - V\|^2", "=", r"\|U\|^2", "+", r"\|V\|^2", "-", "2", r"\,\|U\|\,\|V\|\cos\theta", size=32, color=INK)
        box = RoundedRectangle(corner_radius=0.16, width=idf.width + 0.44, height=idf.height + 0.44)
        box.set_stroke(SLATE, 1.6).set_fill(GRID, 1).move_to([6.5 - (idf.width + 0.44) / 2, 0.55, 0])
        idn.move_to(box).align_to(box, LEFT).shift(0.22 * RIGHT)
        kd = VGroup(box, idn)
        kd.shift(4 * RIGHT)
        self.at("32.24s")
        self.play(kd.animate.shift(4 * LEFT), run_time=0.8)
        new = X(r"\,\|U\|\,\|V\|\cos\theta", size=32, color=TEAL).move_to(idn[7], aligned_edge=LEFT)
        Vt, Ut = V.get_end(), U.get_end()
        cseg = DashedLine(Ut, Vt, dash_length=0.08).set_stroke(SLATE, 2.5)
        la = X("a", color=AMBER, size=34).next_to((O + Ut) / 2, DOWN + 0.2 * RIGHT, buff=0.1)
        lb = X("b", color=AMBER, size=34).next_to((O + Vt) / 2, LEFT, buff=0.12)
        lc = X("c", color=AMBER, size=34).next_to((Ut + Vt) / 2, UR, buff=0.06)
        abc = mixed("$a = \\|U\\|$", ",  ", "$b = \\|V\\|$", ",  ", "$c = \\|U - V\\|$", size=20, color=AMBER, tex_size=32)
        abc.next_to(kd, DOWN, buff=0.3)
        self.at("33.84s")
        self.play(ReplacementTransform(idn[7], new), Create(cseg), FadeIn(VGroup(la, lb, lc, abc)), run_time=0.45)
        law = X(r"c^2 = a^2 + b^2 - 2ab\cos\theta", size=44, color=INK).move_to([3.3, -1.75, 0])
        lawn = T("the Law of Cosines", size=22, color=DIM).next_to(law, DOWN, buff=0.15)
        self.at("34.32s")
        self.play(Write(law), FadeIn(lawn), run_time=0.9)
        self.finish()
