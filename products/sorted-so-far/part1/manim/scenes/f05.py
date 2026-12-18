"""F05 · Insertion sort, running (S1.3). Showpiece: a hand-built listing with a moving line highlight (the program
counter, made visible), with j, i and key in a register panel and the array changing beside it."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

STRIP_X, STRIP_Y, REG_Y = 4.02, -0.75, 1.2


class F05(Base):
    def construct(self):
        P = passes(FIG22)
        result, _ = insertion_trace(FIG22)
        assert result == [1, 2, 3, 4, 5, 6]
        assert [P[j]["moved"] for j in range(2, 7)] == [[5], [5], [], [6, 5, 4, 2], [6, 5, 4]]
        assert [P[j]["lands"] for j in range(2, 7)] == [1, 2, 4, 1, 3]

        lst = Listing()
        lst.shift([-6.62 - lst.box.get_left()[0], -0.2 - lst.box.get_center()[1], 0])
        strip = ArrayStrip(FIG22)
        strip.shift([STRIP_X - strip.boxes.get_center()[0], STRIP_Y - strip.boxes.get_center()[1], 0])
        reg = Register()
        reg.shift([STRIP_X - reg.boxes.get_center()[0], REG_Y - reg.boxes.get_center()[1], 0])

        # Watch it run: the listing; then the strip fills as the values are spoken
        self.at("w:watch")
        self.play(FadeIn(lst), run_time=0.6)
        vals = list(strip.vals)
        for m in vals:
            strip.vals.remove(m)
        first = True
        for word, m in zip(("five", "two", "four", "six", "one", "three"), vals):
            self.at("w:" + word)
            if first:
                self.play(FadeIn(strip.boxes), FadeIn(strip.idx), FadeIn(reg), FadeIn(m, shift=0.15 * DOWN), run_time=0.4)
                first = False
            else:
                self.play(FadeIn(m, shift=0.15 * DOWN), run_time=0.3)
            strip.vals.add(m)

        bar = lst.highlight(1)

        def go(a, b=None, red=False):
            c, w, h = lst.band(a, b)
            return bar.animate.stretch_to_fit_height(h).move_to(c).set_stroke(RED if red else LILAC, 4 if red else 2)

        def pulse():
            return bar.animate(rate_func=there_and_back).set_fill(LILAC, 0.42)

        # s1 · j = 2, every line, one step per spoken word
        jm = strip.j_marker(2)
        self.at("w:j")
        self.play(FadeIn(bar), *reg.set("j", 2), *strip.set_key(2), FadeIn(jm), run_time=0.4)
        self.at("w:key")
        kc = strip.value(2).copy().set_color(BLUE)
        self.play(go(2), *reg.take("key", kc), run_time=0.45)
        self.at("w:i")
        caret = strip.caret(1)
        self.play(go(4), *reg.set("i", 1), FadeIn(caret), run_time=0.4)
        self.at("w:five#2")          # "Five is bigger" (#1 is in the opening list)
        # the comparison A[i] > key, with its values: 5 > 2, between the strip and the register
        gt = X(r"5 > 2", color=TEAL, size=40).move_to([(strip.pos(1)[0] + strip.pos(2)[0]) / 2,
                                                     (strip.idx.get_top()[1] + reg.boxes.get_bottom()[1]) / 2, 0])
        self.play(go(5), *strip.tint(1, 1, TEAL), FadeIn(gt), run_time=0.4)
        self.at("w:five#3")          # "five moves right"
        an = strip.unset_key(2, with_value=False)
        an += strip.slide(1, 2)
        an += strip.untint(1, 1)
        self.play(go(6), *an, FadeOut(gt), run_time=0.45)
        self.at("w:drops")
        self.play(go(7), *reg.set("i", 0), strip.marker_to(caret, 0), run_time=0.4)
        self.at("w:test")
        self.play(go(5, red=True), run_time=0.4)
        self.at("w:drops")
        an = strip.tint_sorted(1, 2)
        an += strip.put(reg.release("key"), 1)
        self.play(go(8), *an, run_time=0.45)
        assert strip.values() == P[3]["state"]

        # one pass after the first: start (line 2), moves (the while band), an optional failed test, the drop (line 8)
        def run_pass(j, start, moves, stop, drop):
            p = P[j]
            assert p["moved"] == [strip.values()[i - 1] for _, i in moves]
            self.at("w:" + start)
            kc = strip.value(j).copy().set_color(BLUE)
            self.play(go(2), *reg.set("j", j), *strip.set_key(j), strip.marker_to(jm, j), *reg.take("key", kc),
                      *reg.set("i", j - 1), strip.marker_to(caret, j - 1), run_time=self.fit(0.45, "w:" + moves[0][0] if moves else "w:" + stop))
            for k, (word, i) in enumerate(moves):
                nxt = moves[k + 1][0] if k + 1 < len(moves) else (stop or drop)
                self.at("w:" + word)
                an = strip.unset_key(j, with_value=False) if k == 0 else []
                an += strip.slide(i, i + 1)
                an += reg.set("i", i - 1)
                an.append(strip.marker_to(caret, i - 1))
                an.append(go(5, 7) if k == 0 else pulse())
                self.play(*an, run_time=self.fit(0.42, "w:" + nxt))
            if stop:
                self.at("w:" + stop)
                self.play(go(5, red=True), run_time=self.fit(0.4, "w:" + drop))
            self.at("w:" + drop)
            land = p["lands"]
            an = strip.tint_sorted(1, j, skip=(land,))
            an += strip.put(reg.release("key"), land, color=AMBER)
            self.play(go(8), *an, run_time=0.45)
            expect = P[j + 1]["state"] if j + 1 in P else result
            assert strip.values() == expect, (j, strip.values(), expect)

        run_pass(3, "four", [("passes", 2)], None, "lands")                                  # s2
        run_pass(4, "six", [], "bigger", "nothing")                                         # s3
        run_pass(5, "one", [("six", 4), ("five", 3), ("four", 2), ("two", 1)], None, "front")  # s4
        run_pass(6, "three", [("six", 5), ("five", 4), ("four", 3)], "stops", "after")       # s5
        assert strip.values() == [1, 2, 3, 4, 5, 6]

        # s6 · the bar sits on line 1 a last time (j = 7) and fades; each spoken number lights its cell
        def light(i):
            return [strip.cell(i).animate.set_fill(AMBER, 0.42), strip.value(i).animate.set_color(INK)]

        self.at("w:one")
        self.play(go(1), *reg.set("j", 7), FadeOut(jm), FadeOut(caret), *light(1), run_time=0.3)
        for k, word in enumerate(("two", "three", "four", "five", "six"), 2):
            self.at("w:" + word)
            self.play(*light(k), *([FadeOut(bar)] if k == 2 else []), run_time=0.3)

        # in place: the register's single key cell pulses, the only spare slot used
        self.at("w:place")
        kb = reg.box("key")
        self.play(kb.animate(rate_func=there_and_back).set_fill(TEAL, 0.5).scale(1.12), run_time=0.7)
        self.finish()
