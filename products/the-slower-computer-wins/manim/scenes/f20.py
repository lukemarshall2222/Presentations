"""F20 · Technique, not only recipes (S5.2). Device: the recipe box runs out, and a workbench opens beside it."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *


def stopwatch(r=0.42, color=TEAL):
    face = Circle(radius=r).set_stroke(color, 3).set_fill(GRID, 1)
    crown = RoundedRectangle(corner_radius=0.03, width=0.18, height=0.12).set_stroke(color, 2.5).set_fill(color, 0.4)
    crown.next_to(face, UP, buff=0.02)
    stem = Line(face.get_top(), crown.get_bottom()).set_stroke(color, 2.5)
    ticks = VGroup(*[Line(face.get_center() + (r - 0.08) * np.array([math.cos(a), math.sin(a), 0]),
                          face.get_center() + r * np.array([math.cos(a), math.sin(a), 0])).set_stroke(color, 2)
                     for a in np.linspace(0, TAU, 12, endpoint=False)])
    hand = Line(face.get_center(), face.get_center() + (r - 0.12) * np.array([0.6, 0.8, 0])).set_stroke(INK, 3)
    return VGroup(face, ticks, stem, crown, hand)


def recipe_card(text, w=2.1, h=0.6, color=PAPER):
    box = RoundedRectangle(corner_radius=0.06, width=w, height=h).set_stroke(color, 2).set_fill(GRID, 1)
    return VGroup(box, T(text, size=22, color=INK).move_to(box))


class F20(Base):
    def construct(self):
        # ---- the recipe box
        bx = np.array([-4.5, -1.5, 0])
        body = RoundedRectangle(corner_radius=0.08, width=3.1, height=1.5).set_stroke(SLATE, 2.6).set_fill(GRID, 1).move_to(bx)
        lab = T("known algorithms", size=22, color=SLATE).move_to(body).shift(0.1 * DOWN)
        box = VGroup(body, lab)
        names = ["sort", "search", "shortest path", "…"]
        cards = VGroup()
        for i, n in enumerate(names):
            c = recipe_card(n)
            c.rotate((0.5 - (i % 2)) * 0.1).move_to(bx + np.array([0.15 * (-1) ** i, 1.05 + 0.62 * i, 0]))
            cards.add(c)
        cards.set_z_index(0)
        box.set_z_index(1)
        self.at("w:cookbook")
        self.play(FadeIn(box, shift=0.3 * UP), run_time=0.45)
        self.play(LaggedStart(*[FadeIn(c, shift=0.6 * UP) for c in cards],
                              lag_ratio=0.15), run_time=0.8)

        # ---- "nobody": a new problem card, and the box finds nothing
        q = recipe_card("?", w=1.5, h=0.9, color=PAPER)
        q[1].scale(1.6)
        q.move_to([-1.55, 0.2, 0])
        self.at("w:nobody")
        self.play(FadeIn(q, shift=0.8 * DOWN), run_time=0.5)
        flick = [c.animate(rate_func=there_and_back).shift(0.45 * RIGHT) for c in cards]
        self.play(LaggedStart(*flick, lag_ratio=0.55), run_time=self.fit(1.6, "s1"))
        self.play(q[0].animate.set_stroke(RED, 3.5), run_time=self.fit(0.4, "s1"))

        # ---- s1: the workbench
        top = Rectangle(width=6.0, height=0.2).set_stroke(SLATE, 2).set_fill(SLATE, 0.5).move_to([3.4, -1.1, 0])
        apron = Rectangle(width=5.6, height=0.9).set_stroke(SLATE, 1.6).set_fill(GRID, 1).next_to(top, DOWN, buff=0)
        legs = VGroup(*[Line(apron.get_corner(DL) + [dx, 0, 0], apron.get_corner(DL) + [dx, -0.9, 0]).set_stroke(SLATE, 5)
                        for dx in (0.15, 5.45)])
        bench = VGroup(legs, apron, top)
        self.at("w:technique")
        self.play(FadeIn(bench, shift=2.0 * LEFT), run_time=0.7)

        paper = RoundedRectangle(corner_radius=0.05, width=2.1, height=1.45).set_stroke(PAPER, 1.6).set_fill(BG, 1)
        paper.move_to([1.85, -1.0 + 0.75, 0])
        b1 = RoundedRectangle(corner_radius=0.05, width=0.5, height=0.3).move_to(paper.get_center() + [-0.62, 0.32, 0])
        b2 = RoundedRectangle(corner_radius=0.05, width=0.5, height=0.3).move_to(paper.get_center() + [0.62, 0.32, 0])
        b3 = RoundedRectangle(corner_radius=0.05, width=0.5, height=0.3).move_to(paper.get_center() + [0, -0.35, 0])
        sk = VGroup(b1, Arrow(b1.get_right(), b2.get_left(), buff=0.04, stroke_width=2.5, max_tip_length_to_length_ratio=0.3),
                    b2, Arrow(b2.get_bottom(), b3.get_right(), buff=0.04, stroke_width=2.5, max_tip_length_to_length_ratio=0.3),
                    b3).set_stroke(LILAC, 2.5)
        for a in (sk[1], sk[3]):
            a.set_color(LILAC)
        pencil = VGroup(Polygon([0, 0, 0], [0.12, 0.08, 0], [0.75, 0.08, 0], [0.75, -0.08, 0], [0.12, -0.08, 0])
                        .set_stroke(LILAC, 2).set_fill(LILAC, 0.35)).rotate(PI / 4, about_point=ORIGIN)
        pencil.shift(b1.get_corner(UL) - pencil[0].get_vertices()[0])
        self.at("w:design")
        self.play(FadeIn(paper), FadeIn(pencil), run_time=0.35)
        self.play(Create(sk, lag_ratio=0.9), pencil.animate.shift(b3.get_bottom() - b1.get_corner(UL)),
                  run_time=self.fit(1.4, "w:correct"))
        self.play(FadeOut(pencil), run_time=self.fit(0.3, "w:correct"))

        self.at("w:correct")
        ok = check(s=0.42).next_to(paper, UP, buff=0.1).align_to(paper, RIGHT)
        self.play(Create(ok), run_time=0.5)
        self.at("w:efficient")
        watch = stopwatch().move_to([3.65, -0.4, 0])
        self.play(FadeIn(watch, scale=0.7), q[0].animate.set_stroke(LILAC, 3.5), run_time=0.6)
        self.play(Rotate(watch[4], -TAU * 0.6, about_point=watch[0].get_center()), run_time=self.fit(0.8, "s2"))

        # ---- s2: problem plates hang above the bench
        px = [1.45, 3.45, 5.45]

        def plate(x):
            p = RoundedRectangle(corner_radius=0.08, width=1.8, height=1.4).set_stroke(SLATE, 2).set_fill(GRID, 1)
            p.move_to([x, 1.8, 0])
            s = VGroup(Line(p.get_corner(UL) + [0.25, 0, 0], [x - 0.35, 2.95, 0]),
                       Line(p.get_corner(UR) + [-0.25, 0, 0], [x + 0.35, 2.95, 0])).set_stroke(HAIR, 2)
            return VGroup(s, p)
        plates = VGroup(*[plate(x) for x in px])
        self.at("w:particular")
        self.play(LaggedStart(*[FadeIn(p, shift=0.5 * DOWN) for p in plates], lag_ratio=0.2), run_time=0.8)

        def label(i, s):
            return T(s, size=20, color=INK).move_to(plates[i][1].get_bottom() + 0.27 * UP)

        # medians: bars, middle lit
        hs = [0.35, 0.7, 0.5, 0.85, 0.25]
        order = sorted(hs)
        bars = VGroup(*[Rectangle(width=0.2, height=h).set_stroke(SLATE, 1.5).set_fill(SLATE, 0.4) for h in order])
        bars.arrange(RIGHT, buff=0.08, aligned_edge=DOWN).move_to(plates[0][1].get_center() + 0.2 * UP)
        bars[2].set_stroke(AMBER).set_fill(AMBER, 0.8)
        self.at("w:medians")
        self.play(LaggedStart(*[GrowFromEdge(b, DOWN) for b in bars], lag_ratio=0.15), FadeIn(label(0, "medians")),
                  run_time=self.fit(0.7, "w:spanning"))

        # spanning tree: six dots
        c = plates[1][1].get_center() + 0.2 * UP
        pts = [c + np.array(v) for v in [(-0.6, 0.25, 0), (-0.15, 0.38, 0), (0.55, 0.3, 0), (-0.5, -0.25, 0), (0.1, -0.15, 0), (0.6, -0.3, 0)]]
        edges = [(0, 1), (1, 4), (4, 2), (0, 3), (4, 5)]
        tree = VGroup(*[Line(pts[a], pts[b]).set_stroke(GREEN, 2.5) for a, b in edges])
        tdots = VGroup(*[Dot(p, radius=0.06, color=INK) for p in pts])
        self.at("w:spanning")
        self.play(FadeIn(tdots), Create(tree, lag_ratio=0.3), FadeIn(label(1, "spanning tree")),
                  run_time=self.fit(0.7, "w:maximum"))

        # maximum flow: pipes with arrows
        c = plates[2][1].get_center() + 0.2 * UP
        s_, t_ = c + [-0.7, 0, 0], c + [0.7, 0, 0]
        m1, m2 = c + [0, 0.32, 0], c + [0, -0.32, 0]
        pipes = VGroup(*[Line(a, b).set_stroke(BLUE, 6, opacity=0.35) for a, b in [(s_, m1), (s_, m2), (m1, t_), (m2, t_), (m1, m2)]])
        flows = VGroup(*[Arrow(a, a + 0.55 * (b - a), buff=0, stroke_width=2.5, max_tip_length_to_length_ratio=0.45, color=TEAL)
                         for a, b in [(s_, m1), (s_, m2), (m1, t_), (m2, t_)]])
        self.at("w:maximum")
        self.play(Create(pipes), LaggedStart(*[GrowArrow(f) for f in flows], lag_ratio=0.2), FadeIn(label(2, "max flow")),
                  run_time=0.8)

        # ---- s3: general techniques, tools on the bench
        self.at("w:general")
        design = VGroup(paper, sk, ok, watch)
        self.play(design.animate.scale(0.7).move_to([-1.45, -1.45, 0]), run_time=self.fit(0.6, "w:divide"))
        tx = [1.45, 3.45, 5.45]

        def tool_label(i, s):
            return T(s, size=20, color=INK).move_to([tx[i], apron.get_center()[1], 0])

        # divide and conquer: a cleaver splits a strip
        strip = VGroup(*[Square(0.3).set_stroke(BLUE, 1.6).set_fill(BLUE, 0.15) for _ in range(6)]).arrange(RIGHT, buff=0.02)
        strip.move_to([tx[0], -0.82, 0])
        blade = VGroup(Polygon([0, 0, 0], [0.5, 0, 0], [0.5, 0.32, 0], [0, 0.32, 0]).set_stroke(SLATE, 2).set_fill(PAPER, 0.5),
                       RoundedRectangle(corner_radius=0.04, width=0.42, height=0.11).set_stroke(KRAFT, 2).set_fill(KRAFT, 0.6)
                       .move_to([0.25, 0.45, 0])).rotate(-PI / 2, about_point=ORIGIN)
        blade.scale(1.3).move_to([tx[0], 0.45, 0])
        self.at("w:divide")
        self.play(FadeIn(strip), FadeIn(blade), FadeIn(tool_label(0, "divide and\nconquer")), run_time=0.35)
        self.play(blade.animate.move_to([tx[0], -0.45, 0]), run_time=0.3, rate_func=rush_into)
        self.play(strip[:3].animate.shift(0.12 * LEFT), strip[3:].animate.shift(0.12 * RIGHT),
                  FadeOut(blade, shift=0.2 * UP), run_time=self.fit(0.4, "w:dynamic"))

        # dynamic programming: a table fills
        cells = VGroup(*[Square(0.27).set_stroke(SLATE, 1.2).set_fill(GRID, 1) for _ in range(16)]).arrange_in_grid(4, 4, buff=0.02)
        cells.move_to([tx[1], -1.0 + 0.6, 0])
        self.at("w:dynamic")
        self.play(FadeIn(cells), FadeIn(tool_label(1, "dynamic\nprogramming")), run_time=0.3)
        self.play(LaggedStart(*[c.animate.set_fill(TEAL, 0.55) for c in cells], lag_ratio=0.25), run_time=self.fit(1.0, "w:amortized"))

        # amortized analysis: a piggy bank
        pig_c = np.array([tx[2], -0.53, 0])
        pig = VGroup(
            Ellipse(width=1.0, height=0.68).set_stroke(LILAC, 2.5).set_fill(LILAC, 0.18).move_to(pig_c),
            Circle(radius=0.14).set_stroke(LILAC, 2.5).set_fill(GRID, 1).move_to(pig_c + [0.52, 0.02, 0]),
            Triangle().scale(0.09).set_stroke(LILAC, 2.5).set_fill(LILAC, 0.3).move_to(pig_c + [0.22, 0.36, 0]),
            *[Line(pig_c + [dx, -0.28, 0], pig_c + [dx, -0.45, 0]).set_stroke(LILAC, 4) for dx in (-0.28, 0.25)],
            Line(pig_c + [-0.12, 0.34, 0], pig_c + [0.08, 0.34, 0]).set_stroke(INK, 3))
        pig.scale(1.3, about_point=pig_c + [0, -0.45, 0])
        coin = Circle(radius=0.09).set_stroke(AMBER, 2).set_fill(AMBER, 0.7).move_to(pig_c + [-0.04, 1.25, 0])
        self.at("w:amortized")
        self.play(FadeIn(pig, scale=0.8), FadeIn(tool_label(2, "amortized\nanalysis")), FadeIn(coin), run_time=0.45)
        self.play(coin.animate.move_to(pig_c + [-0.04, 0.6, 0]).set_opacity(0), run_time=0.45, rate_func=rush_into)
        self.finish()
