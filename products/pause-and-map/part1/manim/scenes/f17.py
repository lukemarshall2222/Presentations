import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *
from f15 import uworld, a3, box_parts, Uv, E1, E2, Xv, AX_

STEPS = [(math.cos(a), math.sin(a)) for a in np.linspace(0.3, 0.3 + TAU, 6, endpoint=False)]
for u, v in STEPS:
    w = u * E1 + v * E2
    assert abs(Uv @ (Uv + 0.9 * w) - 1) < 1e-12      # every one has the same shadow on U's line


def plane_patch(ax, c, s=0.8, color=LILAC, op=0.18):
    p0 = c * Uv
    pts = [ax.c2p(*(p0 + a * s * E1 + b * s * E2)) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    return Polygon(*pts).set_stroke(color, 1.5, opacity=0.8).set_fill(color, op)


class F17(Base3D):
    """S8.3 W: (d), parallel planes. Many X's with one shadow cU, their tips spreading into a plane."""

    def construct(self):
        ax = uworld(self)
        c = card_p6()
        for l in c.lines:
            l.set_opacity(1)
        c.as_strip(keep=[0, 1, 2, 3], lit=[1, 2])
        self.add_fixed_in_frame_mobjects(c)
        U = a3(ax, (0, 0, 0), Uv, TEAL, 0.025)
        Xa = a3(ax, (0, 0, 0), Xv, BLUE)
        side1, side2, ra = box_parts(ax)
        self.add(ax, U, Xa, side1, side2, ra)
        ul = X("U", size=34, color=TEAL).move_to(self.screen_of(ax.c2p(*(Uv * 1.05))) + np.array([0.25, -0.3, 0]))
        xl = X("X", size=36, color=BLUE).move_to(self.screen_of(ax.c2p(*Xv)) + np.array([-0.05, 0.3, 0]))
        self.add_fixed_in_frame_mobjects(ul, xl)
        self.play(c.relight([3]), run_time=0.4)
        top = c.strip_bottom
        al = X("aU", size=32, color=TEAL).move_to(self.screen_of(ax.c2p(*(AX_ * Uv * 0.6))) + np.array([0.35, -0.3, 0]))
        self.fix(al)
        self.at("1.36s")
        self.play(FadeIn(al), Indicate(side1, color=TEAL), run_time=0.5)
        vl = X("V", size=32, color=BLUE).move_to(self.screen_of(ax.c2p(*(AX_ * Uv + 0.5 * (Xv - AX_ * Uv)))) + np.array([0.3, 0.05, 0]))
        self.fix(vl)
        self.at("4.08s")
        self.play(FadeIn(vl), Indicate(side2, color=BLUE), run_time=0.5)
        # s2
        x0 = -6.3
        l1 = X(r"U\cdot X", "=", "a", r"\,U\cdot U", "+", r"U\cdot V", size=38, color=INK).move_to([x0, top - 0.5, 0], aligned_edge=LEFT)
        self.fix(l1)
        self.at("5.72s")
        self.play(Write(l1), run_time=0.7)
        l1b = X(r"U\cdot X", "=", "a", r"\cdot 1", "+", "0", "=", "a", size=38, color=INK).move_to(l1, aligned_edge=LEFT)
        l1b[7].set_color(AMBER)
        self.fix(l1b)
        self.at("6.64s")
        self.play(*[ReplacementTransform(l1[i], l1b[i]) for i in range(6)], run_time=0.4)
        self.play(FadeIn(l1b[6:]), run_time=self.fit(0.3, "s3"))
        # s3: many X's with the same shadow
        l2 = mixed(r"$U\cdot X = c$", "  ⇔  ", r"$X = cU + V,\ V \perp U$", size=26, color=INK, tex_size=38)
        l2.move_to([x0, top - 1.35, 0], aligned_edge=LEFT)
        self.fix(l2)
        foot = Dot3D(ax.c2p(*Uv), radius=0.07, color=AMBER)
        fl = X("cU", size=32, color=AMBER).move_to(self.screen_of(ax.c2p(*Uv)) + np.array([0.4, -0.25, 0]))
        self.fix(fl)
        self.at("9.44s")
        self.play(FadeIn(foot), FadeIn(fl), FadeIn(l2), VGroup(Xa, side1, side2, ra).animate.set_opacity(0.25),
                  FadeOut(VGroup(al, vl, xl)), run_time=0.5)
        arrs = VGroup(*[a3(ax, (0, 0, 0), Uv + 0.9 * (u * E1 + v * E2), BLUE, 0.015) for u, v in STEPS])
        steps = VGroup(*[DashedLine(ax.c2p(*Uv), ax.c2p(*(Uv + 0.9 * (u * E1 + v * E2))), dash_length=0.06).set_stroke(BLUE, 1.6, opacity=0.6)
                         for u, v in STEPS])
        self.at("11.28s")
        self.play(LaggedStart(*[AnimationGroup(Create(a), Create(s)) for a, s in zip(arrs, steps)], lag_ratio=0.2), run_time=1.2)
        # s4: the plane through cU, and two parallel copies
        p1 = plane_patch(ax, 1.0)
        k = 0.2
        ram = VMobject().set_points_as_corners([ax.c2p(*(Uv * (1 - k))), ax.c2p(*(Uv * (1 - k) + k * E1)), ax.c2p(*(Uv + k * E1))]).set_stroke(INK, 2.5)
        res = mixed("the plane through ", "$cU$", ", perpendicular to ", "$U$", size=26, color=INK, tex_size=36)
        res.move_to([x0 + 0.2, top - 2.3, 0], aligned_edge=LEFT)
        rb = answer_box(res)
        self.fix(res, rb)
        self.at("14.00s")
        self.play(FadeIn(p1), Create(ram), arrs.animate.set_opacity(0.4), FadeOut(steps), FadeIn(res), run_time=0.6)
        self.play(Create(rb), run_time=0.3)
        self.sfx("pop", -0.3, gain=-14)
        ph = plane_patch(ax, 0.5)
        p2 = plane_patch(ax, 2.0)
        axisline = DashedLine(ax.c2p(0, 0, 0), ax.c2p(*(2.2 * Uv)), dash_length=0.08).set_stroke(TEAL, 2, opacity=0.7)
        self.at("17.60s")
        self.play(TransformFromCopy(p1, ph), Create(axisline), run_time=0.5)
        self.at("18.64s")
        self.play(TransformFromCopy(p1, p2), run_time=0.5)
        tg = VGroup()
        for cc, t in ((0.5, r"\tfrac12"), (1.0, "1"), (2.0, "2")):
            m = X(t, size=32, color=AMBER).move_to(self.screen_of(ax.c2p(*(cc * Uv - 0.8 * E2 - 0.8 * E1))) + np.array([-0.25, 0, 0]))
            tg.add(m)
        self.fix(*tg)
        self.at("19.76s")
        self.play(LaggedStart(*[FadeIn(t, scale=1.3) for t in tg], lag_ratio=0.25), run_time=0.7)
        bn = banner("Functions of distance give spheres; a dot product gives parallel planes.")
        self.fix(bn)
        self.at("21.36s")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
