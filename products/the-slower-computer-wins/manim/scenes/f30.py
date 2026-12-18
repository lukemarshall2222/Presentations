"""F30 · Ten times the data (S7.4). Device: a wall calendar tearing for A, a watch for B; the advantage line."""
import random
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


def cal_page(day, w=1.4, h=1.15):
    p = Rectangle(width=w, height=h).set_stroke(SLATE, 1.4).set_fill(PAPER, 1)
    n = N(str(day), size=46, color=BG, weight=BOLD).move_to(p).shift(0.06 * DOWN)
    lbl = T("day", size=16, color=GRID).next_to(p.get_top(), DOWN, buff=0.06)
    return VGroup(p, n, lbl)


class F30(Base):
    def construct(self):
        a, b = cabinets(y=0.0, gap=5.6, scale=0.8)
        floor_y = -0.4
        for cab, side in ((a, LEFT), (b, RIGHT)):
            cab.shift((floor_y - cab.body.get_bottom()[1]) * UP)
            cab.letter.next_to(cab.body, side, buff=0.14)
            cab.remove(cab.door)
        dock = Line([-SAFE_X, floor_y, 0], [SAFE_X, floor_y, 0]).set_stroke(HAIR, 3)
        pa, pb = a.plate_label(r"10^{10}"), b.plate_label(r"10^{7}")
        for l in a.lamps:
            l.set_fill(AMBER, 1).set_stroke(AMBER)
        b.lamps[0].set_fill(AMBER, 1).set_stroke(AMBER)
        ca, cb = a.make_card("insertion sort", size=20), b.make_card("merge sort", size=20)
        p = pallet().move_to([0, -1.25, 0])
        scene_set = VGroup(dock, a, b, pa, pb, ca, cb)
        self.play(FadeIn(scene_set), FadeIn(p), run_time=0.5)

        # ---- a hundred million numbers
        self.at("w:hundred")
        p8 = pallet(r"10^8").scale(1.2).move_to([0, -1.3, 0])
        self.play(Transform(p, p8), run_time=0.8)

        # ---- s1 · the wall calendar beside A tears for 23 days
        cal_c = np.array([-5.55, 1.15, 0])
        header = Rectangle(width=1.4, height=0.3).set_stroke(SLATE, 1.4).set_fill(RED, 0.55).move_to(cal_c + UP * 0.72)
        rings = VGroup(*[Circle(radius=0.05).set_stroke(INK, 2).move_to(header.get_top() + RIGHT * dx) for dx in (-0.35, 0.35)])
        nail = Dot(header.get_top() + UP * 0.25, radius=0.05, color=SLATE)
        hang = VGroup(Line(nail.get_center(), rings[0].get_center()), Line(nail.get_center(), rings[1].get_center())).set_stroke(SLATE, 1.4)
        pages = [cal_page(d).move_to(cal_c + DOWN * 0.0) for d in range(1, 25)]
        calendar = VGroup(hang, nail, header, rings)
        stack = VGroup(*reversed(pages))          # page 1 on top
        self.at("s1")
        self.play(FadeIn(calendar), FadeIn(stack), run_time=0.5)

        rnd = random.Random(7)
        tears = []
        drift = []
        for d in range(23):
            pg = pages[d]
            x = -5.55 + rnd.uniform(-0.85, 0.85)
            y = -0.85 - rnd.uniform(0, 0.75)
            tgt = pg.copy().scale(0.32).rotate(rnd.uniform(-0.9, 0.9)).move_to([x, y, 0])
            tears.append(Transform(pg, tgt, path_arc=rnd.choice([-1, 1]) * 0.8))
            drift.append(pg)
        ra = X(r"2{,}000{,}000\ \text{s} \approx 23.1\ \text{days}", color=INK, size=34).move_to([-3.6, -2.55, 0])
        self.at("w:twenty-three")
        self.play(LaggedStart(*tears, lag_ratio=0.12), run_time=1.15)
        self.play(FadeIn(ra, shift=0.15 * UP), Indicate(pages[23][1], color=RED, scale_factor=1.15), run_time=0.35)

        # ---- s2 · a watch beside B
        wc = np.array([5.65, 0.55, 0])
        strap = VGroup(RoundedRectangle(corner_radius=0.08, width=0.55, height=0.55).move_to(wc + UP * 0.72),
                       RoundedRectangle(corner_radius=0.08, width=0.55, height=0.55).move_to(wc + DOWN * 0.72)) \
            .set_stroke(SLATE, 2).set_fill(GRID, 1)
        face = Circle(radius=0.62).set_stroke(SLATE, 3).set_fill(GRID, 1).move_to(wc)
        ticks = VGroup()
        for k in range(12):
            u = np.array([math.sin(TAU * k / 12), math.cos(TAU * k / 12), 0])
            ticks.add(Line(wc + u * (0.62 - (0.15 if k % 3 == 0 else 0.08)), wc + u * 0.62).set_stroke(SLATE if k % 3 else INK, 2))
        hand = Line(wc, wc + UP * 0.44).set_stroke(TEAL, 5)
        hub = Dot(wc, radius=0.05, color=INK)
        watch = VGroup(strap, face, ticks, hand, hub)
        rb = X(r"\approx 13{,}288\ \text{s} \approx 3.7\ \text{h}", color=INK, size=34).move_to([3.7, -2.55, 0])
        self.at("s2")
        self.play(FadeIn(watch, shift=0.2 * LEFT), run_time=0.5)
        self.at("w:four")
        ang = TAU * (3 * 60 + 41) / 720          # 3 h 41 min on a 12-hour face
        wedge = Sector(radius=0.44, angle=-ang, start_angle=PI / 2, arc_center=wc).set_stroke(width=0).set_fill(TEAL, 0.3)
        self.play(Rotate(hand, -ang, about_point=wc), GrowFromPoint(wedge, wc), run_time=0.8)
        self.bring_to_front(hand, hub)
        self.play(FadeIn(rb, shift=0.15 * UP), run_time=0.3)

        # ---- s3 · everything shrinks up; B's advantage grows with n
        top = VGroup(scene_set, p, calendar, *pages, watch, wedge)
        self.at("w:bigger")
        self.play(top.animate.scale(0.5).move_to([0, 2.05, 0]), FadeOut(ra), FadeOut(rb), run_time=0.8)
        o = np.array([-4.6, -2.75, 0])
        xax = Arrow(o, o + RIGHT * 11.0, buff=0, stroke_width=2.6, tip_length=0.16, color=AXIS)
        yax = Arrow(o, o + UP * 3.35, buff=0, stroke_width=2.6, tip_length=0.16, color=AXIS)
        ylab = T("B's advantage", size=22, color=TEAL).next_to(yax.get_end(), RIGHT, buff=0.15)
        xlab = T("numbers sorted", size=20, color=DIM).next_to(xax.get_end(), UP, buff=0.12).align_to(xax.get_end(), RIGHT)
        p1, p2 = np.array([-3.0, -2.35, 0]), np.array([0.0, -1.3, 0])
        t1 = X(r"10^7", color=DIM, size=30).next_to(o * [0, 1, 0] + p1 * [1, 0, 0], DOWN, buff=0.1)
        t2 = X(r"10^8", color=DIM, size=30).next_to(o * [0, 1, 0] + p2 * [1, 0, 0], DOWN, buff=0.1)
        d1, d2 = Dot(p1, radius=0.09, color=TEAL), Dot(p2, radius=0.09, color=TEAL)
        l1 = X(r"\approx 17", color=TEAL, size=32).next_to(d1, UP + LEFT * 0.4, buff=0.1)
        l2 = X(r"\approx 151", color=TEAL, size=32).next_to(d2, UP + LEFT * 0.4, buff=0.1)
        seg = Line(p1, p2).set_stroke(TEAL, 4)
        ext_end = p2 + (p2 - p1) * (7.4 / 3.0)
        ext = DashedLine(p2, ext_end, dash_length=0.14).set_stroke(TEAL, 3)
        grows = T("grows with n", size=24, color=TEAL).next_to(p2 + (p2 - p1) * 1.4, DOWN, buff=0.4)
        self.play(Create(xax), Create(yax), FadeIn(ylab), FadeIn(xlab), FadeIn(t1), FadeIn(t2), run_time=0.6)
        self.play(GrowFromCenter(d1), FadeIn(l1), run_time=0.35)
        self.play(Create(seg), GrowFromCenter(d2), FadeIn(l2), run_time=0.6)
        self.at("w:advantage")
        self.play(Create(ext), FadeIn(grows), run_time=0.8)
        self.finish()
