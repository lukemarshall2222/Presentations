"""F07 · Merge, running (S2.2), Figure 2.3. Showpiece: ArcBetweenPoints flows, one arc per merge step (the only
scene with arc paths)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from kit import *
from _s2a import pulse_cells

VALS = [2, 4, 5, 7, 1, 2, 3, 6]        # A[9..16] before the merge
P, Q, R = 9, 12, 16
CW = 0.8
# the word each step lands on, in merge order (R L R R L L R L)
STEP_KEYS = ["w:goes down", "w:goes first", "w:r's two", "w:three", "w:four", "w:five", "w:six", "w:seven"]
NEXT_KEYS = ["w:two against", "w:then r's", "w:three", "w:four", "w:five", "w:six", "w:infinity", "w:eight steps"]


class F07(Base):
    def construct(self):
        lv, rv = VALS[:Q - P + 1], VALS[Q - P + 1:]
        assert (lv, rv) == ([2, 4, 5, 7], [1, 2, 3, 6])
        trace = merge_trace(lv, rv)
        assert "".join(s for s, _ in trace) == "RLRRLLRL"
        assert [v for _, v in trace] == [1, 2, 2, 3, 4, 5, 6, 7] and len(trace) == R - P + 1 == 8

        title = method_card("merge", w=1.9, h=0.6, size=26).move_to([0, 2.6, 0])
        self.at("w:merge")
        self.play(FadeIn(title, shift=0.15 * DOWN), run_time=0.45)

        # A[9..16] across the top, dimmed: it is about to be overwritten
        a = ArrayStrip(VALS, start=P, cell=CW, name="A", kind="dim").at([0, 0.95, 0])
        for t in a.slots:
            t.txt.set_color(DIM)
        over = note("to be overwritten").next_to(a.cells, RIGHT, buff=0.3)
        km = a.marker("k", P)
        self.at("w:nine")
        self.play(FadeIn(a, shift=0.12 * DOWN), FadeIn(over), GrowFromEdge(km, UP), run_time=0.55)

        # L and R below, empty, with their i and j markers
        L = ArrayStrip([None] * 5, cell=CW, name="L").at([-3.45, -1.45, 0])
        Rs = ArrayStrip([None] * 5, cell=CW, name="R").at([3.45, -1.45, 0])
        im, jm = L.marker("i", 1), Rs.marker("j", 1)
        self.at("w:one two three six")
        self.play(FadeIn(L, shift=0.12 * UP), FadeIn(Rs, shift=0.12 * UP), GrowFromEdge(im, UP), GrowFromEdge(jm, UP),
                  run_time=0.55)

        # s1 · L and R fill, each value on its spoken word, the sentinel last
        words = {1: "one", 2: "two", 3: "three", 4: "four", 5: "five", 6: "six", 7: "seven", "inf": "infinity"}
        for strip, vals, start in ((L, lv, "w:l gets"), (Rs, rv, "w:r gets")):
            self.at(start)
            for i, v in enumerate(vals + ["inf"], start=1):
                tok = strip.put(i, v)
                tok.set_z_index(1)
                self.at("w:" + words[v])
                self.play(Appear(tok, shift=0.3 * DOWN), run_time=0.3)
        assert L.values() == lv + ["inf"] and Rs.values() == rv + ["inf"]

        # the showpiece: each basic step draws a lilac arc from L[i] or R[j] up to A[k], and the card rides it
        src = {"L": L, "R": Rs}
        ptr = {"L": 1, "R": 1}
        marks = {"L": ("i", L), "R": ("j", Rs)}
        arcs = VGroup()

        def step(n, s, v):
            strip = src[s]
            i, k = ptr[s], P + n
            tok, old = strip.tok(i), a.tok(k)
            assert tok.value == v
            arc = ArcBetweenPoints(strip.pos(i), a.pos(k), angle=-PI / 3 if s == "L" else PI / 3)
            arc.set_stroke(LILAC, 3.5).set_z_index(-1)       # behind the cells: it shows only between the strips
            arcs.add(arc)
            rt = self.fit(0.85, NEXT_KEYS[n])
            self.play(Create(arc), run_time=0.36 * rt)
            tok.set_z_index(3)
            name, mstrip = marks[s]
            extra = [FadeOut(over)] if n == 0 else []
            if n == 7:
                extra.append(FadeIn(a.ghost(R + 1)))
            self.play(MoveAlongPath(tok, arc), Restyle(tok, lambda m: m.txt.set_color(AMBER)),
                      a.restyle(k, k, "sorted", toks=False), Vanish(old, parent=a, rate_func=squish_rate_func(smooth, 0, 0.6)),
                      a.move_marker("k", k + 1), mstrip.move_marker(name, i + 1),
                      arc.animate(rate_func=squish_rate_func(smooth, 0.5, 1.0)).set_stroke(opacity=0.28),
                      *extra, run_time=0.64 * rt)
            # bookkeeping: the card now lives in A[k]
            strip.remove(tok)
            strip.slots[i - 1] = None
            a.slots[k - P] = tok
            a.add(tok)
            tok.set_z_index(1)
            ptr[s] += 1

        # s2 · one is smaller than two: R's 1 goes down
        self.at("w:smaller")
        self.play(*[Restyle(c, lambda m: m.set_stroke(TEAL, 6), rate_func=there_and_back)
                    for c in (L.cell(1), Rs.cell(1))], run_time=0.6)
        for n, (s, v) in enumerate(trace):
            if n == 1:
                # s3 · two against two: on a tie, L's card goes first (the test is L[i] <= R[j])
                self.at("w:against")
                self.play(*[Restyle(c, lambda m: m.set_stroke(TEAL, 6), rate_func=there_and_back)
                            for c in (L.cell(1), Rs.cell(2))], run_time=0.6)
                tie = X(r"L[i] \le R[j]", color=TEAL, size=34).move_to([-0.2, -1.45, 0])
                self.at("w:tie")
                self.play(FadeIn(tie, shift=0.1 * UP), run_time=0.4)
            self.at(STEP_KEYS[n])
            step(n, s, v)
            if n == 6:
                # s4 · now R shows infinity
                assert Rs.tok(5).value == "inf" and ptr["R"] == 5
                self.at("w:infinity")
                self.play(Restyle(Rs.tok(5), lambda m: m[0].set_stroke(INK, 5), rate_func=there_and_back),
                          run_time=0.6)
        assert a.values() == [1, 2, 2, 3, 4, 5, 6, 7] and ptr == {"L": 5, "R": 5}

        # s5 · eight steps for eight cards; only the sentinels are left
        eight = VGroup(N("8", size=40, color=TEAL), T("steps", size=24, color=TEAL)).arrange(RIGHT, buff=0.15)
        eight[1].align_to(eight[0], DOWN)
        eight.move_to([0, -0.45, 0])
        back = bg_rect(eight, buff=0.1)
        self.at("w:eight steps")
        self.play(arcs.animate.set_stroke(opacity=0.95), FadeIn(back), FadeIn(eight, scale=0.8), run_time=0.5)
        self.play(arcs.animate.set_stroke(opacity=0.5), run_time=0.5)
        outl = VGroup(*[SurroundingRectangle(s.tok(5), color=SLATE, buff=0.06, corner_radius=0.08, stroke_width=3.5)
                        for s in (L, Rs)])
        self.at("w:two sentinels")
        self.play(Create(outl), run_time=0.5)
        self.finish()
