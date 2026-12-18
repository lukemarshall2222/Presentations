"""F16 · Why the worst case (S5.4). Device: every input of size six, sorted into one histogram by how many moves it
costs (computed), with the worst case as its edge."""
import sys
from itertools import permutations
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

BASE_Y = -1.75          # the histogram's baseline
X0 = -5.17              # centre of the bar for 0 moves
PITCH, BAR_W = 0.44, 0.34
MAX_H = 3.3             # height of the tallest bar (101 orders)
TAG_X = -6.2
DB_X = 5.45             # centre of the database panel (s2)


def bar_x(k):
    return X0 + k * PITCH


def num_tag(k):
    box = RoundedRectangle(corner_radius=0.08, width=0.5, height=0.5).set_stroke(SLATE, 1.8).set_fill(GRID, 1)
    return VGroup(box, N(k, size=24, color=DIM).move_to(box))


def light_tag(t):
    return [t[0].animate.set_stroke(INK, 2.4).set_fill(SLATE, 0.35), t[1].animate.set_color(INK)]


class F16(Base):
    def construct(self):
        # every order of six keys, run through insertion sort: how many moves each costs
        hist = [0] * 16
        for p in permutations(range(1, 7)):
            hist[sum(len(v["moved"]) for v in passes(list(p)).values())] += 1
        assert hist == [1, 5, 14, 29, 49, 71, 90, 101, 101, 90, 71, 49, 29, 14, 5, 1] and sum(hist) == 720
        mean = sum(k * h for k, h in enumerate(hist)) / 720
        assert mean == 7.5 == 15 / 2

        # three reasons: three small slate number tags down the left edge
        tags = VGroup(*[num_tag(k) for k in (1, 2, 3)])
        for t, y in zip(tags, (1.5, 0.5, -0.5)):
            t.move_to([TAG_X, y, 0])

        # s1 · guarantee: the histogram draws, 16 bars for 0..15 moves, left to right
        bars = VGroup()
        for k, h in enumerate(hist):
            b = Rectangle(width=BAR_W, height=max(MAX_H * h / 101, 0.04)).set_stroke(width=0).set_fill(SLATE, 0.8)
            b.move_to([bar_x(k), BASE_Y + b.height / 2, 0])
            bars.add(b)
        axis = Line([X0 - 0.3, BASE_Y, 0], [bar_x(15) + 0.3, BASE_Y, 0]).set_stroke(AXIS, 2)
        ticks = VGroup(*[N(k, size=20, color=DIM).move_to([bar_x(k), BASE_Y - 0.26, 0]) for k in range(16)])
        xlab = T("moves", size=20, color=DIM, slant=ITALIC).next_to(ticks[-1], RIGHT, buff=0.3)
        title = VGroup(N("720", size=24, color=PAPER), T("orders of six keys, by moves", size=24, color=DIM))
        title.arrange(RIGHT, buff=0.14, aligned_edge=DOWN).move_to([(X0 + bar_x(15)) / 2, 2.55, 0])
        comp = note("computed").next_to(title, RIGHT, buff=0.3).align_to(title, DOWN)
        # the worst case: the empty frame of the histogram sets first (the bars come on "guarantee")
        self.at("w:worst")
        self.play(Create(axis), FadeIn(ticks), FadeIn(xlab), FadeIn(title), FadeIn(comp), run_time=0.7)
        self.at("w:three")
        self.play(LaggedStart(*[FadeIn(t, shift=0.15 * RIGHT) for t in tags], lag_ratio=0.3), run_time=0.7)
        self.at("w:guarantee")
        self.play(LaggedStart(*[GrowFromEdge(b, DOWN) for b in bars], lag_ratio=0.12), run_time=1.0)

        # never takes longer: a teal line at 15, nothing beyond it; tag 1 lights
        wx = bar_x(15) + BAR_W / 2 + 0.06
        worst = Line([wx, BASE_Y, 0], [wx, BASE_Y + MAX_H + 0.1, 0]).set_stroke(TEAL, 3)
        wlab = VGroup(T("worst case:", size=20, color=TEAL), T("nothing beyond this", size=20, color=TEAL))
        wlab.arrange(DOWN, aligned_edge=LEFT, buff=0.1).next_to(worst.get_top(), RIGHT, buff=0.15).shift(0.3 * DOWN)
        self.at("w:never")
        self.play(Create(worst), FadeIn(wlab), *light_tag(tags[0]), run_time=0.6)

        # s2 · often: tag 2, and a database (for example): eight rows and a query card v = 42
        vals = [17, 8, 93, 25, 61, 4, 30, 77]
        assert 42 not in vals
        rows = VGroup()
        for v in vals:
            r = RoundedRectangle(corner_radius=0.05, width=2.1, height=0.3).set_stroke(SLATE, 1.4).set_fill(GRID, 1)
            rows.add(VGroup(r, N(v, size=20, color=PAPER).move_to(r.get_left() + 0.35 * RIGHT)))
        rows.arrange(DOWN, buff=0.08).move_to([DB_X, -0.55, 0])
        q = X(r"v = 42", color=BLUE, size=32)
        qbox = RoundedRectangle(corner_radius=0.08, width=q.width + 0.5, height=q.height + 0.28)
        qbox.set_stroke(BLUE, 1.8).set_fill(BLUE, 0.12)
        query = VGroup(qbox, q.move_to(qbox)).next_to(rows, UP, buff=0.25)
        db_note = note("for example").next_to(query, UP, buff=0.16).align_to(rows, RIGHT)
        db = VGroup(rows, query)
        self.at("w:often")
        self.play(*light_tag(tags[1]), FadeIn(db, shift=0.15 * LEFT), FadeIn(db_note), run_time=0.6)

        # isn't there: a teal scan line passes all eight rows, each getting a small cross
        top = rows[0].get_top()[1] + 0.02
        bot = rows[-1].get_bottom()[1] - 0.02
        scan = Line([rows.get_left()[0] - 0.12, top, 0], [rows.get_right()[0] + 0.12, top, 0]).set_stroke(TEAL, 3)
        xs = [cross(s=0.18).move_to(r[0].get_right() + 0.28 * LEFT) for r in rows]
        self.at("w:isn't")
        self.add(scan)
        self.play(scan.animate.move_to([scan.get_center()[0], bot, 0]),
                  *stagger([FadeIn(x, scale=0.5) for x in xs], lag=1.0), run_time=1.3, rate_func=linear)
        self.play(FadeOut(scan), run_time=0.2)
        chk = T("every row checked", size=22, color=DIM, slant=ITALIC).next_to(rows, DOWN, buff=0.2)
        self.at("w:everything")
        self.play(FadeIn(chk), run_time=0.4)

        # s3 · tag 3; the database clears; nearly as bad: the bars tint by a soft teal gradient
        self.at("s3")
        self.play(*light_tag(tags[2]), FadeOut(db), FadeOut(db_note), FadeOut(chk), *[FadeOut(x) for x in xs],
                  run_time=0.6)
        self.at("w:nearly")
        self.play(*[b.animate.set_fill(interpolate_color(ManimColor(SLATE), ManimColor(TEAL), 0.25 + 0.6 * h / 101), 0.85)
                    for b, h in zip(bars, hist)], run_time=0.8)

        # j over two: a teal marker drops to the histogram's middle
        mx = (bar_x(7) + bar_x(8)) / 2
        assert abs(mx - (X0 + mean * PITCH)) < 1e-9
        tip_y = BASE_Y + MAX_H + 0.08
        marker = Triangle().rotate(PI).set_stroke(width=0).set_fill(TEAL, 1).scale_to_fit_width(0.3)
        marker.move_to([mx, tip_y + marker.height / 2, 0])
        self.at("w:j over two")
        self.play(FadeIn(marker, shift=0.5 * DOWN), run_time=0.5)
        avg = VGroup(T("average:", size=22, color=DIM, slant=ITALIC), T("quadratic too", size=22, color=DIM, slant=ITALIC))
        avg.arrange(DOWN, aligned_edge=LEFT, buff=0.1).move_to([DB_X - 0.45, 0.2, 0])
        self.at("w:still")
        self.play(FadeIn(avg), run_time=0.5)

        # s4 · seven hundred and twenty: every bar pulses (their counts add to 720)
        self.at("w:seven hundred")
        self.play(*[b.animate(rate_func=there_and_back).set_fill(INK, 0.95) for b in bars],
                  title[0].animate(rate_func=there_and_back).set_color(TEAL).scale(1.15), run_time=0.8)

        # seven and a half: the marker reads 7.5
        mlab = N("7.5", size=24, color=TEAL).next_to(marker, LEFT, buff=0.12)
        self.at("w:seven and a half")
        self.play(FadeIn(mlab, shift=0.1 * DOWN), run_time=0.4)

        # fifteen: two equal teal brackets, 0 to 7.5 and 7.5 to 15, under the axis
        by = BASE_Y - 0.5
        b1 = span_bracket(bar_x(0), mx, by, color=TEAL)
        b2 = span_bracket(mx, bar_x(15), by, color=TEAL)
        assert abs((mx - bar_x(0)) - (bar_x(15) - mx)) < 1e-9
        l1 = N("7.5", size=20, color=TEAL).next_to(b1, DOWN, buff=0.1)
        l2 = N("7.5", size=20, color=TEAL).next_to(b2, DOWN, buff=0.1)
        self.at("w:fifteen")
        self.play(Create(b1), Create(b2), FadeIn(l1), FadeIn(l2), run_time=0.6)

        # s5 · best case: the one bar at 0 moves lights; special input: one input in 720, promises little
        self.at("w:best")
        self.play(bars[0].animate.set_fill(INK, 1).stretch_to_fit_height(0.07).align_to(axis, DOWN).shift(0.01 * DOWN),
                  Indicate(ticks[0], color=INK, scale_factor=1.4), run_time=0.5)
        tg = T("one input in 720", size=20, color=INK)
        tbox = RoundedRectangle(corner_radius=0.06, width=tg.width + 0.3, height=tg.height + 0.24)
        tbox.set_stroke(SLATE, 1.6).set_fill(GRID, 1)
        tag = VGroup(tbox, tg.move_to(tbox)).move_to([bar_x(0) + 0.75, 1.55, 0])
        lead = DashedLine([bar_x(0), tag.get_bottom()[1], 0], [bar_x(0), BASE_Y + 0.14, 0],
                          dash_length=0.06).set_stroke(SLATE, 1.6)
        bad = VGroup(cross(s=0.2), T("promises little", size=20, color=RED)).arrange(RIGHT, buff=0.14)
        bad.next_to(tag, DOWN, buff=0.2)
        bad.shift(RIGHT * (bar_x(0) + 0.2 - bad.get_left()[0]))
        self.at("w:special")
        self.play(FadeIn(tag, shift=0.1 * DOWN), Create(lead), FadeIn(bad), run_time=0.5)
        self.finish()
