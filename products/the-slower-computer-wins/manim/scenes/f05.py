"""F05 · Sorting, stated exactly (S1.3). Device: the depot's pigeonhole rack (first use; recalled in S10.1).
The instance strip debuts here."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

ROW_Y = -0.8


def parcels(values, color):
    """Blank parcels, one per number, their heights following the values (no numbers on them)."""
    g = VGroup()
    for v in values:
        h = 0.2 + v / 100 * 0.9
        box = RoundedRectangle(corner_radius=0.05, width=0.5, height=h).set_stroke(color, 2).set_fill(color, 0.14)
        tape = Line(box.get_top(), box.get_bottom()).set_stroke(KRAFT, 2.5)
        g.add(VGroup(box, tape))
    g.arrange(RIGHT, buff=0.14, aligned_edge=DOWN)
    return g


class F05(Base):
    def construct(self):
        # on "sorting." the title card, top-left
        self.at("w:sorting")
        title = T("Sorting", size=46, color=INK, weight=BOLD)
        title.move_to([-SAFE_X + title.width / 2 + 0.05, 2.55, 0])
        self.play(Write(title), run_time=0.7)

        # s1 · on "sequence" the input, its numbers drawn as a row of blank parcels
        self.at("w:sequence")
        inp = X(r"\textbf{Input: }", r"\langle a_1, a_2, \dots, a_n \rangle", color=BLUE, size=44)
        inp.move_to([0, 1.45, 0]).align_to([-6.0, 0, 0], LEFT)
        p_in = parcels(INSTANCE, BLUE)
        p_in.move_to([2.9, 0, 0]).align_to([0, 1.05, 0], DOWN)
        self.play(Write(inp), LaggedStart(*[FadeIn(p, shift=0.2 * DOWN) for p in p_in], lag_ratio=0.15),
                  run_time=1.0)

        # s2 · on "reordering" the output, the parcels re-laid in a new order
        self.at("w:reordering")
        out = X(r"\textbf{Output: }", r"\langle a'_1, a'_2, \dots, a'_n \rangle", color=AMBER, size=44)
        out.move_to([0, 0.0, 0]).align_to([-6.0, 0, 0], LEFT)
        order = sorted(range(6), key=lambda i: (INSTANCE[i], i))
        p_out = parcels([INSTANCE[i] for i in order], AMBER)
        p_out.move_to([2.9, 0, 0]).align_to([0, -0.4, 0], DOWN)
        self.play(Write(out),
                  *[TransformFromCopy(p_in[i], p_out[r], path_arc=-0.6) for r, i in enumerate(order)],
                  run_time=1.1)
        self.at("w:permutation")
        perm = label_tag("permutation", size=22, color=LILAC)
        perm[2].set_color(LILAC)
        perm.next_to(p_out, DOWN, buff=0.25)
        self.play(FadeIn(perm, shift=0.2 * LEFT), run_time=0.5)

        # on "no bigger" the condition, each ≤ lighting in turn
        self.at("w:no bigger")
        cond = X(r"a'_1", r"\le", r"a'_2", r"\le", r"\dots", r"\le", r"a'_n", color=INK, size=44)
        cond.move_to([0, -1.3, 0]).align_to(out[1], LEFT)
        les = [cond[1], cond[3], cond[5]]
        self.play(Write(cond), run_time=0.7)
        self.play(LaggedStart(*[l.animate.set_color(AMBER).scale(1.25) for l in les], lag_ratio=0.45),
                  run_time=self.fit(1.0, "s3"))

        # s3 · the definitions move to the top; the instance strip debuts, a cell per spoken number
        self.at("s3")
        defs = VGroup(inp, out, cond)
        tgt = VGroup(inp.copy(), out.copy(), cond.copy()).scale(0.78)
        x0 = title.get_right()[0] + 0.6
        tgt[0].move_to([0, 2.6, 0]).align_to([x0, 0, 0], LEFT)
        tgt[1].next_to(tgt[0], RIGHT, buff=0.6).align_to(tgt[0], DOWN)
        tgt[2].move_to([0, 1.75, 0]).align_to(tgt[1][1], LEFT)
        self.play(*[Transform(d, t) for d, t in zip(defs, tgt)],
                  FadeOut(p_in), FadeOut(p_out), FadeOut(perm), run_time=0.6)

        strip = InstanceStrip(INSTANCE).move_to([-3.75, ROW_Y, 0])
        # the rack of six pigeonholes, 1st … 6th
        holes = VGroup(*[Rectangle(width=0.88, height=0.96).set_stroke(SLATE, 2).set_fill(BG, 1) for _ in range(6)])
        holes.arrange(RIGHT, buff=0).move_to([3.55, ROW_Y, 0])
        frame = SurroundingRectangle(holes, buff=0.06, color=SLATE, stroke_width=3.5)
        ords = VGroup(*[T(s, size=20, color=DIM).next_to(h, DOWN, buff=0.16)
                        for s, h in zip(["1st", "2nd", "3rd", "4th", "5th", "6th"], holes)])
        rack = VGroup(frame, holes, ords)
        self.at("w:algorithm")
        self.play(FadeIn(rack, shift=0.2 * LEFT), run_time=0.6)

        said = ["thirty-one#1", "forty-one#1", "fifty-nine#1", "twenty-six#1", "forty-one#2", "fifty-eight#1"]
        for i, w in enumerate(said):
            self.at("w:" + w)
            self.play(FadeIn(strip.cells[i], shift=0.25 * DOWN), run_time=0.35)

        # as the sorted numbers are said, each parcel flies along an arc into its pigeonhole and turns amber
        rank = sort_order(INSTANCE)
        sorted_said = ["twenty-six#2", "thirty-one#2", "forty-one#3", "forty-one#4", "fifty-eight#2", "fifty-nine#2"]
        flown = VGroup()
        for r, w in enumerate(sorted_said):
            i = rank.index(r)
            c = strip.cells[i].copy()
            tgt_c = c.copy().move_to(holes[r])
            tgt_c[0].set_stroke(AMBER).set_fill(AMBER, 0.18)
            self.at("w:" + w)
            self.play(Transform(c, tgt_c, path_arc=-0.75 * PI), run_time=0.6)
            flown.add(c)

        # s4 · on "instance" a shipping label ties onto the input strip
        self.at("w:instance")
        tag = label_tag("instance", size=24).move_to([-4.9, ROW_Y + 1.15, 0])
        hole = tag[1].get_center()
        anchor = strip.cells[0][0].get_corner(UL) + np.array([0.12, 0, 0])
        string = VMobject().set_points_smoothly([hole, hole + np.array([-0.25, -0.2, 0]), anchor]).set_stroke(KRAFT, 2)
        sub = note("one particular input", size=22).next_to(strip, DOWN, buff=0.3)
        self.play(FadeIn(tag, shift=0.3 * DOWN), Create(string), run_time=0.6)
        self.play(FadeIn(sub), run_time=0.5)
        self.finish()
