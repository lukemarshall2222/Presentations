import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *


def p7_head(done):
    st = strip("Problem 7: every polynomial ", r"$p(z) = p_0 + \dots + p_nz^n$", " has a root")
    stones = Stones(small=True)
    for i in done:
        stones[i][0].set_fill(GREEN, 0.75).set_stroke(GREEN, 2)
        stones[i][1].set_color(BG)
    return st, stones


class F22(Base):
    """S10.4 W3: (e) a lowest point. Fencing in the search: the far region shaded off, the closed disk,
    the lowest point dropped in."""

    def construct(self):
        st, stones = p7_head(range(4))
        dk = cpx_dock()
        self.add(st, stones, dk)
        C = np.array([3.35, 0.45, 0])
        side = 3.6
        panel = Square(side_length=side).move_to(C).set_stroke(HAIR, 1.5)
        axs = VGroup(Line(C + side / 2 * LEFT, C + side / 2 * RIGHT), Line(C + side / 2 * DOWN, C + side / 2 * UP)).set_stroke(AXIS, 1.8)
        ill = note("illustration").next_to(panel, UP, buff=0.08).align_to(panel, RIGHT)
        zero = dot(C, color=SLATE, r=0.06)
        zl = X("0", size=26, color=SLATE).next_to(C, DL, buff=0.06)
        self.add(panel, axs, ill, zero, zl)
        R = 1.15
        rr = ValueTracker(side * 0.72)
        sq = Square(side_length=side).move_to(C)

        def shade():
            return Difference(sq, Circle(radius=rr.get_value(), arc_center=C)).set_stroke(width=0).set_fill(SLATE, 0.32)
        sh = always_redraw(shade)
        x0 = QX + 0.2
        pick = mixed("pick ", "$R$", " far enough out", size=22, color=INK).move_to([x0, 1.85, 0], aligned_edge=LEFT)
        circ = DashedVMobject(Circle(radius=R, arc_center=C), num_dashes=34).set_stroke(INK, 2.5)
        self.add(sh)
        self.at("0.32s")
        self.play(rr.animate.set_value(R), FadeIn(pick), glow(dk, 3), run_time=1.2)
        sh.clear_updaters()
        self.play(Create(circ), run_time=self.fit(0.3, "2.04s"))
        shl = X(r"|p(z)| > |p(0)|", size=28, color=INK).move_to(C + np.array([1.05, 1.55, 0]))
        shl.add_to_back(bg_rect(shl, buff=0.06, opacity=0.85))
        self.at("2.04s")
        self.play(FadeIn(shl), run_time=0.5)
        self.at("2.80s")
        self.play(zero.animate.set_color(AMBER).scale(1.4), zl.animate.set_color(AMBER), run_time=0.4)

        # s2: the closed disk and its minimum
        solid = Circle(radius=R, arc_center=C).set_stroke(BLUE, 3)
        self.at("4.08s")
        self.play(FadeOut(circ), Create(solid), run_time=0.4)
        disk = Circle(radius=R, arc_center=C).set_stroke(width=0).set_fill(BLUE, 0.2)
        dl = X(r"|z| \le R", size=28, color=BLUE).move_to(C + np.array([-0.45, -0.55, 0]))
        self.at("4.48s")
        self.play(FadeIn(disk), FadeIn(dl), run_time=0.6)
        A = C + np.array([0.5, 0.42, 0])
        ad = dot(A + 1.6 * UP, color=AMBER, r=0.08).set_opacity(0)
        self.add(ad)
        self.at("6.40s")
        self.play(ad.animate.move_to(A).set_opacity(1), run_time=0.6, rate_func=rush_into)
        al = X("a", size=30, color=AMBER).next_to(A, RIGHT, buff=0.1)
        self.at("7.92s")
        self.play(FadeIn(al), run_time=0.4)

        # s3: outside it's bigger than at 0, so a's value is the smallest anywhere
        self.at("8.88s")
        self.play(sh.animate.set_fill(SLATE, 0.6), rate_func=there_and_back, run_time=0.7)
        L1 = X(r"|p| > |p(0)| \ge |p(a)|", size=32, color=INK).move_to([x0, 1.1, 0], aligned_edge=LEFT)
        L1n = T("outside the disk", size=18, color=DIM, slant=ITALIC).next_to(L1, RIGHT, buff=0.3)
        self.at("10.12s")
        self.play(FadeIn(L1), FadeIn(L1n), run_time=0.6)
        self.at("12.88s")
        self.play(Circumscribe(ad, shape=Circle, color=TEAL, buff=0.1), run_time=0.9)
        L2 = X(r"m = |p(a)|", size=34, color=INK).move_to([x0, 0.3, 0], aligned_edge=LEFT)
        L2n = T("the smallest anywhere", size=18, color=DIM, slant=ITALIC).next_to(L2, RIGHT, buff=0.3)
        self.at("14.88s")
        self.play(FadeIn(L2), FadeIn(L2n), stones.fill(4), run_time=self.fit(0.6, "s4"))
        # s4: if there's no root, m is positive
        L3 = X(r"\text{no root} \;\Rightarrow\; m > 0", size=34, color=INK).move_to([x0, -0.55, 0], aligned_edge=LEFT)
        self.at("16.24s")
        self.play(FadeIn(L3), run_time=0.6)
        q = T("?", size=36, color=RED).next_to(L3, RIGHT, buff=0.25)
        self.at("19.64s")
        self.play(FadeIn(q, scale=1.5), run_time=0.4)
        self.finish()
