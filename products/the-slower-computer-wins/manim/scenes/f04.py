"""F04 · A problem and an algorithm (S1.2). Device: a keyhole cut to the problem, and keys that open it."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

HOLE = np.array([0.0, 0.95, 0])


def keyhole_shape():
    c = Circle(radius=0.26).move_to(HOLE + 0.17 * UP)
    t = Polygon(HOLE + np.array([-0.11, 0.1, 0]), HOLE + np.array([0.11, 0.1, 0]),
                HOLE + np.array([0.21, -0.55, 0]), HOLE + np.array([-0.21, -0.55, 0]))
    return Union(c, t)


def key(bits, color=LILAC):
    """A key standing upright: bow at the bottom, blade up, its bit a row of step blocks on the blade's right."""
    blade = Rectangle(width=0.14, height=1.7).set_stroke(color, 2).set_fill(color, 0.55)
    bow = Annulus(inner_radius=0.12, outer_radius=0.3).set_stroke(color, 2).set_fill(color, 0.55)
    bow.next_to(blade, DOWN, buff=-0.02)
    blocks = VGroup()
    y = blade.get_top()[1] - 0.12
    for w in bits:
        b = Rectangle(width=w, height=0.11).set_stroke(color, 1.2).set_fill(color, 0.85)
        b.move_to([blade.get_right()[0] + w / 2, y - 0.055, 0])
        blocks.add(b)
        y -= 0.14
    return VGroup(bow, blade, blocks)


def place_in_lock(k):
    """Shift a key so its blade's top sits in the keyhole's slot."""
    blade = k[1]
    return k.shift(HOLE + 0.05 * UP - blade.get_top())


class F04(Base):
    def construct(self):
        # the problem plate, with a real keyhole cut through it
        rect = RoundedRectangle(corner_radius=0.14, width=3.1, height=2.35).move_to([0, 1.0, 0])
        hole = keyhole_shape()
        plate = Difference(rect, hole).set_stroke(SLATE, 2.4).set_fill(GRID, 1)
        rim = hole.copy().set_fill(opacity=0).set_stroke(SLATE, 2)
        plabel = T("problem", size=26, color=INK).move_to([0, 1.88, 0])
        P = VGroup(plate, rim, plabel)
        self.at("w:problem")
        self.play(FadeIn(P, scale=0.94), run_time=0.6)
        self.add_foreground_mobjects(P)          # everything else passes behind the plate (seen through the hole)

        # s1 · the keyhole's outline is captioned; input and output cards hang at its sides
        self.at("w:statement")
        cap = T("what output goes with each input", size=28, color=INK).move_to([0, 2.75, 0])
        self.play(Write(cap), rim.animate.set_stroke(INK, 2.6), run_time=0.8)
        self.at("w:each input")
        cin = card(T("input", size=26, color=BLUE), color=BLUE, fill=BLUE, opacity=0.12).move_to([-4.4, HOLE[1] + 0.12, 0])
        cout = card(T("output", size=26, color=AMBER), color=AMBER, fill=AMBER, opacity=0.12).move_to([4.4, HOLE[1] + 0.12, 0])
        y = HOLE[1] + 0.12
        dots = DashedLine([cin.get_right()[0] + 0.05, y, 0], [cout.get_left()[0] - 0.05, y, 0],
                          dash_length=0.08, dashed_ratio=0.45).set_stroke(PAPER, 2.5)
        self.play(FadeIn(cin, shift=0.2 * RIGHT), FadeIn(cout, shift=0.2 * LEFT), Create(dots),
                  run_time=self.fit(0.6, "s2"))

        # s2 · on "procedure" a lilac key slides into the hole, behind the plate
        self.at("w:procedure")
        k1 = place_in_lock(key([0.14, 0.24, 0.1, 0.2]))
        self.play(FadeIn(k1, shift=1.3 * UP), run_time=0.7)

        # on "there." it turns, the dotted line goes solid, and the plate swings open a crack
        self.at("w:there")
        solid = Line(dots.get_start(), dots.get_end()).set_stroke(GREEN, 3)
        self.play(Rotate(k1, 0.42 * PI, axis=UP, about_point=k1[1].get_center()), run_time=0.45)
        crack = Line(rect.get_corner(UR) + 0.1 * DOWN, rect.get_corner(DR) + 0.1 * UP).set_stroke(AMBER, 5)
        self.play(Create(solid), FadeOut(dots),
                  Rotate(P, -0.12 * PI, axis=UP, about_point=rect.get_left()),
                  FadeIn(crack), run_time=self.fit(0.55, "s3"))

        # s3 · "a single problem": the plate closes, the first key steps aside
        self.at("w:single")
        rest_l = np.array([-2.7, -1.4, 0])
        rest_r = np.array([2.7, -1.4, 0])
        self.play(Rotate(P, 0.12 * PI, axis=UP, about_point=rect.get_left()), FadeOut(crack),
                  Rotate(k1, -0.42 * PI, axis=UP, about_point=k1[1].get_center()), run_time=0.5)
        self.play(k1.animate.shift(1.3 * DOWN), run_time=0.35)
        self.play(k1.animate.shift(rest_l + 1.3 * UP), run_time=self.fit(0.5, "w:many"))

        # on "many" two more keys, with different bits, each slide in and turn the same lock
        self.at("w:many")
        k2 = place_in_lock(key([0.26, 0.08, 0.18], color=LILAC))
        k3 = place_in_lock(key([0.1, 0.16, 0.22, 0.12, 0.25], color=LILAC))
        self.play(FadeIn(k2, shift=1.3 * UP), run_time=0.3)
        self.play(Rotate(k2, 0.42 * PI, axis=UP, about_point=k2[1].get_center(), rate_func=there_and_back), run_time=0.3)
        self.play(k2.animate.shift(1.3 * DOWN), FadeIn(k3, shift=1.3 * UP), run_time=0.3)
        self.play(k2.animate.shift(rest_r + 1.3 * UP), Rotate(k3, 0.42 * PI, axis=UP, about_point=k3[1].get_center(),
                                                               rate_func=there_and_back), run_time=0.35)
        t1 = note("one problem", size=22, color=PAPER).next_to(rect, RIGHT, buff=0.25).align_to(rect, DOWN)
        t2 = note("many algorithms", size=24, color=LILAC).move_to([0, -2.85, 0])
        self.play(FadeIn(t1), FadeIn(t2), run_time=self.fit(0.4, self.tm["duration"]))
        self.finish()
