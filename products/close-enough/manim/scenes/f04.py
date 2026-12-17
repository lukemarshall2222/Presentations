import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

# the composite: f(G(x, y, z)) = x^2 (y^2 + z^2)
_x, _y, _z = 1.5, -2.0, 0.5
assert abs((_x ** 2) * (_y ** 2 + _z ** 2) - (lambda u, v: u * v)(_x ** 2, _y ** 2 + _z ** 2)) < 1e-12


class F04(Base):
    """S1.2 One machine is m machines: the Machine splits along its seams; chained machines."""

    def construct(self):
        M = Machine(n_in=1, n_out=3, label="F", w=2.4, h=2.4)
        M.move_to([-1.2, 0.75, 0])
        self.add(M)
        Xin = X("X", color=BLUE, size=42).move_to(M.slot_pt(0) + 1.4 * LEFT)
        self.at("1.60s")
        self.play(FadeIn(Xin, shift=0.3 * RIGHT), run_time=0.4)
        outs = VGroup(*[X(f"y_{i + 1}", color=AMBER, size=36).move_to(M.spout_pt(i) + 0.45 * RIGHT) for i in range(3)])
        self.at("2.88s")
        self.play(LaggedStart(*[FadeIn(o, shift=0.3 * RIGHT) for o in outs], lag_ratio=0.2), run_time=0.6)

        # s1: split along the seams
        seams = M.seams()
        self.at("s1")
        self.play(Create(seams), run_time=0.6)
        sl = M.split()
        self.remove(M.body, M.spouts, M.slots, M.label)
        self.add(sl)
        self.remove(seams)
        dy = [0.55, 0, -0.55]
        self.at("5.08s")
        self.play(*[s.animate.shift(dy[i] * UP) for i, s in enumerate(sl)],
                  *[o.animate.shift(dy[i] * UP) for i, o in enumerate(outs)], run_time=0.7)
        labs = VGroup(*[X(f"f_{i + 1}", color=LILAC, size=40).move_to(s[0]) for i, s in enumerate(sl)])
        self.at("6.08s")
        self.play(LaggedStart(*[FadeIn(l) for l in labs], lag_ratio=0.2), run_time=0.6)
        xs = VGroup(*[X("X", color=BLUE, size=32).move_to(s[1].get_center() + 0.45 * LEFT) for s in sl])
        self.at("7.60s")
        self.play(LaggedStart(*[TransformFromCopy(Xin, x) for x in xs], lag_ratio=0.2), Xin.animate.set_opacity(0.35),
                  run_time=0.8)
        comp = X(r"F(X) = (f_1(X),\ f_2(X),\ f_3(X))", color=INK, size=42).move_to([-1.2, -1.75, 0])
        tag = note("component functions", size=24, color=LILAC).next_to(comp, DOWN, buff=0.15)
        self.at("10.08s")
        self.play(Write(comp), FadeIn(tag), run_time=1.0)
        self.at("13.68s")
        faint = M.seams(opacity=0.35)
        self.play(*[s.animate.shift(-dy[i] * UP) for i, s in enumerate(sl)],
                  *[o.animate.shift(-dy[i] * UP) for i, o in enumerate(outs)],
                  *[l.animate.shift(-dy[i] * UP) for i, l in enumerate(labs)],
                  *[x.animate.shift(-dy[i] * UP).set_opacity(0) for i, x in enumerate(xs)],
                  Xin.animate.set_opacity(1), run_time=0.6)
        whole = M.body.copy()
        self.play(FadeIn(whole), FadeIn(faint), FadeOut(VGroup(*[s[0] for s in sl])), run_time=self.fit(0.3, "s2"))
        Fgrp = VGroup(whole, faint, sl, labs, outs, Xin, comp, tag)

        # s2: constants
        self.at("s2")
        self.play(Fgrp.animate.scale(0.55).move_to([-4.3, 1.55, 0]), run_time=0.8)
        f7 = Machine(n_in=2, n_out=1, label="f", w=1.4, h=1.3, label_size=40).move_to([0.6, 1.6, 0])
        seven = X("7", color=AMBER, size=26).move_to(f7.spouts[0])
        self.at("16.16s")
        self.play(FadeIn(f7), FadeIn(seven), run_time=0.5)
        ins = [X("(1, 2)", color=BLUE, size=28), X("(5, 0)", color=BLUE, size=28)]
        ex = note("for example", size=20).move_to([0.6, 2.75, 0])
        o7 = [X("7", color=AMBER, size=38) for _ in range(2)]
        for i, (a, b) in enumerate(zip(ins, o7)):
            a.move_to(f7.slot_pt(i) + 0.75 * LEFT)
            b.move_to(f7.spout_pt(0) + (0.45 + 0.45 * i) * RIGHT + 0.0 * UP)
        self.at("18.00s")
        self.play(FadeIn(ins[0], shift=0.2 * RIGHT), FadeIn(ins[1], shift=0.2 * RIGHT), FadeIn(ex), run_time=0.4)
        self.play(FadeIn(o7[0], shift=0.2 * RIGHT), FadeIn(o7[1], shift=0.2 * RIGHT), run_time=self.fit(0.5, "19.36s"))
        f7l = X("f(x, y) = 7", color=INK, size=34).next_to(f7, DOWN, buff=0.2)
        G = Machine(n_in=2, n_out=3, label="G", w=1.4, h=1.5, label_size=40).move_to([4.4, 1.6, 0])
        vals = [X(v, color=AMBER, size=36).move_to(G.spout_pt(i) + 0.42 * RIGHT) for i, v in enumerate("832")]
        self.at("19.36s")
        self.play(FadeIn(G), FadeIn(f7l), FadeIn(vals[0], shift=0.2 * RIGHT), run_time=0.5)
        self.at("20.00s")
        self.play(FadeIn(vals[1], shift=0.2 * RIGHT), run_time=0.4)
        Gl = X("G(x, y) = (8, 3, 2)", color=INK, size=34).next_to(G, DOWN, buff=0.2)
        self.at("20.72s")
        self.play(FadeIn(vals[2], shift=0.2 * RIGHT), FadeIn(Gl), run_time=0.5)

        # s3: chained machines (recalled in S6.1)
        y0 = -1.35
        G2 = Machine(n_in=3, n_out=2, label="G", w=1.7, h=1.7).move_to([-3.4, y0, 0])
        f2 = Machine(n_in=2, n_out=1, label="f", w=1.7, h=1.7).move_to([0.7, y0, 0])
        pipes = VGroup(*[
            VMobject().set_points_smoothly([G2.spout_pt(i), (G2.spout_pt(i) + f2.slot_pt(i)) / 2 + 0.0 * UP, f2.slot_pt(i)])
            for i in range(2)]).set_stroke(SLATE, 5, opacity=0.6)
        xyz = VGroup(*[X(v, color=BLUE, size=30).next_to(G2.slots[i], LEFT, buff=0.12) for i, v in enumerate("xyz")])
        self.at("22.48s")
        self.play(FadeIn(G2), FadeIn(f2), Create(pipes), FadeIn(xyz), run_time=0.8)
        g1 = X("x^2", color=AMBER, size=32).next_to(G2.spouts[0], UP + RIGHT, buff=0.05)
        g2 = X("y^2 + z^2", color=AMBER, size=32).next_to(G2.spouts[1], DOWN + RIGHT, buff=0.05)
        self.at("23.84s")
        self.play(Indicate(G2.spouts, color=AMBER), run_time=0.6)
        self.at("25.12s")
        self.play(FadeIn(g1, shift=0.15 * RIGHT), run_time=0.4)
        self.at("26.00s")
        self.play(FadeIn(g2, shift=0.15 * RIGHT), run_time=0.4)
        self.at("27.72s")
        k1, k2 = g1.copy(), g2.copy()
        self.add(k1, k2)
        self.play(MoveAlongPath(g1, pipes[0].copy().shift(g1.get_center() - G2.spout_pt(0))),
                  MoveAlongPath(g2, pipes[1].copy().shift(g2.get_center() - G2.spout_pt(1))), run_time=0.9)
        uv = X("uv", color=LILAC, size=40).move_to(f2.body)
        u_ = X("u", color=AMBER, size=28).next_to(f2.slots[0], RIGHT, buff=0.1)
        v_ = X("v", color=AMBER, size=28).next_to(f2.slots[1], RIGHT, buff=0.1)
        self.at("28.72s")
        self.play(ReplacementTransform(f2.label, uv), ReplacementTransform(g1, u_), ReplacementTransform(g2, v_), run_time=0.6)
        res = X("x^2(y^2 + z^2)", color=AMBER, size=40).next_to(f2.spouts[0], RIGHT, buff=0.25)
        self.at("30.80s")
        self.play(FadeIn(res, shift=0.3 * RIGHT), run_time=0.6)
        br = Brace(VGroup(G2, f2), DOWN, buff=0.12, color=LILAC)
        brl = X(r"f \circ G", color=LILAC, size=40).next_to(br, DOWN, buff=0.08)
        self.at("35.68s")
        self.play(GrowFromCenter(br), FadeIn(brl), run_time=0.5)
        ctag = note("composite", size=24, color=LILAC).next_to(brl, RIGHT, buff=0.3)
        self.at("37.12s")
        self.play(FadeIn(ctag), run_time=0.4)
        self.finish()
