import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F17(Base):
    """S4.3 Pause: the angle between (1, 2) and (3, 1). Countdown ring; then the protractor
    from S0.2 returns (callback), and this time it has a plane to sit on."""

    def construct(self):
        Uv, Vv = np.array([1.0, 2.0]), np.array([3.0, 1.0])
        assert Uv @ Vv == 5 and Uv @ Uv == 5 and Vv @ Vv == 10
        c = (Uv @ Vv) / (np.linalg.norm(Uv) * np.linalg.norm(Vv))
        assert abs(c - 1 / math.sqrt(2)) < 1e-12 and abs(math.degrees(math.acos(c)) - 45) < 1e-9
        aU = math.degrees(math.atan2(2, 1))
        aV = math.degrees(math.atan2(1, 3))

        p = plane((-1, 4), (-1, 3), unit=0.95, center=[-4.55, -0.95, 0])
        O = p.c2p(0, 0)
        U = pvec(p, (1, 2))
        V = pvec(p, (3, 1))
        Ul = X("U = (1, 2)", color=BLUE, size=34).next_to(U.get_end(), UP, buff=0.1)
        Vl = X("V = (3, 1)", color=BLUE, size=34).next_to(V.get_end(), RIGHT, buff=0.12)
        arc = Arc(radius=0.7, start_angle=aV * DEGREES, angle=(aU - aV) * DEGREES, arc_center=O).set_stroke(TEAL, 4)
        mid = math.radians((aU + aV) / 2)
        lp = O + 1.05 * np.array([math.cos(mid), math.sin(mid), 0])
        q = T("?", size=30, color=INK).move_to(lp)
        self.at("0.56s")
        self.play(FadeIn(p), GrowArrow(U), GrowArrow(V), FadeIn(Ul), FadeIn(Vl), run_time=0.9)
        self.play(Create(arc), FadeIn(q), run_time=0.5)
        qc = card(mixed("What's the angle between ", "$(1, 2)$", " and ", "$(3, 1)$", "?", size=24, color=INK), pad=0.22)
        qc.move_to([-6.45 + qc.width / 2, -2.65, 0])
        self.at("3.44s")
        self.play(FadeIn(qc, shift=0.15 * UP), run_time=0.6)

        # s1: your turn -- only the ring moves
        ring = self.ring()
        self.at("4.56s")
        self.play(FadeIn(ring), run_time=0.3)
        self.countdown()

        # s2: the dot product and the norms
        x0 = 0.9
        l1 = X(r"U\cdot V", "=", r"1\cdot 3 + 2\cdot 1", "=", "5", size=42, color=INK)
        l1[0].set_color(TEAL)
        l2 = X(r"\|U\|", "=", r"\sqrt5", size=42, color=INK)
        l3 = X(r"\|V\|", "=", r"\sqrt{10}", size=42, color=INK)
        for l in (l2, l3):
            l[0].set_color(TEAL)
        l1.move_to([x0, 1.8, 0], aligned_edge=LEFT)
        l2.move_to([x0, 0.95, 0], aligned_edge=LEFT)
        l3.move_to([x0, 0.1, 0], aligned_edge=LEFT)
        self.at("s2")
        self.play(FadeOut(ring), run_time=0.4)
        self.at("10.11s")
        self.play(Write(l1), run_time=0.8)
        self.at("11.99s")
        self.play(Write(l2), run_time=0.7)
        self.at("13.15s")
        self.play(Write(l3), run_time=0.7)

        # s3: cos theta
        l4 = X(r"\cos\theta", "=", r"\frac{5}{\sqrt{50}}", size=42, color=INK)
        l4[0].set_color(TEAL)
        l4.move_to([x0, -1.0, 0], aligned_edge=LEFT)
        l5 = X("=", r"\frac{1}{\sqrt2}", size=42, color=INK).next_to(l4, RIGHT, buff=0.2)
        self.at("14.43s")
        self.play(Write(l4), run_time=0.9)
        self.at("17.79s")
        self.play(Write(l5), run_time=0.7)

        # the protractor returns and reads 45 degrees
        pr = protractor(r=1.35)
        needle = Line(ORIGIN, 1.5 * RIGHT).set_stroke(TEAL, 3).rotate(45 * DEGREES, about_point=ORIGIN)
        prg = VGroup(pr, needle)
        prg.rotate(aV * DEGREES, about_point=ORIGIN).shift(O)
        prg.shift(2.5 * RIGHT + 1.2 * UP)
        deg = X(r"45^\circ", color=TEAL, size=36).move_to(O + 1.85 * np.array([math.cos(mid), math.sin(mid), 0]))
        self.at("20.27s")
        self.play(prg.animate.shift(-(2.5 * RIGHT + 1.2 * UP)), ReplacementTransform(q, deg), run_time=0.5)
        ok = check().next_to(l5, RIGHT, buff=0.3)
        th = X(r"\theta = 45^\circ", color=GREEN, size=42).next_to(ok, RIGHT, buff=0.2)
        th.move_to([x0, -2.1, 0], aligned_edge=LEFT)
        ok.next_to(th, RIGHT, buff=0.25)
        self.at("20.83s")
        self.play(FadeIn(th), Create(ok), run_time=0.6)
        self.finish()
