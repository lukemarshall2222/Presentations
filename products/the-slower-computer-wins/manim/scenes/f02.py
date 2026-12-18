"""F02 · It wasn't the hardware (S0.2). Device: the method cards turned face out; question labels tied to a shelf."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *


def card_back(w, h, color=LILAC):
    """A method card seen from the back: lilac outline, hatched, no words."""
    box = RoundedRectangle(corner_radius=0.1, width=w, height=h).set_stroke(color, 2.4).set_fill(color, 0.1)
    hatch = VGroup()
    step = 0.16
    x = -w / 2 - h
    while x < w / 2:
        p0 = np.array([x, -h / 2, 0])
        p1 = np.array([x + h, h / 2, 0])
        # clip the diagonal to the card
        a = max(0.0, (-w / 2 - x) / h)
        b = min(1.0, (w / 2 - x) / h)
        if b > a:
            hatch.add(Line(p0 + (p1 - p0) * a, p0 + (p1 - p0) * b).set_stroke(color, 1.2, opacity=0.45))
        x += step
    hatch.move_to(box)
    return VGroup(box, hatch)


class F02(Base):
    def construct(self):
        # ---- F01's end state: the dock, the cabinets, their plates, lamps and code cards (no clock)
        a, b = cabinets(y=-0.45, gap=9.4, scale=1.0)
        dock = Line([-SAFE_X, a.body.get_bottom()[1], 0], [SAFE_X, a.body.get_bottom()[1], 0]).set_stroke(HAIR, 3)
        a.remove(a.door)
        b.remove(b.door)
        pa = a.plate_label(r"10^{10}")
        pb = b.plate_label(r"10^{7}")
        for l in a.lamps:
            l.set_fill(AMBER, 1).set_stroke(AMBER)
        b.lamps[0].set_fill(GREEN, 1).set_stroke(GREEN)
        ca = a.make_card("hand-tuned\nmachine code", size=18)
        cb = b.make_card("high-level language", size=18)
        self.add(dock, a, b, pa, pb, ca, cb)

        # on "hardware." the rate plates dim
        self.at("w:hardware")
        self.play(pa.animate.set_color(DIM).set_opacity(0.6), pb.animate.set_color(DIM).set_opacity(0.6),
                  a.plate.animate.set_stroke(HAIR), b.plate.animate.set_stroke(HAIR), run_time=0.6)

        # on "method." the code panels swing open on their left hinges, showing each method card's back
        self.at("w:method")
        backs = []
        for cab, c in ((a, ca), (b, cb)):
            bk = card_back(c[0].width, c[0].height).move_to(c)
            backs.append(bk)
        self.add(backs[0], backs[1])
        self.bring_to_front(ca, cb)
        hinge_a, hinge_b = ca.get_left(), cb.get_left()
        self.play(Rotate(ca, angle=-0.5 * PI, axis=UP, about_point=hinge_a),
                  Rotate(cb, angle=-0.5 * PI, axis=UP, about_point=hinge_b), run_time=0.7)
        self.remove(ca, cb)
        # the open panels, seen edge-on at their hinges
        ca = Line(hinge_a + 0.3 * UP, hinge_a + 0.3 * DOWN).set_stroke(SLATE, 3)
        cb = Line(hinge_b + 0.3 * UP, hinge_b + 0.3 * DOWN).set_stroke(SLATE, 3)
        self.add(ca, cb)

        # s1 · the cards flip face out: insertion sort in A, merge sort in B
        faces = [a.make_card("insertion sort", size=22), b.make_card("merge sort", size=22)]

        def flip(bk, face, rt):
            face.rotate(-PI / 2, axis=UP)
            self.play(Rotate(bk, PI / 2, axis=UP, run_time=rt / 2, rate_func=rush_into))
            self.remove(bk)
            self.add(face)
            self.play(Rotate(face, PI / 2, axis=UP, run_time=rt / 2, rate_func=rush_from))
        self.at("w:one way")
        flip(backs[0], faces[0], 0.7)
        self.at("w:cleverer")
        flip(backs[1], faces[1], 0.7)

        # s2 · on "algorithm." the two cards lift out and meet at centre under a lilac bracket; the cabinets go
        self.at("w:algorithm")
        fa, fb = faces
        tgt_a = fa.copy().scale(1.35).move_to([-1.75, 1.6, 0])
        tgt_b = fb.copy().scale(1.35).move_to([1.75, 1.6, 0])
        self.bring_to_front(fa, fb)
        cabs_a = VGroup(a, pa, ca)
        cabs_b = VGroup(b, pb, cb)
        self.play(Transform(fa, tgt_a, path_arc=-0.5), Transform(fb, tgt_b, path_arc=0.5),
                  FadeOut(cabs_a, shift=1.2 * LEFT), FadeOut(cabs_b, shift=1.2 * RIGHT), FadeOut(dock),
                  run_time=self.fit(0.9, "s3"))
        br = Brace(VGroup(fa, fb), UP, buff=0.14, color=LILAC)
        bl = T("algorithm", size=36, color=LILAC).next_to(br, UP, buff=0.1)

        # s3 · three address labels drop onto a slate shelf, one per question
        self.at("s3")
        shelf_y = 0.3
        shelf = VGroup(
            RoundedRectangle(corner_radius=0.04, width=9.4, height=0.16).set_stroke(SLATE, 1.6).set_fill(GRID, 1),
            Line([-4.5, -0.08, 0], [-4.2, -0.45, 0]).set_stroke(SLATE, 3),
            Line([4.5, -0.08, 0], [4.2, -0.45, 0]).set_stroke(SLATE, 3),
        )
        shelf.shift([0, shelf_y - shelf[0].get_center()[1], 0])
        shelf_bot = shelf[0].get_bottom()[1]
        self.play(GrowFromCenter(br), FadeIn(bl, shift=0.1 * UP), Create(shelf), run_time=self.fit(0.6, "w:exactly"))

        qs = [("What is an algorithm?", "w:exactly"),
              ("Which problems do algorithms solve?", "w:problems"),
              ("Why does the choice matter?", "w:matter")]
        left = -2.95
        for k, (q, key) in enumerate(qs):
            tg = label_tag(q, size=30)
            tg.move_to([0, shelf_y - 0.95 - 0.92 * k, 0]).align_to([left, 0, 0], LEFT)
            hole = tg[1].get_center()
            sx = left - 0.35 - 0.2 * k            # each string ties to the shelf a little further left
            string = VMobject().set_points_smoothly([
                [sx + 0.08, shelf_bot + 0.1, 0], [sx, shelf_bot - 0.12, 0],
                [sx, hole[1] + 0.25, 0], [hole[0] - 0.05, hole[1] + 0.02, 0]]).set_stroke(KRAFT, 2)
            self.at(key)
            self.play(FadeIn(tg, shift=0.7 * DOWN, rate_func=rush_into), run_time=0.4)
            self.play(Create(string), run_time=0.3)
        self.finish()
