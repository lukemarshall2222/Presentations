import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F01(Base):
    """S0.1 How this works: a strip of four stations lit by a travelling marker; a quick demo count."""

    def construct(self):
        title = T("Pause and Plot", size=72, color=INK, weight=BOLD).move_to([0, 1.9, 0])
        sub = T("Volumes and Matrices", size=38, color=DIM).next_to(title, DOWN, buff=0.25)
        self.at("0.08s")
        self.play(Write(title), FadeIn(sub, shift=0.1 * UP), run_time=0.9)
        # four topic glyphs
        xs = [-4.5, -1.5, 1.5, 4.5]
        y = -0.9
        g1 = signed_box([xs[0] - 0.8, y - 0.55, 0], [1.2, 0.2, 0], [0.45, 1.0, 0], 1)
        g2 = oblique_box([xs[1] - 0.7, y - 0.65, 0], (1.1, 0, 0), (0, 1.3, 0), (0.15, 0, 0.9), 1)
        g3 = VGroup(*[Square(0.34).set_stroke(LILAC, 2).set_fill(LILAC, 0.15) for _ in range(4)]).arrange_in_grid(2, 2, buff=0.12)
        br = MathTex(r"\left[\rule{0pt}{2.2em}\right.", r"\left.\rule{0pt}{2.2em}\right]", font_size=48).set_color(LILAC)
        br[0].next_to(g3, LEFT, buff=0.06)
        br[1].next_to(g3, RIGHT, buff=0.06)
        g3 = VGroup(g3, br).move_to([xs[2], y, 0])
        o = np.array([xs[3] - 0.2, y - 0.55, 0])
        a1 = vec(o, o + np.array([1.0, -0.15, 0]), color=BLUE, width=5)
        a2 = vec(o, o + np.array([0.5, 0.45, 0]), color=BLUE, width=5)
        a3 = vec(o, o + np.array([-0.1, 1.15, 0]), color=TEAL, width=5)
        g4 = VGroup(a1, a2, a3)
        glyphs = [g1, g2, g3, g4]
        for w, g in zip(("1.16s", "2.24s", "2.96s", "4.16s"), glyphs):
            self.at(w)
            self.play(FadeIn(g, scale=0.6), run_time=0.45)
            self.sfx("pop", -0.45, gain=-16)
        # s1: rise and shrink; four stations
        top = VGroup(title, sub, *glyphs)
        self.at("s1")
        self.play(top.animate.scale(0.5).move_to([0, 2.15, 0]), run_time=0.8)
        sx = [-4.95, -1.65, 1.65, 4.95]
        sy = -0.55
        boxes = VGroup(*[RoundedRectangle(corner_radius=0.18, width=2.3, height=1.8).set_stroke(SLATE, 2).set_fill(GRID, 1)
                         .move_to([x, sy, 0]) for x in sx])
        links = VGroup(*[Arrow([sx[i] + 1.2, sy, 0], [sx[i + 1] - 1.2, sy, 0], buff=0, color=HAIR, stroke_width=3,
                               tip_length=0.18) for i in range(3)])
        labs = VGroup(*[T(s, size=26, color=DIM).next_to(b, DOWN, buff=0.22) for s, b in
                        zip(("the question", "four seconds", "the answer", "in plain words"), boxes)])
        self.play(FadeIn(boxes, lag_ratio=0.1), FadeIn(links), run_time=self.fit(0.6, "7.04s"))
        # station icons
        qic = VGroup(RoundedRectangle(corner_radius=0.08, width=1.3, height=0.9).set_stroke(SLATE, 2).set_fill(SLATE, 0.15),
                     *[Line([-0.45, 0.2 - 0.2 * k, 0], [0.45 - 0.25 * k, 0.2 - 0.2 * k, 0]).set_stroke(SLATE, 3) for k in range(3)]
                     ).move_to(boxes[0])
        mk = Triangle(color=AMBER).set_fill(AMBER, 1).set_stroke(width=0).scale(0.16).rotate(PI)
        mk.next_to(boxes[0], UP, buff=0.12)
        self.at("7.04s")
        self.play(FadeIn(qic), FadeIn(labs[0]), FadeIn(mk, shift=0.2 * DOWN), run_time=0.5)
        v = ValueTracker(1.0)
        rg = ring_mob(v, c=boxes[1].get_center() + 0.1 * UP, r=0.42)
        self.at("8.28s")
        self.play(mk.animate(path_arc=-PI / 2).next_to(boxes[1], UP, buff=0.12), FadeIn(rg), FadeIn(labs[1]), run_time=0.5)
        demo = note("demo: the real pause is 4 s", size=24).next_to(labs[1], DOWN, buff=0.12)
        self.at("9.04s")
        self.play(v.animate.set_value(0.0), FadeIn(demo), run_time=0.8, rate_func=linear)
        # s2
        pz = VGroup(Rectangle(width=0.1, height=0.36), Rectangle(width=0.1, height=0.36)).arrange(RIGHT, buff=0.1)
        pz.set_stroke(width=0).set_fill(AMBER, 1).move_to(boxes[1].get_corner(DR) + np.array([-0.32, 0.28, 0]))
        self.at("10.88s")
        self.play(FadeIn(pz, scale=0.5), run_time=0.4)
        aic = VGroup(N("= 5", size=26, color=INK), ).move_to(boxes[2])
        aic = VGroup(aic, SurroundingRectangle(aic, color=GREEN, buff=0.16, corner_radius=0.08, stroke_width=3))
        self.at("12.00s")
        self.play(mk.animate(path_arc=-PI / 2).next_to(boxes[2], UP, buff=0.12), FadeIn(aic), FadeIn(labs[2]), run_time=0.5)
        bic = VGroup(RoundedRectangle(corner_radius=0.06, width=1.6, height=0.4).set_stroke(HAIR, 1.5).set_fill(BG, 1),
                     Line([0, 0.14, 0], [0, -0.14, 0]).set_stroke(GREEN, 5),
                     Line([0, 0, 0], [1.1, 0, 0]).set_stroke(DIM, 3))
        bic[1].move_to(bic[0].get_left() + 0.08 * RIGHT)
        bic[2].move_to(bic[0].get_center() + 0.1 * RIGHT)
        bic.move_to(boxes[3])
        self.at("13.92s")
        self.play(mk.animate(path_arc=-PI / 2).next_to(boxes[3], UP, buff=0.12), FadeIn(bic), FadeIn(labs[3]), run_time=0.5)
        self.finish()
