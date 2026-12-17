import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

# the Machine's example (for example): (x2 - x3, 3x1 + x3) has rows (0, 1, -1) and (3, 0, 1)
ROWS = [[0, 1, -1], [3, 0, 1]]
assert all(sum(c * x for c, x in zip(r, (1, 2, 3))) == v for r, v in zip(ROWS, (2 - 3, 3 * 1 + 3)))


def toolkit_A():
    r0 = X(r"L(aU) = aL(U),\quad L(U + V) = L(U) + L(V)", size=32)
    r1 = X(r"\ell(X) =", "C", r"\cdot X", size=36)
    r1[1].set_color(LILAC)
    i1 = mixed("e.g. ", r"$x_1 - 4x_2 = (1, -4)\cdot X$", size=24, color=DIM, tex_size=32)
    r2 = X("L(X) =", "C", "X", size=36)
    r2[1].set_color(LILAC)
    i2 = mixed("$C$", " is ", r"$m \times n$", ", one row per output", size=24, color=DIM, tex_size=32)
    r3 = X("X = x_1", "E_1", r"+ \dots + x_n", "E_n", size=36)
    r3[1].set_color(BLUE); r3[3].set_color(BLUE)
    i3 = mixed("e.g. ", r"$(3, 5) = 3E_1 + 5E_2$", size=24, color=DIM, tex_size=32)
    return Toolkit("A", [r0, r1, r2, r3], [None, i1, i2, i3], width=7.35)


class F02(Base):
    """S1.1 Toolkit: linear functions and matrices. A machine whose output wires spell out the rows."""

    def construct(self):
        tk = toolkit_A()
        for r in tk.rows:
            r[1:].set_opacity(0)
        self.at("0.80s")
        self.play(FadeIn(VGroup(tk.box, tk.head[1], *[r[0] for r in tk.rows]), shift=0.2 * RIGHT), run_time=0.6)
        for r in tk.rows:
            r[1:].set_opacity(1)
            self.remove(*r[1:])
        f0 = tk.formula(0)[0]
        k = len(X(r"L(aU) = aL(U),", size=32)[0])
        self.at("3.28s")
        self.play(Write(f0[:k]), run_time=0.7)
        self.at("4.16s")
        self.play(Write(f0[k:]), run_time=0.8)
        # s2
        self.at("6.96s")
        self.play(Write(tk.formula(1)), run_time=0.7)
        self.at("8.80s")
        self.play(FadeIn(tk.inst(1), shift=0.1 * DOWN), run_time=0.5)

        # s3: the Machine
        self.at("11.44s")
        self.play(Write(tk.formula(2)), run_time=0.6)
        body = RoundedRectangle(corner_radius=0.25, width=2.3, height=2.5).set_stroke(LILAC, 3).set_fill(LILAC, 0.1)
        body = RoundedRectangle(corner_radius=0.25, width=1.9, height=2.5).set_stroke(LILAC, 3).set_fill(LILAC, 0.1)
        body.move_to([2.6, 0.2, 0])
        sl = []
        for k, y in enumerate((0.75, 0.0, -0.75)):
            b = RoundedRectangle(corner_radius=0.06, width=0.62, height=0.46).set_stroke(BLUE, 2.5).set_fill(BG, 1)
            b.move_to(body.get_left() + np.array([-0.45, y, 0]))
            lab = X(f"x_{k + 1}", size=30, color=BLUE).move_to(b)
            sl.append(VGroup(b, lab))
        slots = VGroup(*sl)
        sp = []
        for k, y in enumerate((0.5, -0.5)):
            tri = Polygon([0, 0.2, 0], [0.38, 0.14, 0], [0.38, -0.14, 0], [0, -0.2, 0]).set_stroke(AMBER, 2.5).set_fill(AMBER, 0.25)
            tri.move_to(body.get_right() + np.array([0.19, y, 0]))
            sp.append(tri)
        spouts = VGroup(*sp)
        out_l = X(r"(x_1, x_2, x_3) \mapsto (", r"x_2 - x_3", r",\ ", r"3x_1 + x_3", ")", size=32, color=INK)
        out_l[1].set_color(AMBER); out_l[3].set_color(AMBER)
        out_l.move_to([3.75, 2.0, 0])
        mname = X("C", size=40, color=LILAC).move_to(body.get_corner(UL) + np.array([0.35, -0.35, 0]))
        fe = note("for example").next_to(out_l, DOWN, buff=0.12)
        mach = VGroup(body, slots, spouts, out_l, mname)
        self.play(FadeIn(mach, shift=0.15 * LEFT), FadeIn(fe), run_time=self.fit(0.8, "13.36s"))

        M = Matrix(ROWS, h_buff=0.85, v_buff=0.75, element_to_mobject=lambda v: X(str(v), size=38, color=PAPER))
        M.get_brackets().set_color(LILAC)
        M.move_to([5.3, 0.2, 0])
        ents = M.get_entries()
        ents.set_opacity(0)

        def wires(k):
            ws, tags = VGroup(), VGroup()
            end = spouts[k].get_left()
            for j in range(3):
                a = slots[j].get_right()
                w = Line(a, end).set_stroke(AMBER if ROWS[k][j] else HAIR, 2)
                ws.add(w)
                tg = X(str(ROWS[k][j]), size=34, color=AMBER).move_to(w.point_from_proportion(0.42) + 0.2 * UP)
                tags.add(tg)
            return ws, tags
        w0, t0 = wires(0)
        self.at("13.36s")
        self.play(Create(w0), FadeIn(t0), FadeIn(M.get_brackets()), run_time=0.5)
        self.play(*[t0[j].animate.move_to(ents[j]) for j in range(3)], run_time=self.fit(0.7, "15.20s"))
        for j in range(3):
            ents[j].set_opacity(1)
        self.remove(t0)
        self.add(*ents[:3])
        w1, t1 = wires(1)
        self.at("15.20s")
        self.play(Create(w1), FadeIn(t1), run_time=0.4)
        self.play(*[t1[j].animate.move_to(ents[3 + j]) for j in range(3)], run_time=self.fit(0.7, "16.40s"))
        for j in range(3):
            ents[3 + j].set_opacity(1)
        self.remove(t1)
        self.add(*ents[3:])
        cap = VGroup(mixed("row ", "$k$", " =", size=24, color=INK), mixed("output ", "$k$", "'s coefficients", size=24, color=INK)
                     ).arrange(DOWN, buff=0.1).next_to(M, DOWN, buff=0.35)
        cap.shift((min(0, SAFE_X - cap.get_right()[0])) * RIGHT)
        self.at("16.40s")
        self.play(FadeIn(cap, shift=0.1 * UP), FadeIn(tk.inst(2)), run_time=0.5)

        # s4: the Machine fades; standard vectors
        self.at("s4")
        self.play(FadeOut(VGroup(mach, w0, w1, M, cap, fe)), run_time=0.5)
        self.at("19.32s")
        self.play(Write(tk.formula(3)), run_time=0.7)
        self.at("20.24s")
        self.play(FadeIn(tk.inst(3), shift=0.1 * DOWN), run_time=0.5)

        # s5: into the corner
        chip, anim = tk.to_chip()
        self.at("22.24s")
        self.play(anim)
        self.finish()
