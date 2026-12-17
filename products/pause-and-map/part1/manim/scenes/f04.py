import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *
from f03 import p1_end_state

A = [1, 2]
B = [1, 2, 0]
Cm = [[1, 0], [1, 2]]
Dm = [[1, 0, 0], [1, 2, 0]]
# x1 + 2x2 read off; (x1, x1 + 2x2) one row per output
assert all(sum(r[j] * x for j, x in enumerate((3, 7))) == v for r, v in zip(Cm, (3, 3 + 14)))
assert all(r[:2] == s and r[2] == 0 for r, s in zip(Dm, Cm))


def slot(m, color=SLATE):
    return DashedVMobject(RoundedRectangle(corner_radius=0.06, width=0.42, height=0.5), num_dashes=14).set_stroke(color, 2).move_to(m)


def mat(rows, size=40):
    M = Matrix(rows, h_buff=0.75, v_buff=0.62, element_to_mobject=lambda v: X(str(v), size=size, color=PAPER))
    M.get_brackets().set_color(LILAC)
    return M


class F04(Base):
    """S2.2 W: (a)-(d), read off the coefficients. Coefficients lift off the formula into their slots;
    an unused input shows up as a ghost term."""

    def construct(self):
        c, heads, cc = p1_end_state()
        self.add(c, heads, cc)
        self.play(c.to_strip(keep=range(1, 5)), FadeOut(heads), FadeOut(cc), run_time=0.6)
        top = c.strip_bottom - 0.25

        # (a)
        ya = top - 0.55
        tag_a = X(r"\text{(a)}", size=34, color=DIM).move_to([-6.25, ya, 0])
        fa = X("x_1", "+", "2", "x_2", size=48, color=INK).next_to(tag_a, RIGHT, buff=0.3)
        fa[0].set_color(BLUE); fa[3].set_color(BLUE)
        ans_a = X("C = (", "1", ",\\,", "2", ")", size=48, color=INK).move_to([-1.75, ya, 0])
        sl_a = VGroup(slot(ans_a[1]), slot(ans_a[3]))
        self.at("2.20s")
        self.play(FadeIn(tag_a), Write(fa), FadeIn(ans_a[0]), FadeIn(ans_a[2]), FadeIn(ans_a[4]), Create(sl_a), run_time=0.8)
        one = X("1", size=48, color=DIM).next_to(fa[0], LEFT, buff=0.05)
        self.at("3.44s")
        self.play(FadeIn(one, scale=0.5), run_time=0.2)
        self.play(TransformFromCopy(one, ans_a[1], path_arc=-0.6), run_time=0.4)
        bx_a = answer_box(ans_a)
        self.at("4.08s")
        self.play(TransformFromCopy(fa[2], ans_a[3], path_arc=-0.6), FadeOut(one), run_time=0.4)
        self.play(FadeOut(sl_a), Create(bx_a), run_time=0.25)
        self.sfx("pop", -0.2, gain=-14)

        # (b)
        yb = ya - 1.75
        tag_b = X(r"\text{(b)}", size=34, color=DIM).move_to([-6.25, yb, 0])
        fb = X("x_1", "+", "2", "x_2", size=48, color=INK).next_to(tag_b, RIGHT, buff=0.3)
        ghost = X("+", "0", "x_3", size=48, color=DIM).next_to(fb, RIGHT, buff=0.12)
        gbox = DashedVMobject(SurroundingRectangle(ghost, buff=0.08, corner_radius=0.08), num_dashes=24).set_stroke(DIM, 1.6)
        heads_b = VGroup()
        for k, tgt in enumerate((fb[0], fb[2:4], ghost[1:3])):
            b = RoundedRectangle(corner_radius=0.06, width=0.66, height=0.46).set_stroke(BLUE, 2).set_fill(BG, 1)
            b.move_to([tgt.get_center()[0], yb + 0.72, 0])
            heads_b.add(VGroup(b, X(f"x_{k + 1}", size=30, color=BLUE).move_to(b)))
        ans_b = X("C = (", "1", ",\\,", "2", ",\\,", "0", ")", size=48, color=INK).move_to([-2.15, yb - 0.95, 0])
        sl_b = VGroup(*[slot(ans_b[i]) for i in (1, 3, 5)])
        self.at("5.04s")
        self.play(FadeIn(tag_b), FadeIn(heads_b), Write(fb), run_time=0.7)
        self.play(FadeIn(VGroup(ans_b[0], ans_b[2], ans_b[4], ans_b[6])), Create(sl_b), run_time=0.4)
        self.at("6.88s")
        self.play(FadeIn(ghost), Create(gbox), run_time=0.5)
        self.at("9.28s")
        self.play(TransformFromCopy(ghost[1], ans_b[5], path_arc=-0.6), run_time=0.5)
        bx_b = answer_box(ans_b)
        self.at("11.04s")
        self.play(TransformFromCopy(fb[0], ans_b[1]), TransformFromCopy(fb[2], ans_b[3]), run_time=0.45)
        self.play(FadeOut(sl_b), Create(bx_b), run_time=0.3)
        self.sfx("pop", -0.25, gain=-14)

        # (c)
        xc = 0.6
        yc = top - 0.45
        tag_c = X(r"\text{(c)}", size=34, color=DIM).move_to([xc, yc - 0.3, 0])
        o1 = X("x_1", size=44, color=INK)
        o2 = X("x_1", "+", "2", "x_2", size=44, color=INK)
        outs = VGroup(o1, o2).arrange(DOWN, buff=0.32, aligned_edge=LEFT).next_to(tag_c, RIGHT, buff=0.35)
        nums = VGroup(*[N(str(k + 1), size=22, color=AMBER).next_to(o, LEFT, buff=0.18) for k, o in enumerate(outs)])
        nums.set_opacity(0)
        M = mat(Cm).move_to([4.6, outs.get_center()[1], 0])
        E = M.get_entries()
        self.at("13.20s")
        self.play(FadeIn(tag_c), Write(outs), run_time=0.7)
        self.at("14.96s")
        self.play(FadeIn(M.get_brackets()), run_time=0.4)
        for key, i, src in (("15.84s", 0, o1), ("16.36s", 1, o1), ("17.28s", 2, o2), ("17.76s", 3, o2)):
            e = E[i]
            tgt = e.get_center()
            e.move_to(src.get_right() + 0.3 * RIGHT)
            self.at(key)
            self.play(e.animate(path_arc=-0.5).move_to(tgt), run_time=0.35)

        # (d)
        yd = yc - 2.15
        tag_d = X(r"\text{(d)}", size=34, color=DIM).move_to([xc, yd, 0])
        D = mat(Dm).move_to([4.6 + 0.375, yd, 0])
        DE = D.get_entries()
        heads_d = VGroup(*[X(f"x_{k + 1}", size=30, color=BLUE).next_to(DE[k], UP, buff=0.42) for k in range(3)])
        col3 = VGroup(DE[2], DE[5])
        src = VGroup(*[E[i] for i in range(4)])
        self.at("18.72s")
        self.play(FadeIn(tag_d), TransformFromCopy(src, VGroup(DE[0], DE[1], DE[3], DE[4])),
                  TransformFromCopy(M.get_brackets(), D.get_brackets()), FadeIn(heads_d[:2]), run_time=0.7)
        self.at("20.12s")
        self.play(LaggedStart(*[GrowFromEdge(e, LEFT) for e in col3], lag_ratio=0.3), run_time=0.6)
        bx_d = answer_box(VGroup(D, heads_d))
        self.at("21.44s")
        self.play(FadeIn(heads_d[2], scale=1.3), Flash(heads_d[2], color=BLUE, line_length=0.15, flash_radius=0.35),
                  Create(bx_d), run_time=0.45)
        self.sfx("pop", -0.2, gain=-14)
        self.finish()
