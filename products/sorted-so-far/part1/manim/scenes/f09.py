"""F09 · Termination (S2.4). Device: the invariant with a value put in (n + 1 for j), read off as 'the whole array'."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

STRIP_X, STRIP_Y = -1.0, -0.75
CARD_Y = 2.2
SIZE = 28                       # the invariant card's text size (as F06 wrote it)


def inv_card(span1, span2, size=SIZE):
    """The invariant card (as kit.invariant_card) with given span MathTex: so the card can be rebuilt with n + 1, then
    n, in place of j. Parts: .box, .lines, .spans, .sorted_words."""
    l1 = mixed_parts("At the start of each pass, ", span1, " holds", size=size)
    l2 = mixed_parts("the keys that started in ", span2, ",", " in sorted order.", size=size)
    lines = VGroup(l1, l2).arrange(DOWN, aligned_edge=LEFT, buff=0.22)
    c = card(lines, pad=0.26, color=LILAC, fill=LILAC, opacity=0.1, stroke=2.2)
    c.box, c.lines, c.spans, c.sorted_words = c[0], lines, [span1, span2], l2[3]
    return c


def spans(*parts, teal=()):
    out = []
    for _ in range(2):
        m = X(*parts, color=INK, size=SIZE * 1.45)
        for k in teal:
            m[k].set_color(TEAL)
        out.append(m)
    return out


class F09(Base):
    def construct(self):
        result, ev = insertion_trace(FIG22)
        assert result == sorted(FIG22)
        assert ev[-1] == (1, len(FIG22) + 1, "exit")          # the loop ends with j = n + 1 = 7

        strip = ArrayStrip(result, cell=0.92, size=38)
        strip.shift([STRIP_X - strip.boxes.get_center()[0], STRIP_Y - strip.boxes.get_center()[1], 0])
        strip.tint_sorted(1, 6)
        for i in range(1, 7):
            strip.cell(i).set_fill(AMBER, 0.16).set_stroke(AMBER)
            strip.value(i).set_color(AMBER)
        jm = strip.j_marker(6)

        # Termination: the sorted array, j on its last value
        self.at("w:termination")
        self.play(FadeIn(strip), FadeIn(jm), run_time=0.6)

        # goes past n: n = 6 above cell 6, and the dashed cell 7 beyond it
        n6 = X(r"n = 6", color=TEAL, size=34).next_to(strip.index(6), UP, buff=0.14)
        c7 = strip.dashed_cell(7)
        self.at("w:past")
        self.play(FadeIn(n6, shift=0.1 * DOWN), Create(c7), run_time=0.5)

        # up by one: j steps from cell 6 to the dashed cell; n plus one: j = n + 1 = 7 beside it
        self.at("w:up")
        self.play(strip.marker_to(jm, 7), run_time=0.5)
        jeq = X(r"j = n + 1 = 7", color=LILAC, size=36)
        jeq.next_to(jm, RIGHT, buff=0.3).align_to(jm[1], DOWN)
        self.at("w:n plus one")
        self.play(Write(jeq), run_time=0.7)

        # s1 · the invariant card from S2.1 sets at the top
        c0 = invariant_card(size=SIZE).move_to([0, CARD_Y, 0])
        self.at("s1")
        self.play(FadeIn(c0, shift=0.15 * DOWN), run_time=0.6)

        def settle(c):
            self.remove(c.box, *[p for l in c.lines for p in l])
            self.add(c)

        def prose_moves(a, b):
            """ReplacementTransforms for the card's box and its prose parts (they shift to make room)."""
            an = [ReplacementTransform(a.box, b.box)]
            for la, lb in zip(a.lines, b.lines):
                for pa, pb in zip(la, lb):
                    if pa in a.spans:
                        continue
                    an.append(ReplacementTransform(pa, pb))
            return an

        # in place of j: the j in A[1..j-1] lifts out and n + 1 drops into its slot
        s1 = spans(r"A[1\,..\,", r"(n+1)", r"-1", r"]", teal=(1,))
        c1 = inv_card(*s1).move_to([0, CARD_Y, 0])
        an = prose_moves(c0, c1)
        for sa, sb in zip(c0.spans, c1.spans):
            an += [ReplacementTransform(sa[0], sb[0]), ReplacementTransform(sa[2], sb[2]),
                   ReplacementTransform(sa[3], sb[3]), FadeOut(sa[1], shift=0.35 * UP), FadeIn(sb[1], shift=0.35 * DOWN)]
        self.at("w:place")
        self.play(*an, run_time=0.8)
        settle(c1)

        # one through n: the span rewrites in place to A[1..n]
        s2 = spans(r"A[1\,..\,", r"n", r"]", teal=(1,))
        c2 = inv_card(*s2).move_to([0, CARD_Y, 0])
        an = prose_moves(c1, c2)
        for sa, sb in zip(c1.spans, c2.spans):
            an += [ReplacementTransform(sa[0], sb[0]), ReplacementTransform(VGroup(sa[1], sa[2]), sb[1]),
                   ReplacementTransform(sa[3], sb[2])]
        self.at("w:one through n")
        self.play(*an, run_time=0.7)
        settle(c2)

        # sorted order: the words light amber
        self.at("w:sorted")
        self.play(c2.sorted_words.animate.set_color(AMBER), run_time=0.5)

        # s2 · whole array: a green outline round all six cells; the dashed cell 7 fades
        whole = SurroundingRectangle(strip.boxes, color=GREEN, buff=0.05, corner_radius=0.08, stroke_width=4)
        self.at("w:whole")
        self.play(Create(whole), FadeOut(c7), run_time=0.7)

        # s3 · correct: a green tick and the word beside the strip
        verdict = VGroup(check(s=0.42), T("correct", size=34, color=GREEN)).arrange(RIGHT, buff=0.2)
        verdict.next_to(strip.boxes, RIGHT, buff=0.45)
        self.at("w:correct")
        self.play(Create(verdict[0]), FadeIn(verdict[1], shift=0.1 * LEFT), run_time=0.6)
        self.finish()
