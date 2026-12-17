import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

TH = 1.0                                   # the toolkit's example angle (for example)
assert abs(math.cos(TH) - 0.540) < 5e-4 and abs(math.sin(TH) - 0.841) < 5e-4


def toolkit_C():
    r0 = VGroup(mixed("$F$", ": a set ", r"$\mapsto$", " its image", size=24, tex_size=34),
                X(r"F\circ G(X) = F(G(X))", size=34, color=INK)).arrange(RIGHT, buff=0.45)
    i0 = None
    r1 = X(r"(\cos\theta,\ \sin\theta)", size=34, color=INK)
    i1 = mixed("on the unit circle; the unit sphere is ", r"$\|X\| = 1$", size=24, color=DIM, tex_size=32)
    r2 = X(r"\|A + U\|^2 = \|A\|^2 + 2A\cdot U + \|U\|^2", size=34, color=INK)
    i2 = None
    r3 = X(r"h(u) = h(0) + h'(\theta_1)u", size=34, color=INK)
    i3 = VGroup(X(r"h(u) = h(0) + h'(0)u + \tfrac12 h''(\theta_2)u^2", size=34, color=INK),
                mixed("for some ", r"$\theta_1, \theta_2$", " between 0 and ", "$u$", size=24, color=DIM, tex_size=32)
                ).arrange(DOWN, buff=0.12, aligned_edge=LEFT)
    return Toolkit("C", [r0, r1, r2, r3], [i0, i1, i2, i3], width=7.9)


class F22(Base):
    """S11.1 Toolkit: maps and approximations. The square of a sum as a tiled square."""

    def construct(self):
        tk = toolkit_C()
        for r in tk.rows:
            r[1:].set_opacity(0)
        chip = self.chip
        self.at("0.80s")
        self.play(ReplacementTransform(chip.box, tk.box), FadeOut(chip.lab), ReplacementTransform(chip.dots, VGroup(*[r[0] for r in tk.rows])),
                  FadeIn(tk.head[1]), run_time=0.7)
        for r in tk.rows:
            r[1:].set_opacity(1)
            self.remove(*r[1:])
        XR = 4.35   # the pictures' column

        # s1: a set and its image; composites
        y0 = 0.4
        blob = Ellipse(width=0.8, height=0.5).set_stroke(BLUE, 2.5).set_fill(BLUE, 0.35).move_to([XR - 0.2, y0, 0])
        fF = Arrow([XR + 0.3, y0, 0], [XR + 1.15, y0, 0], buff=0, color=LILAC, stroke_width=5, tip_length=0.2)
        fFl = X("F", size=28, color=LILAC).next_to(fF, UP, buff=0.05)

        def bend(p):
            c = np.array([XR + 1.75, y0, 0])
            q = p - blob.get_center()
            return c + np.array([q[0] * 0.8 + 0.5 * q[1] ** 2 * 0 - 0.6 * q[1] ** 2, q[1] * 1.3 + 0.9 * q[0] ** 2, 0])
        img = blob.copy().apply_function(bend).set_stroke(BLUE, 2.5).set_fill(BLUE, 0.35)
        imgl = note("image").next_to(img, DOWN, buff=0.08)
        self.at("4.08s")
        self.play(FadeIn(tk.formula(0)[0]), FadeIn(blob), GrowArrow(fF), FadeIn(fFl), run_time=0.4)
        mov = blob.copy()
        self.play(Transform(mov, img), FadeIn(imgl), run_time=self.fit(0.45, "4.96s"))
        gA = Arrow([XR - 1.45, y0, 0], [XR - 0.7, y0, 0], buff=0, color=LILAC, stroke_width=5, tip_length=0.2)
        gAl = X("G", size=28, color=LILAC).next_to(gA, UP, buff=0.05)
        src = Dot([XR - 1.65, y0, 0], radius=0.09, color=BLUE)
        self.at("4.96s")
        self.play(Write(tk.formula(0)[1]), FadeIn(src), GrowArrow(gA), FadeIn(gAl), run_time=0.8)

        # s2: the point at angle theta
        R = 1.15
        oc = np.array([XR - 0.2, 0.15, 0])
        axs = VGroup(Line(oc + 1.5 * LEFT, oc + 1.5 * RIGHT), Line(oc + 1.45 * DOWN, oc + 1.45 * UP)).set_stroke(AXIS, 2)
        circ = Circle(radius=R, arc_center=oc).set_stroke(BLUE, 2.5)
        tip = oc + R * np.array([math.cos(TH), math.sin(TH), 0])
        rad = Line(oc, tip).set_stroke(TEAL, 4)
        arc = Arc(radius=0.34, start_angle=0, angle=TH, arc_center=oc).set_stroke(AMBER, 2.5)
        thl = X(r"\theta", size=28, color=AMBER).move_to(oc + 0.55 * np.array([math.cos(TH / 2), math.sin(TH / 2), 0]))
        fe = note(r"for example, θ = 1").next_to(axs, DOWN, buff=0.2)
        self.at("8.80s")
        self.play(FadeOut(VGroup(blob, mov, imgl, fF, fFl, gA, gAl, src)), Write(tk.formula(1)), Create(axs), Create(circ), Create(rad), Create(arc), FadeIn(thl), FadeIn(fe), run_time=0.8)
        self.play(FadeIn(tk.inst(1)), run_time=0.4)
        dropx = DashedLine(tip, [tip[0], oc[1], 0], dash_length=0.07).set_stroke(DIM, 2)
        cl = X(r"\cos\theta", size=28, color=TEAL).next_to([tip[0], oc[1], 0], DOWN, buff=0.08).shift(0.2 * RIGHT)
        self.at("11.12s")
        self.play(Create(dropx), FadeIn(cl), run_time=0.5)
        dropy = DashedLine(tip, [oc[0], tip[1], 0], dash_length=0.07).set_stroke(DIM, 2)
        sl = X(r"\sin\theta", size=28, color=TEAL).next_to([oc[0], tip[1], 0], LEFT, buff=0.1)
        self.at("12.08s")
        self.play(Create(dropy), FadeIn(sl), run_time=0.5)

        # s3: the device: the square of a sum as a tiled square
        a, u = 1.45, 0.6
        s0 = np.array([XR - 0.75, 0.35, 0]) + np.array([-(a + u) / 2, (a + u) / 2, 0])   # top-left corner

        def tile(x, y, w, h, col):
            return Rectangle(width=w, height=h).set_stroke(PAPER, 2).set_fill(col, 0.3).move_to(s0 + np.array([x + w / 2, -(y + h / 2), 0]))
        big = Square(a + u).set_stroke(PAPER, 2.5).move_to(s0 + np.array([(a + u) / 2, -(a + u) / 2, 0]))
        tA = tile(0, 0, a, a, BLUE)
        tB = tile(a, 0, u, a, AMBER)
        tC = tile(0, a, a, u, AMBER)
        tD = tile(a, a, u, u, TEAL)
        labs = [X("a^2", size=34, color=INK).move_to(tA), X("au", size=28, color=INK).move_to(tB).rotate(PI / 2),
                X("au", size=28, color=INK).move_to(tC), X("u^2", size=28, color=INK).move_to(tD)]
        side = VGroup(X("a", size=28, color=DIM).next_to(tA, UP, buff=0.08), X("u", size=28, color=DIM).next_to(tB, UP, buff=0.08))
        one = note("one variable").next_to(big, DOWN, buff=0.2)
        self.at("14.08s")
        self.play(Write(tk.formula(2)), FadeOut(VGroup(axs, circ, rad, arc, thl, fe, dropx, dropy, cl, sl)), run_time=0.8)
        self.at("15.52s")
        self.play(Create(big), FadeIn(side), FadeIn(one), run_time=0.3)
        self.play(FadeIn(VGroup(tA, tB, tC, tD), lag_ratio=0.2), *[FadeIn(l) for l in labs], run_time=self.fit(0.45, "16.32s"))
        # the two au tiles slide together into one 2au strip, beside the square
        strip_c = big.get_right() + np.array([0.35 + a / 2 * 0 + u / 2, 0, 0])
        tB2 = Rectangle(width=u, height=a).set_stroke(PAPER, 2).set_fill(AMBER, 0.3).move_to(big.get_corner(UR) + np.array([0.3 + u / 2, -a / 2, 0]))
        tC2 = Rectangle(width=u, height=a).set_stroke(PAPER, 2).set_fill(AMBER, 0.3).move_to(tB2.get_center() + DOWN * a)
        twoau = X("2au", size=30, color=AMBER).next_to(VGroup(tB2, tC2), RIGHT, buff=0.12)
        self.at("16.32s")
        self.play(Transform(tB, tB2), FadeOut(labs[1]), Transform(tC, tC2, path_arc=PI / 2), FadeOut(labs[2]), run_time=0.6)
        self.play(FadeIn(twoau), run_time=0.3)

        # s4: Taylor
        self.at("17.60s")
        self.play(Write(tk.formula(3)), FadeOut(VGroup(big, tA, tB, tC, tD, labs[0], labs[3], side, one, twoau)), run_time=0.8)
        self.at("20.80s")
        self.play(Write(tk.inst(3)[0]), run_time=0.8)
        # a short interval from 0 to u, with theta_1 and theta_2 inside it
        i0 = np.array([XR - 1.4, 0.2, 0])
        L = 2.8
        iv = Line(i0, i0 + L * RIGHT).set_stroke(PAPER, 3)
        ends = VGroup(Line(i0 + 0.1 * DOWN, i0 + 0.1 * UP), Line(i0 + L * RIGHT + 0.1 * DOWN, i0 + L * RIGHT + 0.1 * UP)).set_stroke(PAPER, 3)
        el = VGroup(N("0", size=24, color=PAPER).next_to(i0, DOWN, buff=0.15), X("u", size=32, color=PAPER).next_to(i0 + L * RIGHT, DOWN, buff=0.12))
        d1 = Dot(i0 + 0.62 * L * RIGHT, radius=0.08, color=AMBER)
        d2 = Dot(i0 + 0.33 * L * RIGHT, radius=0.08, color=AMBER)
        dl = VGroup(X(r"\theta_1", size=32, color=AMBER).next_to(d1, UP, buff=0.12), X(r"\theta_2", size=32, color=AMBER).next_to(d2, UP, buff=0.1))
        self.at("23.32s")
        self.play(FadeIn(tk.inst(3)[1]), Create(iv), Create(ends), FadeIn(el), FadeIn(d1, scale=2), FadeIn(d2, scale=2), FadeIn(dl), run_time=0.6)

        # s5: into the corner
        newchip, anim = tk.to_chip()
        self.at("25.92s")
        self.play(anim, FadeOut(VGroup(iv, ends, el, d1, d2, dl)), run_time=0.6)
        self.finish()
