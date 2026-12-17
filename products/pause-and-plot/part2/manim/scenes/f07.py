import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def symcells(vals, w=0.46, h=0.44, size=19, color=BLUE):
    c = Cells(vals, size=size, color=color, w=w, h=h, gap=0.04, stroke=BLUE)
    return c


class F07(Base):
    """S4.1 Toolkit: vectors in R^n. The card's own sample vector keeps lengthening as the card fills."""

    def construct(self):
        old = toolkit1().dock()
        self.add(old)
        tk = toolkit2()
        r = tk.rows
        self.play(FadeOut(old, shift=RIGHT), FadeIn(tk.box), FadeIn(tk.glows), Write(tk.title), run_time=0.9)
        # the sample row, at the right of the card
        vals = ["$u_1$", "$u_2$", "$u_3$", "$u_4$", "$u_5$", r"$\cdots$", "$u_n$"]
        row = symcells(vals).move_to([4.75, 2.35, 0])
        sym = note("symbolic", size=20).next_to(row, UP, buff=0.12).align_to(row, RIGHT)
        self.at("1.20s")
        self.play(FadeIn(row[:2]), FadeIn(sym), run_time=0.3)
        self.play(LaggedStart(*[GrowFromEdge(c, LEFT) for c in row[2:]], lag_ratio=0.12), run_time=self.fit(0.9, "s1"))

        # s1: R^n
        self.at("3.96s")
        self.play(FadeIn(r[0].lab), Write(r[0].body), run_time=0.6)
        br = Brace(row, DOWN, buff=0.06, color=SLATE)
        bl = mixed("$n$", " entries", size=22, color=DIM).next_to(br, DOWN, buff=0.06)
        self.play(GrowFromCenter(br), FadeIn(bl), run_time=self.fit(0.5, "6.48s"))
        vals2 = ["$v_1$", "$v_2$", "$v_3$", "$v_4$", "$v_5$", r"$\cdots$", "$v_n$"]
        row2 = symcells(vals2).next_to(bl, DOWN, buff=0.15).align_to(row, LEFT)
        e2e = note("entry by entry", size=20).next_to(row2, DOWN, buff=0.1).align_to(row2, RIGHT)
        self.at("6.48s")
        self.play(FadeIn(row2, shift=0.3 * DOWN), FadeIn(e2e), run_time=0.7)

        # s2: combinations and independence
        self.at("s2")
        self.play(FadeIn(r[1].lab), Write(r[1].body[0]), FadeOut(VGroup(br, bl, row2, e2e)), run_time=0.7)
        self.at("8.96s")
        self.play(FadeIn(r[1].body[1]), run_time=0.6)

        # s3: too many: n columns sit flush, one more won't
        self.at("s3")
        col_vals = ["$u_1$", "$u_2$", "$u_3$", r"$\vdots$", "$u_n$"]
        col = symcells(col_vals, w=0.46, h=0.4).arrange(DOWN, buff=0.04)
        col.move_to([3.45, 0.15, 0])
        self.play(FadeIn(r[2].lab), Write(r[2].body), FadeOut(sym), ReplacementTransform(row, col), run_time=0.9)
        more = VGroup()
        for j in range(4):
            c = symcells([""] * 5, w=0.46, h=0.4).arrange(DOWN, buff=0.04)
            c.next_to(col if j == 0 else more[-1], RIGHT, buff=0.06)
            more.add(c)
        self.play(LaggedStart(*[FadeIn(c, shift=0.3 * LEFT) for c in more], lag_ratio=0.2), run_time=self.fit(1.2, "14.48s"))
        extra = symcells([""] * 5, w=0.46, h=0.4).arrange(DOWN, buff=0.04)
        extra.next_to(more[-1], RIGHT, buff=0.12).shift(0.24 * UP).rotate(-8 * DEGREES)
        nn = mixed("$n$", " columns", size=20, color=DIM).next_to(VGroup(col, more), DOWN, buff=0.15)
        self.at("14.48s")
        self.play(FadeIn(extra, shift=0.3 * LEFT), FadeIn(nn), run_time=0.4)
        self.play(*[c[0].animate.set_stroke(RED, 2.5).set_fill(RED, 0.25) for c in extra], run_time=0.4)

        # s4: just enough
        self.at("16.00s")
        self.play(FadeIn(r[3].lab), Write(r[3].body[0]), run_time=0.7)
        self.at("18.40s")
        self.play(Write(r[3].body[1]), FadeOut(extra), run_time=0.8)
        # s5, s6
        self.at("s5")
        self.play(FadeIn(r[4].lab), Write(r[4].body), FadeOut(VGroup(col, more, nn)), run_time=0.8)
        self.at("s6")
        self.play(FadeIn(r[5].lab), Write(r[5].body[0]), run_time=0.8)
        self.at("26.64s")
        self.play(FadeIn(r[5].body[1][0], shift=0.1 * LEFT), run_time=0.5)
        self.at("27.76s")
        self.play(FadeIn(r[5].body[1][1], shift=0.1 * LEFT), run_time=0.5)
        # s7: dock
        self.remove(*r, tk.box, tk.glows, tk.title)
        self.add(tk)
        self.at("30.56s")
        self.play(FadeTransform(tk, tk.dock_target()), run_time=0.9)
        self.finish()
