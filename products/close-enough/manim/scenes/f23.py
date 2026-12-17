import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

from fractions import Fraction as Fr
HOPS = [Fr(1, 2), Fr(3, 4), Fr(7, 8), Fr(15, 16)]
rad = lambda x, y: min(x, y, 1 - x, 1 - y)
assert [rad(x, Fr(1, 2)) for x in HOPS] == [Fr(1, 2), Fr(1, 4), Fr(1, 8), Fr(1, 16)]
assert abs((1 - 0.6) - 0.4) < 1e-12 and 0.4 + 0.6 == 1


def dotted_square(c, s, color=BLUE, solid=False, width=3):
    sq = Square(side_length=s).move_to(c)
    if solid:
        return sq.set_stroke(color, width)
    return DashedVMobject(sq, num_dashes=56, dashed_ratio=0.4).set_stroke(color, width)


class F23(Base):
    """S7.2 Room to move: interior points. A point hopping halfway to the edge, its ball halving with it."""

    def construct(self):
        # an open ball about A
        A = np.array([-5.0, 1.55, 0])
        R = 0.95
        disc = Circle(radius=R).move_to(A).set_stroke(BLUE, 3).set_fill(BLUE, 0.2)
        Ad = dot(A, INK, 0.06)
        Al = X("A", color=INK, size=30).next_to(Ad, DL, buff=0.03)
        self.at("0.16s")
        self.play(FadeIn(disc), FadeIn(Ad), FadeIn(Al), run_time=0.5)
        rl = Line(A, A + R * np.array([math.cos(0.5), math.sin(0.5), 0])).set_stroke(TEAL, 3)
        rt = X("r", color=TEAL, size=30).next_to(rl.get_center(), UL, buff=0.02)
        self.at("0.96s")
        self.play(Create(rl), FadeIn(rt), run_time=0.5)
        bf = X(r"\|X - A\| < r", color=INK, size=36).next_to(disc, RIGHT, buff=0.3).shift(0.3 * UP)
        self.at("3.76s")
        self.play(Write(bf), run_time=0.7)
        dash = DashedVMobject(Circle(radius=R).move_to(A), num_dashes=30, dashed_ratio=0.4).set_stroke(BLUE, 3)
        ni = note("edge not included").next_to(bf, DOWN, buff=0.15)
        self.at("6.32s")
        self.play(FadeOut(disc.copy().set_fill(opacity=0)), disc.animate.set_stroke(width=0), FadeIn(dash), FadeIn(ni), run_time=0.6)

        # s1: an interior point of a blob
        bc = np.array([-4.4, -1.6, 0])
        pts = [bc + np.array(v) for v in [(-1.6, 0.1, 0), (-1.0, 0.95, 0), (0.2, 0.8, 0), (1.5, 1.0, 0), (1.9, -0.1, 0),
                                          (1.0, -1.0, 0), (-0.4, -0.8, 0), (-1.6, 0.1, 0)]]
        blob = VMobject().set_points_smoothly(pts).set_stroke(BLUE, 2.5).set_fill(BLUE, 0.18)
        ip = bc + np.array([0.2, 0.0, 0])
        ipd = dot(ip, INK, 0.06)
        self.at("9.04s")
        self.play(DrawBorderThenFill(blob), FadeIn(ipd), run_time=0.7)
        ball = Circle(radius=0.5).move_to(ip).set_stroke(TEAL, 3).set_fill(TEAL, 0.15)
        k1 = check().next_to(blob, UP, buff=0.05).shift(1.3 * RIGHT)
        self.at("11.60s")
        self.play(GrowFromCenter(ball), run_time=0.5)
        self.play(Create(k1), run_time=self.fit(0.3, "14.28s"))
        self.at("14.28s")
        self.play(ball.animate(rate_func=there_and_back).scale(1.3), run_time=0.9)

        # s2: the open unit square
        S = 3.1
        sc = np.array([0.15, -0.55, 0])
        o = sc + np.array([-S / 2, -S / 2, 0])
        to = lambda x, y: o + S * np.array([float(x), float(y), 0])
        sq = dotted_square(sc, S)
        sqf = Square(side_length=S).move_to(sc).set_stroke(width=0).set_fill(BLUE, 0.12)
        sql = T("open square", size=24, color=BLUE).next_to(sq, DOWN, buff=0.12)
        self.at("17.68s")
        self.play(FadeIn(sqf), Create(sq), FadeIn(sql), run_time=0.7)
        x0 = HOPS[0]
        p = dot(to(x0, 0.5), INK, 0.06)
        b = Circle(radius=S * float(rad(x0, Fr(1, 2)))).move_to(p.get_center()).set_stroke(TEAL, 2.5).set_fill(TEAL, 0.12)
        self.at("19.28s")
        self.play(FadeIn(p), GrowFromCenter(b), run_time=0.6)
        seg = Line(to(x0, 0.5), to(1, 0.5)).set_stroke(TEAL, 4)
        mf = X(r"r = \min(x,\ y,\ 1 - x,\ 1 - y)", color=TEAL, size=34).move_to([1.3, 2.4, 0])
        self.at("21.60s")
        self.play(Create(seg), Write(mf), run_time=0.8)
        for x, key in zip(HOPS[1:], ("23.84s", "24.56s", "25.04s")):
            r = float(rad(x, Fr(1, 2)))
            nb = Circle(radius=S * r).move_to(to(x, 0.5)).set_stroke(TEAL, 2.5).set_fill(TEAL, 0.12)
            self.at(key)
            self.play(p.animate.move_to(to(x, 0.5)), Transform(b, nb),
                      Transform(seg, Line(to(x, 0.5), to(1, 0.5)).set_stroke(TEAL, 4)), run_time=0.42)
        mc = to(HOPS[-1], 0.5)
        mag = Circle(radius=0.55).move_to(mc + np.array([-0.95, 1.1, 0])).set_stroke(SLATE, 1.6)
        mball = Circle(radius=0.4).move_to(mag).set_stroke(TEAL, 2.5).set_fill(TEAL, 0.12)
        mdot = dot(mag.get_center(), INK, 0.05)
        guide = DashedLine(mc + 0.15 * UL, mag.get_corner(DR) + 0.1 * UL, dash_length=0.05).set_stroke(SLATE, 1.2)
        mt = X("r > 0", color=TEAL, size=32).next_to(mag, LEFT, buff=0.12)
        self.at("25.92s")
        self.play(Create(guide), FadeIn(VGroup(mag, mball, mdot)), FadeIn(mt), run_time=0.7)

        # s3: the closed unit disk
        dc = np.array([4.55, -0.5, 0])
        DRAD = 1.75
        disk = Circle(radius=DRAD).move_to(dc).set_stroke(BLUE, 3).set_fill(BLUE, 0.12)
        dl = T("closed disk", size=24, color=BLUE).next_to(disk, UP, buff=0.12)
        self.at("28.24s")
        self.play(FadeIn(disk), FadeIn(dl), run_time=0.6)
        Od = dot(dc, SLATE, 0.05)
        Ol = X("O", color=SLATE, size=26).next_to(Od, DL, buff=0.02)
        Pp = dc + DRAD * 0.6 * np.array([math.cos(0.6), math.sin(0.6), 0])
        Pd = dot(Pp, INK, 0.06)
        Pl = X("P", color=INK, size=30).next_to(Pd, LEFT, buff=0.08)
        pfe = mixed("for example ", r"$\|P\| = 0.6$", size=20, color=DIM, slant=ITALIC, tex_size=30).next_to(disk, DOWN, buff=0.1)
        self.at("29.92s")
        self.play(FadeIn(VGroup(Od, Ol, Pd, Pl, pfe)), run_time=0.5)
        pb = Circle(radius=DRAD * 0.4).move_to(Pp).set_stroke(TEAL, 2.5).set_fill(TEAL, 0.14)
        pbl = X(r"1 - \|P\| = 0.4", color=TEAL, size=30).move_to([4.55, 2.05, 0])
        self.at("33.20s")
        self.play(GrowFromCenter(pb), FadeIn(pbl), run_time=0.6)
        Qp = Pp + DRAD * 0.3 * np.array([math.cos(-0.9), math.sin(-0.9), 0])
        Qd = dot(Qp, AMBER, 0.06)
        Ql = X("Q", color=AMBER, size=30).next_to(Qd, RIGHT, buff=0.06)
        legs = VGroup(Line(dc, Pp), Line(Pp, Qp)).set_stroke(INK, 2.5)
        straight = DashedLine(dc, Qp, dash_length=0.07).set_stroke(AMBER, 2.5)
        self.at("35.84s")
        self.play(FadeIn(Qd), FadeIn(Ql), Create(legs), Create(straight), run_time=0.8)
        ti = X(r"\|Q\| \le \|Q - P\| + \|P\| < 1", color=INK, size=34).move_to([0.4, -2.85, 0])
        self.at("38.16s")
        self.play(FadeIn(ti), run_time=0.5)
        self.finish()
