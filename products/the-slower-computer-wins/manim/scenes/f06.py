"""F06 · Which sort is best? (S1.4). Device: a selector desk of five sliders, the lit method card hopping."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *


def card_back(w, h, color=LILAC):
    """A method card lying face down: lilac outline, hatched back, no words."""
    box = RoundedRectangle(corner_radius=0.1, width=w, height=h).set_stroke(color, 2.2).set_fill(color, 0.1)
    hatch = VGroup()
    x = -w / 2 - h
    while x < w / 2:
        p0, p1 = np.array([x, -h / 2, 0]), np.array([x + h, h / 2, 0])
        a, b = max(0.0, (-w / 2 - x) / h), min(1.0, (w / 2 - x) / h)
        if b > a:
            hatch.add(Line(p0 + (p1 - p0) * a, p0 + (p1 - p0) * b).set_stroke(color, 1.1, opacity=0.4))
        x += 0.15
    return VGroup(box, hatch)


def program_box(name):
    box = RoundedRectangle(corner_radius=0.1, width=2.1, height=1.05).set_stroke(SLATE, 2).set_fill(GRID, 1)
    lab = T(name, size=20, color=DIM).next_to(box.get_top(), DOWN, buff=0.08)
    blk = method_card("sort", w=1.0, h=0.4, size=20).move_to(box).shift(0.1 * DOWN)
    return VGroup(box, lab, blk)


class F06(Base):
    def construct(self):
        # on "intermediate" three program boxes, each with a sort block in its middle, joined in a chain
        self.at("w:intermediate")
        progs = VGroup(*[program_box(n) for n in ("program", "program", "program")])
        progs.arrange(DOWN, buff=0.45).move_to([-5.3, 0.15, 0])
        links = VGroup(*[Arrow(progs[i].get_bottom(), progs[i + 1].get_top(), buff=0.04, color=SLATE,
                               stroke_width=3, max_tip_length_to_length_ratio=0.35) for i in range(2)])
        self.play(LaggedStart(*[FadeIn(p, shift=0.2 * RIGHT) for p in progs], lag_ratio=0.25),
                  Create(links), run_time=0.9)

        # on "plenty" a shelf of six method cards, face down
        self.at("w:plenty")
        cards = VGroup(*[card_back(1.2, 0.62) for _ in range(6)]).arrange(RIGHT, buff=0.3)
        cards.move_to([1.95, 2.45, 0])
        shelf = Line(cards.get_corner(DL) + np.array([-0.2, -0.1, 0]), cards.get_corner(DR) + np.array([0.2, -0.1, 0]))
        shelf.set_stroke(SLATE, 3)
        shelf_cap = T("many sorting algorithms", size=24, color=LILAC).next_to(shelf, DOWN, buff=0.14)
        self.play(LaggedStart(*[FadeIn(c, shift=0.15 * DOWN) for c in cards], lag_ratio=0.12), Create(shelf),
                  FadeIn(shelf_cap), run_time=0.9)

        # s1 · on "best" the selector desk: five slider tracks
        self.at("w:best")
        desk = RoundedRectangle(corner_radius=0.14, width=9.0, height=4.15).set_stroke(SLATE, 2).set_fill(GRID, 0.6)
        desk.move_to([1.95, -1.0, 0])
        names = ["number of items", "already sorted?", "value range", "architecture", "storage"]
        ys = [0.4, -0.25, -0.9, -1.55, -2.3]
        x0, x1 = 1.0, 5.9
        rows = VGroup()
        knobs = []
        for n, y in zip(names, ys):
            lab = T(n, size=22, color=PAPER).move_to([0, y, 0]).align_to([-2.25, 0, 0], LEFT)
            track = Line([x0, y, 0], [x1, y, 0]).set_stroke(HAIR, 6)
            knob = RoundedRectangle(corner_radius=0.06, width=0.24, height=0.44).set_stroke(INK, 1.6).set_fill(SLATE, 1)
            knob.move_to([x0, y, 0])
            knobs.append(knob)
            rows.add(VGroup(lab, track, knob))
        # the storage track's three detents
        det_x = [x0 + 0.9, x0 + 2.45, x0 + 4.0]
        detents = VGroup(*[Line([x, ys[4] - 0.22, 0], [x, ys[4] + 0.22, 0]).set_stroke(SLATE, 2) for x in det_x])
        det_labs = VGroup(*[T(s, size=20, color=DIM).move_to([x, ys[4] - 0.43, 0])
                            for s, x in zip(["main memory", "disks", "tapes"], det_x)])
        knobs[4].move_to([x0 + 0.15, ys[4], 0])
        strip = InstanceStrip(INSTANCE, cell=0.36, size=16, tags=False).move_to([-5.3, -2.75, 0])
        ill = note("illustration").next_to(desk.get_corner(UR), DL, buff=0.12)
        self.play(FadeIn(desk), LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.12),
                  FadeIn(detents), FadeIn(det_labs), FadeIn(strip), FadeIn(ill),
                  run_time=self.fit(1.0, "w:how many"))

        # the lamp that marks the lit card
        lamp = Dot(radius=0.07, color=AMBER)

        def light(i):
            c = cards[i]
            return [c[0].animate.set_fill(LILAC, 0.6).set_stroke(AMBER, 3),
                    lamp.animate.move_to(c.get_top() + 0.17 * UP)]

        def unlight(i):
            return cards[i][0].animate.set_fill(LILAC, 0.1).set_stroke(LILAC, 2.2)

        # each slider moves, and the light hops to another card
        lit = None
        steps = [("w:how many", 0, x0 + 3.6, 1), ("w:sorted", 1, x0 + 1.2, 4), ("w:values", 2, x0 + 2.9, 2),
                 ("w:architecture", 3, x0 + 4.3, 5)]
        for key, r, x, ci in steps:
            self.at(key)
            anims = [knobs[r].animate.move_to([x, ys[r], 0]), rows[r][0].animate.set_color(INK)] + light(ci)
            if lit is None:
                lamp.move_to(cards[ci].get_top() + 0.17 * UP)
                anims = anims[:-1] + [FadeIn(lamp)]
            else:
                anims.append(unlight(lit))
            self.play(*anims, run_time=0.55)
            lit = ci

        # s5 · on "lives:" the storage slider; it clicks through three detents as the voice names them
        self.at("w:lives")
        self.play(rows[4][0].animate.set_color(INK), Indicate(rows[4][0], color=INK, scale_factor=1.08), run_time=0.5)
        for key, x, ci in (("w:memory", det_x[0], 0), ("w:disks", det_x[1], 3), ("w:tapes", det_x[2], 5)):
            self.at(key)
            j = det_x.index(x)
            self.play(knobs[4].animate.move_to([x, ys[4], 0]), det_labs[j].animate.set_color(INK),
                      *light(ci), unlight(lit), run_time=0.4)
            lit = ci
        self.finish()
