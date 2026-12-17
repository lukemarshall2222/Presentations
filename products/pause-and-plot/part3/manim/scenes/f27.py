import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F27(Base):
    """S14.1 Q: bilinear functions as X . AY. An empty 2 x 2 grid waiting beside each formula."""

    def construct(self):
        card = qcard("Bilinear functions as X · AY")
        self.play(slide_in(card), run_time=0.6)
        intro = mixed(r"$X, Y$", " in ", r"$\mathbb{R}^2$", ". Find a matrix ", r"$A$", " for each:", size=28, color=PAPER)
        intro.move_to([-6.0 + intro.width / 2, 1.45, 0])
        forms = [r"x_1y_1 + 2x_2y_2", r"x_1y_2 - x_2y_1", r"x_1(y_1 + 3y_2) + x_2(y_1 - y_2)"]
        rows = VGroup()
        for k, f in enumerate(forms):
            lab = T(f"({'abc'[k]})", size=28, color=SLATE)
            m = X(f, size=40, color=INK)
            rows.add(VGroup(lab, m).arrange(RIGHT, buff=0.25))
        rows.arrange(DOWN, aligned_edge=LEFT, buff=0.75).move_to([-6.0, -0.75, 0], aligned_edge=LEFT)
        self.at("2.72s")
        self.play(FadeIn(intro), LaggedStart(*[Write(r) for r in rows], lag_ratio=0.25), run_time=0.85)
        ext, grids = [], []
        for r in rows:
            e1 = X(r"= X\cdot\Big(", size=40, color=INK).move_to([1.9, r.get_center()[1], 0])
            e2 = X(r"Y\Big)", size=40, color=INK).next_to(e1, RIGHT, buff=1.55)
            ext.append(VGroup(e1, e2))
            cells = VGroup(*[DashedVMobject(Square(0.34), num_dashes=8).set_stroke(LILAC, 1.6) for _ in range(4)]).arrange_in_grid(2, 2, buff=0.1)
            br = VGroup(X(r"\Big[", size=56, color=LILAC).next_to(cells, LEFT, buff=0.04),
                        X(r"\Big]", size=56, color=LILAC).next_to(cells, RIGHT, buff=0.04))
            g = VGroup(cells, br).move_to((e1.get_right() + e2.get_left()) / 2)
            grids.append(g)
        self.at("3.60s")
        self.play(*[FadeIn(e) for e in ext], run_time=0.6)
        self.at("5.12s")
        self.play(LaggedStart(*[FadeIn(g, shift=0.5 * DOWN) for g in grids], lag_ratio=0.25), run_time=0.9)
        self.pause_beat("s1")
        self.finish()
