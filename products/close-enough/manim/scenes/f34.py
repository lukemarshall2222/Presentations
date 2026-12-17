import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

FLOOR = -2.0     # floor height
DC, DR = np.array([-0.95, -0.95]), 0.55        # the closed disk on the floor (illustration), missing the origin
assert np.linalg.norm(DC) - DR > 0.3


def ang(x, y):
    return math.atan2(y, x)


# highest and lowest of the crease over the disk: cos 2 theta is extreme where theta is extreme over the disk
_pts = [DC + r * np.array([math.cos(a), math.sin(a)]) for r in np.linspace(0, DR, 25) for a in np.linspace(0, TAU, 120)]
TOP = max(_pts, key=lambda q: crease_f(*q))
BOT = min(_pts, key=lambda q: crease_f(*q))
assert crease_f(*TOP) > crease_f(*BOT) + 0.5


class F34(Base):
    """S11.1 What a function of several variables is: the crease as a recap board, each idea drawn onto it.
    Drawn through a fixed orthographic copy of the 3-D camera (view), like the cold open's crease."""

    def construct(self):
        Pv = view(phi=62, theta=-50, s=0.92, o=[2.1, 0.3, 0])

        def P(x, y, z):          # the cold open's proportions: height squashed as in S0.1
            return Pv(1.333 * x, 1.333 * y, 0.643 * z)

        def Pflat(x, y, z):
            return Pv(1.333 * x, 1.333 * y, 0)

        # the Machine at the left, the crease from above at the right
        M = Machine(n_in=2, n_out=2, label="F", w=1.7, dots_in=True, dots_out=True, label_size=40).move_to([-4.6, 0.4, 0])
        nl = X("n", color=BLUE, size=32).next_to(M.slots, LEFT, buff=0.15)
        ml = X("m", color=AMBER, size=32).next_to(M.spouts, RIGHT, buff=0.15)
        cap = T("lists in, lists out", size=26, color=DIM).next_to(M, DOWN, buff=0.35)
        flat = crease_surface(Pflat, r1=2.0, rings=(0.6, 1.0, 1.4, 2.0), spokes=24)
        self.at(0.0)
        self.play(FadeIn(M), FadeIn(nl), FadeIn(ml), FadeIn(flat), run_time=0.6)
        self.play(FadeIn(cap), run_time=0.4)

        # s1: graphs, level sets, curves, arrow fields
        surf = crease_surface(P, r1=2.0, rings=(0.6, 1.0, 1.4, 2.0), spokes=24)
        self.at("6.00s")
        self.play(Transform(flat, surf), run_time=0.45)
        lv = VGroup(*[Line(P(0.3 * math.cos(t), 0.3 * math.sin(t), FLOOR), P(2.0 * math.cos(t), 2.0 * math.sin(t), FLOOR))
                      for t in np.arange(0, TAU, PI / 6)]).set_stroke(AMBER, 1.6, opacity=0.5)
        self.at("6.48s")
        self.play(Create(lv), run_time=0.6)
        cv = ParametricFunction(lambda t: P(1.65 * math.cos(t), 1.65 * math.sin(t), math.cos(2 * t)), t_range=[-0.9, 1.3, 0.02])
        cv.set_stroke(TEAL, 5)
        self.at("7.44s")
        self.play(Create(cv), run_time=0.6)
        arrows = VGroup()
        for x, y, dx, dy in ((-1.6, 0.6, 0.5, 0.2), (-0.6, 1.5, 0.3, -0.45), (1.3, -1.4, -0.4, 0.3), (1.7, 0.5, 0.1, 0.5), (-1.2, -1.5, 0.5, 0.1)):
            arrows.add(vec(P(x, y, FLOOR), P(x + dx, y + dy, FLOOR), color=BLUE, width=3.5, tip=0.14))
        ill = note("illustration").move_to([5.4, -2.65, 0])
        self.at("8.32s")
        self.play(LaggedStart(*[GrowArrow(a) for a in arrows], lag_ratio=0.15), FadeIn(ill), run_time=0.8)

        # s2: continuity, checked from every direction
        q = np.array([1.35, 0.75])
        z = crease_f(*q)
        dd = Polygon(*[P(q[0] + 0.3 * math.cos(a), q[1] + 0.3 * math.sin(a), FLOOR) for a in np.linspace(0, TAU, 40)])
        dd = DashedVMobject(dd, num_dashes=18).set_stroke(BLUE, 3)
        dfl = Polygon(*[P(q[0] + 0.3 * math.cos(a), q[1] + 0.3 * math.sin(a), FLOOR) for a in np.linspace(0, TAU, 40)]).set_stroke(width=0).set_fill(BLUE, 0.2)
        sp = dot(P(q[0], q[1], z), INK, 0.07)
        e = 0.35
        band = VGroup(Line(P(q[0], q[1], z - e), P(q[0], q[1], z + e)).set_stroke(AMBER, 5),
                      *[Line(P(q[0], q[1], z + s * e) + 0.14 * LEFT, P(q[0], q[1], z + s * e) + 0.14 * RIGHT).set_stroke(AMBER, 4) for s in (-1, 1)])
        guide = DashedLine(P(q[0], q[1], FLOOR), P(q[0], q[1], z - e), dash_length=0.06).set_stroke(SLATE, 1.6)
        self.at("9.52s")
        self.play(FadeIn(dfl), Create(dd), FadeIn(sp), Create(guide), FadeIn(band), run_time=0.7)
        ck = check(s=0.3).next_to(band, RIGHT, buff=0.15)
        self.at("13.68s")
        self.play(Create(ck), run_time=0.4)

        # s3: closed, bounded sets: highest, lowest, one delta
        self.at("s3")
        self.play(FadeOut(VGroup(dd, dfl, sp, band, guide, ck, arrows)), run_time=0.3)
        disk_pts = [P(DC[0] + DR * math.cos(a), DC[1] + DR * math.sin(a), FLOOR) for a in np.linspace(0, TAU, 60)]
        disk = Polygon(*disk_pts).set_stroke(BLUE, 3).set_fill(BLUE, 0.22)
        self.at("15.12s")
        self.play(FadeIn(disk), run_time=0.5)
        hi = dot(P(TOP[0], TOP[1], crease_f(*TOP)), GREEN, 0.1)
        hil = T("highest", size=22, color=GREEN).next_to(hi, LEFT, buff=0.12)
        hil = VGroup(bg_rect(hil, buff=0.04, opacity=0.85), hil)
        self.at("18.16s")
        self.play(FadeIn(hi, scale=2), FadeIn(hil), run_time=0.4)
        lo = dot(P(BOT[0], BOT[1], crease_f(*BOT)), RED, 0.1)
        lol = T("lowest", size=22, color=RED).next_to(lo, RIGHT, buff=0.12)
        lol = VGroup(bg_rect(lol, buff=0.04, opacity=0.85), lol)
        self.at("19.12s")
        self.play(FadeIn(lo, scale=2), FadeIn(lol), run_time=0.4)
        sd = 0.18
        a0 = DC + np.array([-0.3, 0.2])
        a1 = DC + np.array([0.3, -0.2])
        skate = DashedVMobject(Polygon(*[P(a0[0] + sd * math.cos(a), a0[1] + sd * math.sin(a), FLOOR) for a in np.linspace(0, TAU, 30)]),
                               num_dashes=12).set_stroke(INK, 2.5)
        self.at("20.64s")
        self.add(skate)
        self.play(skate.animate.shift(P(a1[0], a1[1], FLOOR) - P(a0[0], a0[1], FLOOR)), run_time=0.7)

        # s4: except at a crease like this one
        hole = flat[2]
        self.at("23.44s")
        self.play(hole.animate.set_stroke(RED, 9), run_time=0.5)
        nx = VGroup(cross(s=0.3), T("no value fits", size=26, color=RED)).arrange(RIGHT, buff=0.15)
        nx.next_to(P(0, 0, 1), UP, buff=0.35).shift(0.4 * RIGHT)
        self.at("25.76s")
        self.play(Create(nx[0]), FadeIn(nx[1]), run_time=0.4)
        self.finish()
