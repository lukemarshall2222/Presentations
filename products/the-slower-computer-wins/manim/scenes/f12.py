"""F12 · Scarce resources (S3.4). Device: a feasible region and an objective line sliding to its best corner."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *


def derrick():
    s = SLATE
    legs = VGroup(Line([-0.42, -0.6, 0], [0, 0.62, 0]), Line([0.42, -0.6, 0], [0, 0.62, 0]))
    bars = VGroup(Line([-0.28, -0.2, 0], [0.28, -0.2, 0]), Line([-0.15, 0.2, 0], [0.15, 0.2, 0]),
                  Line([-0.28, -0.2, 0], [0.15, 0.2, 0]), Line([0.28, -0.2, 0], [-0.15, 0.2, 0]))
    base = Line([-0.6, -0.6, 0], [0.6, -0.6, 0])
    g = VGroup(legs, bars, base).set_stroke(s, 2.6)
    drop = Dot(radius=0.07, color=AMBER).move_to([0.5, -0.45, 0])
    return VGroup(g, drop)


def billboard():
    board = RoundedRectangle(corner_radius=0.05, width=1.3, height=0.72).set_stroke(SLATE, 2.6).set_fill(GRID, 1)
    board.move_to([0, 0.2, 0])
    lines = VGroup(*[Line(LEFT * 0.45, RIGHT * w).set_stroke(SLATE, 2, opacity=0.6) for w in (0.45, 0.2, 0.35)])
    lines.arrange(DOWN, buff=0.12, aligned_edge=LEFT).move_to(board)
    posts = VGroup(Line([-0.35, -0.16, 0], [-0.35, -0.62, 0]), Line([0.35, -0.16, 0], [0.35, -0.62, 0])).set_stroke(SLATE, 2.6)
    return VGroup(posts, board, lines)


def plane():
    body = Polygon([-0.75, 0.05, 0], [0.55, 0.08, 0], [0.75, 0, 0], [0.55, -0.08, 0], [-0.75, -0.05, 0])
    wing = Polygon([-0.05, 0.02, 0], [0.18, 0.02, 0], [-0.25, -0.5, 0], [-0.4, -0.5, 0])
    wing2 = Polygon([-0.05, 0.02, 0], [0.18, 0.02, 0], [-0.25, 0.5, 0], [-0.4, 0.5, 0])
    tail = Polygon([-0.75, 0.04, 0], [-0.6, 0.04, 0], [-0.78, 0.3, 0], [-0.86, 0.3, 0])
    p = VGroup(wing, wing2, body, tail).set_stroke(SLATE, 2.4).set_fill(GRID, 1).move_to([0, 0.25, 0])
    badges = VGroup(*[VGroup(Circle(radius=0.1).set_stroke(SLATE, 2).set_fill(GRID, 1),
                             Dot(radius=0.035, color=SLATE)) for _ in range(3)]).arrange(RIGHT, buff=0.14)
    badges.next_to(p, DOWN, buff=0.12)
    return VGroup(p, badges)


def rack():
    box = RoundedRectangle(corner_radius=0.06, width=0.86, height=1.25).set_stroke(SLATE, 2.6).set_fill(GRID, 1)
    slots = VGroup()
    for k in range(4):
        sl = RoundedRectangle(corner_radius=0.03, width=0.64, height=0.2).set_stroke(SLATE, 1.6).set_fill(BG, 1)
        lamp = Dot(radius=0.03, color=TEAL).move_to(sl.get_right() + 0.09 * LEFT)
        slots.add(VGroup(sl, lamp))
    slots.arrange(DOWN, buff=0.07).move_to(box)
    return VGroup(box, slots)


def vignette(icon, tag, pt):
    icon.move_to(pt)
    t = T(tag, size=26, color=AMBER).next_to(icon, DOWN, buff=0.16)
    return VGroup(icon, t)


class F12(Base):
    def construct(self):
        head = T("spend scarce resources in the best possible way", size=32, color=INK).move_to([0, 0.15, 0])
        self.at("w:scarce")
        self.play(FadeIn(head, shift=0.15 * UP), run_time=0.6)

        tl = vignette(derrick(), "profit", [-5.2, 1.95, 0])
        tr = vignette(billboard(), "votes", [5.2, 1.95, 0])
        bl = vignette(plane(), "cost", [-5.1, -1.5, 0])
        br = vignette(rack(), "service", [5.2, -1.5, 0])
        self.at("w:drill")
        self.play(FadeIn(tl, scale=0.85), run_time=0.5)
        self.at("w:advertising")
        self.play(FadeIn(tr, scale=0.85), run_time=0.5)
        self.at("w:crews")
        self.play(FadeIn(bl, scale=0.85), run_time=0.5)
        rule = card(T("rules", size=25, color=INK), pad=0.1, color=SLATE, fill=BG, r=0.06)
        rule.next_to(bl[0], RIGHT, buff=0.12).shift(0.15 * UP)
        clip = Line(UP * 0.1, DOWN * 0.1).set_stroke(PAPER, 3).move_to(rule.get_corner(UL) + 0.16 * RIGHT)
        self.at("w:rule")
        self.play(FadeIn(VGroup(rule, clip), shift=0.25 * LEFT), run_time=0.4)
        bl.add(rule, clip)
        self.at("w:capacity")
        self.play(FadeIn(br, scale=0.85), run_time=0.5)

        # ---- s5 · the vignettes shrink to the edges; the region draws at the centre (illustration)
        self.at("s5")
        self.play(FadeOut(head),
                  tl.animate.scale(0.78).move_to([-5.8, 2.05, 0]), tr.animate.scale(0.78).move_to([5.75, 2.05, 0]),
                  bl.animate.scale(0.78).move_to([-5.6, -1.85, 0]), br.animate.scale(0.78).move_to([5.8, -1.85, 0]),
                  run_time=0.6)

        O = np.array([-2.5, -2.35, 0])
        k = 1.05

        def P(x, y):
            return O + k * np.array([x, y, 0])
        axes = VGroup(Line(P(0, 0), P(5.2, 0)), Line(P(0, 0), P(0, 3.9))).set_stroke(AXIS, 2.4)
        cons = VGroup(Line(P(4, 0), P(4, 3.9)), Line(P(0, 3), P(5.2, 3)), Line(P(1.6, 3.9), P(5.2, 0.3)))
        cons.set_stroke(SLATE, 2.6)
        region = Polygon(P(0, 0), P(4, 0), P(4, 1.5), P(2.5, 3), P(0, 3)).set_stroke(BLUE, 2.4).set_fill(BLUE, 0.22)
        illu = note("illustration").move_to([0.2, -2.85, 0])
        self.at("w:can")
        self.play(Create(axes), LaggedStart(*[Create(c) for c in cons], lag_ratio=0.45), FadeIn(illu),
                  run_time=self.fit(1.3, "w:technique"))
        lp = method_card("linear programming", w=3.6, h=0.62, size=26).move_to([0.2, 2.55, 0])
        self.at("w:technique")
        self.play(FadeIn(region), FadeIn(lp, shift=0.2 * DOWN), run_time=0.6)

        # on "programming." an amber objective line slides to the best corner
        d = np.array([1, -2, 0]) / math.sqrt(5)

        def obj(c):
            p = c * np.array([2, 1, 0]) / 5
            return Line(P(*(p - 1.75 * d)[:2]), P(*(p + 1.75 * d)[:2])).set_stroke(AMBER, 5)
        line = obj(2.0)
        arrow = Arrow(ORIGIN, 0.6 * np.array([2, 1, 0]) / math.sqrt(5), buff=0, stroke_width=4,
                      max_tip_length_to_length_ratio=0.35).set_color(AMBER).next_to(line.get_center(), UR, buff=0.05)
        self.at("w:linear")
        self.play(Create(line), FadeIn(arrow), run_time=0.3)
        shift = obj(9.5).get_center() - line.get_center()
        self.play(line.animate.shift(shift), arrow.animate.shift(shift), run_time=1.0, rate_func=smooth)
        corner = Dot(P(4, 1.5), radius=0.12, color=GREEN)
        ck = check(s=0.3).next_to(corner, RIGHT, buff=0.5).shift(0.05 * DOWN)
        best = T("the best allocation", size=24, color=GREEN).next_to(ck, RIGHT, buff=0.14)
        self.play(FadeOut(arrow), GrowFromCenter(corner), Create(ck), FadeIn(best),
                  run_time=self.fit(0.5, self.tm["duration"]))
        self.finish()
