import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
import itertools

# coefficient of x_i y_j is a_ij
FORMS = {"a": [[1, 0], [0, 2]], "b": [[0, 1], [-1, 0]], "c": [[1, 3], [1, -1]]}
for (x1, x2, y1, y2) in itertools.product(range(-2, 3), repeat=4):
    Xv, Yv = np.array([x1, x2]), np.array([y1, y2])
    assert Xv @ (np.array(FORMS["a"]) @ Yv) == x1 * y1 + 2 * x2 * y2
    assert Xv @ (np.array(FORMS["b"]) @ Yv) == x1 * y2 - x2 * y1 == x1 * y2 - x2 * y1
    assert Xv @ (np.array(FORMS["c"]) @ Yv) == x1 * (y1 + 3 * y2) + x2 * (y1 - y2)


class F28(Base):
    """S14.2 W: read the coefficients into a grid. The coefficient grid, filled by terms flying to their cells."""

    def construct(self):
        self.add(strip("Find ", "$A$", " so that each formula is ", r"$X\cdot(AY)$"))
        tk = tk_mat().mini()
        self.add(tk)
        x0 = -6.4
        l1 = X(r"X\cdot(AY) = x_1(a_{11}y_1 + a_{12}y_2) + x_2(a_{21}y_1 + a_{22}y_2)", size=36, color=INK)
        l1.move_to([x0 + l1.width / 2, 1.8, 0])
        self.play(Write(l1), run_time=0.9)
        l2 = X("=", "a_{11}", "x_1y_1 +", "a_{12}", "x_1y_2 +", "a_{21}", "x_2y_1 +", "a_{22}", "x_2y_2", size=36, color=INK)
        for i in (1, 3, 5, 7):
            l2[i].set_color(LILAC)
        l2.move_to([x0 + 2.0 + l2.width / 2, 1.1, 0])
        self.at("2.00s")
        self.play(TransformFromCopy(l1, l2), run_time=0.8)
        # the grid
        gc = np.array([4.75, -0.75, 0])
        CW, CH = 1.0, 0.75
        cells = VGroup(*[Rectangle(width=CW, height=CH).set_stroke(LILAC, 2).set_fill(LILAC, 0.08)
                         .move_to(gc + np.array([(j - 0.5) * CW, -(i - 0.5) * CH, 0])) for i in range(2) for j in range(2)])
        rl = VGroup(*[X(f"x_{i + 1}", size=32, color=DIM).next_to(cells[2 * i], LEFT, buff=0.2) for i in range(2)])
        cl = VGroup(*[X(f"y_{j + 1}", size=32, color=DIM).next_to(cells[j], UP, buff=0.15) for j in range(2)])
        self.at("3.20s")
        self.play(FadeIn(cells), FadeIn(rl), FadeIn(cl), run_time=0.6)
        ents = [X(f"a_{{{i + 1}{j + 1}}}", size=34, color=LILAC).move_to(cells[2 * i + j]) for i in range(2) for j in range(2)]
        self.at("7.16s")
        self.play(LaggedStart(*[TransformFromCopy(l2[k], e) for k, e in zip((1, 3, 5, 7), ents)], lag_ratio=0.3), run_time=1.4)
        br = VGroup(X(r"\Bigg[", size=60, color=LILAC).next_to(cells, LEFT, buff=0.05),
                    X(r"\Bigg]", size=60, color=LILAC).next_to(cells, RIGHT, buff=0.05))
        al = X("A =", size=36, color=LILAC).next_to(br[0], LEFT, buff=0.15)
        self.at("10.40s")
        self.play(FadeIn(br), FadeOut(rl), FadeIn(al), tk.glow(TK_MAT["mv"]), run_time=0.6)
        # the three
        labs = {}
        rows = {}
        for k, (key, tex, y) in enumerate((("a", r"x_1y_1 + 2x_2y_2", 0.3), ("b", r"x_1y_2 - x_2y_1", -0.8),
                                          ("c", r"x_1(y_1 + 3y_2) + x_2(y_1 - y_2)", -1.9))):
            lab = T(f"({key})", size=26, color=SLATE).move_to([x0 + 0.25, y, 0])
            m = X(tex, size=34, color=INK).next_to(lab, RIGHT, buff=0.2)
            rows[key] = VGroup(lab, m)
        self.add(*[r for r in rows.values()])
        self.remove(*[r for r in rows.values()])
        self.play(FadeIn(VGroup(*rows.values())), run_time=self.fit(0.5, "12.40s"))
        cur = list(ents)

        def refill(vals, words, key):
            nonlocal cur
            for k, (v, w) in enumerate(zip(vals, words)):
                self.at(w)
                new = X(str(v), size=36, color=INK).move_to(cells[k])
                anims = [FadeOut(cur[k], shift=0.2 * DOWN), FadeIn(new, shift=0.2 * DOWN)]
                if k == 0:
                    anims += [Indicate(rows[key][1], color=AMBER, scale_factor=1.04)]
                self.play(*anims, run_time=0.35)
                cur[k] = new

        def green(key, y):
            g = mat(FORMS[key], size=30, color=GREEN, h_buff=0.7, v_buff=0.4).move_to([0.15, y, 0])
            return g

        refill([1, 0, 0, 2], ["12.40s", "13.08s", "13.60s", "14.16s"], "a")
        ga = green("a", 0.3)
        self.play(TransformFromCopy(VGroup(*cur), ga.get_entries()), FadeIn(ga.get_brackets()), run_time=self.fit(0.5, "15.92s"))
        refill([0, 1, -1, 0], ["15.92s", "16.60s", "17.20s", "18.04s"], "b")
        gb = green("b", -0.8)
        self.play(TransformFromCopy(VGroup(*cur), gb.get_entries()), FadeIn(gb.get_brackets()), run_time=self.fit(0.6, "19.20s"))
        dt = X(r"= \det[X\ Y]", size=28, color=DIM).next_to(gb, RIGHT, buff=0.15)
        self.at("19.20s")
        self.play(FadeIn(dt), run_time=0.5)
        cre = X(r"x_1y_1 + 3x_1y_2 + x_2y_1 - x_2y_2", size=34, color=INK).move_to(rows["c"][1], aligned_edge=LEFT)
        self.at("s4")
        self.play(Transform(rows["c"][1], cre), run_time=0.7)
        refill([1, 3, 1, -1], ["22.08s", "22.72s", "23.24s", "23.76s"], "c")
        gc_ = green("c", -1.9)
        self.play(TransformFromCopy(VGroup(*cur), gc_.get_entries()), FadeIn(gc_.get_brackets()), run_time=self.fit(0.6, "s5"))
        bn = banner("Every bilinear function of two plane vectors is ", r"$X\cdot AY$", ", and ", "$A$", " holds its coefficients.")
        self.at("s5")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
