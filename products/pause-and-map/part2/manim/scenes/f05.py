import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc

HLEG = "#8fc0ff"   # the horizontal leg: only x changes
VLEG = TEAL        # the vertical leg: only y changes


def tag(tex, color=AMBER):
    """A price tag: a small chip with a punched hole."""
    m = X(tex, color=color, size=30)
    c = chip(m, color=color, pad=(0.22, 0.08), stroke=2)
    hole = Circle(radius=0.04).set_stroke(color, 1.5).set_fill(BG, 1).move_to(c[0].get_left() + 0.1 * RIGHT)
    m.shift(0.05 * RIGHT)
    return VGroup(c, hole)


class F05(Base):
    """S2.3 W: (c), add the precisions. The move from A to X in two legs through (a, y), each priced by its slope."""

    def construct(self):
        # numbers: slopes 2 and 3 add to 5, so m = eps/5
        assert 2 + 3 == 5
        st = qc.s1()
        self.add(st)
        self.at("0.24s")
        self.play(st.parts["c"].animate.set_color(AMBER), run_time=0.4)

        # the small plane at the right: A, X, the m disk (for example)
        A = np.array([4.25, -0.3, 0])
        R = 1.35
        Xp = A + np.array([1.0, 0.72, 0])
        disk = Circle(radius=R).set_stroke(BLUE, 2).set_fill(BLUE, 0.12).move_to(A)
        Ad = dot(A, BLUE, 0.08)
        Xd = dot(Xp, INK, 0.08)
        Al = X("A = (a, b)", color=BLUE, size=26).next_to(A, DL, buff=0.06)
        Xl = X("X = (x, y)", color=INK, size=26).next_to(Xp, RIGHT, buff=0.12)
        rad = Line(A, A + R * np.array([0.6, -0.8, 0])).set_stroke(BLUE, 2)
        rl = X("m", color=BLUE, size=28).next_to(rad.get_center(), RIGHT, buff=0.1)
        fe = note("for example").move_to([5.9, 1.45, 0])
        fig = VGroup(disk, rad, Ad, Xd, Al, Xl, rl, fe)
        self.play(FadeIn(fig), run_time=self.fit(0.6, "s1"))

        # s1: add and subtract cos 2a cos 3y
        x0 = -6.45
        L1 = X(r"\cos 2x\cos 3y", r"- \cos 2a\cos 3b", size=34, color=INK)
        L1.move_to([x0, 1.45, 0], aligned_edge=LEFT)
        self.at("s1")
        self.play(Write(L1), run_time=0.8)
        L1b = X(r"\cos 2x\cos 3y", r"- \cos 2a\cos 3y + \cos 2a\cos 3y", r"- \cos 2a\cos 3b", size=34, color=INK)
        L1b.move_to([x0, 1.45, 0], aligned_edge=LEFT)
        L1b[1].set_color(AMBER)
        self.at("2.08s")
        self.play(ReplacementTransform(L1[0], L1b[0]), ReplacementTransform(L1[1], L1b[2]),
                  FadeIn(L1b[1], shift=0.3 * DOWN), run_time=0.8)

        # the corner (a, y) and the dashed L
        C = np.array([A[0], Xp[1], 0])
        Cd = dot(C, SLATE, 0.06)
        Cl = X("(a, y)", color=SLATE, size=24).next_to(C, LEFT, buff=0.1)
        hl = DashedLine(Xp, C, dash_length=0.08).set_stroke(HLEG, 4)
        vl = DashedLine(C, A, dash_length=0.08).set_stroke(VLEG, 4)
        self.at("4.24s")
        self.play(FadeIn(Cd, scale=2), FadeIn(Cl), Create(hl), run_time=0.4)
        self.play(Create(vl), run_time=0.3)
        L2 = X(r"\le", r"|\cos 2x - \cos 2a|", r"\,|\cos 3y|", r"\,+\,", r"|\cos 2a|\,", r"|\cos 3y - \cos 3b|", size=34, color=INK)
        L2.move_to([x0 + 0.3, 0.6, 0], aligned_edge=LEFT)
        L2[1].set_color(HLEG)
        L2[5].set_color(VLEG)
        why = note("triangle inequality", size=18).next_to(L2, UP, buff=0.08).align_to(L2, RIGHT)
        self.at("5.12s")
        self.play(L1b[1].animate.set_color(INK), Write(L2), FadeIn(why), run_time=0.9)

        # s2: the lone cosine factors are at most 1
        le1 = X(r"\le 1", color=DIM, size=26).next_to(L2[2], DOWN, buff=0.1)
        le2 = X(r"\le 1", color=DIM, size=26).next_to(L2[4], DOWN, buff=0.1)
        self.at("7.76s")
        self.play(L2[2].animate.set_color(DIM), L2[4].animate.set_color(DIM), FadeIn(le1), FadeIn(le2), run_time=0.6)
        L3 = X(r"\le", r"|\cos 2x - \cos 2a|", r"\,+\,", r"|\cos 3y - \cos 3b|", size=34, color=INK)
        L3.move_to([x0 + 0.3, -0.32, 0], aligned_edge=LEFT)
        L3[1].set_color(HLEG)
        L3[3].set_color(VLEG)
        self.at("9.60s")
        self.play(TransformFromCopy(L2[0], L3[0]), TransformFromCopy(L2[1], L3[1]), TransformFromCopy(L2[3], L3[2]),
                  TransformFromCopy(L2[5], L3[3]), run_time=0.8)

        # s3: X moves inside the disk, the L follows
        legs = VGroup(hl, vl, Cd, Cl, Xl)

        def follow(m):
            p = Xd.get_center()
            c = np.array([A[0], p[1], 0])
            hl.become(DashedLine(p, c, dash_length=0.08).set_stroke(HLEG, 4))
            vl.become(DashedLine(c, A, dash_length=0.08).set_stroke(VLEG, 4))
            Cd.move_to(c)
            Cl.next_to(c, LEFT, buff=0.1)
            Xl.next_to(p, RIGHT, buff=0.12)
        legs.add_updater(follow)
        Xn = A + np.array([0.78, 0.9, 0])
        assert np.linalg.norm(Xn - A) < R and np.linalg.norm(Xp - A) < R
        path = ArcBetweenPoints(Xp, Xn, angle=0.4)
        self.at("11.40s")
        self.play(MoveAlongPath(Xd, path), run_time=0.9)
        legs.clear_updaters()
        self.at("13.12s")
        self.play(self.dock.glow(3, run_time=0.9))
        Xp = Xd.get_center()
        C = np.array([A[0], Xp[1], 0])
        lm1 = X("< m", color=TEAL, size=26).next_to(hl, DOWN, buff=0.12)
        lm2 = X("< m", color=TEAL, size=26).next_to(vl, LEFT, buff=0.1).shift(0.12 * DOWN)
        self.at("14.20s")
        self.play(FadeIn(lm1), FadeIn(lm2), run_time=0.5)
        t2 = tag("2m").next_to(hl, UP, buff=0.2)
        t3 = tag("3m").next_to(lm2, LEFT, buff=0.15)
        self.at("16.88s")
        self.play(FadeIn(t2, shift=0.2 * DOWN), run_time=0.4)
        self.at("17.68s")
        self.play(FadeIn(t3, shift=0.2 * LEFT), run_time=0.4)
        t5 = tag("5m").move_to([1.7, -1.02, 0])
        L4 = X(r"<", r"2", r"m", r"+", r"3", r"m", r"= 5m", size=34, color=INK)
        L4.move_to([x0 + 0.3, -1.02, 0], aligned_edge=LEFT)
        L4[1].set_color(HLEG)
        L4[4].set_color(VLEG)
        self.at("18.64s")
        self.play(ReplacementTransform(VGroup(t2, t3), t5), FadeIn(L4), run_time=0.7)

        # s4: 5m = eps, m = eps/5
        L5 = X(r"5m = \varepsilon", size=34, color=INK).move_to([x0 + 0.3, -1.72, 0], aligned_edge=LEFT)
        self.at("20.24s")
        self.play(Write(L5), run_time=0.6)
        ans = answer_box(X(r"m = \varepsilon/", r"5", size=34, color=INK), part="c")
        ans.next_to(L5, RIGHT, buff=0.6)
        self.at("22.00s")
        self.play(FadeIn(ans, scale=1.1), run_time=0.5)

        # s5: banner
        bn = self.banner("Precisions combine: add the slopes, and divide the tolerance by the total.")
        self.at("s5")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.5)
        self.at("24.88s")
        self.play(Indicate(L4[1], color=AMBER, scale_factor=1.5), Indicate(L4[4], color=AMBER, scale_factor=1.5), run_time=0.8)
        self.at("26.08s")
        self.play(Indicate(ans[1][1][1], color=AMBER, scale_factor=1.5), run_time=0.8)
        self.finish()
