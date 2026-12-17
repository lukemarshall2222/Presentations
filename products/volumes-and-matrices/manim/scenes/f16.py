import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

M1, M2 = (1, 0, 2), (3, 1, -1)


class F16(Base):
    """S6.1 Where the unit vectors go: columns ejected from the spout and parked side by side."""

    def construct(self):
        m = Machine("F", w=3.0, h=2.2).move_to([-4.2, 0.6, 0])
        self.at("0.64s")
        self.play(FadeIn(m), run_time=0.5)
        sp = m.make_chute(True).shift(m.body.get_center())
        sig = X(r"F: \mathbb{R}^n \to \mathbb{R}^k", size=42, color=LILAC).next_to(m, UP, buff=0.35)
        self.at("2.08s")
        self.play(Transform(m.chute, sp), FadeIn(sig), run_time=0.6)
        fe = note("for example: n = 2, k = 3", size=22).next_to(m, DOWN, buff=0.3)
        E = [X("E_1", size=40, color=BLUE), X("E_2", size=40, color=BLUE)]
        E[0].next_to(m.slot, LEFT, buff=0.25)
        self.at("5.28s")
        self.play(FadeIn(E[0], shift=0.4 * RIGHT), FadeIn(fe), run_time=0.45)

        # the open bracket where the columns park
        bx0 = 0.35
        lbr = MathTex(r"\big[", font_size=160).set_color(SLATE).stretch_to_fit_height(2.3).move_to([bx0, 0.6, 0])
        cols, labs = [], []
        out = m.chute.get_right() + 0.55 * RIGHT
        for k, (vals, key_in, key_out, key_park) in enumerate(((M1, "7.28s", "8.72s", "9.28s"), (M2, "10.48s", "11.52s", None))):
            c = Col(vals, size=28, gap=0.08).move_to(out + 0.2 * DOWN)
            if k == 1:
                E[1].next_to(m.slot, LEFT, buff=0.25)
            self.at(key_in)
            if k == 1:
                self.play(FadeIn(E[1], shift=0.4 * RIGHT), run_time=0.25)
            self.play(E[k].animate.move_to(m.slot_pt()).scale(0.5).set_opacity(0), run_time=0.4)
            self.remove(E[k])
            self.at(key_out)
            self.play(FadeIn(c, shift=0.5 * DOWN), *( [FadeIn(lbr)] if k == 0 else []), run_time=0.4)
            if key_park:
                self.at(key_park)
            dst = [bx0 + 0.65 + 1.0 * k, 0.6, 0]
            lab = X(rf"M_{k + 1} = F(E_{k + 1})", size=30, color=BLUE).move_to([bx0 + 0.65 + 1.0 * k, -0.95 - 0.45 * k, 0])
            self.play(c.animate.move_to(dst), FadeIn(lab), run_time=0.5)
            cols.append(c)
            labs.append(lab)
        dots = X(r"\cdots", size=40, color=DIM).move_to([bx0 + 2.55, 0.6, 0])
        self.at("12.40s")
        self.play(FadeIn(dots), run_time=0.4)

        # s3: the bracket closes - a matrix
        rbr = MathTex(r"\big]", font_size=160).set_color(SLATE).stretch_to_fit_height(2.3).move_to([bx0 + 3.15, 0.6, 0])
        self.at("13.44s")
        self.play(FadeIn(rbr, shift=0.3 * LEFT), run_time=0.45)
        mat = VGroup(lbr, *cols, dots, rbr)
        ml = VGroup(X("M", size=44, color=LILAC), T("matrix", size=26, color=LILAC)).arrange(RIGHT, buff=0.2).next_to(mat, RIGHT, buff=0.4)
        self.at("17.84s")
        self.play(FadeIn(ml), run_time=0.45)
        br1 = Brace(VGroup(*cols), LEFT, buff=0.35, color=SLATE)
        br1.next_to(lbr, LEFT, buff=0.1)
        br1l = T("k rows", size=24, color=INK).next_to(br1, LEFT, buff=0.1)
        self.at("19.12s")
        self.play(GrowFromCenter(br1), FadeIn(br1l), run_time=0.45)
        br2 = Brace(VGroup(*cols, dots), UP, buff=0.18, color=SLATE)
        br2l = T("n columns", size=24, color=INK).next_to(br2, UP, buff=0.08)
        self.at("20.16s")
        self.play(GrowFromCenter(br2), FadeIn(br2l), run_time=0.45)

        # s4: F(V) = v1 M1 + v2 M2
        V = X(r"V = (v_1, v_2)", size=38, color=BLUE).next_to(m.slot, LEFT, buff=0.25).shift(0.0 * UP)
        V.next_to(m, LEFT, buff=-0.1).shift(1.55 * DOWN)
        V.move_to([m.get_left()[0] + 0.2, -1.35, 0])
        self.at("22.72s")
        self.play(FadeIn(V, shift=0.3 * RIGHT), FadeOut(fe), run_time=0.45)
        ws = [X("v_1", size=36, color=AMBER), X("v_2", size=36, color=AMBER)]
        for w, c in zip(ws, cols):
            w.move_to(V)
        f = X(r"F(V) =", r"v_1", r"M_1", r"+", r"v_2", r"M_2", size=44, color=INK)
        f[1].set_color(AMBER); f[4].set_color(AMBER); f[2].set_color(BLUE); f[5].set_color(BLUE)
        f.move_to([1.4, -2.55, 0])
        self.at("23.52s")
        self.play(*[w.animate.next_to(c, UP, buff=0.12).scale(0.9) for w, c in zip(ws, cols)], FadeOut(br2), FadeOut(br2l),
                  run_time=0.6)
        self.play(FadeIn(f[0]), FadeIn(f[3]), TransformFromCopy(ws[0], f[1]), TransformFromCopy(ws[1], f[4]),
                  TransformFromCopy(labs[0][0][0:2], f[2]), TransformFromCopy(labs[1][0][0:2], f[5]), run_time=self.fit(0.7, "26.64s"))
        self.at("26.64s")
        self.play(*[Indicate(c, color=BLUE, scale_factor=1.08) for c in cols], run_time=0.7)
        cap = T("where the unit vectors go is the whole function", size=26, color=INK).move_to([-3.1, -2.55, 0])
        cap.move_to([2.0, 2.8, 0])
        self.at("29.84s")
        self.play(FadeIn(cap), run_time=0.5)
        self.finish()
