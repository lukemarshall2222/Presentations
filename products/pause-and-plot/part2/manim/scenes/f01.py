import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *


def mini_ring(r=0.21, c=ORIGIN):
    v = ValueTracker(1.0)
    c = np.array(c, dtype=float)
    track = Circle(radius=r).set_stroke(HAIR, 5).move_to(c)
    arc = always_redraw(lambda: Arc(radius=r, start_angle=PI / 2, angle=max(v.get_value(), 1e-4) * TAU,
                                    arc_center=c).set_stroke(AMBER, 5))

    def digit():
        k = math.ceil(4 * v.get_value() - 1e-6)
        return N(str(k) if k > 0 else "", size=22, color=AMBER).move_to(c)
    return VGroup(track, arc, always_redraw(digit)), v


class F01(Base):
    """S0.1 How this works: a vector that won't stop growing; the four-step strip with a demo count."""

    def construct(self):
        title = T("Pause and Plot", size=46, color=INK, weight=BOLD)
        sub = T("Any Number of Dimensions", size=34, color=BLUE)
        head = VGroup(title, sub).arrange(RIGHT, buff=0.45, aligned_edge=DOWN).move_to([0, 2.5, 0])
        self.at("0.08s")
        self.play(Write(title), run_time=0.5)
        tiles = tiles18().move_to([0, 0.78, 0])
        self.at("0.64s")
        self.play(LaggedStart(*[FadeIn(t, shift=0.1 * UP) for t in tiles], lag_ratio=0.04), run_time=1.3)

        # the vector that won't stop growing
        vals = ["$u_1$", "$u_2$", "$u_3$", "$u_4$", "$u_5$", r"$\cdots$", "$u_n$"]
        row = Cells(vals, size=24, color=BLUE, w=0.95, h=0.62, stroke=BLUE).move_to([0, -0.95, 0])
        for c in row:
            c[0].set_stroke(BLUE, 1.8)
        self.at("3.60s")
        self.play(FadeIn(row[:2], shift=0.15 * UP), run_time=0.5)
        self.at("4.24s")
        self.play(LaggedStart(*[GrowFromEdge(c, LEFT) for c in row[2:]], lag_ratio=0.15), run_time=0.62)
        br = Brace(row, DOWN, buff=0.1, color=SLATE)
        bl = VGroup(mixed("$n$", " entries", size=24, color=DIM), note("symbolic", size=20)).arrange(RIGHT, buff=0.35)
        bl.next_to(br, DOWN, buff=0.1)
        self.at("4.88s")
        self.play(GrowFromCenter(br), FadeIn(bl), Write(sub), run_time=0.8)

        # s1: the strip
        top = VGroup(tiles, row, br, bl)
        self.at("s1")
        self.play(top.animate.scale(0.72).move_to([0, 0.68, 0]).set_opacity(0.35), run_time=0.7)
        labels = ["the question", "4 s to try", "the answer", "in plain words"]
        boxes = VGroup()
        for i, s in enumerate(labels):
            b = RoundedRectangle(corner_radius=0.16, width=2.7, height=1.2).set_stroke(SLATE, 1.8).set_fill(GRID, 1)
            b.move_to([-4.95 + i * 3.3, -2.3, 0])
            t = T(s, size=26, color=INK).move_to(b)
            boxes.add(VGroup(b, t))
        r2, rv = mini_ring(c=boxes[1][0].get_center() + 0.95 * RIGHT)
        boxes[1][1].shift(0.32 * LEFT)
        self.at("7.60s")
        self.play(FadeIn(boxes[0], shift=0.2 * UP), run_time=0.5)
        self.at("8.80s")
        self.play(FadeIn(boxes[1], shift=0.2 * UP), FadeIn(r2), run_time=0.5)
        demo = note("demo", size=20).next_to(boxes[1][0], DOWN, buff=0.08).align_to(boxes[1][0], RIGHT)
        self.at("9.60s")
        self.add(demo)
        self.play(rv.animate.set_value(0), run_time=1.2, rate_func=linear)

        # s2: pause, then the answer and the plain words
        bars = VGroup(*[RoundedRectangle(corner_radius=0.05, width=0.16, height=0.6).set_stroke(width=0).set_fill(SLATE, 1)
                        for _ in range(2)]).arrange(RIGHT, buff=0.16).move_to(boxes[1][0].get_center() + 1.15 * UP)
        self.at("11.48s")
        self.play(FadeIn(bars, scale=1.2), run_time=0.3)
        self.play(FadeOut(bars), run_time=0.3)
        self.at("12.40s")
        self.play(FadeIn(boxes[2], shift=0.2 * UP), run_time=0.5)
        arrows = VGroup(*[Arrow(boxes[i][0].get_right(), boxes[i + 1][0].get_left(), buff=0.06, color=SLATE,
                                stroke_width=4, max_tip_length_to_length_ratio=0.5, tip_length=0.18) for i in range(3)])
        self.at("14.24s")
        self.play(FadeIn(boxes[3], shift=0.2 * UP), LaggedStart(*[GrowArrow(a) for a in arrows], lag_ratio=0.2),
                  run_time=0.8)
        self.finish()
