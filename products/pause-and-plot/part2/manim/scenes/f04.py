import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import f03


class F04(Base):
    """S2.2 W: v1 is just a number. v1 frozen into a constant chip that rides through the working; c walks out front."""

    def construct(self):
        L = f03.layout()
        tk, q, f, vcl, held = L["tk"], L["q"], L["f"], L["vcl"], L["held"]
        self.add(tk, q, f, vcl, held)
        st = strip("Show that ", "$b(U, V) = u_1 v_1$", " is linear in ", "$U$", " when ", "$V$", " is held fixed.")
        f_top = f.copy().scale(0.75).move_to([-3.6, 1.55, 0])
        self.play(to_strip(q, st), f.animate.scale(0.75).move_to(f_top),
                  VGroup(vcl, held).animate.scale(0.75).shift(f_top.get_center() - f.get_center() + 0.0 * UP),
                  tk.glow(0), run_time=1.0)
        self.play(FadeOut(held), run_time=0.3)
        # v1 frozen into a chip
        chip = SurroundingRectangle(f[8], color=AMBER, buff=0.08, corner_radius=0.08, stroke_width=3)
        self.at("1.84s")
        self.play(Create(chip), f[8].animate.set_color(AMBER), run_time=0.5)
        cap = note("a number", size=24, color=AMBER).next_to(chip, RIGHT, buff=0.25)
        self.at("3.04s")
        self.play(FadeIn(cap, shift=0.1 * LEFT), run_time=0.4)

        # s1: add two inputs
        x0 = -6.3
        a1 = X("b(", "U", "+", "W", ",", "V", ")", size=44, color=INK)
        for i in (1, 3, 5):
            a1[i].set_color(BLUE)
        a2 = X("=", "(u_1 + w_1)", "\\;", "v_1", size=44, color=INK)
        a2[3].set_color(AMBER)
        a1.move_to([x0, 0.5, 0], aligned_edge=LEFT)
        a2.next_to(a1, RIGHT, buff=0.2)
        self.at("4.48s")
        self.play(Write(a1), run_time=0.8)
        ch2 = SurroundingRectangle(a2[3], color=AMBER, buff=0.07, corner_radius=0.08, stroke_width=3)
        self.at("5.60s")
        self.play(Write(a2[:3]), TransformFromCopy(f[8], a2[3]), TransformFromCopy(chip, ch2), run_time=0.9)
        b1 = X("=", "u_1\\;", "v_1", "+", "w_1\\;", "v_1", "=", "b(U, V) + b(W, V)", size=44, color=INK)
        b1[2].set_color(AMBER); b1[5].set_color(AMBER)
        b1.next_to(a1, DOWN, buff=0.38).align_to(a2, LEFT)
        c1 = SurroundingRectangle(b1[2], color=AMBER, buff=0.07, corner_radius=0.08, stroke_width=3)
        c2 = SurroundingRectangle(b1[5], color=AMBER, buff=0.07, corner_radius=0.08, stroke_width=3)
        self.at("8.36s")
        self.play(FadeIn(b1[0:2]), FadeIn(b1[3:5]), TransformFromCopy(a2[3], b1[2], path_arc=0.6),
                  TransformFromCopy(a2[3], b1[5], path_arc=-0.6), TransformFromCopy(ch2, c1, path_arc=0.6),
                  TransformFromCopy(ch2, c2, path_arc=-0.6), run_time=0.9)
        ok1 = check(color=SLATE).next_to(b1, RIGHT, buff=0.3)
        self.at("9.36s")
        self.play(Write(b1[6:]), Create(ok1), run_time=0.8)

        # s2: scale the input by c; c walks out front
        d1 = X("b(", "c", "U", ",", "V", ")", "=", "(", "c", "\\,", "u_1", ")", "\\;", "v_1", size=44, color=INK)
        d1[1].set_color(AMBER); d1[8].set_color(AMBER); d1[2].set_color(BLUE); d1[4].set_color(BLUE); d1[13].set_color(AMBER)
        d1.move_to([x0, -1.15, 0], aligned_edge=LEFT)
        ch3 = SurroundingRectangle(d1[13], color=AMBER, buff=0.07, corner_radius=0.08, stroke_width=3)
        self.at("11.68s")
        self.play(Write(d1), Create(ch3), run_time=0.9)
        e1 = X("=", "c", "\\,(u_1\\;", "v_1", ")", "=", "c", "\\,b(U, V)", size=44, color=INK)
        for i in (1, 6):
            e1[i].set_color(AMBER)
        e1[3].set_color(AMBER)
        e1.next_to(d1, DOWN, buff=0.4).align_to(b1, LEFT)
        ch4 = SurroundingRectangle(e1[3], color=AMBER, buff=0.07, corner_radius=0.08, stroke_width=3)
        self.at("12.88s")
        self.play(TransformFromCopy(d1[8], e1[1], path_arc=0.8), FadeIn(e1[0]), FadeIn(e1[2:5]), FadeIn(ch4),
                  run_time=0.6)
        ok2 = check(color=SLATE).next_to(e1, RIGHT, buff=0.3)
        self.at("13.52s")
        self.play(Write(e1[5:]), Create(ok2), run_time=0.7)

        # s3: both pass
        self.at("15.04s")
        self.play(ok1.animate.set_stroke(GREEN), ok2.animate.set_stroke(GREEN), run_time=0.4)
        ans = T("linear in U", size=32, color=INK).move_to([3.6, 1.55, 0])
        box = answer_box(ans)
        self.at("16.24s")
        self.play(FadeIn(ans), Create(box[0]), run_time=0.7)
        b = banner("Hold V still, and u₁v₁ is u₁ times a constant, which is linear.")
        self.at("s4")
        self.play(rise(b))
        self.finish()
