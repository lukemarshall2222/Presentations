"""F26 · But they aren't (S6.2). Device: the ∞ falls off the dial, and two budget jars appear."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

A0, A1 = 210 * DEGREES, -30 * DEGREES


def speed_dial(c, R=1.25):
    """As in F25: a slate speed dial with five ticks, its needle at the end of the scale."""
    arc = Arc(radius=R, start_angle=A0, angle=A1 - A0, arc_center=c).set_stroke(SLATE, 4)
    ticks = VGroup()
    for k in range(5):
        a = A0 + (A1 - A0) * k / 4
        u = np.array([math.cos(a), math.sin(a), 0])
        ticks.add(Line(c + u * (R - 0.22), c + u * R).set_stroke(SLATE, 3))
    for k in range(17):
        if k % 4:
            a = A0 + (A1 - A0) * k / 16
            u = np.array([math.cos(a), math.sin(a), 0])
            ticks.add(Line(c + u * (R - 0.11), c + u * R).set_stroke(HAIR, 2))
    needle = Line(c, c + np.array([math.cos(A1), math.sin(A1), 0]) * (R - 0.3)).set_stroke(INK, 5)
    hub = Circle(radius=0.1).set_stroke(INK, 2).set_fill(BG, 1).move_to(c)
    lbl = T("speed", size=24, color=DIM).move_to(c + DOWN * 0.55)
    return VGroup(arc, ticks, lbl, needle, hub)


def ram_stick(c):
    board = RoundedRectangle(corner_radius=0.06, width=2.3, height=0.95).set_stroke(SLATE, 2.4).set_fill(GRID, 1)
    chips = VGroup(*[Rectangle(width=0.4, height=0.42).set_stroke(SLATE, 1.4).set_fill(HAIR, 1) for _ in range(4)])
    chips.arrange(RIGHT, buff=0.12).move_to(board).shift(0.08 * UP)
    pins = VGroup(*[Line(ORIGIN, UP * 0.14).set_stroke(PAPER, 3) for _ in range(14)]).arrange(RIGHT, buff=0.1)
    pins.next_to(board.get_bottom(), UP, buff=0.04)
    lbl = T("memory", size=24, color=DIM).next_to(board, DOWN, buff=0.3)
    return VGroup(board, chips, pins, lbl).move_to(c)


def tag_body(text, color, tcolor=INK, size=24):
    """An upright price tag, its hole at the origin; returns (body+hole, text), the text placed on the body."""
    t = T(text, size=size, color=tcolor)
    w = max(t.width + 0.36, 0.8)
    body = Polygon([-w / 2, -0.52, 0], [w / 2, -0.52, 0], [w / 2, -0.04, 0], [0, 0.16, 0], [-w / 2, -0.04, 0])
    body.set_stroke(color, 2).set_fill(GRID, 1)
    hole = Circle(radius=0.045).set_stroke(color, 1.6).set_fill(BG, 1).move_to(ORIGIN)
    t.move_to([0, -0.28, 0])
    return VGroup(body, hole), t


class F26(Base):
    def construct(self):
        dc = np.array([-2.7, 0.9, 0])
        dial = speed_dial(dc)
        needle, hub = dial[3], dial[4]
        inf = X(r"\infty", color=TEAL, size=46).move_to(dc + 1.62 * np.array([math.cos(A1), math.sin(A1), 0]))
        ram = ram_stick(np.array([2.6, 0.95, 0]))
        anchor = ram[0].get_corner(UR)
        hole_at = anchor + RIGHT * 0.62 + DOWN * 0.22
        tb, tt = tag_body("$0", PAPER)
        tb.shift(hole_at)
        tt.shift(hole_at)
        string = Line(anchor, hole_at).set_stroke(DIM, 1.6)
        tag = VGroup(string, tb, tt)
        self.play(FadeIn(VGroup(dial, inf, ram, tag)), run_time=0.4)

        # ---- the ∞ cracks and falls; the dial gets real numbers
        crack = VMobject().set_points_as_corners([inf.get_top() + UP * 0.08 + LEFT * 0.05, inf.get_center() + RIGHT * 0.08,
                                                   inf.get_center() + LEFT * 0.06 + DOWN * 0.1,
                                                   inf.get_bottom() + DOWN * 0.08 + RIGHT * 0.04]).set_stroke(RED, 3)
        labels = VGroup()
        for k, p in enumerate((2, 4, 6, 8, 10)):
            a = A0 + (A1 - A0) * k / 4
            u = np.array([math.cos(a), math.sin(a), 0])
            labels.add(X(f"10^{{{p}}}", color=PAPER, size=30).move_to(dc + u * 1.68))
        unit = T("instructions/s", size=20, color=DIM).move_to(dc + DOWN * 0.95)
        self.at("w:not")
        self.play(Create(crack), Wiggle(inf, scale_value=1.1, rotation_angle=0.04 * TAU), run_time=0.3)
        self.play(VGroup(inf, crack).animate.shift(DOWN * 5.2).rotate(1.2), run_time=0.9, rate_func=rush_into)
        self.remove(inf, crack)
        self.play(LaggedStart(*[FadeIn(l, scale=0.8) for l in labels], lag_ratio=0.15), FadeIn(unit), run_time=0.9)

        # ---- not free: the price tag swings to a real amount
        self.at("w:free")
        tb2, tt2 = tag_body("> $0", TEAL, tcolor=TEAL)
        tb2.shift(hole_at)
        tt2.shift(hole_at)
        swing = VGroup(tb, tt)
        self.play(Rotate(swing, 0.35, about_point=hole_at, rate_func=there_and_back), run_time=0.45)
        self.play(Transform(tb, tb2), Transform(tt, tt2), run_time=0.3)

        # ---- s1 · two budget jars
        self.at("s1")
        left = VGroup(dial, labels, unit)
        right = VGroup(ram, tag)
        self.play(FadeOut(left, shift=0.3 * UP), FadeOut(right, shift=0.3 * UP), run_time=self.fit(0.6, "w:time"))

        def jar(cx, name):
            W, H, yb = 2.3, 2.8, -2.75
            body = VMobject().set_points_as_corners([[cx - W / 2, yb + H, 0], [cx - W / 2, yb, 0], [cx + W / 2, yb, 0],
                                                     [cx + W / 2, yb + H, 0]]).set_stroke(TEAL, 3.5)
            lip = VGroup(Line([cx - W / 2 - 0.12, yb + H, 0], [cx - W / 2 + 0.05, yb + H, 0]),
                         Line([cx + W / 2 - 0.05, yb + H, 0], [cx + W / 2 + 0.12, yb + H, 0])).set_stroke(TEAL, 3.5)
            line_y = yb + 0.62 * H
            budget = DashedLine([cx - W / 2, line_y, 0], [cx + W / 2, line_y, 0], dash_length=0.12).set_stroke(TEAL, 2.4)
            bl = T("budget", size=22, color=TEAL).next_to(budget, RIGHT, buff=0.15)
            lbl = T(name, size=30, color=TEAL).move_to([cx, yb + H + 0.38, 0])
            if "p" in name:      # keep the two labels on one baseline despite the descender
                lbl.shift(0.06 * DOWN)
            g = VGroup(body, lip, budget, bl, lbl)
            g.cx, g.yb, g.W, g.line_y = cx, yb, W, line_y
            return g
        j1 = jar(-2.0, "time")
        j2 = jar(2.4, "space")
        self.at("w:time")
        self.play(FadeIn(j1, shift=0.3 * UP), run_time=0.6)
        self.at("w:memory")
        self.play(FadeIn(j2, shift=0.3 * UP), run_time=0.6)

        # ---- s2 · two programs pour in
        legend = VGroup(
            VGroup(Square(0.26).set_stroke(RED, 2).set_fill(RED, 0.6), T("wasteful program", size=24, color=INK)).arrange(RIGHT, buff=0.15),
            VGroup(Square(0.26).set_stroke(GREEN, 2).set_fill(GREEN, 0.6), T("efficient program", size=24, color=INK)).arrange(RIGHT, buff=0.15),
        ).arrange(RIGHT, buff=0.7).move_to([0.2, 2.45, 0])
        ill = note("illustration").next_to(legend, DOWN, buff=0.12)

        def col(j, side, top, color):
            w = 0.8
            x = j.cx - 0.47 if side < 0 else j.cx + 0.47
            r = Rectangle(width=w, height=top - j.yb - 0.04).set_stroke(color, 2).set_fill(color, 0.55)
            r.move_to([x, (top + j.yb + 0.04) / 2, 0])
            return r
        reds = VGroup(col(j1, -1, j1.line_y + 0.75, RED), col(j2, -1, j2.line_y + 0.6, RED))
        greens = VGroup(col(j1, 1, j1.line_y - 0.65, GREEN), col(j2, 1, j2.line_y - 0.85, GREEN))
        streams = VGroup(*[Line([c.get_center()[0], 1.75, 0], [c.get_center()[0], c.get_top()[1], 0])
                           .set_stroke(RED if c in reds else GREEN, 4, opacity=0.7) for c in (*reds, *greens)])
        self.at("w:efficient")
        self.play(FadeIn(legend), FadeIn(ill), run_time=0.4)
        self.play(*[GrowFromEdge(c, DOWN) for c in (*reds, *greens)], *[ShowPassingFlash(s, time_width=0.6) for s in streams],
                  run_time=1.3)
        ticks = VGroup(*[check(s=0.36).next_to(g, UP, buff=0.12) for g in greens])
        self.play(*[Create(t) for t in ticks], run_time=0.4)
        self.at("w:wisely")
        self.play(*[c.animate.stretch_to_fit_height(0.01, about_edge=DOWN).set_opacity(0) for c in reds],
                  legend[0].animate.set_opacity(0.3), run_time=0.8)
        self.finish()
