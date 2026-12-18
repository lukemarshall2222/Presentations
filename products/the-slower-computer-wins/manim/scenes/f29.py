"""F29 · The race, worked out (S7.3). Device: each cabinet prints its own arithmetic on a paper tape;
the race clock replays (callback to S0.1)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *


def pallet(tex=r"10^7"):
    cells = VGroup(*[RoundedRectangle(corner_radius=0.04, width=0.36, height=0.36)
                     .set_stroke(BLUE, 1.6).set_fill(BLUE, 0.14) for _ in range(12)]).arrange_in_grid(3, 4, buff=0.05)
    board = RoundedRectangle(corner_radius=0.06, width=cells.width + 0.24, height=cells.height + 0.46)
    board.set_stroke(KRAFT, 2).set_fill(KRAFT, 0.18)
    cells.move_to(board).shift(0.1 * UP)
    tag = X(tex, color=INK, size=26).next_to(cells, DOWN, buff=0.05)
    return VGroup(board, cells, tag)


def laptop(c):
    screen = RoundedRectangle(corner_radius=0.08, width=2.0, height=1.3).set_stroke(SLATE, 2.4).set_fill(GRID, 1)
    base = Polygon([-1.25, 0, 0], [1.25, 0, 0], [1.1, 0.14, 0], [-1.1, 0.14, 0]).set_stroke(SLATE, 2.4).set_fill(GRID, 1)
    base.next_to(screen, DOWN, buff=0.02)
    bar = Rectangle(width=1.6, height=0.3).set_stroke(SLATE, 1.6).set_fill(BG, 1).move_to(screen).shift(0.2 * DOWN)
    lbl = T("memory", size=20, color=DIM).next_to(bar, UP, buff=0.12)
    return VGroup(screen, base, bar, lbl).move_to(c)


class F29(Base):
    def construct(self):
        a, b = cabinets(y=1.54, gap=9.2, scale=0.8)
        floor_y = 0.05
        for cab in (a, b):                      # stand the bodies (not the letters) on the dock
            cab.shift((floor_y - cab.body.get_bottom()[1]) * UP)
        dock = Line([-SAFE_X, floor_y, 0], [SAFE_X, floor_y, 0]).set_stroke(HAIR, 3)
        for cab, side in ((a, LEFT), (b, RIGHT)):
            cab.letter.next_to(cab.body, side, buff=0.14)
            cab.remove(cab.door)
        pa = a.plate_label(r"10^{10}").set_opacity(0.3)
        pb = b.plate_label(r"10^{7}").set_opacity(0.3)
        ca = a.make_card("insertion sort", size=20)
        cb = b.make_card("merge sort", size=20)
        clock = RaceClock(r=1.15).move_to([0, 1.5, 0])
        self.play(Create(dock), FadeIn(a), FadeIn(b), FadeIn(pa), FadeIn(pb), FadeIn(ca), FadeIn(cb),
                  FadeIn(clock, scale=0.9), run_time=0.8)

        # ---- ten million numbers, about 80 MB, a corner of a laptop's memory
        p = pallet().move_to([-0.6, -1.15, 0])
        self.at("w:ten million")
        self.play(FadeIn(p, shift=0.3 * DOWN), run_time=0.5)
        mb = X(r"10^7 \times 8 \text{ bytes} \approx 80 \text{ MB}", color=INK, size=36).move_to([-0.3, -2.55, 0])
        self.at("w:eighty")
        self.play(Write(mb), run_time=0.8)
        lap = laptop([2.2, -1.0, 0])
        self.at("w:laptop's")
        self.play(FadeIn(lap, shift=0.2 * LEFT), run_time=0.4)
        bar = lap[2]
        sliver = Rectangle(width=0.07, height=bar.height - 0.06).set_stroke(width=0).set_fill(BLUE, 0.9)
        sliver.move_to(bar.get_left() + RIGHT * 0.07)
        self.play(p.animate.scale(0.08).move_to(sliver).set_opacity(0), FadeIn(sliver), run_time=self.fit(0.6, "s1"))
        self.remove(p)

        # ---- s1 · A's rate and its card's cost
        def cost_tag(cab, tex, side):
            t = X(tex, color=LILAC, size=36)
            t.next_to(cab.card_ref, side, buff=0.55)
            lead = Line(cab.card_ref.get_edge_center(side), t.get_edge_center(-side)).set_stroke(LILAC, 2)
            lead.scale(0.8)
            return VGroup(lead, t)
        a.card_ref, b.card_ref = ca, cb
        self.at("w:ten billion")
        self.play(pa.animate.set_opacity(1), a.lamps_on(), run_time=0.8)
        ta = cost_tag(a, "2n^2", RIGHT)
        self.at("w:two")
        self.play(Create(ta[0]), Write(ta[1]), run_time=0.7)

        # ---- s2 · B's rate and its card's cost
        self.at("w:ten")
        self.play(pb.animate.set_opacity(1), b.lamps_on(), run_time=0.8)
        tb = cost_tag(b, r"50\, n \lg n", LEFT)
        self.at("w:fifty")
        self.play(Create(tb[0]), Write(tb[1]), run_time=0.7)

        # ---- s3, s4 · each cabinet prints its arithmetic on a paper tape
        def receipt(cab):
            top = cab.hatch.get_center()[1]
            r = Rectangle(width=2.6, height=top - (-3.15)).set_stroke(SLATE, 1.4).set_fill(PAPER, 1)
            r.move_to([cab.hatch.get_center()[0], (top - 3.15) / 2, 0])
            return r
        ra, rb = receipt(a), receipt(b)
        ink = BG

        def lines(r, frac, l2, l3):
            top = r.get_top()[1]
            f = X(frac, color=ink, size=34).move_to([r.get_center()[0], top - 0.82, 0])
            m2 = X(l2, color=ink, size=36).move_to([r.get_center()[0], top - 1.95, 0])
            m3 = X(l3, color=ink, size=36).move_to([r.get_center()[0], top - 2.75, 0])
            return f, m2, m3
        fa, a2, a3 = lines(ra, r"\frac{2\cdot(10^7)^2}{10^{10}}", r"= 20{,}000\ \text{s}", r"> 5.5\ \text{h}")
        fb, b2, b3 = lines(rb, r"\frac{50\cdot 10^7 \lg 10^7}{10^7}", r"\approx 1163\ \text{s}", r"< 20\ \text{min}")
        self.at("s3")
        self.play(FadeOut(VGroup(mb, lap, sliver)), run_time=0.5)
        self.at("w:two")
        self.play(GrowFromEdge(ra, UP), run_time=0.5)
        self.play(Write(fa), run_time=1.0)
        self.at("w:twenty thousand")
        self.play(Write(a2), run_time=0.7)
        self.at("w:five")
        self.play(Write(a3), run_time=0.6)

        self.at("w:fifty")
        self.play(GrowFromEdge(rb, UP), run_time=0.5)
        self.play(Write(fb), run_time=1.1)
        self.at("w:eleven")
        self.play(Write(b2), run_time=0.7)
        self.at("w:twenty")
        self.play(Write(b3), run_time=0.6)

        # ---- s5 · the race clock replays at double speed; the results slide together
        self.at("w:slower")
        self.play(clock.sweep("B", 19.4, run_time=0.5), clock.sweep("A", 5.56 * 60, run_time=2.0, rate_func=linear),
                  run_time=2.0)
        res = X(r"20{,}000", r"\,/\,", r"1163", r"\approx 17.2", color=INK, size=40).move_to([b.body.get_center()[0] - 0.4, 2.55, 0])
        box = SurroundingRectangle(res, color=GREEN, buff=0.15, corner_radius=0.1, stroke_width=3)
        self.at("w:seventeen")
        self.play(ReplacementTransform(a2.copy(), res[0]), ReplacementTransform(b2.copy(), res[2]),
                  FadeIn(res[1]), FadeIn(res[3]), Create(box), run_time=0.9)
        self.finish()
