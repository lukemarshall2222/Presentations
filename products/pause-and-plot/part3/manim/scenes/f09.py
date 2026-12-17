import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

PB, PC = [1, 2, 3, 7, 4, 5, 6], [1, 2, 7, 3, 4, 5, 6]
inv = lambda p: sum(p[i] > p[j] for i in range(7) for j in range(i + 1, 7))
assert inv(PB) == 3 and inv(PC) == 4


class F09(Base):
    """S4.3 W: (b) and (c), count the arcs. A sign switch that flips with every arc."""

    def construct(self):
        self.add(strip("(b), (c): the signatures of two seven-digit permutations"))
        tk = tk_det().mini()
        self.add(tk)
        rule = X(r"s(p) = (-1)^{\#\text{arcs}}", size=46, color=INK).move_to([-4.2, 1.6, 0])
        # the switch
        track = RoundedRectangle(corner_radius=0.3, width=2.2, height=0.6).set_stroke(SLATE, 2).set_fill(GRID, 1).move_to([-0.6, 1.6, 0])
        lp = N("+1", size=26, color=GOLD).next_to(track, LEFT, buff=0.15)
        lm = N("-1", size=26, color=RED).next_to(track, RIGHT, buff=0.15)
        Lx, Rx = track.get_left() + 0.32 * RIGHT, track.get_right() + 0.32 * LEFT
        knob = Circle(radius=0.22).set_stroke(width=0).set_fill(GOLD, 1).move_to(Lx)
        sw = VGroup(track, lp, lm, knob)
        self.at("0.72s")
        self.play(Write(rule), FadeIn(sw), run_time=0.8)
        state = [1]

        def flip():
            state[0] *= -1
            self.sfx("blip", 0, gain=-14)
            return knob.animate.move_to(Lx if state[0] > 0 else Rx).set_fill(GOLD if state[0] > 0 else RED)

        def part(p, y, words, kw7, count_w, ans_w, cnt, val, label, cue=None):
            row = disc_row(p, gap=0.72, r=0.27, size=26).move_to([-3.9, y, 0])
            lab = T(label, size=28, color=SLATE).next_to(row, LEFT, buff=0.3)
            if cue:
                self.at(cue)
            self.play(FadeIn(row, lag_ratio=0.1), FadeIn(lab), run_time=0.6)
            i7 = p.index(7)
            self.at(kw7)
            self.play(row[i7][0].animate.set_stroke(AMBER, 4), row[i7][1].animate.set_color(AMBER), run_time=0.35)
            for w, j in zip(words, range(i7 + 1, 7)):
                self.at(w)
                self.play(Create(inv_arc(row, i7, j)), flip(), run_time=0.4)
            c = mixed(f"{cnt} pairs", size=28, color=INK).move_to([0.6, y, 0])
            self.at(count_w)
            self.play(FadeIn(c), run_time=0.4)
            a = X(f"s({''.join(map(str, p))}) = {val}", size=42, color=INK).move_to([3.4, y, 0])
            self.at(ans_w)
            self.play(FadeIn(a), Create(answer(a)), run_time=0.6)

        part(PB, 0.0, ["4.16s", "4.72s", "5.20s"], "3.12s", "6.08s", "7.36s", 3, "-1", "(b)", cue="s1")
        self.at("s2")
        self.play(flip(), run_time=0.4)
        part(PC, -1.55, ["10.08s", "10.56s", "11.08s", "11.52s"], "9.72s", "12.32s", "13.44s", 4, "+1", "(c)")
        bn = banner("Count the out-of-order pairs: even gives +1, odd gives −1.")
        self.at("s3")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.at("16.72s")
        self.play(Indicate(lp, color=GOLD, scale_factor=1.4), run_time=0.7)
        self.at("18.24s")
        self.play(Indicate(lm, color=RED, scale_factor=1.4), run_time=0.7)
        self.finish()
