"""F11 · Your turn: before the last merge (S3.3), Exercise 2.3-1. Pause beat. Device: a split-flap board."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from kit import *
from _s2a import key_after

KEYS = [3, 41, 52, 26, 38, 57, 9, 49]
SAY = {3: "three", 9: "nine", 26: "twenty-six", 38: "thirty-eight", 41: "forty-one", 49: "forty-nine",
       52: "fifty-two", 57: "fifty-seven"}
FW, FH = 0.7, 0.62          # one flap
ROWS_Y = [0.7, -0.32, -1.34]  # runs of 2, halves, sorted
X_MID = 0.45                # the board's centre


def flap_xs(group, inner=0.06, outer=0.34):
    """x of the 8 flaps of a row whose flaps are grouped `group` at a time."""
    xs, x = [], 0.0
    for k in range(8):
        if k:
            x += FW + (outer if k % group == 0 else inner)
        xs.append(x)
    w = xs[-1]
    return [X_MID + v - w / 2 for v in xs]


class Flap(VGroup):
    """A split-flap: a blank slate flap (a hairline across its middle) with its value face hidden behind it."""

    def __init__(self, value, color):
        super().__init__()
        def face(fill, stroke):
            box = RoundedRectangle(corner_radius=0.07, width=FW, height=FH).set_stroke(stroke, 2).set_fill(fill, 1)
            line = Line(box.get_left(), box.get_right()).set_stroke(BG, 2.4)
            return VGroup(box, line)
        self.blank = face(GRID, SLATE)
        num = N(value, size=28, color=color)
        self.face = VGroup(*face(blend(BG, color, 0.16), color), num)
        self.face[1].set_stroke(BG, 2.4, opacity=0.8)
        self.add(self.blank, self.face)
        self._tpl = self.face.copy()
        self.face.set_opacity(0)


class Turn(Animation):
    """The flap turns over top to bottom: the blank squashes to its hinge (the middle line), the value face
    stretches back out (a vertical squash and stretch, 0.4 s)."""

    def __init__(self, flap, run_time=0.4, **kw):
        super().__init__(flap, run_time=run_time, rate_func=linear, **kw)

    def begin(self):
        f = self.mobject
        self.c0 = f.blank.get_center()
        self.a_pts = [m.points.copy() for m in f.blank.get_family()]
        self.b_pts = [m.points.copy() for m in f.face.get_family()]
        self.swapped = False
        super().begin()

    def _show(self, part, pts, s):
        for m, p in zip(part.get_family(), pts):
            m.points = p.copy()
        part.stretch(max(s, 0.02), 1, about_point=self.c0)

    def interpolate_mobject(self, alpha):
        f = self.mobject
        if alpha < 0.5:
            self._show(f.blank, self.a_pts, math.cos(PI * alpha))
            return
        if not self.swapped:
            self._show(f.blank, self.a_pts, 1)
            f.blank.set_opacity(0)
            for m, t in zip(f.face.get_family(), f._tpl.get_family()):
                if isinstance(m, VMobject):
                    m.interpolate_color(m, t, 1)
            self.swapped = True
        self._show(f.face, self.b_pts, -math.cos(PI * alpha))


class F11(Base):
    def construct(self):
        levels = merge_sort_runs(KEYS)
        runs2, halves, final = levels[1], levels[2], levels[3][0]
        assert runs2 == [[3, 41], [26, 52], [38, 57], [9, 49]]
        assert halves == [[3, 26, 41, 52], [9, 38, 49, 57]]
        assert final == [3, 9, 26, 38, 41, 49, 52, 57] == sorted(KEYS)

        # the eight keys across the top, each written as it is said
        a = ArrayStrip([None] * 8, cell=0.78, name="A").at([X_MID, 1.95, 0])
        self.at("w:merge")
        self.play(FadeIn(a, shift=0.12 * DOWN), run_time=0.5)
        t = self.now
        for i, v in enumerate(KEYS, start=1):
            tok = a.put(i, v)
            key = key_after(self, SAY[v], t)
            self.at(key)
            self.play(Appear(tok, shift=0.2 * DOWN), run_time=0.3)
            t = self.key_time(key) + 0.15
        assert a.values() == KEYS

        # the question, and the board: three rows of blank flaps
        q = question_card("Just before the last merge,", "what are the two sorted halves?")
        rows = []
        for vals, group, color, y in ((sum(runs2, []), 2, INK, ROWS_Y[0]), (sum(halves, []), 4, AMBER, ROWS_Y[1]),
                                      (final, 8, AMBER, ROWS_Y[2])):
            rows.append([Flap(v, color).move_to([x, y, 0]) for v, x in zip(vals, flap_xs(group))])
        labels = VGroup(*[T(s, size=22, color=DIM).move_to([0, y, 0]) for s, y in
                          zip(("runs of 2", "halves", "sorted"), ROWS_Y)])
        for lab in labels:
            lab.align_to([rows[0][0].get_left()[0] - 0.35, 0, 0], RIGHT)
        self.at("w:two sorted")
        self.play(FadeIn(q, shift=0.12 * UP), LaggedStart(*[FadeIn(VGroup(*r)) for r in rows], lag_ratio=0.2),
                  FadeIn(labels), run_time=0.7)

        # s1 · your turn: the ring, then the pause (only the ring moves)
        ring = self.ring()
        self.at("w:turn")
        self.play(FadeIn(ring), run_time=0.4)
        self.countdown()

        # s2 · the runs of two, pair by pair
        self.at("s2")
        self.play(FadeOut(ring), q.animate.set_opacity(0.35), run_time=0.4)
        pair_words = ["three and forty-one", "twenty-six and fifty-two", "thirty-eight and fifty-seven",
                      "nine and forty-nine"]
        for k, w in enumerate(pair_words):
            assert w.split()[0] == SAY[runs2[k][0]] and w.split()[-1] == SAY[runs2[k][1]]
            self.at("w:" + w)
            self.play(Turn(rows[0][2 * k]), Turn(rows[0][2 * k + 1]), run_time=0.4)

        # s3 · the halves, four flaps at a time
        for k, w in enumerate(["three twenty-six forty-one fifty-two", "nine thirty-eight forty-nine fifty-seven"]):
            assert w.split() == [SAY[v] for v in halves[k]]
            self.at("w:" + w)
            self.play(LaggedStart(*[Turn(f) for f in rows[1][4 * k:4 * k + 4]], lag_ratio=0.25), run_time=0.7)

        # s4 · the last merge, flap by flap as each key is said
        t = self.key_time("s4")
        for f, v in zip(rows[2], final):
            key = key_after(self, SAY[v], t)
            self.at(key)
            self.play(Turn(f), run_time=0.35)
            t = self.key_time(key) + 0.15
        ok = check(s=0.4).next_to(rows[2][-1], RIGHT, buff=0.3)
        self.play(Create(ok), run_time=0.4)
        self.finish()
