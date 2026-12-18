"""F14 · Log star (S5.2). Device: towers of twos, in which each log knocks out the bottom storey (first use; recalled in
F16). Ends with the growth rail: lg* n clicks on at the very bottom."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

sys.set_int_max_str_digits(100000)


def lg_star(v):
    """How many times lg is applied before the value is 1 or less (exact for towers of twos)."""
    i = 0
    while v > 1:
        v = v.bit_length() - 1 if v & (v - 1) == 0 else math.log2(v)
        i += 1
    return i


# the outline's numbers: lg* of 2, 4, 16, 65,536, 2^65,536 is 1 ... 5; 2^65,536 has 19,729 digits, far more than 10^80
TOWERS = [2, 4, 16, 65536, 2 ** 65536]
assert [lg_star(v) for v in TOWERS] == [1, 2, 3, 4, 5]
DIGITS = str(2 ** 65536)
assert len(DIGITS) == 19_729 and 10 ** 80 < 2 ** 65536
# 65,536 counted down one log at a time: 16, 4, 2, 1
STEPS = [16, 4, 2, 1]
v = 65536
for d in STEPS:
    v = int(math.log2(v))
    assert v == d

BASE = -2.05          # the towers' bottom edge
LAB_Y = 1.2           # the row of inputs n
CNT_Y = -2.68         # the row of counts lg* n
TX = [-4.85, -3.95, -3.05, -1.75, 0.35]


class F14(Base):
    def construct(self):
        # ---- the definition: lg applied i times (lilac) first, then the count around it
        dfn = X(r"\lg^* n = \min\{\, i \ge 0 :", r"\lg^{(i)} n", r"\le 1 \,\}", color=AMBER, size=42)
        dfn.move_to([-6.3, 2.5, 0], aligned_edge=LEFT)
        dfn[1].set_color(LILAC)
        self.at("w:count")
        self.play(Write(dfn[1]), run_time=0.6)
        self.at("w:log star")
        self.play(Write(dfn[0]), Write(dfn[2]), run_time=1.1)

        rail = GrowthRail("F14")
        self.add(rail)

        hn = X("n", color=BLUE, size=38).move_to([-6.15, LAB_Y, 0])
        hc = X(r"\lg^* n", color=AMBER, size=38).move_to([-6.15, CNT_Y, 0])

        def tower(k):
            t = Tower(k)
            t.move_to([TX[k - 1], 0, 0]).shift((BASE - t.get_bottom()[1]) * UP)
            return t

        def label(k, tex=None):
            return X(tex or fmt(TOWERS[k - 1]).replace(",", "{,}"), color=BLUE, size=36).move_to([TX[k - 1], LAB_Y, 0])

        def count(k):
            return X(str(k), color=AMBER, size=44).move_to([TX[k - 1], CNT_Y, 0])

        # ---- s1 · lg* 2 = 1, lg* 4 = 2, lg* 16 = 3: one knock per log
        self.at("s1")
        self.play(FadeIn(hn), FadeIn(hc), run_time=0.4)
        towers, counts = {}, {}
        for k, word in ((1, "w:two is one"), (2, "w:four"), (3, "w:sixteen")):
            t, lab, c = tower(k), label(k), count(k)
            towers[k], counts[k] = t, c
            self.at(word)
            self.play(FadeIn(t, shift=0.3 * DOWN), FadeIn(lab, shift=0.2 * DOWN), run_time=0.3)
            self.play(Succession(*[t.knock(run_time=0.24) for _ in range(k)]))
            assert len(t.storeys) == 1
            self.play(FadeIn(c, scale=0.6), run_time=0.22)

        # ---- s2 · 65,536: one knock per value as the voice counts down; a readout beside the top storey
        t4, lab4 = tower(4), label(4)
        self.at("w:sixty-five")
        self.play(FadeIn(t4, shift=0.3 * DOWN), FadeIn(lab4, shift=0.2 * DOWN), run_time=0.5)
        rd = None
        for word, val in zip(("w:sixteen", "w:four", "w:two", "w:one"), STEPS):
            self.at(word)
            k_left = max(1, len(t4.storeys) - 1)
            knock = t4.knock(run_time=0.3)
            top_y = BASE + 0.25 + (k_left - 1) * (Tower.S + Tower.GAP)
            new = N(str(val), size=30, color=TEAL).move_to([TX[3] + 0.42, top_y, 0], aligned_edge=LEFT)
            if rd is None:
                self.play(knock, FadeIn(new, shift=0.15 * DOWN), run_time=0.3)
            else:
                self.play(knock, ReplacementTransform(rd, new), run_time=0.3)
            rd = new
        assert len(t4.storeys) == 1
        c4 = count(4)
        self.play(FadeIn(c4, scale=0.6), run_time=0.25)

        # ---- s3 · 2^65,536: five storeys, five knocks
        t5, lab5 = tower(5), label(5, r"2^{65{,}536}")
        self.at("w:two to the")
        self.play(FadeIn(t5, shift=0.3 * DOWN), FadeIn(lab5, shift=0.2 * DOWN), run_time=0.6)
        self.at("w:five#3")
        self.play(Succession(*[t5.knock(run_time=0.2) for _ in range(5)]), run_time=1.0)
        assert len(t5.storeys) == 1
        c5 = count(5)
        self.play(FadeIn(c5, scale=0.6), run_time=self.fit(0.3, "w:twenty"))

        # ---- s4 · a ribbon of 19,729 digits unrolls from 2^65,536; 10^80 atoms beside it, tiny
        x0, x1 = lab5.get_right()[0] + 0.18, 5.0
        strip = RoundedRectangle(corner_radius=0.06, width=x1 - x0, height=0.44).set_stroke(SLATE, 1.4)
        strip.set_fill(interpolate_color(ManimColor(BG), ManimColor(PAPER), 0.1), 1).move_to([(x0 + x1) / 2, LAB_Y, 0])
        k = 1
        while N(DIGITS[:k + 1], size=20).width < strip.width - 0.2:
            k += 1
        digs = N(DIGITS[:k], size=20, color=PAPER).move_to(strip).align_to(strip, LEFT).shift(0.1 * RIGHT)
        tail = 7
        for i in range(tail):                       # the last digits fade: the number runs on
            digs[k - tail + i].set_opacity(1 - (i + 1) / (tail + 1))
        tag = VGroup(N("19,729", size=24, color=TEAL), T("digits", size=24, color=TEAL)).arrange(RIGHT, buff=0.12)
        tag.next_to(strip, UP, buff=0.14).align_to(strip, RIGHT)
        self.at("w:twenty")
        self.play(GrowFromEdge(strip, LEFT), LaggedStart(*[FadeIn(d) for d in digs], lag_ratio=0.04),
                  FadeIn(tag, shift=0.1 * UP), run_time=1.0)

        atoms = VGroup(X(r"10^{80}", color=PAPER, size=28), T("atoms", size=20, color=DIM)).arrange(RIGHT, buff=0.1)
        chip = VGroup(RoundedRectangle(corner_radius=0.07, width=atoms.width + 0.24, height=atoms.height + 0.16)
                      .set_stroke(SLATE, 1.4).set_fill(GRID, 1), atoms)
        atoms.move_to(chip[0])
        chip.next_to(strip, DOWN, buff=0.22).align_to(strip, LEFT)
        self.at("w:ten to the eighty")
        self.play(FadeIn(chip, shift=0.15 * UP), run_time=0.5)

        # ---- the growth rail slides in; lg* n clicks on at the very bottom
        self.at("w:log star of n")
        self.play(rail.slide_in(0.5))
        self.at("w:at most")
        self.play(rail.click(r"\lg^* n"), run_time=self.fit(0.65, self.tm["duration"] + 0.25))
        self.finish()
