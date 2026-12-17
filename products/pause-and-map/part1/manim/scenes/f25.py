import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *

# the cross-section: the plane edge-on as a line, the unit sphere as a circle on it
CC = np.array([3.65, 0.2, 0])
RS = 1.1
XS = [-2.2, -1.2, -0.5, 0.6, 1.6]


def s2(x):
    """Stereographic projection in the cross-section: (x, 0) -> (2x, x^2 - 1) / (1 + x^2)."""
    return np.array([2 * x, x * x - 1, 0]) / (1 + x * x)


for _x in XS:
    _p = s2(_x)
    assert abs(_p[0] ** 2 + _p[1] ** 2 - 1) < 1e-12           # on the circle
    # on the line through N = (0, 1) and (x, 0)
    assert abs(np.cross(np.array([_x, -1.0]), np.array([_p[0], _p[1] - 1]))) < 1e-12


def sc(p):
    return CC + RS * np.array(p)


class F25(Base):
    """S13.1 Q: turn the sphere, move the plane. Rays from the north pole wrap the plane onto the sphere."""

    def construct(self):
        c = card_p10()
        L = c.lines
        self.play(FadeIn(c.box, shift=0.4 * RIGHT), run_time=0.5)
        line = Line(sc((-2.55, 0, 0)), sc((2.55, 0, 0))).set_stroke(PAPER, 3)
        circ = Circle(radius=RS, arc_center=CC).set_stroke(SLATE, 2.5)
        Np = sc((0, 1, 0))
        nl = X("N", size=30, color=PAPER).next_to(Np, UL, buff=0.08)
        cs = note("cross-section").next_to(line, DOWN, buff=0.12).align_to(line, LEFT).shift(0.3 * LEFT)
        self.at("1.60s")
        self.play(FadeIn(L[0]), FadeIn(L[1]), Create(line), Create(circ), FadeIn(nl), FadeIn(cs), run_time=0.7)
        pts = VGroup(*[Dot(sc((x, 0, 0)), radius=0.08, color=AMBER).set_z_index(3) for x in XS])
        rays = VGroup()
        for x in XS:
            far = sc((x, 0, 0)) if np.linalg.norm(np.array([x, -1.0])) >= np.linalg.norm(s2(x) - np.array([0, 1, 0])) else sc(s2(x))
            rays.add(DashedLine(Np, far, dash_length=0.08).set_stroke(DIM, 1.8))
        self.at("3.68s")
        self.play(FadeIn(pts), Create(rays), run_time=0.4)
        self.play(LaggedStart(*[MoveAlongPath(d, Line(sc((x, 0, 0)), sc(s2(x)))) for d, x in zip(pts, XS)], lag_ratio=0.15),
                  run_time=self.fit(1.4, "7.44s"))
        nh = Circle(radius=0.1).set_stroke(RED, 3).set_fill(BG, 1).move_to(Np).set_z_index(4)
        nr = note("never reached", size=24).set_color(RED).next_to(Np, UR, buff=0.1)
        self.at("7.44s")
        self.play(FadeIn(nh, scale=2), FadeIn(nr), run_time=0.4)
        self.at("8.72s")
        self.play(FadeIn(L[2]), run_time=0.4)
        k = 4
        self.at("9.44s")
        self.play(MoveAlongPath(pts[k], Line(sc(s2(XS[k])), sc((XS[k], 0, 0)))), run_time=0.7)
        self.at("10.72s")
        self.play(FadeIn(L[3]), run_time=0.4)
        self.at("15.04s")
        self.play(FadeIn(L[4]), run_time=0.4)
        arc = Arc(radius=RS + 0.28, start_angle=-0.45 * PI, angle=0.75 * PI, arc_center=CC).set_stroke(LILAC, 4)
        arc.add_tip(tip_length=0.2, tip_width=0.2)
        arc.get_tip().set_color(LILAC)
        al = X(r"L\,?", size=32, color=LILAC).next_to(arc.point_from_proportion(0.35), RIGHT, buff=0.12)
        self.at("16.40s")
        self.play(Create(arc), FadeIn(al), run_time=0.6)
        self.at("17.68s")
        self.play(FadeIn(L[5]), run_time=0.4)
        self.at("22.32s")
        self.play(FadeIn(L[6]), run_time=0.4)
        # a small top view of the plane, its right half shaded, below the cross-section
        tv = np.array([CC[0], -2.0, 0])
        W, H = 2.2, 0.9
        frame = Rectangle(width=W, height=H).set_stroke(SLATE, 1.5).move_to(tv)
        half = Rectangle(width=W / 2, height=H).set_stroke(width=0).set_fill(AMBER, 0.35).move_to(tv + W / 4 * RIGHT)
        tax = VGroup(Line(tv + W / 2 * LEFT, tv + W / 2 * RIGHT), Line(tv + H / 2 * DOWN, tv + H / 2 * UP)).set_stroke(AXIS, 2)
        tl = note("the plane, from above").next_to(frame, UP, buff=0.1).align_to(frame, LEFT)
        q = X("?", size=34, color=AMBER).move_to(tv + W / 4 * RIGHT)
        self.at("24.00s")
        self.play(FadeIn(frame), FadeIn(half), Create(tax), FadeIn(tl), FadeIn(q), run_time=0.5)
        ring = self.ring()
        self.at("25.52s")
        self.play(FadeIn(ring), run_time=0.35)
        self.countdown()
        self.finish()
