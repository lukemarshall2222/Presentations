import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def mini_ring(c, r=0.32, v=None):
    track = Circle(radius=r).set_stroke(HAIR, 5).move_to(c)
    return track


class F01(Base):
    """S0.1 How this works: a four-chip strip that a token walks along."""

    def construct(self):
        t1 = T("Pause and Map", size=64, color=INK, weight=BOLD)
        t2 = T("Level Sets and Linear Maps", size=36, color=DIM)
        title = VGroup(t1, t2).arrange(DOWN, buff=0.22).move_to([0, 1.55, 0])
        self.at("0.08s")
        self.play(Write(t1), FadeIn(t2, shift=0.1 * UP), run_time=1.2)

        # three glyphs: matrix brackets, a level contour, a map
        gy = -0.35
        lb = VMobject().set_points_as_corners([[0.18, 0.5, 0], [0, 0.5, 0], [0, -0.5, 0], [0.18, -0.5, 0]])
        rb = lb.copy().flip(UP).shift(1.0 * RIGHT)
        ents = VGroup(*[Dot(radius=0.045, color=LILAC).move_to([x, y, 0]) for x in (0.3, 0.7) for y in (0.25, -0.25)])
        g1 = VGroup(lb, rb, ents).set_stroke(LILAC, 4)
        ents.set_stroke(width=0)
        g1.move_to([-3.2, gy, 0])
        g2 = VMobject().set_points_smoothly([[0.6, 0, 0], [0.3, 0.45, 0], [-0.4, 0.4, 0], [-0.6, -0.05, 0], [-0.2, -0.45, 0],
                                             [0.45, -0.35, 0], [0.6, 0, 0]]).set_stroke(AMBER, 4).move_to([0, gy, 0])
        sq = Square(0.55).set_stroke(BLUE, 3).move_to([2.35, gy, 0])
        bent = sq.copy().insert_n_curves(8)
        bent.apply_function(lambda p: p + np.array([0, 0.18 * math.sin(2.5 * (p[0] - 2.35)) + 0.08 * (p[1] - gy), 0]))
        bent.set_stroke(LILAC, 3).move_to([4.05, gy, 0])
        arr = Arrow([2.75, gy, 0], [3.6, gy, 0], buff=0, color=LILAC, stroke_width=4, tip_length=0.18)
        g3 = VGroup(sq, arr, bent)
        self.at("3.44s")
        self.play(Create(g1), run_time=0.6)
        self.at("4.32s")
        self.play(Create(g2), run_time=0.6)
        self.at("5.28s")
        self.play(FadeIn(sq), GrowArrow(arr), FadeIn(bent, shift=0.1 * RIGHT), run_time=0.6)

        # s1: the title rises; an empty four-chip strip draws
        xs = [-4.65, -1.55, 1.55, 4.65]
        cy = -0.55
        chips = VGroup(*[RoundedRectangle(corner_radius=0.18, width=2.5, height=1.5).set_stroke(SLATE, 2).set_fill(GRID, 1)
                         .move_to([x, cy, 0]) for x in xs])
        arrows = VGroup(*[Arrow([xs[i] + 1.28, cy, 0], [xs[i + 1] - 1.28, cy, 0], buff=0, color=HAIR, stroke_width=3,
                                tip_length=0.14) for i in range(3)])
        self.at("s1")
        self.play(title.animate.move_to([0, 2.35, 0]), FadeOut(VGroup(g1, g2, g3), shift=0.2 * DOWN), run_time=0.6)
        self.play(Create(chips), Create(arrows), run_time=0.8)

        labs = [T("Question", size=28, color=INK), T("4 s", size=28, color=AMBER), T("Answer", size=28, color=INK),
                T("In plain words", size=26, color=INK)]
        for l, c in zip(labs, chips):
            l.move_to(c.get_center() + 0.42 * DOWN)
        token = Dot(radius=0.13, color=BLUE).move_to(chips[0].get_top() + 0.35 * UP)
        q_ic = T("?", size=44, color=BLUE).move_to(chips[0].get_center() + 0.2 * UP)
        self.at("8.00s")
        self.play(chips[0].animate.set_fill(SLATE, 0.22), FadeIn(labs[0]), FadeIn(q_ic), FadeIn(token, scale=2), run_time=0.45)

        # chip 2: a miniature ring, labelled demo
        rc = chips[1].get_center() + 0.2 * UP
        v = ValueTracker(1.0)
        track = Circle(radius=0.3).set_stroke(HAIR, 5).move_to(rc)
        arc = always_redraw(lambda: Arc(radius=0.3, start_angle=PI / 2, angle=max(v.get_value(), 1e-4) * TAU,
                                        arc_center=rc).set_stroke(AMBER, 5))
        demo = note("demo", size=22).next_to(chips[1], DOWN, buff=0.12)
        self.at("9.04s")
        self.play(token.animate(path_arc=-PI / 2).move_to(chips[1].get_top() + 0.35 * UP),
                  chips[1].animate.set_fill(SLATE, 0.22), FadeIn(labs[1]), FadeIn(track), FadeIn(arc), FadeIn(demo),
                  run_time=0.5)
        self.at("9.84s")
        self.play(v.animate.set_value(0), run_time=0.7, rate_func=linear)
        arc.clear_updaters()

        # s2: pause glyph blinks once
        pz = VGroup(RoundedRectangle(corner_radius=0.04, width=0.13, height=0.5), RoundedRectangle(corner_radius=0.04, width=0.13, height=0.5)
                    ).arrange(RIGHT, buff=0.13).set_stroke(width=0).set_fill(INK, 1).move_to(rc)
        self.at("11.52s")
        self.play(FadeIn(pz, scale=1.3), run_time=0.25)
        self.play(FadeOut(pz), run_time=0.35)
        chk = check(s=0.45).move_to(chips[2].get_center() + 0.2 * UP)
        self.at("12.64s")
        self.play(token.animate(path_arc=-PI / 2).move_to(chips[2].get_top() + 0.35 * UP),
                  chips[2].animate.set_fill(SLATE, 0.22), FadeIn(labs[2]), Create(chk), run_time=0.5)
        bars = VGroup(*[Line(LEFT, RIGHT).set_stroke(PAPER, 4).scale(w) for w in (0.6, 0.45, 0.52)]).arrange(DOWN, buff=0.12,
                                                                                                             aligned_edge=LEFT)
        bars.move_to(chips[3].get_center() + 0.2 * UP)
        self.at("14.48s")
        self.play(token.animate(path_arc=-PI / 2).move_to(chips[3].get_top() + 0.35 * UP),
                  chips[3].animate.set_fill(SLATE, 0.22), FadeIn(labs[3]), Create(bars), run_time=0.55)
        self.finish()
