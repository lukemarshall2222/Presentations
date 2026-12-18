"""F14 · Longest common subsequence (S4.2). Device: letters punched out of a strip; threads tied between matching letters."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

METER_KW = dict(digits=7, size=26)     # the candidate meter, as in f13–f16

XS, YS = "ACCGGTC", "GTCGTTC"          # illustration strands; LCS length 4 (GGTC)
TIE = [(3, 0), (4, 3), (5, 4), (6, 6)]  # X index -> Y index of the tied letters G, G, T, C
STEP, CELL = 0.72, 0.62


def tile(color=SLATE):
    return RoundedRectangle(corner_radius=0.07, width=CELL, height=CELL).set_stroke(color, 2.2).set_fill(GRID, 1)


def letter_tile(ch, color=BLUE):
    b = tile(color).set_fill(color, 0.12)
    return VGroup(b, N(ch, size=28, color=INK).move_to(b))


def lcs_table(a, b):
    c = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            c[i][j] = c[i - 1][j - 1] + 1 if a[i - 1] == b[j - 1] else max(c[i - 1][j], c[i][j - 1])
    return c


def helix(h=1.1, w=0.5, color=SLATE):
    s1 = ParametricFunction(lambda t: np.array([w / 2 * math.sin(t), h * (t / TAU - 0.5), 0]), t_range=[0, TAU])
    s2 = ParametricFunction(lambda t: np.array([-w / 2 * math.sin(t), h * (t / TAU - 0.5), 0]), t_range=[0, TAU])
    rungs = VGroup(*[Line([-w / 2 * math.sin(t), h * (t / TAU - 0.5), 0], [w / 2 * math.sin(t), h * (t / TAU - 0.5), 0])
                     for t in np.linspace(0.35, TAU - 0.35, 7)]).set_stroke(color, 1.6, opacity=0.7)
    return VGroup(s1.set_stroke(BLUE, 2.6), s2.set_stroke(AMBER, 2.6), rungs)


class F14(Base):
    def construct(self):
        x0 = -3.0
        yx, yy = 2.25, 0.85
        xrow = VGroup(*[tile().move_to([x0 + STEP * i, yx, 0]) for i in range(7)])
        yrow = VGroup(*[tile().move_to([x0 + STEP * i, yy, 0]) for i in range(7)])
        xl = X(r"X = \langle x_1, \dots, x_m \rangle", color=INK, size=34).next_to(xrow, LEFT, buff=0.4)
        yl = X(r"Y = \langle y_1, \dots, y_n \rangle", color=INK, size=34).next_to(yrow, LEFT, buff=0.4)
        self.at("w:symbols")
        self.play(LaggedStart(*[FadeIn(t, shift=0.1 * DOWN) for t in [*xrow, *yrow]], lag_ratio=0.04),
                  Write(xl), Write(yl), run_time=0.8)

        # s1 · the strip A..G; A, D and F punch out, the rest close up
        strip = VGroup(*[letter_tile(ch, SLATE) for ch in "ABCDEFG"]).arrange(RIGHT, buff=STEP - CELL)
        strip.move_to([-1.0, -0.85, 0])
        self.at("w:removed")
        self.play(FadeIn(strip, shift=0.2 * UP), run_time=0.5)
        out = [strip[i] for i in (0, 3, 5)]
        keep = VGroup(*[strip[i] for i in (1, 2, 4, 6)])
        self.at("w:b")
        self.play(*[t.animate.shift(0.7 * DOWN).set_opacity(0) for t in out], run_time=0.5, rate_func=rush_into)
        self.play(keep.animate.arrange(RIGHT, buff=STEP - CELL).move_to([-1.0, -0.85, 0]).set_color(AMBER),
                  run_time=0.5)
        for t in keep:
            t[1].set_color(INK)
        sub = T("subsequence", size=24, color=AMBER).next_to(keep, RIGHT, buff=0.35)
        self.at("w:subsequence#2")
        self.play(FadeIn(sub, shift=0.1 * LEFT), run_time=0.4)

        # s2 · the strands fill (for example); threads tie the common letters; the length
        self.at("s2")
        self.play(FadeOut(VGroup(keep, sub)), run_time=0.5)
        xt = VGroup(*[letter_tile(ch).move_to(xrow[i]) for i, ch in enumerate(XS)])
        yt = VGroup(*[letter_tile(ch).move_to(yrow[i]) for i, ch in enumerate(YS)])
        fe = note("for example").next_to(yrow, DOWN, buff=0.22).align_to(yrow, LEFT)
        self.at("w:longest")
        self.play(LaggedStart(*[ReplacementTransform(a, b) for a, b in zip([*xrow, *yrow], [*xt, *yt])],
                              lag_ratio=0.04), FadeIn(fe), run_time=0.8)
        threads = VGroup(*[Line(xt[i].get_bottom(), yt[j].get_top()).set_stroke(TEAL, 3) for i, j in TIE])
        self.at("w:both")
        self.play(LaggedStart(*[Create(t) for t in threads], lag_ratio=0.25),
                  *[xt[i][0].animate.set_stroke(TEAL) for i, _ in TIE], *[yt[j][0].animate.set_stroke(TEAL) for _, j in TIE],
                  run_time=0.7)
        lifted = VGroup(*[xt[i].copy() for i, _ in TIE])
        target = VGroup(*[letter_tile(XS[i], AMBER) for i, _ in TIE]).arrange(RIGHT, buff=STEP - CELL).move_to([3.7, 1.95, 0])
        self.at("w:length")
        self.play(*[Transform(a, b) for a, b in zip(lifted, target)], run_time=0.6)
        ln = T("length 4", size=26, color=TEAL).next_to(target, DOWN, buff=0.22)
        self.at("w:similar")
        self.play(FadeIn(ln, shift=0.1 * UP), run_time=0.4)
        dna = helix().next_to(target, RIGHT, buff=0.45)
        self.at("w:dna")
        self.play(Create(dna), run_time=0.5)

        # s3 · the meter: 128 subsequences of X, then 16,384 pairs
        meter = Meter(0, "subsequences of X", **METER_KW)
        self.at("s3")
        self.play(FadeIn(meter, shift=0.2 * UP), run_time=0.5)
        self.at("w:two to the m")
        self.play(meter.roll_to(128, run_time=0.7), run_time=0.7)
        n1 = X(r"m = n = 7", color=DIM, size=30)
        n2 = mixed("$m = n = 30$", ": over ", "$10^{18}$", " pairs", size=22, color=DIM)
        notes = VGroup(n1, n2).arrange(DOWN, buff=0.14, aligned_edge=RIGHT)
        notes.next_to(meter, UP, buff=0.22).align_to(meter, RIGHT)
        self.at("w:matching")
        self.play(meter.roll_to(16384, run_time=0.8), meter.recaption("pairs to compare"), FadeIn(n1), run_time=0.8)
        self.at("w:hopeless")
        self.play(FadeIn(n2, shift=0.1 * UP), run_time=0.5)

        # s4 · a small table fills row by row, ending at a lit corner cell, 4
        c = lcs_table(XS, YS)
        cs = 0.4
        cells = VGroup()
        nums = VGroup()
        for i in range(8):
            for j in range(8):
                b = Square(cs).set_stroke(SLATE, 1.4).set_fill(GRID, 1).move_to([j * cs, -i * cs, 0])
                cells.add(b)
        grid = VGroup(cells).move_to([-1.55, -1.55, 0])
        for i in range(8):
            for j in range(8):
                nums.add(N(str(c[i][j]), size=20, color=PAPER).move_to(cells[i * 8 + j]))
        cap = VGroup(T("fill a table instead", size=24, color=INK), T("of trying every pair", size=24, color=INK))
        cap.arrange(DOWN, buff=0.08, aligned_edge=LEFT).next_to(grid, RIGHT, buff=0.45).align_to(grid, UP).shift(0.3 * DOWN)
        self.at("w:dynamic")
        self.play(FadeIn(grid, scale=0.95), FadeOut(fe), run_time=0.4)
        self.play(LaggedStart(*[FadeIn(n, scale=0.5) for n in nums], lag_ratio=0.04), run_time=1.6)
        corner = cells[63]
        self.play(corner.animate.set_fill(AMBER, 0.35).set_stroke(AMBER, 2.4), nums[63].animate.set_color(AMBER).scale(1.2),
                  FadeIn(cap), run_time=self.fit(0.5, self.tm["duration"]))
        self.finish()
