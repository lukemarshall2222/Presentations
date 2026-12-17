import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

assert round(np.linalg.det(np.array([[1, 0, 0], [0, 0, 1], [0, 1, 0]]).T)) == -1


class F13(Base):
    """S6.2 W: one swap, one out-of-order pair. Order tags trading places through a mirror plane."""

    def construct(self):
        self.add(strip("Show: ", "$E_1, E_3, E_2$", " is negatively oriented, and ", "$s(132) < 0$"))
        tk = tk_det().mini()
        self.add(tk)
        o = np.array([2.2, -1.9, 0])
        s = 2.0
        tp = tripod(o, s=s)
        offs = [0.45 * UP + 0.1 * RIGHT, 0.45 * UP + 0.3 * RIGHT, 0.5 * RIGHT]
        t1 = tag("1st").move_to(tp.ends[0] + offs[0])
        t2 = tag("2nd").move_to(tp.ends[2] + offs[2])   # on E3
        t3 = tag("3rd").move_to(tp.ends[1] + offs[1])   # on E2
        cube_r = oblique_box(o, (1, 0, 0), (0, 1, 0), (0, 0, 1), -1, s=s)
        cube_g = oblique_box(o, (1, 0, 0), (0, 1, 0), (0, 0, 1), 1, s=s)
        self.add(cube_r, tp, t1, t2, t3)
        x0 = -6.4
        self.at("1.44s")
        p2, p3 = t2.get_center(), t3.get_center()
        self.play(t2.animate(path_arc=-PI / 2).move_to(p3), t3.animate(path_arc=-PI / 2).move_to(p2), run_time=0.8)
        self.at("3.44s")
        self.play(ReplacementTransform(cube_r, cube_g), run_time=0.5)
        d1 = X(r"\det(E_1, E_2, E_3) = 1", size=40, color=GOLD).move_to([x0 + 2.4, 1.6, 0])
        d1.shift((x0 - d1.get_left()[0]) * RIGHT)
        self.at("4.88s")
        self.play(Write(d1), run_time=0.7)
        # s1: swap back through the mirror plane y = z
        mir = Polygon(*[o + obl(q, s) for q in ((0, 0, 0), (1, 0, 0), (1, 1, 1), (0, 1, 1))]).set_stroke(TEAL, 2).set_fill(TEAL, 0.25)
        mir = DashedVMobject(mir, num_dashes=36).set_stroke(TEAL, 2.5)
        ml = T("mirror: y = z", size=24, color=TEAL).move_to([2.15, 1.0, 0])
        self.at("6.08s")
        self.play(t2.animate(path_arc=PI / 2).move_to(p2), t3.animate(path_arc=PI / 2).move_to(p3), Create(mir), FadeIn(ml), run_time=0.9)
        self.play(mir.animate.set_stroke(opacity=0.2), ml.animate.set_opacity(0.5), run_time=self.fit(0.5, "8.88s"))
        cube_r2 = oblique_box(o, (1, 0, 0), (0, 1, 0), (0, 0, 1), -1, s=s)
        d2 = X(r"\det(E_1, E_3, E_2) = -1", size=40, color=RED).next_to(d1, DOWN, buff=0.35, aligned_edge=LEFT)
        self.at("8.88s")
        self.play(Write(d2), ReplacementTransform(cube_g, cube_r2), run_time=0.7)
        neg = tag("negatively oriented", color=RED, size=24).next_to(d2, RIGHT, buff=0.3)
        self.at("10.00s")
        self.play(FadeIn(neg), tk.glow(TK_DET["orient"]), run_time=0.5)
        # s2: the digits and one arc
        row = disc_row([1, 3, 2], gap=0.8, r=0.3, size=28).move_to([x0 + 1.4, -0.6, 0])
        self.at("11.76s")
        self.play(FadeIn(row, lag_ratio=0.2), run_time=0.6)
        self.at("14.80s")
        self.play(Create(inv_arc(row, 1, 2)), run_time=0.5)
        sg = X(r"s(132) = -1", size=40, color=RED).next_to(row, RIGHT, buff=0.6)
        self.at("17.36s")
        self.play(Write(sg), run_time=0.6)
        # s3
        ans = X(r"\det(E_1, E_3, E_2)", "=", "s(132)", "=", "-1", size=44, color=INK).move_to([x0 + 3.4, -1.85, 0])
        ans.shift((x0 + 0.2 - ans.get_left()[0]) * RIGHT)
        self.at("18.88s")
        self.play(FadeIn(ans), Create(answer(ans)), run_time=0.7)
        self.at("21.12s")
        self.play(ans[1].animate.set_color(AMBER), ans[3].animate.set_color(AMBER), run_time=0.5)
        bn = banner("The determinant of shuffled unit vectors is the shuffle's signature, so the two signs always agree.")
        self.at("21.92s")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
