"""F06 · Sorted so far (S2.1). Showpiece: a Brace whose span and label rewrite themselves as j goes 2 .. 6, with a ghost
row above of the keys that started there (the loop invariant's region, growing and staying true)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

STRIP_Y = -0.45        # centre of the strip's boxes
LABEL_Y = -1.95        # the brace label's centre: below the j marker, so the two never touch
CARD_Y = 2.25          # the invariant card


def restate(strip, values, j):
    """Animations that re-set the strip to the state at the start of pass j: a value cross-fades where it changed,
    cells 1..j-1 tint amber (the sorted part), cell j is the ink-filled key, the rest stay plain blue."""
    an = []
    for i in range(1, strip.n + 1):
        if i < j:
            fill, op, edge, vc = AMBER, 0.16, AMBER, AMBER
        elif i == j:
            fill, op, edge, vc = INK, 1, INK, BG
        else:
            fill, op, edge, vc = GRID, 1, SLATE, BLUE
        an.append(strip.cell(i).animate.set_fill(fill, op).set_stroke(edge))
        old = strip.value(i)
        v = values[i - 1]
        if int(old.text) == v:
            an.append(old.animate.set_color(vc))
        else:
            new = strip.num(v, color=vc).move_to(strip.pos(i))
            strip._slot[i - 1] = new
            strip.vals.remove(old)
            strip.vals.add(new)
            an += [FadeOut(old), FadeIn(new)]
    strip._tint = {i: AMBER for i in range(1, j)}
    strip._key = {j}
    return an


def fan_glyph(h=0.5):
    """A small hand of three face-up cards (paper, slate edge, a club pip), fanned: 'your hand'."""
    g = VGroup()
    w = h * 0.72
    for k, a in enumerate((14, 0, -14)):
        c = RoundedRectangle(corner_radius=0.04, width=w, height=h).set_stroke(SLATE, 1.6).set_fill(PAPER, 1)
        p = club(h * 0.22).move_to(c.get_corner(UL) + np.array([w * 0.26, -h * 0.22, 0]))
        card_ = VGroup(c, p).rotate(a * DEGREES, about_point=np.array([0, -1.6 * h, 0]))
        g.add(card_)
    return g


class F06(Base):
    def construct(self):
        P = passes(FIG22)
        # the invariant at every j: A[1..j-1] is sorted and holds exactly the keys that started there
        for j in range(2, 7):
            st = P[j]["state"]
            assert st[: j - 1] == sorted(st[: j - 1]) == sorted(FIG22[: j - 1])
        assert [P[j]["state"] for j in (3, 4, 5, 6)] == [[2, 5, 4, 6, 1, 3], [2, 4, 5, 6, 1, 3], [2, 4, 5, 6, 1, 3],
                                                       [1, 2, 4, 5, 6, 3]]

        strip = ArrayStrip(FIG22, cell=0.92, size=38)
        strip.shift([0 - strip.boxes.get_center()[0], STRIP_Y - strip.boxes.get_center()[1], 0])

        # Why does it always work? The array, as the question is asked; at the start of each pass: j = 2
        self.at("w:why")
        self.play(FadeIn(strip), run_time=0.6)
        jm = strip.j_marker(2)
        self.at("w:each")
        self.play(*strip.set_key(2), FadeIn(jm, shift=0.1 * UP), run_time=0.5)

        # s1 · left of j: the brace grows under cell 1, labelled A[1..j-1]
        def brace_for(k):
            return Brace(VGroup(*strip.boxes[:k]), DOWN, buff=0.1, color=SLATE)

        def label_at(lab, k):
            return lab.move_to([brace_for(k).get_center()[0], LABEL_Y, 0])

        brace = brace_for(1)
        label = label_at(X(r"A[1\,..\,", r"j", r"-1", r"]", color=INK, size=42), 1)
        self.at("w:left")
        self.play(GrowFromCenter(brace), Write(label), run_time=0.7)

        # your hand: a small fan of cards above the bracketed cell
        glyph = fan_glyph().move_to([strip.pos(1)[0], 1.12, 0])
        self.at("w:hand")
        self.play(FadeIn(glyph, shift=0.15 * DOWN), run_time=0.5)

        # s2 · started there: the ghost row (the 5 that started in cell 1); sorted order: amber, and the label reads A[1..1]
        ghosts = strip.ghost_row([FIG22[0]], a=1)
        g_tag = note("started here").next_to(ghosts, LEFT, buff=0.0)
        g_tag.set_x(strip.boxes.get_left()[0] - 0.25 - g_tag.width / 2)
        self.at("w:started")
        self.play(FadeIn(ghosts, shift=0.1 * DOWN), FadeIn(g_tag), run_time=0.5)
        lab1 = label_at(X(r"A[1\,..\,", r"1", r"]", color=INK, size=42), 1)
        self.at("w:sorted")
        self.play(*strip.tint_sorted(1, 1), ReplacementTransform(VGroup(label[1], label[2]), lab1[1]),
                  ReplacementTransform(label[0], lab1[0]), ReplacementTransform(label[3], lab1[2]), run_time=0.6)
        label = lab1

        # s3 · the card in your fingers: the key cell pulses; the pile: cells 3-6 take a face-down hatch
        self.at("w:fingers")
        self.play(strip.cell(2).animate(rate_func=there_and_back).scale(1.14), run_time=0.6)
        pile = strip.hatch(3, 6)
        pile_cap = note("still on the table", size=22).move_to(
            [(strip.pos(3)[0] + strip.pos(6)[0]) / 2, strip.boxes.get_bottom()[1] - 0.36, 0])
        self.at("w:pile")
        self.play(FadeIn(pile, lag_ratio=0.15), FadeIn(pile_cap), run_time=0.6)

        # s4 · loop invariant: the lilac card writes above the strip; the hatch and the hand glyph go
        inv = invariant_card(size=28).move_to([0, CARD_Y, 0])
        self.at("w:loop")
        self.play(FadeIn(inv.box), Write(inv.lines), FadeOut(pile), FadeOut(pile_cap), FadeOut(glyph),
                  run_time=self.fit(1.2, "s5"))

        # s5 · j = 2: the brace pulses where it is
        self.at("w:two")
        self.play(Indicate(brace, color=INK, scale_factor=1.12), run_time=self.fit(0.45, "w:three"))

        # j = 3 .. 6: in one move each, the strip re-sets, the brace stretches, the label's bound rewrites, the ghost
        # row gains the key that started in the newly covered cell, and the j marker steps right
        ghost_vals = VGroup(*ghosts)
        for j, word, nxt in ((3, "three", "four"), (4, "four", "five"), (5, "five", "six"), (6, "six", None)):
            k = j - 1
            new_brace = brace_for(k)
            new_label = label_at(X(r"A[1\,..\,", str(k), r"]", color=INK, size=42), k)
            g = strip.ghost_row([FIG22[k - 1]], a=k)
            an = restate(strip, P[j]["state"], j)
            self.at("w:" + word)
            self.play(*an, Transform(brace, new_brace), ReplacementTransform(label[0], new_label[0]),
                      ReplacementTransform(label[1], new_label[1]), ReplacementTransform(label[2], new_label[2]),
                      FadeIn(g, shift=0.1 * DOWN), strip.marker_to(jm, j),
                      run_time=self.fit(0.5, "w:" + nxt) if nxt else 0.5)
            label = new_label
            ghost_vals.add(*g)
            assert strip.values() == P[j]["state"]
        assert [int(m.text) for m in ghost_vals] == FIG22[:5]

        # exactly: the ghost keys and the bracketed keys pulse together (the same keys, in another order); a green tick
        sorted_vals = [strip.value(i) for i in range(1, 6)]
        assert sorted(int(m.text) for m in sorted_vals) == sorted(int(m.text) for m in ghost_vals)
        ok = check().next_to(label, RIGHT, buff=0.25)
        self.at("w:exactly")
        self.play(*[m.animate(rate_func=there_and_back).scale(1.35).set_color(INK) for m in ghost_vals],
                  *[m.animate(rate_func=there_and_back).scale(1.35) for m in sorted_vals], run_time=0.8)
        self.play(Create(ok), run_time=0.4)
        self.finish()
