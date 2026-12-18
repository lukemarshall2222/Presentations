"""F14 · Notation on the left, and a sentence that says nothing (S3.2). Device: three road maps of the same ground at
falling scales, one under each part of the chain; the envelopes (callback to S3.1)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# the three choices on the left (for example) and the matching right sides: each left one is Theta(n), and
# 2n^2 + it lies between 2n^2 and 3n^2 from n = 7 on, so each right side is Theta(n^2)
CHOICES = [(lambda n: 3 * n + 1, r"3n + 1", r"2n^2 + 3n + 1"),
           (lambda n: 5 * n, r"5n", r"2n^2 + 5n"),
           (lambda n: n + 40, r"n + 40", r"2n^2 + n + 40")]
for h, _, _ in CHOICES:
    assert all(n <= h(n) <= 41 * n for n in range(1, 5001))                    # Theta(n), c1 = 1, c2 = 41
    assert all(2 * n * n <= 2 * n * n + h(n) <= 3 * n * n for n in range(7, 5001))   # Theta(n^2) from n = 7
assert 2 * 36 + 6 + 40 > 3 * 36                                                # n + 40 needs n >= 7

# the fan under the ceiling c n^2 (illustration): every member is O(n^2), down to the zero function
C_CEIL = 1.0
FAN = (0.72, 0.48, 0.3, 0.16, 0.07, 0.0)
assert all(k <= C_CEIL for k in FAN) and FAN[-1] == 0

PANEL_W, PANEL_H, PANEL_Y = 3.7, 2.5, -0.45
PANEL_X = (-4.3, 0.0, 4.3)


def panel(x):
    return RoundedRectangle(corner_radius=0.14, width=PANEL_W, height=PANEL_H).set_stroke(SLATE, 2.2) \
        .set_fill(GRID, 0.85).move_to([x, PANEL_Y, 0])


def road(pts, w=10, op=1.0):
    m = VMobject().set_points_smoothly([np.array(p + (0,)) for p in pts])
    return m.set_stroke(SLATE, w, opacity=op)


def lane(a, b, w=2.4):
    return Line(np.array(a + (0,)), np.array(b + (0,))).set_stroke(SLATE, w, opacity=0.75)


MAIN = [(-1.75, 0.55), (-0.9, 0.42), (0.0, 0.62), (0.9, 0.48), (1.75, 0.62)]


def street_map():
    """Every lane drawn: the main road (2n^2), a grid of side streets (3n) and one short cul-de-sac (1)."""
    main = road(MAIN, 10)
    lanes = VGroup()
    for x in (-1.35, -0.75, -0.15, 0.45, 1.05):
        lanes.add(lane((x, 0.45), (x + 0.1, -1.1)))
    for y in (-0.35, -0.8):
        lanes.add(lane((-1.6, y), (1.4, y + 0.06)))
    for x in (-0.25, 0.55, 1.3):
        lanes.add(lane((x, 0.6), (x - 0.15, 1.08)))
    sac = VGroup(lane((1.45, 0.5), (1.55, -0.2)), Circle(radius=0.09).set_stroke(SLATE, 2.4, opacity=0.75)
                 .move_to([1.56, -0.3, 0]))
    lab_main = X(r"2n^2", color=BLUE, size=30).move_to([-1.2, 0.95, 0])
    lab_lanes = X(r"3n", color=BLUE, size=30).move_to([-0.45, -1.0, 0])
    lab_sac = X(r"1", color=BLUE, size=28).move_to([1.62, -0.66, 0])
    for lb in (lab_main, lab_lanes, lab_sac):
        lb.add_to_back(bg_rect(lb, buff=0.05, opacity=0.85))
    return VGroup(lanes, sac, main, lab_main, lab_lanes, lab_sac)


def town_map():
    """The small lanes merged into one grey band (Theta(n)) beside the main road (2n^2)."""
    main = road(MAIN, 10)
    band = RoundedRectangle(corner_radius=0.25, width=3.1, height=0.95).set_stroke(SLATE, 1.6, opacity=0.6) \
        .set_fill(SLATE, 0.32).move_to([0, -0.55, 0])
    lab_main = X(r"2n^2", color=BLUE, size=30).move_to([-1.2, 0.95, 0])
    lab_main.add_to_back(bg_rect(lab_main, buff=0.05, opacity=0.85))
    lab_band = X(r"\Theta(n)", color=AMBER, size=32).move_to(band)
    return VGroup(band, main, lab_main, lab_band)


def county_map():
    """One road: Theta(n^2)."""
    main = road([(-1.75, -0.1), (-0.6, 0.05), (0.6, -0.15), (1.75, 0.05)], 13)
    lab = X(r"\Theta(n^2)", color=AMBER, size=34).move_to([0, 0.62, 0])
    return VGroup(main, lab)


class F14(Base):
    def construct(self):
        # the notation on the left too; both Theta terms on envelopes (callback to S3.1)
        eq = X(r"2n^2 +\;\;", r"\Theta(n)", r"\;\;=\;\;", r"\Theta(n^2)", size=52).move_to([0, 2.2, 0])
        eq[0].set_color(BLUE)
        eq[1].set_color(AMBER)
        eq[3].set_color(AMBER)
        eq[2].set_color(INK)
        self.at("w:notation")
        self.play(Write(eq), run_time=1.0)
        env_l, env_r = Envelope(eq[1]), Envelope(eq[3])
        self.at("w:left")
        self.play(FadeIn(env_l), run_time=0.5)
        self.at("w:theta#2")
        self.play(FadeIn(env_r), run_time=0.5)

        # s1 · however the left one is chosen, some right one matches (for example)
        y_out = env_l.body.get_bottom()[1] - 0.55
        ex = note("for example").move_to([env_l.get_center()[0], y_out - 0.55, 0])
        shown = None
        for k, (key, (_, lt, rt)) in enumerate(zip(("w:however", "w:left#2", "w:choice"), CHOICES)):
            a = X(lt, color=BLUE, size=40).move_to([env_l.get_center()[0], y_out, 0])
            b = X(rt, color=BLUE, size=40).move_to([env_r.get_center()[0], y_out, 0])
            self.at(key)
            if k == 0:
                self.play(env_l.open(), env_r.open(), run_time=0.4)
                self.play(Succession(FadeIn(a, shift=0.45 * DOWN, run_time=0.5),
                                     FadeIn(b, shift=0.45 * DOWN, run_time=0.5)), FadeIn(ex), run_time=1.0)
            else:
                self.play(Succession(rewrite(shown[0], a, 0.55), rewrite(shown[1], b, 0.55)), run_time=1.1)
            shown = (a, b)
        self.at("w:coarser")
        self.play(FadeOut(shown[0], shift=0.45 * UP), FadeOut(shown[1], shift=0.45 * UP), FadeOut(ex),
                  env_l.close(), env_r.close(), run_time=0.7)

        # s2 · the chain, with a map under each part at a falling scale
        panels = VGroup(*[panel(x) for x in PANEL_X])
        self.at("w:so")
        self.play(LaggedStart(FadeOut(VGroup(eq, env_l, env_r)), *[FadeIn(p, shift=0.2 * UP) for p in panels],
                              lag_ratio=0.3), run_time=1.1)
        heads = [X(r"2n^2 + 3n + 1", color=BLUE, size=36),
                 X(r"=", r"2n^2 +", r"\Theta(n)", size=36),
                 X(r"=", r"\Theta(n^2)", size=36)]
        heads[1][1].set_color(BLUE)
        heads[1][2].set_color(AMBER)
        heads[2][1].set_color(AMBER)
        for h, p in zip(heads, panels):
            h.next_to(p, UP, buff=0.28)
        maps = [street_map(), town_map(), county_map()]
        for m, p in zip(maps, panels):
            m.shift(p.get_center())          # each map is drawn about its panel's centre
        ill = note("illustration").next_to(panels[2], DOWN, buff=0.12, aligned_edge=RIGHT)
        for key, i in (("w:three", 0), ("w:theta", 1), ("w:theta", 2)):
            self.at(key)
            anims = [Write(heads[i]), FadeIn(maps[i], lag_ratio=0.08)]
            if i == 0:
                anims.append(FadeIn(ill))
            self.play(*anims, run_time=self.fit(0.9, "w:equals") if i == 0 else 0.9)
        arrow = Arrow(panels[0].get_corner(DL) + 0.3 * DOWN + 0.2 * RIGHT, panels[2].get_corner(DR) + 0.3 * DOWN
                      + 0.2 * LEFT, buff=0, color=SLATE, stroke_width=4, tip_length=0.22,
                      max_tip_length_to_length_ratio=0.05)
        coarse = T("coarser", size=24, color=INK).next_to(arrow, DOWN, buff=0.12)
        self.at("w:loses")
        self.play(GrowArrow(arrow), FadeIn(coarse, shift=0.1 * UP), FadeOut(ill), run_time=0.8)

        # s3 · "at least O(n^2)" says nothing: O(n^2) reaches all the way down to zero
        chain = VGroup(panels, *heads, *maps)
        phrase = mixed("at least ", "$O(n^2)$", size=34, color=RED).move_to([-3.7, -0.55, 0])
        self.at("s3")
        self.play(LaggedStart(AnimationGroup(FadeOut(arrow), FadeOut(coarse),
                                             chain.animate.scale(0.64).move_to([0, 2.1, 0])),
                              Write(phrase), lag_ratio=0.45), run_time=self.fit(1.3, "w:says"))

        ax = fn_axes((0, 10), (0, 100), 5.0, 2.9, numbers=False)
        ax.shift(np.array([0.7, -2.75, 0]) - ax.c2p(0, 0))
        ceil = fplot(ax, lambda n: C_CEIL * n * n, color=TEAL).set_z_index(2)
        ceil_lb = X(r"c\,n^2", color=TEAL, size=34).next_to(ceil.get_end(), RIGHT, buff=0.12)
        ill2 = note("illustration").next_to(ax.c2p(2.6, 0), DOWN, buff=0.22)
        self.at("w:O#2")
        self.play(FadeIn(ax), FadeIn(ill2), Create(ceil), FadeIn(ceil_lb), run_time=0.8)

        fan_t = VGroup(*[fplot(ax, (lambda k: lambda n: k * n * n)(k), color=BLUE, width=3).set_z_index(3)
                         for k in FAN])
        fan_t[-1].set_stroke(width=4.5)
        fan = VGroup(*[ceil.copy().set_stroke(BLUE, 3).set_z_index(3) for _ in FAN])
        zero = X("0", color=BLUE, size=32).next_to(ax.c2p(8.6, 0), DOWN, buff=0.14)
        self.at("w:small")
        self.play(LaggedStart(*[Transform(f, t) for f, t in zip(fan, fan_t)], lag_ratio=0.15), run_time=1.2)
        self.play(FadeIn(zero, shift=0.1 * UP), run_time=self.fit(0.35, "w:zero"))
        x_mark = cross().next_to(phrase, RIGHT, buff=0.3)
        self.at("w:zero")
        self.play(Create(x_mark), run_time=0.4)
        self.finish()
