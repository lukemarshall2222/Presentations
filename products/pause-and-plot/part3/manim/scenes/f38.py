import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from scenes.f37 import tray, P15

n = np.array([10, 5])
Xp, Yp = np.array([0.5, -1.0]), np.array([-1.0, 2.0])
assert n @ np.array([0, 0]) == 0 and n @ np.array([-1, 2]) == 0 and -10 + 10 == 0
assert n @ Xp == 0 and n @ Yp == 0 and n @ (2 * Xp) == 0 and n @ (Xp + Yp) == 0


class F38(Base):
    """S19.2 W: a linear function equal to zero. A dot-product meter that every candidate passes under."""

    def construct(self):
        self.add(strip("Which are on the line ", r"$10x_1 + 5x_2 = 0$", "?"))
        tk = tk_geo().mini()
        self.add(tk)
        tr = tray(P15)
        tr.move_to([-6.4 + tr.width / 2, -1.05, 0])
        g = plane((-3, 3), (-3, 3), unit=0.55, center=[3.45, -0.85, 0])
        ln = Line(g.c2p(-1.5, 3), g.c2p(1.5, -3)).set_stroke(BLUE, 4)
        self.add(tr, g, ln)
        eq = X("10x_1 + 5x_2", size=40, color=INK).move_to([-4.5, 1.55, 0])
        self.at("0.28s")
        self.play(FadeIn(eq), run_time=0.4)
        eq2 = X(r"(10, 5)\cdot X", size=40, color=TEAL).move_to(eq)
        nv = vec(g.c2p(0, 0), g.c2p(2, 1), color=TEAL, width=5, tip=0.18)
        nl = X("(10, 5)", size=26, color=TEAL).next_to(nv.get_end(), RIGHT, buff=0.06)
        ds = note("drawn shortened", size=22).next_to(nl, DOWN, buff=0.06)
        ra = VMobject().set_points_as_corners([g.c2p(*(0.3 * np.array([1, -2]) / np.sqrt(5) * np.sqrt(5) * 0.45)),
                                               g.c2p(*(0.135 * np.array([1, -2]) + 0.135 * np.array([2, 1]))),
                                               g.c2p(*(0.135 * np.array([2, 1])))]).set_stroke(TEAL, 2)
        self.at("2.48s")
        self.play(TransformMatchingShapes(eq, eq2), GrowArrow(nv), FadeIn(nl), FadeIn(ds), Create(ra), run_time=0.8)
        mbox = RoundedRectangle(corner_radius=0.12, width=4.7, height=0.72).set_stroke(TEAL, 2).set_fill(BG, 1).move_to([0.0, 1.55, 0])
        mlab = X(r"(10, 5)\cdot X =", size=34, color=TEAL).move_to(mbox.get_left() + 1.35 * RIGHT)
        slot = mlab.get_right() + 0.2 * RIGHT
        read = [X(r"\_", size=34, color=DIM).move_to(slot, aligned_edge=LEFT)]
        self.at("4.32s")
        self.play(FadeIn(mbox), FadeIn(mlab), FadeIn(read[0]), tk.glow(TK_GEO["plane"]), run_time=0.5)

        def show(tex, rt=0.3):
            m = X(tex, size=34, color=PAPER).move_to(slot, aligned_edge=LEFT)
            self.play(FadeOut(read[0]), FadeIn(m), run_time=rt)
            read[0] = m

        under = mbox.get_bottom() + 0.45 * DOWN
        def visit(tok, rt=0.5):
            c = tok.copy()
            self.play(c.animate.move_to(under), run_time=rt)
            return c

        def land(c, pt, k):
            d = dot(g.c2p(*pt), color=AMBER, r=0.09)
            ck = check(s=0.26).next_to(tr[k], RIGHT, buff=0.12)
            self.play(Transform(c, d), Create(ck), run_time=0.45)

        self.at("5.64s")
        ca = visit(tr[0])
        show("0")
        land(ca, (0, 0), 0)
        self.at("7.20s")
        cb = visit(tr[1])
        self.at("8.88s")
        show(r"-10 + 10")
        self.at("9.92s")
        show("0", rt=0.25)
        land(cb, (-1, 2), 1)
        # s2: scaling
        xd = dot(g.c2p(*Xp), color=PAPER, r=0.08)
        xl = X("X", size=28, color=PAPER).next_to(xd, LEFT, buff=0.08)
        fe = note("for example", size=22).next_to(g, UP, buff=0.08).align_to(g, LEFT)
        self.at("10.72s")
        self.play(FadeIn(xd), FadeIn(xl), FadeIn(fe), run_time=0.4)
        cd = xd.copy().set_color(AMBER)
        cxl = X("cX", size=28, color=AMBER).next_to(g.c2p(*(2 * Xp)), LEFT, buff=0.1)
        cv = X("c = 2", size=26, color=AMBER).next_to(cxl, DOWN, buff=0.08)
        self.play(cd.animate.move_to(g.c2p(*(2 * Xp))), FadeIn(cxl), FadeIn(cv), run_time=0.8)
        self.at("13.60s")
        show(r"c\cdot 0 = 0", rt=0.35)
        self.play(Create(check(s=0.26).next_to(tr[2], RIGHT, buff=0.12)), run_time=0.4)
        # s3: adding
        self.at("14.56s")
        yd = dot(g.c2p(*Yp), color=PAPER, r=0.08)
        yl = X("Y", size=28, color=PAPER).next_to(yd, LEFT, buff=0.08)
        self.play(FadeOut(VGroup(cd, cxl, cv)), FadeIn(yd), FadeIn(yl), run_time=0.4)
        sd = dot(g.c2p(*(Xp + Yp)), color=AMBER, r=0.09)
        sl = X("X + Y", size=28, color=AMBER).next_to(sd, LEFT, buff=0.12)
        self.play(TransformFromCopy(VGroup(xd, yd), VGroup(sd, sd.copy())), FadeIn(sl), run_time=0.7)
        self.at("17.68s")
        show(r"0 + 0 = 0", rt=0.35)
        self.play(Create(check(s=0.26).next_to(tr[3], RIGHT, buff=0.12)), run_time=0.4)
        af = T("all four", size=30, color=INK).move_to([0.45, -1.05, 0])
        self.at("18.80s")
        self.play(FadeIn(af), Create(answer(af)), run_time=0.5)
        bn = banner("Where a linear function is zero, you can scale and add and stay put.")
        self.at("s5")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
