"""F03 · Input, steps, output (S1.1). Device: the state ledger, where each step writes the next line."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

CELL = 0.58
SX = 1.4                     # strips' centre x
ROWS = [1.55, 0.6, -0.35, -1.3]
OUT_Y = -2.45
# three steps of a simple sort (illustration); each entry: the new line as indices into the previous line
LINES = [
    [0, 1, 2, 3, 4, 5],                      # input: 31 41a 59 26 41b 58
    [3, 0, 1, 2, 4, 5],                      # step 1: 26 to the front     -> 26 31 41a 59 41b 58
    [0, 1, 2, 4, 3, 5],                      # step 2: swap 59 and 41b     -> 26 31 41a 41b 59 58
    [0, 1, 2, 3, 5, 4],                      # step 3: swap 59 and 58      -> 26 31 41a 41b 58 59
]


def strip(values, y, color=BLUE):
    s = InstanceStrip(values, color=color, cell=CELL, size=26)
    return s.move_to([SX, y, 0])


class F03(Base):
    def construct(self):
        # the ledger page
        page = RoundedRectangle(corner_radius=0.12, width=7.3, height=5.35).set_stroke(SLATE, 1.6).set_fill(GRID, 0.55)
        page.move_to([1.35, -0.47, 0])
        rules = VGroup(*[Line([-0.75, y - CELL / 2 - 0.18, 0],
                              [page.get_right()[0] - 0.25, y - CELL / 2 - 0.16, 0]).set_stroke(HAIR, 1.6)
                         for y in ROWS])
        self.at("w:algorithm")
        self.play(FadeIn(page), FadeIn(rules), run_time=0.6)

        # on "procedure" the definition's first half
        self.at("w:procedure")
        cap = T("a well-defined computational procedure", size=32, color=LILAC).move_to([0, 2.72, 0])
        self.play(Write(cap), run_time=0.8)

        # on "input," the instance strip sets at the top-left of the page
        self.at("w:input")
        vals = list(INSTANCE)
        lines = [strip(vals, ROWS[0])]
        lab_in = T("input", size=24, color=BLUE).next_to(lines[0], RIGHT, buff=0.35)
        self.play(FadeIn(lines[0], shift=0.2 * DOWN), FadeIn(lab_in), run_time=0.5)

        # s1 · on "output." an empty amber row at the foot of the page
        self.at("w:output")
        out_row = VGroup(*[RoundedRectangle(corner_radius=0.08, width=CELL, height=CELL).set_stroke(AMBER, 2.4)
                           for _ in range(6)]).arrange(RIGHT, buff=0.08).move_to([SX, OUT_Y, 0])
        lab_out = T("output", size=24, color=AMBER).next_to(out_row, RIGHT, buff=0.35)
        self.play(FadeIn(out_row), FadeIn(lab_out), run_time=0.5)

        # s2 · on "sequence" the ruled lines light one by one
        self.at("w:sequence")
        self.play(LaggedStart(*[r.animate.set_stroke(SLATE, 2.2) for r in rules], lag_ratio=0.3),
                  run_time=self.fit(0.7, "w:computational#2"))

        # three steps: each a lilac arrow down the margin, and the state rewritten as a new line
        keys = ["w:computational#2", "w:steps", "w:transform"]
        nexts = ["w:steps", "w:transform", "w:input#2"]
        arrows = VGroup()
        ill = note("illustration:\nthree steps of\na simple sort", size=20).move_to([-4.3, -2.05, 0])
        for k in range(3):
            self.at(keys[k])
            perm = LINES[k + 1]
            vals = [vals[i] for i in perm]
            prev = lines[-1]
            new = strip(vals, ROWS[k + 1])
            # keep the a/b tags with their own 41s
            tag_src = {}
            for j, i in enumerate(perm):
                tag_src[j] = i
            x = -1.0
            ar = Arrow([x, ROWS[k] + 0.05, 0], [x, ROWS[k + 1] - 0.05, 0], buff=0, color=LILAC, stroke_width=4,
                       max_tip_length_to_length_ratio=0.25)
            al = T(f"step {k + 1}", size=22, color=LILAC).next_to(ar, LEFT, buff=0.12)
            arrows.add(VGroup(ar, al))
            moves = [TransformFromCopy(prev.cells[i], new.cells[j], path_arc=(0.9 if i != j else 0))
                     for j, i in enumerate(perm)]
            extra = [FadeIn(ill)] if k == 0 else []
            rt = self.fit(0.55, nexts[k], margin=0.3)
            self.play(GrowArrow(ar), FadeIn(al), *moves, *extra, run_time=rt)
            changed = [j for j, i in enumerate(perm) if i != j]
            self.play(*[new.cells[j][0].animate(rate_func=there_and_back).set_fill(LILAC, 0.6) for j in changed],
                      run_time=self.fit(0.3, nexts[k], margin=0.04))
            lines.append(new)

        # on "into" the last line copies down into the output row and turns amber
        self.at("w:into")
        final = strip(vals, OUT_Y, color=AMBER)
        self.play(TransformFromCopy(lines[-1], final), FadeOut(out_row), run_time=0.6)
        br = Brace(arrows, LEFT, buff=0.3, color=LILAC)
        bl = T("the algorithm", size=26, color=LILAC).next_to(br, LEFT, buff=0.15)
        self.play(GrowFromCenter(br), FadeIn(bl), ill.animate.next_to(bl, DOWN, buff=0.5).align_to(bl, LEFT),
                  run_time=0.6)
        self.finish()
