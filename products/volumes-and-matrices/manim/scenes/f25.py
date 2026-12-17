import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

# i x j = k, j x k = i, k x i = j
_I, _J, _K = np.eye(3)
assert np.allclose(np.cross(_I, _J), _K) and np.allclose(np.cross(_J, _K), _I) and np.allclose(np.cross(_K, _I), _J)


class F25(Base):
    """S9.1 Born from a determinant: two columns cast in gold, the open one becomes a machine's slot."""

    def construct(self):
        head = T("the cross product", size=28, color=DIM).move_to([0, 2.95, 0])
        self.at("0.40s")
        self.play(FadeIn(head), run_time=0.45)
        ents = [[f"u_{r}", f"v_{r}", f"w_{r}"] for r in (1, 2, 3)]
        M = Matrix(ents, element_to_mobject=lambda s: X(s, size=40, color=INK), v_buff=0.75, h_buff=1.15, bracket_h_buff=0.25)
        M.move_to([0, 0.6, 0])
        M.get_brackets().set_color(GOLD)
        cols = M.get_columns()
        for c in cols:
            c.set_color(BLUE)
        self.at("2.80s")
        self.play(FadeIn(M.get_brackets()), run_time=0.45)

        # V and W drop in, then are cast gold
        self.at("4.08s")
        self.play(*[FadeIn(cols[j], shift=0.8 * DOWN) for j in (1, 2)], run_time=0.55)
        cast = VGroup(*[RoundedRectangle(corner_radius=0.12, width=cols[j].width + 0.3, height=cols[j].height + 0.3)
                        .set_stroke(GOLD, 2).set_fill(GOLD, 0.9).move_to(cols[j]) for j in (1, 2)])
        cast.set_z_index(-1)
        fixed = T("fixed", size=26, color=GOLD).next_to(cast, DOWN, buff=0.2)
        self.at("6.56s")
        self.play(FadeIn(cast), cols[1].animate.set_color(BG), cols[2].animate.set_color(BG), FadeIn(fixed), run_time=0.5)
        self.at("7.52s")
        cols[0].shift(2.0 * LEFT).set_opacity(0)
        self.play(cols[0].animate.shift(2.0 * RIGHT).set_opacity(1), run_time=0.55)
        det = X(r"\det", size=44, color=GOLD).next_to(M, LEFT, buff=0.2)
        cap = X(r"\det[U\ V\ W]", size=40, color=INK).next_to(fixed, DOWN, buff=0.2)
        self.at("9.52s")
        self.play(FadeIn(det), FadeIn(cap), run_time=0.45)

        # the bracket becomes the Linear Machine; U's column waits at its slot
        m = Machine(r"\ell", w=4.0, h=2.6).move_to([-3.4, 0.55, 0])
        cm = m.body.get_center()
        vw = X("V", r"\ W", size=40, color=GOLD).move_to(cm + np.array([0.55, 0.7, 0]))
        ucol = cols[0]
        self.at("12.56s")
        self.play(ReplacementTransform(VGroup(M.get_brackets(), cast, cols[1], cols[2], det), VGroup(m, vw)),
                  ucol.animate.scale(0.7).next_to(m.slot, LEFT, buff=0.2), FadeOut(fixed), FadeOut(cap), run_time=0.8)

        # s1: like every linear function, a dot product with a fixed vector
        rule = X(r"\ell(U) = C \cdot U", size=40, color=INK).move_to([1.15, 1.45, 0])
        rule[0][-3].set_color(TEAL)
        self.at("14.64s")
        self.play(FadeIn(rule, shift=0.2 * LEFT), run_time=0.45)
        dw = VGroup(T("dot with a", size=24, color=INK), T("fixed vector", size=24, color=INK)).arrange(DOWN, buff=0.06, aligned_edge=LEFT)
        dw.move_to(cm + np.array([0.3, -0.08, 0]))
        self.at("16.44s")
        self.play(FadeIn(dw), run_time=0.45)
        ul = Line(dw[1].get_corner(DL), dw[1].get_corner(DR)).shift(0.07 * DOWN).set_stroke(TEAL, 3)
        self.at("19.20s")
        self.play(Create(ul), dw[1].animate.set_color(TEAL), run_time=0.45)
        vxw = X(r"V \times W", size=40, color=TEAL).move_to(cm + np.array([0.3, -0.85, 0]))
        self.at("20.56s")
        self.play(Write(vxw), run_time=0.5)

        # s2: det[U V W] = U . (V x W)
        eq = X(r"\det[U\ V\ W] =", r"U \cdot (V \times W)", size=44, color=INK).move_to([-1.3, -1.85, 0])
        eq[1].set_color(TEAL)
        self.at("22.36s")
        self.play(FadeIn(eq[0]), run_time=0.45)
        bx = boxed(eq, color=GOLD)
        self.at("25.44s")
        self.play(FadeIn(eq[1]), run_time=0.45)
        self.play(Create(bx), run_time=self.fit(0.45, "28.96s"))

        # s3: the formula
        form = X(r"V \times W = (v_2w_3 - v_3w_2,\ v_3w_1 - v_1w_3,\ v_1w_2 - v_2w_1)", size=38, color=INK).move_to([-0.6, -2.95, 0])
        self.at("28.96s")
        self.play(Write(form), run_time=0.8)

        # s4: the i -> j -> k wheel
        c, r = np.array([4.85, 1.0, 0]), 0.82
        ang = [PI / 2, PI / 2 - TAU / 3, PI / 2 - 2 * TAU / 3]

        def on(a, rr=r):
            return c + rr * np.array([math.cos(a), math.sin(a), 0])
        rim = VGroup(*[Arc(radius=r, start_angle=a - 0.28, angle=-(TAU / 3 - 0.56), arc_center=c).set_stroke(SLATE, 3)
                       for a in ang])
        for a_ in rim:
            a_.add_tip(tip_length=0.16, tip_width=0.16)
            a_.get_tip().set_color(SLATE)
        dots = VGroup(*[Dot(on(a), radius=0.07, color=INK) for a in ang])
        labs = VGroup(*[X(s, size=40, color=INK).move_to(on(a, r + 0.36)) for s, a in zip("ijk", ang)])
        wheel = VGroup(rim, dots)
        self.at("30.48s")
        self.play(FadeIn(wheel), FadeIn(labs), run_time=0.5)
        lit = Arc(radius=r, start_angle=ang[0] - 0.28, angle=-(TAU / 3 - 0.56), arc_center=c).set_stroke(TEAL, 6)
        lit.add_tip(tip_length=0.2, tip_width=0.2)
        lit.get_tip().set_color(TEAL)
        res = VGroup(X(r"i \times j = k", size=38, color=INK), X(r"j \times k = i", size=38, color=INK),
                     X(r"k \times i = j", size=38, color=INK)).arrange(DOWN, buff=0.22).next_to(c, DOWN, buff=1.45)
        self.at("31.60s")
        self.play(Create(lit), FadeIn(res[0]), run_time=0.5)
        a0 = [labs[k].get_center() - c for k in range(3)]

        def turn(step):
            def f(mob, alpha):
                th = (step + alpha) * TAU / 3
                rot = np.array([[math.cos(th), -math.sin(th), 0], [math.sin(th), math.cos(th), 0], [0, 0, 1]])
                for k in range(3):
                    mob[k].move_to(c + rot @ a0[k])
            return f
        for step, key in ((0, "33.68s"), (1, "35.92s")):
            self.at(key)
            self.play(Rotate(wheel, TAU / 3, about_point=c), UpdateFromAlphaFunc(labs, turn(step)), run_time=0.6)
            self.play(FadeIn(res[step + 1]), run_time=0.35)
        self.finish()
