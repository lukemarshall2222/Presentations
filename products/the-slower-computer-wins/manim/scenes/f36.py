"""F36 · Larger problems than ever (S9.3). Device: a fog-covered map, cleared by what you know;
B's advantage line (callback to S7.4) at the left."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

MAP_L, MAP_R, MAP_B, MAP_T = -0.45, 6.5, -2.7, 2.55
YOU = np.array([2.95, -0.1, 0])
CELL = 0.35
FOG = "#565c67"


class F36(Base):
    def construct(self):
        # B's advantage against n (callback to S7.4), small at the left
        self.at("w:larger")
        chart, dash_ext, tip = self.chart()
        self.play(FadeIn(chart, shift=0.2 * RIGHT), run_time=0.8)
        self.play(Create(dash_ext), run_time=1.0)
        self.at("w:show")
        self.play(tip.animate.set_opacity(1).scale(1.4), dash_ext.animate.set_stroke(TEAL, 4, opacity=1), run_time=0.6)

        # s1 · a pale map under fog, a small clear patch round a blue marker
        self.at("w:grounding")
        mp, feats, marks = self.landscape()
        cells = self.fog()
        you = VGroup(Circle(radius=0.2).set_stroke(BLUE, 2.5), Dot(radius=0.08, color=BLUE)).move_to(YOU).set_z_index(5)
        cap = note("clear ground: what you know").next_to(mp, DOWN, buff=0.1).align_to(mp, RIGHT)
        dist = [np.linalg.norm(c.get_center() - YOU) for c in cells]
        self.cleared = 0.0
        self.play(FadeIn(mp), FadeIn(cells), FadeIn(you, scale=0.5), FadeIn(cap), run_time=0.8)
        self.add(feats, marks)          # under the fog
        self.clear_to(cells, dist, 0.55, 0.4)
        self.at("w:skilled")
        self.clear_to(cells, dist, 0.82, 0.8)

        # s2 · some things without much knowledge (sort, search); much, much more with it
        self.at("w:some")
        self.clear_to(cells, dist, 2.0, 1.2)
        self.at("w:much#2")
        self.clear_to(cells, dist, 4.0, self.tm["duration"] - self.now - 0.05, lag=0.008)
        self.finish()

    def clear_to(self, cells, dist, r, run_time, lag=0.06):
        idx = sorted([i for i, d in enumerate(dist) if self.cleared <= d < r], key=lambda i: dist[i])
        self.cleared = r
        if idx:
            self.play(LaggedStart(*[FadeOut(cells[i], scale=1.25) for i in idx], lag_ratio=lag), run_time=run_time)

    # ---------------------------------------------------------------- pieces
    def chart(self):
        o = np.array([-6.0, -1.3, 0])
        xr, yt = -1.6, 1.8
        xa = Line(o, [xr, o[1], 0]).set_stroke(AXIS, 2.5)
        ya = Line(o, [o[0], yt, 0]).set_stroke(AXIS, 2.5)
        Y = lambda v: o[1] + v / 165 * 1.9
        x7, x8 = -4.75, -3.35
        p7, p8 = np.array([x7, Y(17.2), 0]), np.array([x8, Y(151), 0])
        t7 = X(r"10^7", color=DIM, size=28).next_to([x7, o[1], 0], DOWN, buff=0.14)
        t8 = X(r"10^8", color=DIM, size=28).next_to([x8, o[1], 0], DOWN, buff=0.14)
        nl = X(r"n", color=DIM, size=30).next_to(xa, RIGHT, buff=0.12)
        yl = T("B's advantage", size=22, color=TEAL).next_to(ya, UP, buff=0.14).align_to(ya, LEFT)
        seg = Line(p7, p8).set_stroke(TEAL, 3.5)
        d7, d8 = Dot(p7, radius=0.07, color=TEAL), Dot(p8, radius=0.07, color=TEAL)
        l7 = N("≈17", size=22, color=TEAL).next_to(d7, UP, buff=0.12).shift(0.15 * LEFT)
        l8 = N("≈151", size=22, color=TEAL).next_to(d8, LEFT, buff=0.15)
        p_mid = np.array([-2.75, 1.25, 0])
        dash0 = DashedLine(p8, p_mid, dash_length=0.08).set_stroke(TEAL, 3, opacity=0.6)
        p_end = np.array([-2.3, 2.35, 0])
        dash_ext = DashedLine(p_mid, p_end, dash_length=0.08).set_stroke(TEAL, 3, opacity=0.6)
        gl = note("grows with n").next_to(p8, RIGHT, buff=0.35).shift(0.1 * DOWN)
        tip = Dot(p_end, radius=0.09, color=TEAL).set_opacity(0.0)
        cap = note("sorting time, A ÷ B").next_to(t7, DOWN, buff=0.18).align_to(ya, LEFT)
        chart = VGroup(xa, ya, t7, t8, nl, yl, seg, d7, d8, l7, l8, dash0, gl, cap, tip)
        return chart, dash_ext, tip

    def landscape(self):
        mp = Rectangle(width=MAP_R - MAP_L, height=MAP_T - MAP_B).set_stroke(SLATE, 2).set_fill(PAPER, 0.05)
        mp.move_to([(MAP_L + MAP_R) / 2, (MAP_B + MAP_T) / 2, 0])
        contours = VGroup()
        for k in range(7):
            y0 = MAP_B + 0.45 + k * 0.75
            xs = np.linspace(MAP_L + 0.05, MAP_R - 0.05, 40)
            pts = [np.array([x, y0 + 0.22 * math.sin(1.1 * x + k) + 0.1 * math.sin(2.7 * x - k), 0]) for x in xs]
            contours.add(VMobject().set_points_smoothly(pts).set_stroke(HAIR, 1.5))
        feats = VGroup(contours)
        marks = VGroup(
            self.landmark(self.icon_grid(), "city grid", [0.85, 1.75]),
            self.landmark(self.icon_dna(), "DNA strands", [5.15, 1.8]),
            self.landmark(self.icon_depot(), "depot", [5.85, -0.25]),
            self.landmark(self.icon_parts(), "parts", [0.95, -1.95]),
            self.landmark(self.icon_nails(), "nail board", [4.95, -1.95]),
            self.landmark(self.icon_sort(), "sort", YOU[:2] + np.array([-1.1, 0.72])),
            self.landmark(self.icon_search(), "search", YOU[:2] + np.array([1.05, -0.78])),
        )
        return mp, feats, marks

    def landmark(self, icon, name, at):
        lab = T(name, size=20, color=INK)
        g = VGroup(icon, lab).arrange(DOWN, buff=0.1)
        return g.move_to([at[0], at[1], 0])

    def icon_grid(self):
        g = VGroup(*[Line([i * 0.25, 0, 0], [i * 0.25, 0.75, 0]) for i in range(4)],
                   *[Line([0, i * 0.25, 0], [0.75, i * 0.25, 0]) for i in range(4)]).set_stroke(SLATE, 2)
        path = VMobject().set_points_as_corners([[0, 0, 0], [0.25, 0, 0], [0.25, 0.5, 0], [0.75, 0.5, 0], [0.75, 0.75, 0]])
        return VGroup(g, path.set_stroke(GREEN, 3.5))

    def icon_dna(self):
        a = T("ACCGGTC", size=18, color=BLUE, font=MONO)
        b = T("GTCGTTC", size=18, color=BLUE, font=MONO)
        return VGroup(a, b).arrange(DOWN, buff=0.08)

    def icon_parts(self):
        boxes = VGroup(*[RoundedRectangle(corner_radius=0.03, width=0.18, height=0.18).set_stroke(SLATE, 2) for _ in range(6)])
        boxes.arrange(RIGHT, buff=0.1)
        arcs = VGroup(*[ArcBetweenPoints(boxes[i].get_top(), boxes[j].get_top(), angle=-PI / 2).set_stroke(LILAC, 1.6)
                        for i, j in ((0, 4), (1, 4), (1, 3), (2, 5), (3, 5))])
        return VGroup(boxes, arcs)

    def icon_nails(self):
        pts = [(-0.4, 0.05), (-0.2, 0.3), (0.15, 0.32), (0.4, 0.1), (0.3, -0.25), (-0.1, -0.3), (-0.35, -0.2),
               (0.0, 0.05), (0.12, -0.08)]
        dots_ = VGroup(*[Dot([x, y, 0], radius=0.04, color=BLUE) for x, y in pts])
        hull = Polygon(*[[x, y, 0] for x, y in pts[:7]]).set_stroke(AMBER, 2)
        return VGroup(hull, dots_)

    def icon_depot(self):
        d = Square(side_length=0.2).set_stroke(KRAFT, 2).set_fill(KRAFT, 0.4)
        stops = [[0.4, 0.25, 0], [0.55, -0.1, 0], [0.25, -0.35, 0], [-0.25, -0.3, 0], [-0.45, 0.1, 0], [-0.15, 0.35, 0]]
        loop = Polygon([0, 0, 0], *stops).set_stroke(GREEN, 2)
        return VGroup(loop, d, *[Dot(p, radius=0.04, color=PAPER) for p in stops])

    def icon_sort(self):
        return VGroup(*[Rectangle(width=0.12, height=h).set_stroke(width=0).set_fill(AMBER, 0.8)
                        for h in (0.15, 0.25, 0.35, 0.45)]).arrange(RIGHT, buff=0.06, aligned_edge=DOWN)

    def icon_search(self):
        rows = VGroup(*[Rectangle(width=0.5, height=0.08).set_stroke(width=0).set_fill(SLATE, 0.7) for _ in range(4)])
        rows.arrange(DOWN, buff=0.05)
        rows[2].set_fill(AMBER, 0.9)
        arrow = Arrow(rows[2].get_left() + 0.35 * LEFT, rows[2].get_left(), buff=0.02, stroke_width=3,
                      max_tip_length_to_length_ratio=0.4, color=AMBER)
        return VGroup(rows, arrow)

    def fog(self):
        rng = np.random.default_rng(3)
        cells = VGroup()
        nx = int(round((MAP_R - MAP_L) / CELL))
        ny = int(round((MAP_T - MAP_B) / CELL))
        cw, ch = (MAP_R - MAP_L) / nx, (MAP_T - MAP_B) / ny
        for i in range(nx):
            for j in range(ny):
                c = Rectangle(width=cw + 0.012, height=ch + 0.012).set_stroke(width=0)
                c.set_fill(interpolate_color(ManimColor(FOG), ManimColor("#4c525c"), rng.uniform(0, 1)), 0.985)
                c.move_to([MAP_L + cw * (i + 0.5), MAP_B + ch * (j + 0.5), 0])
                cells.add(c)
        return cells.set_z_index(4)
