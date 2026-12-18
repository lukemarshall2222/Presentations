"""F25 · If computers were infinitely fast (S6.1). Device: a checklist where the speed boxes vanish and two boxes stay."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

A0, A1 = 210 * DEGREES, -30 * DEGREES       # the dial's scale runs clockwise from A0 to A1


def speed_dial(c, R=1.25):
    """A slate speed dial: arc, five ticks, needle at the start, hub. Returns (group, needle, hub_point)."""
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
    needle = Line(c, c + np.array([math.cos(A0), math.sin(A0), 0]) * (R - 0.3)).set_stroke(INK, 5)
    hub = Circle(radius=0.1).set_stroke(INK, 2).set_fill(BG, 1).move_to(c)
    lbl = T("speed", size=24, color=DIM).move_to(c + DOWN * 0.55)
    return VGroup(arc, ticks, lbl), needle, hub


def needle_to(needle, c, angle, R=1.25, run_time=1.0, rate_func=smooth):
    a0 = math.atan2(*(needle.get_end() - c)[[1, 0]])
    L = R - 0.3

    def upd(m, t):
        a = a0 + (angle - a0) * t
        m.put_start_and_end_on(c, c + L * np.array([math.cos(a), math.sin(a), 0]))
    return UpdateFromAlphaFunc(needle, upd, run_time=run_time, rate_func=rate_func)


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


def price_tag(text, anchor):
    """A price tag hanging on a string from `anchor`."""
    g, t = tag_body(text, PAPER)
    hole_at = anchor + RIGHT * 0.62 + DOWN * 0.22
    g.shift(hole_at)
    t.shift(hole_at)
    string = Line(anchor, hole_at).set_stroke(DIM, 1.6)
    return VGroup(string, g, t)


class F25(Base):
    def construct(self):
        dc = np.array([-4.6, 1.05, 0])
        dial, needle, hub = speed_dial(dc)
        inf = X(r"\infty", color=TEAL, size=46).move_to(dc + 1.62 * np.array([math.cos(A1), math.sin(A1), 0]))
        self.at("w:infinitely")
        self.play(FadeIn(dial), FadeIn(needle), FadeIn(hub), Write(inf), run_time=0.5)
        self.play(needle_to(needle, dc, A1, run_time=1.0, rate_func=rush_from))

        ram = ram_stick(np.array([-1.5, 1.0, 0]))
        tag = price_tag("$0", ram[0].get_corner(UR))
        self.at("w:free")
        self.play(FadeIn(ram, shift=0.2 * DOWN), run_time=0.5)
        self.play(FadeIn(tag, shift=0.15 * DOWN), run_time=0.4)

        # ---- the checklist
        board = RoundedRectangle(corner_radius=0.14, width=3.6, height=4.9).set_stroke(KRAFT, 2.4).set_fill(KRAFT, 0.16)
        board.move_to([3.7, -0.1, 0])
        clip = RoundedRectangle(corner_radius=0.08, width=1.4, height=0.42).set_stroke(SLATE, 2.4).set_fill(GRID, 1)
        clip.move_to(board.get_top())
        sheet = Rectangle(width=3.1, height=4.2).set_stroke(width=0).set_fill(GRID, 1).move_to(board).shift(0.1 * DOWN)
        names = ["fast", "small", "halts", "correct"]
        rows = VGroup()
        for k, n in enumerate(names):
            box = Square(0.46).set_stroke(PAPER, 2.4).set_fill(BG, 1)
            lbl = T(n, size=32, color=INK).next_to(box, RIGHT, buff=0.3)
            row = VGroup(box, lbl)
            row.move_to([0, 0, 0]).align_to([board.get_left()[0] + 0.55, 0, 0], LEFT)
            row.shift(UP * (1.35 - 0.95 * k))
            rows.add(row)
        clipboard = VGroup(board, sheet, clip, rows)
        self.at("w:reason")
        self.play(FadeIn(VGroup(board, sheet, clip), shift=0.3 * LEFT), run_time=0.5)
        self.play(LaggedStart(*[FadeIn(r, shift=0.15 * RIGHT) for r in rows], lag_ratio=0.25), run_time=0.9)

        # ---- s1 · Yes: speed boxes strike and fade; halts, correct tick
        self.at("s1")
        strikes = VGroup(*[Line(r.get_left() + LEFT * 0.08, r.get_right() + RIGHT * 0.1).set_stroke(RED, 3.5)
                           for r in rows[:2]])
        self.play(Create(strikes), run_time=0.45)
        self.play(VGroup(rows[:2], strikes).animate.set_opacity(0.25), run_time=0.5)
        self.at("w:finishes")
        c1 = check(s=0.42).move_to(rows[2][0])
        self.play(Create(c1), rows[2][0].animate.set_stroke(GREEN), run_time=0.5)
        self.at("w:correct")
        c2 = check(s=0.42).move_to(rows[3][0])
        self.play(Create(c2), rows[3][0].animate.set_stroke(GREEN), run_time=0.5)

        # ---- s2 · any correct method: three cards fan out, the shortest lifts
        def code_card(nlines, w=1.45):
            h = 0.55 + 0.22 * nlines
            box = RoundedRectangle(corner_radius=0.1, width=w, height=h).set_stroke(LILAC, 2.4).set_fill(GRID, 1)
            head = T("method", size=20, color=LILAC).next_to(box.get_top(), DOWN, buff=0.1)
            lines = VGroup()
            for i in range(nlines):
                ln = 0.35 + 0.55 * ((i * 37) % 7) / 6
                lines.add(Line(ORIGIN, RIGHT * ln).set_stroke(LILAC, 3, opacity=0.6))
            lines.arrange(DOWN, buff=0.13, aligned_edge=LEFT).next_to(head, DOWN, buff=0.14)
            lines.align_to(box.get_left() + RIGHT * 0.2, LEFT)
            return VGroup(box, head, lines)
        long_c, mid_c, short_c = code_card(9), code_card(6), code_card(3)
        pivot = np.array([-3.0, -3.05, 0])
        for cd, ang, dx in ((long_c, 16, -0.9), (mid_c, 0, 0.0), (short_c, -16, 0.9)):
            cd.move_to(pivot + RIGHT * dx, aligned_edge=DOWN)
            cd.rotate(ang * DEGREES, about_point=cd.get_bottom())
        fan = VGroup(long_c, mid_c, short_c)
        self.at("w:any")
        old = VGroup(dial, needle, hub, inf, ram, tag)
        dimmed = old.copy()
        for sm in dimmed.family_members_with_points():
            sm.set_stroke(opacity=sm.get_stroke_opacity() * 0.35).set_fill(opacity=sm.get_fill_opacity() * 0.35)
        self.play(Transform(old, dimmed),
                  LaggedStart(*[FadeIn(cd, shift=0.5 * UP) for cd in fan], lag_ratio=0.2), run_time=0.9)
        self.at("w:easiest")
        easy = T("easiest", size=26, color=LILAC)
        tgt = short_c.copy().rotate(16 * DEGREES, about_point=short_c.get_bottom()).scale(1.12)
        tgt.move_to([-0.6, -1.95, 0])
        easy.next_to(tgt, UP, buff=0.15)
        self.bring_to_front(short_c)
        self.play(Transform(short_c, tgt), long_c.animate.set_opacity(0.45), mid_c.animate.set_opacity(0.45),
                  FadeIn(easy), run_time=0.7)
        self.at("w:documented")
        docs = VGroup(RoundedRectangle(corner_radius=0.05, width=0.8, height=0.36).set_stroke(PAPER, 1.8).set_fill(BG, 1),
                      T("docs", size=20, color=PAPER))
        docs[1].move_to(docs[0])
        docs.next_to(short_c[0], RIGHT, buff=-0.12)
        self.play(FadeIn(docs, shift=0.3 * DOWN), run_time=0.5)
        self.finish()
