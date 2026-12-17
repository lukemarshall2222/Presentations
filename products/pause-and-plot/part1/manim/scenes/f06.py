import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from f05 import question, Uv, Vv

STRIP = r"$U = (1, -1)$, $V = (1, 1)$. Solve $\A{a}U + \A{b}V = 0$; write $(2, 4)$, then any $(x, y)$."
M_UV = [[1, 1], [-1, 1]]          # columns U and V
assert tuple(np.array(M_UV) @ np.array([-1, 3])) == (2, 4)
O_P, S_P = np.array([2.3, -1.3, 0]), 0.52   # the address plane: origin and unit


def address_plane():
    p = plane((-2, 1), (-1, 4), unit=S_P, center=O_P)
    p.background_lines.set_stroke(SLATE, 1.4, opacity=0.55)
    ea = vec(p.c2p(0, 0), p.c2p(1, 0), width=5, tip=0.16)
    eb = vec(p.c2p(0, 0), p.c2p(0, 1), width=5, tip=0.16)
    la = X("a", size=30, color=AMBER).next_to(p.c2p(1, 0), DOWN, buff=0.1)
    lb = X("b", size=30, color=AMBER).next_to(p.c2p(0, 1), LEFT, buff=0.1)
    d = Dot(p.c2p(-1, 3), radius=0.09, color=AMBER)
    return p, VGroup(ea, eb), VGroup(la, lb), d


def fixed_axes():
    ax = VGroup(Line(O_P + 3.1 * S_P * LEFT, O_P + 5.4 * S_P * RIGHT), Line(O_P + 2.1 * S_P * DOWN, O_P + 6.2 * S_P * UP))
    ax.set_stroke(AXIS, 2, opacity=0.8)
    lx = X("x", size=28, color=DIM).next_to(ax[0], RIGHT, buff=0.08)
    ly = X("y", size=28, color=DIM).next_to(ax[1], UP, buff=0.06)
    return VGroup(ax, lx, ly)


def end_picture():
    """The right-hand picture at the end of F06 (for F07): the U, V grid, its arrows and labels, the 45 degree arc,
    the walk to (2, 4), the green dot, and the fixed axes."""
    p, arrows, labs, d = address_plane()
    VGroup(p, arrows, d).apply_matrix(M_UV, about_point=O_P)
    d.set_color(GREEN).scale(1.3)
    ul = X("U", size=30, color=BLUE).next_to(arrows[0].get_end(), DL, buff=0.04)
    vl = X("V", size=30, color=BLUE).next_to(arrows[1].get_end(), UL, buff=0.04)
    arc = Arc(radius=0.7, start_angle=-PI / 4, angle=PI / 4, arc_center=O_P).set_stroke(TEAL, 4)
    deg = X(r"45^\circ", size=28, color=TEAL).move_to(O_P + 1.12 * np.array([math.cos(PI / 8), -math.sin(PI / 8), 0]))
    walk = VGroup(*[DashedLine(O_P + S_P * np.array(a), O_P + S_P * np.array(b), dash_length=0.08).set_stroke(BLUE, 4).add_tip(tip_length=0.14, tip_width=0.14)
                    for a, b in [((0, 0, 0), (-1, 1, 0)), ((-1, 1, 0), (0, 2, 0)), ((0, 2, 0), (1, 3, 0)), ((1, 3, 0), (2, 4, 0))]])
    l24 = X("(2, 4)", size=28, color=GREEN).next_to(d, LEFT, buff=0.15)
    return dict(ax=fixed_axes(), p=p, arrows=arrows, ul=ul, vl=vl, arc=arc, deg=deg, walk=walk, d=d, l24=l24)


class F06(Base):
    """S3.2 W: (a) and (b). Showpiece: ApplyMatrix carries the square address grid onto the U, V grid."""

    def construct(self):
        q = question()
        self.add(*q.values())
        dk = dock("A")
        anim, strip = shrink(q["box"], [v for k, v in q.items() if k != "box"], STRIP)
        self.play(anim, FadeIn(dk), run_time=0.6)
        self.play(glow(dk, "combinations"), run_time=0.4)
        LX = QX0 + 0.25
        # entry by entry
        l1 = X("a", "(1,", "-1)", "+", "b", "(1,", "1)", size=40, color=INK)
        l1[0].set_color(AMBER); l1[4].set_color(AMBER)
        l1.move_to([LX, 1.6, 0], aligned_edge=LEFT)
        self.at("2.16s")
        self.play(Write(l1), run_time=0.8)
        l2 = X(r"aU + bV =", "(", "a + b", ",", "-a + b", ")", size=40, color=INK)
        for part in (l2[2], l2[4]):
            for g in part:
                pass
        l2.move_to([LX, 0.95, 0], aligned_edge=LEFT)
        self.at("3.76s")
        self.play(FadeIn(VGroup(l2[0], l2[1], l2[3], l2[5])), TransformFromCopy(VGroup(l1[1], l1[5]), l2[2]), run_time=0.7)
        self.at("5.36s")
        self.play(TransformFromCopy(VGroup(l1[2], l1[6]), l2[4]), run_time=0.7)

        # s1: (a) set it to zero and add
        e1 = X("a + b", "=", "0", size=40, color=INK)
        e2 = X("-a + b", "=", "0", size=40, color=INK)
        e1.move_to([LX + 1.0, 0.25, 0]); e2.move_to([LX + 1.0, -0.3, 0])
        e1.shift((e2[1].get_x() - e1[1].get_x()) * RIGHT)
        blk_a = VGroup(e1, e2)
        blk_a.move_to([LX, -0.02, 0], aligned_edge=LEFT).shift(0.5 * RIGHT)
        self.at("7.76s")
        self.play(FadeIn(e1, shift=0.2 * DOWN), FadeIn(e2, shift=0.2 * DOWN), run_time=0.5)
        plus = X("+", size=40, color=AMBER).next_to(e2, LEFT, buff=0.25)
        rule = Line(e2.get_corner(DL) + 0.12 * DOWN + 0.5 * LEFT, e2.get_corner(DR) + 0.12 * DOWN).set_stroke(AMBER, 2.5)
        self.at("8.56s")
        self.play(FadeIn(plus), Create(rule), run_time=0.5)
        r1 = X("2b = 0", size=40, color=INK).next_to(rule, DOWN, buff=0.22).align_to(e2, LEFT)
        self.at("10.32s")
        self.play(FadeIn(r1, shift=0.15 * DOWN), run_time=0.4)
        r2 = X(r"\Rightarrow\; b = 0", size=40, color=INK).next_to(r1, RIGHT, buff=0.35)
        self.at("12.24s")
        self.play(FadeIn(r2), run_time=0.4)
        r3 = X(r"\Rightarrow\; a = 0", size=40, color=INK).next_to(r2, RIGHT, buff=0.35)
        self.at("13.92s")
        self.play(FadeIn(r3), run_time=0.4)
        ans_a = answer(M("only $0U + 0V$: independent", size=24, color=INK), label="(a)").move_to([LX, -1.85, 0], aligned_edge=LEFT)
        self.at("17.28s")
        self.play(FadeIn(ans_a, scale=0.95), run_time=0.5)

        # s2: (b) the (a) work scrolls up and dims; the same pair with 2 and 4
        work_a = VGroup(e1, e2, plus, rule, r1, r2, r3)
        f1 = X("a + b", "=", "2", size=40, color=INK).move_to(e1, aligned_edge=RIGHT)
        f2 = X("-a + b", "=", "4", size=40, color=INK).move_to(e2, aligned_edge=RIGHT)
        self.at("18.64s")
        self.play(work_a.animate.shift(0.6 * UP).set_opacity(0), FadeIn(f1, shift=0.3 * UP), FadeIn(f2, shift=0.3 * UP),
                  ans_a.animate.scale(0.85).move_to([LX, -2.55, 0], aligned_edge=LEFT), run_time=0.6)
        self.remove(work_a)
        plus2 = plus.copy().set_opacity(1).move_to(plus.get_center() + 0.6 * DOWN).next_to(f2, LEFT, buff=0.25)
        rule2 = Line(f2.get_corner(DL) + 0.12 * DOWN + 0.5 * LEFT, f2.get_corner(DR) + 0.12 * DOWN).set_stroke(AMBER, 2.5)
        s1 = X("2b = 6", size=40, color=INK).next_to(rule2, DOWN, buff=0.22).align_to(f2, LEFT)
        self.at("19.88s")
        self.play(FadeIn(plus2), Create(rule2), FadeIn(s1, shift=0.15 * DOWN), run_time=0.6)
        s2 = X(r"\Rightarrow\; b = 3", size=40, color=INK).next_to(s1, RIGHT, buff=0.35)
        self.at("23.04s")
        self.play(FadeIn(s2), run_time=0.4)
        s3 = X(r"\Rightarrow\; a = -1", size=40, color=INK).next_to(s2, RIGHT, buff=0.35)
        ans_b = answer(X("(2, 4) = -U + 3V", size=38, color=INK), label="(b)").move_to([LX, -1.8, 0], aligned_edge=LEFT)
        self.at("24.48s")
        self.play(FadeIn(s3), FadeIn(ans_b, scale=0.95), run_time=0.5)

        # s3: picture it. ApplyMatrix, the video's only one
        p, arrows, labs, d = address_plane()
        ax = fixed_axes()
        ttl = T("addresses (a, b)", size=22, color=AMBER).next_to(p, UP, buff=0.15)
        self.at("26.08s")
        self.play(FadeIn(ax), FadeIn(p), GrowArrow(arrows[0]), GrowArrow(arrows[1]), FadeIn(labs), FadeIn(d, scale=2),
                  FadeIn(ttl), run_time=0.8)
        assert np.allclose(np.array(M_UV) @ np.array([-1, 3]), [2, 4])
        self.at("27.84s")
        self.play(ApplyMatrix(M_UV, VGroup(p, arrows, d), about_point=p.c2p(0, 0)), FadeOut(ttl), FadeOut(labs, rate_func=squish_rate_func(smooth, 0, 0.2)),
                  run_time=2.0)
        assert np.allclose(d.get_center(), O_P + S_P * np.array([2, 4, 0]), atol=1e-6)
        ul = X("U", size=30, color=BLUE).next_to(arrows[0].get_end(), DL, buff=0.04)
        vl = X("V", size=30, color=BLUE).next_to(arrows[1].get_end(), UL, buff=0.04)
        self.play(FadeIn(ul), FadeIn(vl), run_time=0.3)
        # 45 degrees between a grid line (the V direction) and the x axis
        arc = Arc(radius=0.7, start_angle=-PI / 4, angle=PI / 4, arc_center=O_P).set_stroke(TEAL, 4)
        deg = X(r"45^\circ", size=28, color=TEAL).move_to(O_P + 1.12 * np.array([math.cos(PI / 8), -math.sin(PI / 8), 0]))
        self.at("30.48s")
        self.play(Create(arc), FadeIn(deg), run_time=0.6)

        # s4: the address walked out on the new grid
        w0 = DashedLine(O_P, O_P + S_P * np.array([-1, 1, 0]), dash_length=0.08).set_stroke(BLUE, 4).add_tip(tip_length=0.14, tip_width=0.14)
        self.at("32.56s")
        self.play(Create(w0), run_time=0.5)
        starts = [np.array([-1, 1, 0]), np.array([0, 2, 0]), np.array([1, 3, 0])]
        steps = VGroup(*[DashedLine(O_P + S_P * a, O_P + S_P * (a + np.array([1, 1, 0])), dash_length=0.08).set_stroke(BLUE, 4)
                         .add_tip(tip_length=0.14, tip_width=0.14) for a in starts])
        self.at("34.40s")
        self.play(LaggedStart(*[Create(s) for s in steps], lag_ratio=0.3), run_time=1.2)
        l24 = X("(2, 4)", size=28, color=GREEN).next_to(d, LEFT, buff=0.15)
        self.at("35.92s")
        self.play(d.animate.set_color(GREEN).scale(1.3), FadeIn(l24), run_time=0.5)
        self.finish()
