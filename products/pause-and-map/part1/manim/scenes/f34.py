import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

ANSWERS = [
    r"C = (1, 2)",
    r"\ell = 2x + 3y - z",
    r"(14,\ 5,\ 12)",
    r"\|X\| = \sqrt c,\ \ 0 < c < 1",
    r"r = \sqrt c,\ \ c,\ \ 1/\sqrt c",
    r"X = cU + V,\ \ V \perp U",
    r"g = 1/\|X\|^2",
    r"x = \pm\sqrt{\tfrac{1 + c}{1 - c}}\,y",
    r"F = (t\cos\theta,\ t\sin\theta)",
    r"\|L(X)\| = \|X\|",
    r"f - g = \|U\|^2",
    r"G(A) + L_2(U) + \text{small}",
]
assert len(ANSWERS) == 12
CW, CH, GX, GY = 3.0, 1.15, 0.22, 0.28


def cell(k, tex):
    box = RoundedRectangle(corner_radius=0.12, width=CW, height=CH).set_stroke(GREEN, 3).set_fill(GREEN, 0.08)
    num = N(str(k), size=22, color=DIM).move_to(box.get_corner(UL) + np.array([0.22, -0.2, 0]))
    m = X(tex, size=28, color=INK)
    if m.width > CW - 0.5:
        m.scale_to_fit_width(CW - 0.5)
    m.move_to(box).shift(0.08 * DOWN + 0.05 * LEFT)
    ck = check(s=0.2).move_to(box.get_corner(UR) + np.array([-0.24, -0.22, 0]))
    return VGroup(box, num, m, ck)


class F34(Base):
    """S16.1 Twelve answers. The twelve answer boxes filing into a grid."""

    def construct(self):
        cells = VGroup(*[cell(k + 1, t) for k, t in enumerate(ANSWERS)])
        cells.arrange_in_grid(rows=3, cols=4, buff=(GX, GY))
        cells.move_to([0, -0.05, 0])
        assert cells.width < 2 * SAFE_X and all(c[2].width >= 0.5 for c in cells)
        starts = []
        for i, c in enumerate(cells):
            r, k = divmod(i, 4)
            d = [LEFT, UP, DOWN, RIGHT][(r + k) % 4] if 0 < k < 3 else (LEFT if k == 0 else RIGHT)
            starts.append(c.get_center() + 9 * d)
        self.at("0.16s")
        self.play(FadeOut(self.chip), run_time=0.3)
        self.at("0.48s")
        self.play(LaggedStart(*[FadeIn(c, shift=c.get_center() - s) for c, s in zip(cells, starts)], lag_ratio=0.06),
                  run_time=1.0)

        # one cell (for example, problem 10's) turns over to show a mini countdown ring, which runs once round
        c10 = cells[9]
        ctr = c10.get_center()
        back = VGroup(RoundedRectangle(corner_radius=0.12, width=CW, height=CH).set_stroke(AMBER, 3).set_fill(GRID, 1).move_to(ctr))
        v = ValueTracker(1.0)
        track = Circle(radius=0.36).set_stroke(HAIR, 6).move_to(ctr)
        arc = always_redraw(lambda: Arc(radius=0.36, start_angle=PI / 2, angle=max(v.get_value(), 1e-4) * TAU, arc_center=ctr).set_stroke(AMBER, 6))
        back.add(track, arc)
        fe = note("for example").next_to(cells, DOWN, buff=0.2).align_to(c10, LEFT)
        self.at("3.04s")
        self.play(c10.animate.stretch(0.02, 0), FadeIn(fe), run_time=0.15)
        back.stretch(0.02, 0)
        self.remove(c10)
        self.add(back)
        self.play(back.animate.stretch(50, 0), run_time=0.15)
        self.play(v.animate.set_value(0), run_time=1.0, rate_func=linear)
        arc.clear_updaters()
        self.play(back.animate.stretch(0.02, 0), run_time=0.15)
        self.remove(back)
        c10.stretch(50, 0)
        c10s = c10.copy().stretch(0.02, 0)
        self.add(c10s)
        self.play(Transform(c10s, c10), FadeOut(fe), run_time=0.15)
        self.remove(c10s)
        self.add(c10)

        # the title card, the full amber ring as its logo
        ring = Circle(radius=0.55).set_stroke(AMBER, 9)
        t1 = T("Pause and Map", size=64, color=INK, weight=BOLD)
        t2 = T("Level Sets and Linear Maps", size=36, color=DIM)
        tt = VGroup(t1, t2).arrange(DOWN, buff=0.22, aligned_edge=LEFT)
        title = VGroup(ring, tt).arrange(RIGHT, buff=0.6).move_to([0, 0.1, 0])
        self.at("6.16s")
        self.play(FadeOut(cells), FadeIn(title, shift=0.1 * UP), run_time=0.6)
        self.finish()
