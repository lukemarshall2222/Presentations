"""F08 · Initialization and maintenance (S2.3). Device: a gap that walks left as larger keys slide right."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

STRIP_X, STRIP_Y = -0.5, -0.7      # cells 1..7 centred: cell 7 is the dashed cell past the end
HEAD_Y = 2.45
POCKET_DY = 1.95                    # the key pocket's centre above the strip's centre line


def restate(strip, values, j):
    """Animations that re-set the strip to the state at the start of pass j (values cross-fade where they changed;
    cells 1..j-1 amber, cell j the ink-filled key, the rest plain), undoing any dimming."""
    an = []
    for i in range(1, strip.n + 1):
        if i < j:
            fill, op, edge, vc = AMBER, 0.16, AMBER, AMBER
        elif i == j:
            fill, op, edge, vc = INK, 1, INK, BG
        else:
            fill, op, edge, vc = GRID, 1, SLATE, BLUE
        an.append(strip.cell(i).animate.set_fill(fill, op).set_stroke(edge, opacity=1))
        old = strip.value(i)
        v = values[i - 1]
        if int(old.text) == v:
            an.append(old.animate.set_color(vc).set_opacity(1))
        else:
            new = strip.num(v, color=vc).move_to(strip.pos(i))
            strip._slot[i - 1] = new
            strip.vals.remove(old)
            strip.vals.add(new)
            an += [FadeOut(old), FadeIn(new)]
    strip._tint = {i: AMBER for i in range(1, j)}
    strip._key = {j}
    return an


class F08(Base):
    def construct(self):
        P = passes(FIG22)
        p6 = P[6]
        assert p6["state"] == [1, 2, 4, 5, 6, 3] and p6["key"] == 3 and p6["moved"] == [6, 5, 4] and p6["lands"] == 3
        after = P[6]["state"][:2] + [3] + P[6]["state"][2:5]
        assert after == [1, 2, 3, 4, 5, 6] == sorted(P[6]["state"])

        strip = ArrayStrip(FIG22, cell=0.92, size=38)
        strip.shift([STRIP_X - strip.boxes.get_center()[0], STRIP_Y - strip.boxes.get_center()[1], 0])
        pitch = strip.pos(2)[0] - strip.pos(1)[0]

        # For insertion sort, initialization: the heading
        head = mixed("initialization: ", "$j = 2$", size=30)
        head[1].set_color(LILAC)
        head.move_to([0, HEAD_Y, 0])
        self.at("w:for")
        self.play(FadeIn(head, shift=0.1 * DOWN), run_time=0.5)

        # easy: the strip at j = 2, only cell 1 bright
        for i in range(2, 7):
            strip.cell(i).set_stroke(opacity=0.35)
            strip.value(i).set_opacity(0.3)
            strip.index(i).set_opacity(0.4)
        self.at("w:easy")
        self.play(FadeIn(strip), run_time=0.6)

        # a single card: cell 1 gets an amber frame; trivially sorted: a green tick beside it
        self.at("w:single")
        self.play(*strip.tint_sorted(1, 1), run_time=0.5)
        ok1 = check(s=0.4).next_to(strip.cell(1), LEFT, buff=0.3)
        self.at("w:trivially")
        self.play(Create(ok1), run_time=0.4)

        # s1 · maintenance: the strip re-sets at j = 6, 1 2 4 5 6 | 3; cells 1-5 amber, cell 6 the key
        head2 = mixed("maintenance: one pass, ", "$j = 6$", size=30)
        head2[1].set_color(LILAC)
        head2.move_to([0, HEAD_Y, 0])
        jm = strip.j_marker(6)
        an = restate(strip, p6["state"], 6)
        self.at("s1")
        self.play(*an, *[strip.index(i).animate.set_opacity(1) for i in range(2, 7)], FadeOut(ok1),
                  ReplacementTransform(head, head2), FadeIn(jm, shift=0.1 * UP), run_time=0.7)
        assert strip.values() == p6["state"]

        # during a pass: the 3 lifts into the key pocket; cell 6 is left as a dashed gap
        pocket = key_pocket(cell=0.92)
        pocket.shift(strip.pos(6) + UP * POCKET_DY - pocket[0].get_center())
        gap = strip.dashed_cell(6).set_stroke(SLATE, 2.4, opacity=0.9)
        self.at("w:during")
        self.play(FadeIn(pocket), run_time=0.35)
        key, _ = strip.lift(6, pocket[0].get_center())
        strip._key.discard(6)
        self.play(key.animate.move_to(pocket[0]).set_color(INK), strip.cell(6).animate.set_fill(BG, 1).set_stroke(opacity=0),
                  FadeIn(gap), run_time=self.fit(0.6, "w:j minus one"))
        carry = VGroup(pocket, key)        # the key in its pocket rides above the gap

        # j minus one, j minus two, and so on: each larger key slides right into the gap, and the gap walks left
        for word, i, nxt in (("j minus one", 5, "j minus two"), ("j minus two", 4, "so"), ("so", 3, "s2")):
            strip._tint[i + 1] = AMBER
            self.at("w:" + word)
            self.play(*strip.slide(i, i + 1), strip.cell(i + 1).animate.set_fill(AMBER, 0.16).set_stroke(AMBER, opacity=1),
                      strip.cell(i).animate.set_fill(BG, 1).set_stroke(opacity=0), gap.animate.move_to(strip.pos(i)),
                      carry.animate.shift(LEFT * pitch), run_time=self.fit(0.55, nxt if nxt == "s2" else "w:" + nxt))
        assert strip.values() == [1, 2, None, 4, 5, 6]

        # s2 · belongs: 2 <= 3, between the strip and the pocket; the gap stops at cell 3
        le = X(r"2", r"\le", r"3", color=TEAL, size=40)
        le.move_to([(strip.pos(2)[0] + strip.pos(3)[0]) / 2,
                    (strip.idx.get_top()[1] + pocket[0].get_bottom()[1]) / 2, 0])
        self.at("w:belongs")
        self.play(FadeIn(le, scale=0.8), *strip.tint(2, 2, TEAL), run_time=0.45)

        # s3 · drops it in: the 3 drops into cell 3
        strip._tint[3] = AMBER
        self.at("w:drops")
        self.play(*strip.put(key, 3, color=AMBER), strip.cell(3).animate.set_fill(AMBER, 0.16).set_stroke(AMBER, opacity=1),
                  FadeOut(gap), FadeOut(pocket), FadeOut(le), *strip.tint_sorted(2, 2), run_time=0.5)
        assert strip.values() == after

        # s4 · same keys: a ghost row of the values before the pass, and all six cells amber; sorted order: a tick
        ghosts = strip.ghost_row(p6["state"])
        g_tag = note("before the pass").next_to(ghosts, LEFT, buff=0.0)
        g_tag.set_x(strip.boxes.get_left()[0] - 0.25 - g_tag.width / 2)
        self.at("w:same")
        self.play(FadeIn(ghosts, shift=0.1 * DOWN), FadeIn(g_tag), *strip.tint_sorted(1, 6), run_time=0.6)
        ok2 = check(s=0.4).next_to(strip.cell(1), LEFT, buff=0.3)
        self.at("w:sorted")
        self.play(Create(ok2), run_time=0.4)

        # adding one to j: the j marker steps past cell 6 to a dashed cell 7; true again: the tick pulses
        c7 = strip.dashed_cell(7)
        self.at("w:adding")
        self.play(FadeIn(c7), strip.marker_to(jm, 7), run_time=0.6)
        self.at("w:true")
        self.play(ok2.animate(rate_func=there_and_back).scale(1.5), run_time=0.6)
        self.finish()
