import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

XYC = np.array([3.55, -0.5, 0])
UXY = 0.92
RO = np.array([-6.0, -2.55, 0])     # origin of the r-theta plane
UR, UT = 1.55, 0.7

RECTS = [((1.0, 2.0), (PI / 6, PI / 2), BLUE, "19.36s"),
         ((0.5, 1.5), (PI, 5 * PI / 4), LILAC, None),
         ((2.0, 2.5), (4 * PI / 3, 11 * PI / 6), TEAL, None)]
# the point P (for example): r = 2, theta = 40 degrees
PR, PT = 2.0, math.radians(40)
assert abs(math.hypot(PR * math.cos(PT), PR * math.sin(PT)) - PR) < 1e-12


def xy(x, y):
    return XYC + UXY * np.array([x, y, 0])


def rt(r, t):
    return RO + np.array([UR * r, UT * t, 0])


class F30(Base):
    """S10.1 Polar: rectangles become sectors. The rectangle dealt out as spokes."""

    def strips(self, rr, tt, color, n=16):
        (r1, r2), (t1, t2) = rr, tt
        d = (t2 - t1) / n
        ss, ws = VGroup(), VGroup()
        for i in range(n):
            a = t1 + i * d
            s = Polygon(rt(r1, a), rt(r2, a), rt(r2, a + d), rt(r1, a + d)).set_stroke(color, 1, opacity=0.6).set_fill(color, 0.45)
            w = AnnularSector(inner_radius=UXY * r1, outer_radius=UXY * r2, angle=d, start_angle=a, arc_center=XYC)
            w.set_stroke(color, 1, opacity=0.6).set_fill(color, 0.45)
            ss.add(s)
            ws.add(w)
        return ss, ws

    def outline(self, rr, tt, color):
        (r1, r2), (t1, t2) = rr, tt
        return AnnularSector(inner_radius=UXY * r1, outer_radius=UXY * r2, angle=t2 - t1, start_angle=t1,
                             arc_center=XYC).set_fill(opacity=0).set_stroke(color, 3.5)

    def construct(self):
        # the xy-plane and a point P
        R = 2.65
        xa = Line(xy(-R, 0), xy(R, 0)).set_stroke(AXIS, 2)
        ya = Line(xy(0, -R), xy(0, R)).set_stroke(AXIS, 2)
        xl = X("x", color=DIM, size=30).next_to(xy(R, 0), DOWN, buff=0.1)
        yl = X("y", color=DIM, size=30).next_to(xy(0, R), LEFT, buff=0.1)
        P = xy(PR * math.cos(PT), PR * math.sin(PT))
        Pd = dot(P, INK, 0.08)
        Pl = X("P", color=INK, size=32).next_to(Pd, UR, buff=0.04)
        self.at("3.28s")
        self.play(FadeIn(VGroup(xa, ya, xl, yl)), FadeIn(Pd, scale=2), FadeIn(Pl), run_time=0.6)
        seg = Line(XYC, P).set_stroke(TEAL, 4)
        rl = X("r", color=TEAL, size=32).move_to((XYC + P) / 2 + 0.25 * UL)
        self.at("5.76s")
        self.play(Create(seg), FadeIn(rl), run_time=0.5)
        arc = Arc(radius=0.55, start_angle=0, angle=PT, arc_center=XYC).set_stroke(TEAL, 3)
        tl = X(r"\theta", color=TEAL, size=30).move_to(XYC + 0.85 * np.array([math.cos(PT / 2), math.sin(PT / 2), 0]))
        self.at("8.08s")
        self.play(Create(arc), FadeIn(tl), run_time=0.5)
        fx = X(r"x = r\cos\theta", color=INK, size=38).move_to([5.3, 2.6, 0], aligned_edge=LEFT).shift(1.4 * LEFT)
        dx = DashedLine(P, xy(PR * math.cos(PT), 0), dash_length=0.08).set_stroke(SLATE, 2)
        self.at("9.60s")
        self.play(Write(fx), Create(dx), run_time=0.6)
        fy = X(r"y = r\sin\theta", color=INK, size=38).next_to(fx, DOWN, buff=0.18, aligned_edge=LEFT)
        dy = DashedLine(P, xy(0, PR * math.sin(PT)), dash_length=0.08).set_stroke(SLATE, 2)
        self.at("12.00s")
        self.play(Write(fy), Create(dy), run_time=0.6)

        # s1: the r-theta plane and the function F between the planes
        ra = Line(rt(0, 0), rt(2.7, 0)).set_stroke(AXIS, 2)
        ta = Line(rt(0, 0), rt(0, TAU + 0.25)).set_stroke(AXIS, 2)
        ticks = VGroup()
        for r in (1, 2):
            ticks.add(Line(rt(r, 0) + 0.07 * DOWN, rt(r, 0) + 0.07 * UP).set_stroke(AXIS, 2),
                      N(str(r), size=22, color=DIM).next_to(rt(r, 0), DOWN, buff=0.12))
        for t, s in ((PI / 2, r"\tfrac{\pi}{2}"), (PI, r"\pi"), (3 * PI / 2, r"\tfrac{3\pi}{2}"), (TAU, r"2\pi")):
            ticks.add(Line(rt(0, t) + 0.07 * LEFT, rt(0, t) + 0.07 * RIGHT).set_stroke(AXIS, 2),
                      X(s, color=DIM, size=28).next_to(rt(0, t), LEFT, buff=0.1))
        ral = X("r", color=DIM, size=30).next_to(rt(2.7, 0), RIGHT, buff=0.1)
        tal = X(r"\theta", color=DIM, size=30).next_to(rt(0, TAU + 0.25), RIGHT, buff=0.1)
        Fa = Arrow([-1.55, 0.2, 0], [0.55, 0.2, 0], buff=0, color=LILAC, stroke_width=5, tip_length=0.22)
        Fl = X("F", color=LILAC, size=38).next_to(Fa, UP, buff=0.1)
        self.at("15.36s")
        self.play(FadeOut(VGroup(seg, rl, arc, tl, dx, dy, Pd, Pl)),
                  FadeIn(VGroup(ra, ta, ticks, ral, tal)), GrowArrow(Fa), FadeIn(Fl), run_time=0.8)

        ring = VGroup(*[DashedVMobject(Circle(radius=UXY * r).move_to(XYC), num_dashes=60, dashed_ratio=0.4).set_stroke(SLATE, 1.6, opacity=0.6)
                        for r in (1, 2)])
        for i, (rr, tt, color, _) in enumerate(RECTS):
            (r1, r2), (t1, t2) = rr, tt
            box = Polygon(rt(r1, t1), rt(r2, t1), rt(r2, t2), rt(r1, t2)).set_stroke(color, 3).set_fill(color, 0.12)
            ss, ws = self.strips(rr, tt, color)
            if i == 0:
                fe = note("for example").next_to(box, RIGHT, buff=0.12)
                self.at("18.24s")
                self.play(FadeIn(box), FadeIn(ss), FadeIn(fe), run_time=0.5)
                self.at("19.36s")
                deal = 1.6
            elif i == 1:
                self.at("23.60s")
                self.play(FadeIn(box), FadeIn(ss), run_time=0.25)
                deal = 1.0
            else:
                self.at("26.08s")
                self.play(FadeIn(box), FadeIn(ss), run_time=0.25)
                deal = 1.3
            moved = ss.copy()
            self.play(LaggedStart(*[Transform(m, w, path_arc=-(t1 + (k + 0.5) * (t2 - t1) / 16) * 0.6)
                                    for k, (m, w) in enumerate(zip(moved, ws))], lag_ratio=0.12), run_time=deal)
            ol = self.outline(rr, tt, color)
            if i == 0:
                self.at("22.16s")
                self.play(Create(ol), run_time=0.5)
                self.at("22.80s")
                self.play(Create(ring), run_time=0.6)
            elif i == 1:
                self.at("25.04s")
                self.play(Create(ol), run_time=0.45)
            else:
                self.play(Create(ol), run_time=self.fit(0.4, "28.16s"))
        cap = mixed("rectangles in ", "$r$", " and ", r"$\theta$", " are curved pieces in ", "$x$", " and ", "$y$", size=26, color=INK, tex_size=36)
        cap.move_to([-6.3, 2.55, 0], aligned_edge=LEFT)
        self.at("28.16s")
        self.play(FadeIn(cap), run_time=0.6)
        self.finish()
