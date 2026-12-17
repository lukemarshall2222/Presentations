import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import f33

C2, C3, C100 = 1 / math.sqrt(2), 1 / math.sqrt(3), 1 / math.sqrt(100)
assert f"{C2:.3f}" == "0.707" and f"{C3:.3f}" == "0.577" and abs(C100 - 0.1) < 1e-12
assert abs(100 * 0.1 ** 2 - 1) < 1e-12
X0 = -6.3
SZ = 36


class F34(Base):
    """S18.2 W: the far corner, then the dimension. The corner drawn while it can be, then a list that outgrows the screen."""

    def construct(self):
        L = f33.layout()
        tk, q = L["tk"], L["q"]
        rest = VGroup(L["d"], L["pic"], L["parts"])
        self.add(tk, q, rest)
        st = strip(mixed("Cube in ", r"$\mathbb{R}^n$", ", edge ", "$c$", ": (a) farthest point ", "$P$",
                         "  (b) ", r"$\|P\| = 1,\ c = ?$", "  (c) ", "$c$", " as ", "$n$", " grows",
                         size=22, color=PAPER))
        l1 = X(r"\|X\|^2", "=", "x_1^2", "+", "x_2^2", r"+ \cdots +", "x_n^2", size=SZ, color=INK)
        l1.move_to([X0, 1.85, 0], aligned_edge=LEFT)
        self.at("0.24s")
        self.play(to_strip(q, st), FadeOut(rest), tk.glow(0), run_time=0.8)
        self.play(Write(l1), run_time=0.8)
        terms = [2, 4, 6]
        cells = VGroup(*[SurroundingRectangle(l1[i], buff=0.1, corner_radius=0.08).set_stroke(SLATE, 1.8)
                         for i in terms])
        self.at("2.00s")
        self.play(LaggedStart(*[Create(c) for c in cells], lag_ratio=0.2), run_time=0.6)

        # s1: sliders, knobs to c
        sliders, knobs = VGroup(), []
        SL = 0.48
        for j, c in enumerate(cells):
            a = c.get_bottom() + 0.28 * DOWN + SL / 2 * LEFT
            b = a + SL * RIGHT
            ln = Line(a, b).set_stroke(DIM, 2.5)
            k = Dot(a, radius=0.07, color=AMBER)
            g = VGroup(ln, k)
            if j == 0:
                g.add(N("0", size=18, color=DIM).next_to(a, LEFT, buff=0.14),
                      X("c", size=26, color=AMBER).next_to(b, RIGHT, buff=0.15))
            sliders.add(g)
            knobs.append(k)
        self.at("3.04s")
        self.play(FadeIn(sliders), run_time=0.4)
        cs = [X("c^2", size=SZ, color=AMBER).move_to(l1[i]) for i in terms]
        self.at("3.68s")
        self.play(*[k.animate.shift(SL * RIGHT) for k in knobs], run_time=0.6)
        self.play(*[ReplacementTransform(l1[i], m) for i, m in zip(terms, cs)], run_time=0.4)
        p = X("P = (c, c, \\dots, c)", size=SZ, color=INK).move_to([X0 + 0.55, 0.55, 0], aligned_edge=LEFT)
        bp = answer_box(p, "(a)")
        self.at("5.60s")
        self.play(FadeIn(p), Create(bp[0]), FadeIn(bp[1]), run_time=0.7)
        nm = X(r"\|P\|^2 = nc^2,", r"\quad \|P\| = c\sqrt n", size=SZ, color=INK).move_to([X0, -0.2, 0], aligned_edge=LEFT)
        self.at("9.04s")
        self.play(Write(nm), run_time=0.8)

        # s2
        cl = X(r"c\sqrt n = 1", size=SZ, color=INK).move_to([X0, -0.95, 0], aligned_edge=LEFT)
        ca = X(r"c = 1/\sqrt n", size=SZ, color=INK).next_to(cl, RIGHT, buff=1.0)
        arrow = X(r"\Rightarrow", size=SZ, color=DIM).move_to((cl.get_right() + ca.get_left()) / 2)
        bc = answer_box(ca, "(b)")
        bc[1].next_to(bc[0], RIGHT, buff=0.14)
        self.at("10.88s")
        self.play(Write(cl), run_time=0.6)
        self.at("12.64s")
        self.play(FadeIn(arrow), FadeIn(ca), Create(bc[0]), FadeIn(bc[1]), run_time=0.7)

        # s3: n = 2, the circle and the square
        R2 = 0.8
        o2 = np.array([1.35, 1.25, 0])
        circ = Circle(radius=R2).set_stroke(DIM, 2).move_to(o2)
        sq = Square(R2 * C2).set_stroke(SLATE, 2.5).set_fill(SLATE, 0.2).move_to(o2 + R2 * C2 / 2 * (UP + RIGHT))
        cor2 = Dot(o2 + R2 * C2 * (UP + RIGHT), radius=0.06, color=AMBER)
        g2 = VGroup(circ, sq, cor2)
        lab2 = X(r"n = 2:\ c = 1/\sqrt2 \approx 0.707", size=26, color=INK).move_to([o2[0] + 0.05, -0.12, 0])
        self.at("14.24s")
        self.play(Create(circ), FadeIn(sq), FadeIn(cor2), run_time=0.7)
        self.at("16.00s")
        self.play(FadeIn(lab2), run_time=0.4)

        # n = 3: a fixed oblique sketch inside the sphere's first octant
        R3 = 1.1
        o3 = np.array([4.05, 0.62, 0])
        zdir = np.array([-0.5, -0.35, 0])

        def P3(x, y, z):
            return o3 + R3 * (x * RIGHT + y * UP + z * zdir)
        arcs = VGroup(
            ParametricFunction(lambda t: P3(math.cos(t), math.sin(t), 0), t_range=[0, PI / 2]),
            ParametricFunction(lambda t: P3(math.cos(t), 0, math.sin(t)), t_range=[0, PI / 2]),
            ParametricFunction(lambda t: P3(0, math.cos(t), math.sin(t)), t_range=[0, PI / 2]),
        ).set_stroke(DIM, 2)
        axes3 = VGroup(*[DashedLine(P3(0, 0, 0), P3(*v), dash_length=0.06).set_stroke(HAIR, 1.5)
                         for v in ((1.1, 0, 0), (0, 1.1, 0), (0, 0, 1.1))])
        c = C3
        V = {(i, j, k): P3(i * c, j * c, k * c) for i in (0, 1) for j in (0, 1) for k in (0, 1)}
        edges = VGroup()
        for a in V:
            for b in V:
                if a < b and sum(x != y for x, y in zip(a, b)) == 1:
                    hidden = (0, 0, 0) in (a, b)
                    e = (DashedLine(V[a], V[b], dash_length=0.05) if hidden else Line(V[a], V[b]))
                    edges.add(e.set_stroke(SLATE, 2.5))
        front = Polygon(V[(0, 0, 1)], V[(1, 0, 1)], V[(1, 1, 1)], V[(0, 1, 1)]).set_stroke(width=0).set_fill(SLATE, 0.18)
        cor3 = Dot(V[(1, 1, 1)], radius=0.06, color=AMBER)
        g3 = VGroup(axes3, arcs, front, edges, cor3)
        lab3 = X(r"n = 3:\ c = 1/\sqrt3 \approx 0.577", size=26, color=INK)
        lab3.move_to([5.0, -0.12, 0])
        self.at("17.04s")
        self.play(FadeIn(axes3), Create(arcs), FadeIn(front), Create(edges), FadeIn(cor3), run_time=0.9)
        self.at("18.28s")
        self.play(FadeIn(lab3), run_time=0.4)

        # n = 100: the list outgrows the screen
        cw, ch, gp = 0.5, 0.32, 0.05
        cells100 = VGroup(*[VGroup(RoundedRectangle(corner_radius=0.05, width=cw, height=ch).set_stroke(TEAL, 1.2)
                                   .set_fill(GRID, 1), N("0.1", size=16, color=PAPER)) for _ in range(100)])
        for cc in cells100:
            cc[1].move_to(cc[0])
        grid = cells100.copy().arrange_in_grid(rows=4, cols=25, buff=gp)
        lst = VGroup()
        head = X("P =", size=30, color=TEAL)
        start = np.array([-0.1, -0.85, 0])
        head.move_to(start, aligned_edge=LEFT)
        row1 = cells100[:10].arrange(RIGHT, buff=gp).next_to(head, RIGHT, buff=0.15)
        self.at("19.28s")
        self.play(FadeIn(head), LaggedStart(*[FadeIn(cc, shift=0.1 * RIGHT) for cc in row1], lag_ratio=0.12),
                  run_time=1.2)
        # wrap into four rows of 25 and scale down so all 100 fit
        target = grid.copy().scale_to_fit_width(6.3 - head.get_right()[0] - 0.15)
        target.next_to(head, RIGHT, buff=0.15).align_to(head, UP).shift(0.12 * UP)
        for cc, tgt in zip(cells100[:10], target[:10]):
            cc.generate_target()
            cc.target.replace(tgt)
        self.play(*[MoveToTarget(cc) for cc in cells100[:10]], run_time=0.6)
        for cc, tgt in zip(cells100[10:], target[10:]):
            cc.replace(tgt)
        self.play(LaggedStart(*[FadeIn(cc) for cc in cells100[10:]], lag_ratio=0.015), run_time=self.fit(1.0, "21.84s"))
        lst = VGroup(head, cells100)
        sumline = X(r"100 \times 0.1^2 = 1", size=30, color=INK).next_to(cells100, DOWN, buff=0.18).align_to(head, LEFT)
        self.at("21.84s")
        self.play(FadeIn(sumline), run_time=0.5)

        # the table, n against c (in place of the slider working)
        tab = VGroup(
            VGroup(X("n", size=30, color=DIM), N("2", size=24), N("3", size=24), N("100", size=24)),
            VGroup(X("c", size=30, color=DIM), N("0.707", size=24), N("0.577", size=24), N("0.1", size=24)))
        for r, y in zip(tab, (1.95, 1.4)):
            for k, m in enumerate(r):
                m.move_to([X0 + 0.25 + 1.25 * k, y, 0])
        hl = Line([X0, 1.67, 0], [X0 + 4.4, 1.67, 0]).set_stroke(HAIR, 1.5)
        vl = Line([X0 + 0.7, 2.2, 0], [X0 + 0.7, 1.15, 0]).set_stroke(HAIR, 1.5)
        c0 = X(r"c \to 0", size=SZ, color=INK).move_to([X0 + 5.5, 1.67, 0])
        b0 = answer_box(c0, "(c)")
        b0[1].next_to(b0[0], RIGHT, buff=0.14)
        self.at("24.48s")
        self.play(FadeOut(VGroup(l1, cells, sliders, *cs)), FadeIn(VGroup(tab, hl, vl)), run_time=0.6)
        self.play(FadeIn(c0), Create(b0[0]), FadeIn(b0[1]), run_time=0.5)

        # s4: draw the first two, then only the list
        self.at("26.24s")
        self.play(circ.animate.set_stroke(TEAL, 3), sq.animate.set_stroke(TEAL), edges.animate.set_stroke(TEAL),
                  arcs.animate.set_stroke(TEAL, 2.5), lab2.animate.set_color(TEAL), lab3.animate.set_color(TEAL), run_time=0.6)
        drawn = VGroup(g2, lab2, g3, lab3)
        self.at("27.60s")
        self.play(drawn.animate.fade(0.7), run_time=0.35)
        self.play(drawn.animate.shift(7.5 * RIGHT), run_time=0.7)
        self.remove(drawn)
        only = mixed("n = 100", ": only the numbers", size=24, color=TEAL).next_to(cells100, UP, buff=0.2).align_to(head, LEFT)
        self.at("28.96s")
        self.play(FadeIn(only, shift=0.1 * DOWN), run_time=0.5)
        self.at("s5")
        self.play(rise(banner("In high dimensions, a cube that fits in the unit ball is tiny, because its far corner is √n edges away.")))
        self.finish()
