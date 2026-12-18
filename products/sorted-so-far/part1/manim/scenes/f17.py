"""F17 · Your turn: find the inversions (S5.5). Pause beat. Device: the crossing diagram (each crossing is an inversion)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

PUZZLE = [2, 3, 8, 6, 1]
DIAG_X = 0.4                   # centre of the crossing diagram's rows
TOP_Y, BOT_Y = 1.25, -1.45     # centres of the strip's boxes and of the sorted row's boxes
GAP = 0.73                     # space between cells: pitch 1.45, room for the crossings and their tags
TAG_SIDE = {(2, 1): LEFT, (3, 1): RIGHT, (8, 6): RIGHT, (8, 1): LEFT, (6, 1): RIGHT}


def inversions(a):
    return [(a[i], a[j]) for i in range(len(a)) for j in range(i + 1, len(a)) if a[i] > a[j]]


def meet(l1, l2):
    """Where two straight segments cross (None if they don't)."""
    p, r = l1.get_start(), l1.get_end() - l1.get_start()
    q, s = l2.get_start(), l2.get_end() - l2.get_start()
    den = r[0] * s[1] - r[1] * s[0]
    if abs(den) < 1e-9:
        return None
    t = ((q - p)[0] * s[1] - (q - p)[1] * s[0]) / den
    u = ((q - p)[0] * r[1] - (q - p)[1] * r[0]) / den
    return p + t * r if 0 < t < 1 and 0 < u < 1 else None


class F17(Base):
    def construct(self):
        inv = inversions(PUZZLE)
        assert sorted(inv) == sorted([(2, 1), (3, 1), (8, 6), (8, 1), (6, 1)])
        # insertion sort's moves, as adjacent passes: each carries a bigger key past the key it is inserting
        A = [None] + list(PUZZLE)
        swaps = []                     # (cell of the bigger key, (bigger, smaller))
        _, ev = insertion_trace(PUZZLE)
        key = None
        for e in ev:
            if e[0] == 2:
                key = e[2]
            if e[0] == 6:
                i = e[1]
                swaps.append((i, (A[i], key)))
                A[i], A[i + 1] = key, A[i]
        assert A[1:] == sorted(PUZZLE) and len(swaps) == 5
        assert sorted(p for _, p in swaps) == sorted(inv)
        assert [p for _, p in swaps] == [(8, 6), (8, 1), (6, 1), (3, 1), (2, 1)]

        # An inversion: the definition writes
        defn = mixed("inversion:  ", "$i < j$", "  and  ", "$A[i] > A[j]$", size=30)
        defn.move_to([-6.3 + defn.width / 2, 2.45, 0])
        self.at("w:inversion")
        self.play(Write(defn), run_time=1.0)

        # later one: two small cells, 7 then 4, joined by a short teal line
        c7 = VGroup(Square(0.56).set_stroke(SLATE, 2).set_fill(GRID, 1), N(7, size=26, color=BLUE))
        c4 = VGroup(Square(0.56).set_stroke(SLATE, 2).set_fill(GRID, 1), N(4, size=26, color=BLUE))
        c7.move_to([1.0, 2.45, 0])
        c4.move_to([2.3, 2.45, 0])
        link = Line(c7.get_right() + 0.06 * RIGHT, c4.get_left() + 0.06 * LEFT).set_stroke(TEAL, 3)
        ex_lab = note("an inversion", size=22).next_to(c4, RIGHT, buff=0.3)
        assert 7 > 4
        self.at("w:later")
        self.play(FadeIn(c7), FadeIn(c4), run_time=0.3)
        self.play(Create(link), FadeIn(ex_lab), run_time=0.4)

        # s1 · two, three, eight, six, one: the strip fills as the numbers are spoken
        strip = ArrayStrip(PUZZLE, buff=GAP)
        strip.shift([DIAG_X - strip.boxes.get_center()[0], TOP_Y - strip.boxes.get_center()[1], 0])
        vals = list(strip.vals)
        for m in vals:
            strip.vals.remove(m)
        for k, (word, m) in enumerate(zip(("two", "three", "eight", "six", "one"), vals)):
            self.at("w:" + word)
            if k == 0:
                self.play(FadeIn(strip.boxes), FadeIn(strip.idx), FadeIn(m, shift=0.15 * DOWN), run_time=0.35)
            else:
                self.play(FadeIn(m, shift=0.15 * DOWN), run_time=0.3)
            strip.vals.add(m)

        # find them? the question card sets bottom-left
        q = QuestionCard("List the five inversions\nof ⟨2, 3, 8, 6, 1⟩", w=3.6, h=1.5, size=24)
        q.move_to([-6.5 + q.width / 2, -2.4, 0])
        self.at("w:find")
        self.play(FadeIn(q, shift=0.3 * DOWN), run_time=0.45)

        # s2 · your turn: the ring; the pause, with only the ring moving
        ring = self.ring()
        self.at("w:turn")
        self.play(FadeIn(ring), run_time=0.4)
        self.countdown()

        # s3 · the crossing diagram: the sorted row, and each key joined to its own place in it
        srt = sorted(PUZZLE)
        row = ArrayStrip(srt, buff=GAP, index=False, color=AMBER)
        row.shift([DIAG_X - row.boxes.get_center()[0], BOT_Y - row.boxes.get_center()[1], 0])
        lines = {}
        for i, v in enumerate(PUZZLE, 1):
            p = srt.index(v) + 1
            lines[v] = Line(strip.cell(i).get_bottom() + 0.06 * DOWN, row.cell(p).get_top() + 0.06 * UP).set_stroke(SLATE, 2.4)
        pts = {}
        for a in PUZZLE:
            for b in PUZZLE:
                if a > b:
                    pt = meet(lines[a], lines[b])
                    if pt is not None:
                        pts[(a, b)] = pt
        assert sorted(pts) == sorted(inv)                    # two lines cross exactly when their pair is an inversion
        P = list(pts.values())
        assert min(np.linalg.norm(P[x] - P[y]) for x in range(5) for y in range(x + 1, 5)) > 0.25
        dots, tags = {}, {}
        for pr, pt in pts.items():
            dots[pr] = Dot(pt, radius=0.09, color=TEAL).set_z_index(3)
            t = N(f"({pr[0]}, {pr[1]})", size=22, color=TEAL)
            t.next_to(dots[pr], TAG_SIDE[pr], buff=0.14)
            tags[pr] = VGroup(bg_rect(t, buff=0.05), t).set_z_index(2)
        boxes = [tags[k][0] for k in tags]
        for x in range(5):
            for y in range(x + 1, 5):
                a, b = boxes[x], boxes[y]
                sep = (a.get_right()[0] < b.get_left()[0] or b.get_right()[0] < a.get_left()[0]
                       or a.get_top()[1] < b.get_bottom()[1] or b.get_top()[1] < a.get_bottom()[1])
                assert sep, ("tags overlap", list(tags)[x], list(tags)[y])

        self.at("w:two")
        self.play(q.animate.set_opacity(0.3), FadeOut(ring), FadeIn(row), *[Create(l) for l in lines.values()],
                  run_time=self.fit(0.55, "w:one"))
        # each pair lands on its first spoken word (the nth in the scene: the numbers were also read out in s1)
        for word, pr in (("one#3", (2, 1)), ("three#2", (3, 1)), ("eight#2", (8, 6)), ("eight#3", (8, 1)), ("six#3", (6, 1))):
            self.at("w:" + word)
            self.play(FadeIn(dots[pr], scale=0.4), FadeIn(tags[pr]), run_time=0.4)

        # s4 · each move: insertion sort in miniature; each move undoes one crossing and draws one tally mark
        mini = ArrayStrip(PUZZLE, cell=0.5, buff=0.06, size=22, index=False)
        mini.shift([-4.75 - mini.boxes.get_center()[0], -2.65 - mini.boxes.get_center()[1], 0])
        mlab = T("insertion sort", size=20, color=LILAC).next_to(mini.boxes, UP, buff=0.14).align_to(mini.boxes, LEFT)
        mv = [None] + list(mini.vals)          # value mobjects by cell
        tally = Tally()
        self.at("w:each")
        self.play(FadeOut(q), FadeIn(mini), FadeIn(mlab), FadeIn(tally), run_time=0.35)
        for word, (i, pr) in zip(("insertion", "carries", "past", "undoing", "inversion"), swaps):
            big, small = mv[i], mv[i + 1]
            assert (int(big.text), int(small.text)) == pr
            self.at("w:" + word)
            big.set_z_index(3)
            self.play(big.animate.move_to(mini.pos(i + 1)), small.animate.move_to(mini.pos(i)),
                      FadeOut(dots[pr], scale=0.4), tags[pr].animate.set_opacity(0.3), tally.mark("moves", 1),
                      run_time=0.45)
            mv[i], mv[i + 1] = small, big
        assert [int(m.text) for m in mv[1:]] == sorted(PUZZLE) and tally.count["moves"] == 5

        # equal the inversions: 5 = 5, and the running time it gives
        top = VGroup(X(r"5 = 5", color=TEAL, size=44), T("moves = inversions", size=22, color=TEAL))
        top.arrange(RIGHT, buff=0.35)
        eq = VGroup(top, X(r"T(n) = \Theta(n + \text{inversions})", color=DIM, size=32)).arrange(DOWN, buff=0.2)
        eq.move_to([-0.3, -2.55, 0])
        self.at("w:equal")
        self.play(FadeIn(eq, shift=0.1 * UP), *[m.animate.set_color(AMBER) for m in mv[1:]], run_time=0.5)

        # s5 · reverse order: the strip re-sets as 6 5 4 3 2 1; every pair; n(n-1)/2 = 15
        rev = list(range(6, 0, -1))
        assert len(inversions(rev)) == 6 * 5 // 2 == 15
        strip2 = ArrayStrip(rev)
        strip2.shift([DIAG_X - strip2.boxes.get_center()[0], TOP_Y - strip2.boxes.get_center()[1], 0])
        diagram = VGroup(strip, row, *lines.values(), *tags.values(), mini, mlab)
        self.at("w:reverse")
        self.play(FadeOut(diagram), FadeIn(strip2), eq.animate.set_opacity(0.45), run_time=0.6)
        pair_cap = note("every pair is an inversion", size=22).next_to(strip2.boxes, DOWN, buff=0.35)
        self.at("w:every")
        self.play(FadeIn(pair_cap), run_time=0.4)
        most = X(r"\tfrac{n(n-1)}{2}", size=52).next_to(pair_cap, DOWN, buff=0.45)
        self.at("w:n minus one")
        self.play(Write(most), run_time=0.7)
        res = X(r"= 15", color=TEAL, size=52).next_to(most, RIGHT, buff=0.2)
        ok = check(s=0.4).next_to(res, RIGHT, buff=0.3)
        self.at("w:fifteen")
        self.play(FadeIn(res, shift=0.1 * LEFT), Create(ok), run_time=0.5)
        self.finish()
