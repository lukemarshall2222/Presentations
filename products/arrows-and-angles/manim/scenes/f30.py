import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def frame(center, w=4.0, h=2.75):
    return RoundedRectangle(corner_radius=0.18, width=w, height=h).set_stroke(SLATE, 1.6).set_fill(GRID, 1).move_to(center)


class F30(Base):
    """S9.1 What a list of numbers can do: three cards cut from the video's own pictures,
    then the title underlined by an arrow and an arc."""

    def construct(self):
        cy = 1.6
        xs = [-4.45, 0, 4.45]
        # card 1: a small parallelogram
        f1 = frame([xs[0], cy, 0])
        o = f1.get_center() + np.array([-1.15, -0.55, 0])
        u, v = np.array([1.35, 0.35, 0]), np.array([0.55, 0.95, 0])
        par = Polygon(o, o + u, o + u + v, o + v).set_stroke(width=0).set_fill(BLUE, 0.18)
        a1 = VGroup(par, vec(o, o + u, width=5), vec(o, o + v, width=5), vec(o + v, o + u + v, width=4).set_opacity(0.5),
                    vec(o, o + u + v, color=BLUE, width=5))
        t1 = T("added and scaled", size=22, color=INK).move_to(f1.get_bottom() + 0.38 * UP)
        a1.move_to(f1.get_center() + 0.3 * UP)
        c1 = VGroup(f1, a1, t1)
        self.at("0.00s")
        self.play(FadeIn(c1, shift=0.2 * UP), run_time=0.8)
        # card 2: the Linear Machine with p and q on its side
        f2 = frame([xs[1], cy, 0])
        m = Machine(w=2.2, h=1.25)
        side = X("p", ",", "q", size=36, color=AMBER).move_to(m.side())
        side[1].set_color(DIM)
        mg = VGroup(m, side).scale(0.95).move_to(f2.get_center() + 0.32 * UP)
        t2 = T("decided by a handful of values", size=20, color=INK).move_to(f2.get_bottom() + 0.38 * UP)
        c2 = VGroup(f2, mg, t2)
        self.at("3.20s")
        self.play(FadeIn(c2, shift=0.2 * UP), run_time=0.8)
        # card 3: an angle arc and the formula
        f3 = frame([xs[2], cy, 0])
        p0 = f3.get_center() + np.array([-1.45, 0.05, 0])
        r1 = vec(p0, p0 + np.array([1.2, 0, 0]), width=5)
        r2 = vec(p0, p0 + 1.2 * np.array([math.cos(0.9), math.sin(0.9), 0]), width=5)
        arc = Arc(radius=0.42, start_angle=0, angle=0.9, arc_center=p0).set_stroke(TEAL, 4)
        th = X(r"\theta", size=30, color=TEAL).move_to(p0 + 0.62 * np.array([math.cos(0.45), math.sin(0.45), 0]))
        fm = X(r"U\cdot V = \|U\|\,\|V\|\cos\theta", size=30, color=TEAL).move_to(f3.get_center() + np.array([0.75, 0.75, 0]))
        t3 = T("length and angle", size=22, color=INK).move_to(f3.get_bottom() + 0.38 * UP)
        pic = VGroup(r1, r2, arc, th)
        fm.next_to(pic, DOWN, buff=0.15)
        grp = VGroup(pic, fm)
        grp.move_to(f3.get_center() + 0.3 * UP)
        c3 = VGroup(f3, grp, t3)
        self.at("7.48s")
        self.play(FadeIn(c3, shift=0.2 * UP), run_time=0.8)
        # s4: the cold-open pair, solved
        pair = Pair4(size=22).move_to([0, -0.95, 0])
        solved = VGroup(pair, pair.make_deg(), pair.make_mark())
        self.at("10.48s")
        self.play(FadeIn(solved, shift=0.2 * UP), run_time=0.8)
        # s5: the title
        tA = T("Arrows", size=46, color=INK, weight=BOLD)
        tB = T("and Angles", size=46, color=INK, weight=BOLD)
        title = VGroup(tA, tB).arrange(RIGHT, buff=0.32).move_to([0, -2.35, 0])
        ar = vec(tA.get_corner(DL) + 0.22 * DOWN, tA.get_corner(DR) + 0.22 * DOWN + 0.15 * RIGHT, color=BLUE, width=6)
        ac = ArcBetweenPoints(tB.get_corner(DL) + 0.18 * DOWN, tB.get_corner(DR) + 0.18 * DOWN, angle=-0.35).set_stroke(TEAL, 5)
        self.at("12.64s")
        self.play(c1.animate.set_opacity(0.3), c2.animate.set_opacity(0.3), c3.animate.set_opacity(0.3),
                  solved.animate.set_opacity(0.3), Write(tA), GrowArrow(ar), run_time=0.8)
        self.at("13.52s")
        self.play(Write(tB), Create(ac), run_time=0.8)
        self.finish()
