import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F15(Base):
    """S8.1 Q: the area of a triangle. Four stepping stones from the triangle to the target."""

    def construct(self):
        card = qcard("The area of a triangle")
        self.play(slide_in(card), run_time=0.6)
        o = np.array([3.2, 0.0, 0])
        U, V = np.array([2.3, 0.5, 0]), np.array([0.9, 1.75, 0])
        d0 = dot(o, color=INK); l0 = X("0", size=34, color=INK).next_to(o, DL, buff=0.08)
        du = dot(o + U); lu = X("U", size=34, color=BLUE).next_to(o + U, RIGHT, buff=0.1)
        dv = dot(o + V); lv = X("V", size=34, color=BLUE).next_to(o + V, UP, buff=0.1)
        for w, g in (("3.76s", (d0, l0)), ("4.40s", (du, lu)), ("4.72s", (dv, lv))):
            self.at(w)
            self.play(FadeIn(VGroup(*g), scale=1.6), run_time=0.3)
        tri = Polygon(o, o + U, o + V).set_stroke(GOLD, 3).set_fill(GOLD, 0.15)
        th = Arc(radius=0.5, start_angle=np.arctan2(U[1], U[0]), angle=np.arctan2(V[1], V[0]) - np.arctan2(U[1], U[0]),
                 arc_center=o).set_stroke(TEAL, 3)
        thl = X(r"\theta", size=32, color=TEAL).move_to(o + 0.75 * np.array([np.cos(0.75), np.sin(0.75), 0]))
        self.play(Create(tri), Create(th), FadeIn(thl), run_time=self.fit(0.6, "5.52s"))
        tgt = X(r"\text{area} = \tfrac12\,|u_1v_2 - u_2v_1|", size=42, color=INK).move_to([3.6, -2.1, 0])
        tb = SurroundingRectangle(tgt, buff=0.15, corner_radius=0.1).set_stroke(SLATE, 2, opacity=0.8)
        prove = T("Prove, in four steps:", size=28, color=PAPER).move_to([-6.0, 1.45, 0], aligned_edge=LEFT)
        self.at("5.52s")
        self.play(Write(tgt), Create(tb), FadeIn(prove), run_time=0.9)
        forms = [r"\text{area} = \tfrac12\,\|U\|\,(\|V\|\sin\theta)",
                 r"\sin\theta = \sqrt{1 - \Big(\frac{U\cdot V}{\|U\|\,\|V\|}\Big)^2}",
                 r"\text{area} = \tfrac12\sqrt{\|U\|^2\|V\|^2 - (U\cdot V)^2}",
                 r"\|U\|^2\|V\|^2 - (U\cdot V)^2 = (u_1v_2 - u_2v_1)^2"]
        ys = [0.75, -0.2, -1.2, -2.15]
        xs = [-3.05, -2.55, -3.05, -2.55]
        stones = VGroup()
        for x, y, f in zip(xs, ys, forms):
            h = 0.95 if "frac" in f else 0.72
            stones.add(RoundedRectangle(corner_radius=0.3, width=6.3, height=h).set_stroke(SLATE, 2, opacity=0.8)
                       .set_fill(BG, 0.6).move_to([x, y, 0]))
        self.at("11.04s")
        self.play(LaggedStart(*[FadeIn(s, scale=0.9) for s in stones], lag_ratio=0.15), run_time=0.8)
        for k, (w, f) in enumerate(zip(("12.16s", "13.60s", "15.20s", "16.80s"), forms)):
            m = X(f, size=32, color=INK)
            lab = T(f"({'abcd'[k]})", size=26, color=SLATE)
            g = VGroup(lab, m).arrange(RIGHT, buff=0.2).move_to(stones[k])
            if g.width > 6.1:
                g.scale_to_fit_width(6.1)
            self.at(w)
            self.play(FadeIn(g), stones[k].animate.set_stroke(AMBER, 2, opacity=1), run_time=0.6)
        self.pause_beat("s1")
        self.finish()
