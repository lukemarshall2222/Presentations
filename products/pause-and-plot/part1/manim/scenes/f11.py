import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from fractions import Fraction as Fr
from f10 import question, flat, Uv, Vv, ticks

# slope of the side from V to U + V equals the slope of U (for example U = (3, 1), V = (1, 2))
assert Fr((Uv[1] + Vv[1]) - Vv[1], (Uv[0] + Vv[0]) - Vv[0]) == Fr(Uv[1], Uv[0]) == Fr(1, 3)


class F11(Base):
    """S5.2 W: same direction, never meeting. A rigid rung (V itself) rides along both lines; the gap never closes."""

    def construct(self):
        Q = question()
        self.add(*flat(Q))
        S = 0.8
        O = np.array([-4.9, -1.75, 0])
        P = lambda v: O + S * np.array([v[0], v[1], 0])
        U3, V3 = np.array([*Uv, 0]), np.array([*Vv, 0])
        pts = {"0": P(U3 * 0), "U": P(U3), "UV": P(U3 + V3), "V": P(V3)}
        sides = VGroup(*[Line(pts[a], pts[b]).set_stroke(SLATE, 3) for a, b in (("0", "U"), ("U", "UV"), ("UV", "V"), ("V", "0"))])
        dots = VGroup(*[dot(pts[k], color=INK if k == "0" else BLUE, r=0.08) for k in ("0", "U", "UV", "V")])
        labs = VGroup(X("0", size=32, color=INK).next_to(pts["0"], DL, buff=0.08),
                      X("U", size=32, color=BLUE).next_to(pts["U"], DR, buff=0.08),
                      X("U + V", size=32, color=BLUE).next_to(pts["UV"], UP, buff=0.12),
                      X("V", size=32, color=BLUE).next_to(pts["V"], UL, buff=0.08))
        fe = note("for example").move_to([-2.9, -2.45, 0])
        old = [Q["sides"], Q["t1"], Q["t2"], Q["dl"], Q["fe"], *Q["d"].values(), *Q["lab"].values()]
        dk, strip = self.open_work("0.00s", Q["box"],
                                   [Q[k] for k in ("dlt", "l1", "l2", "a1", "a2", "b1", "b2", "ta", "tb")],
                                   r"$0$, $U$, $V$ not on one line: show $0$, $U$, $U + V$, $V$ make a parallelogram.", "A", "picture",
                                   moves=[ReplacementTransform(VGroup(*old), VGroup(sides, dots, labs, fe))])
        s0U = Line(pts["0"], pts["U"]).set_stroke(BLUE, 6)
        sVU = Line(pts["V"], pts["UV"]).set_stroke(BLUE, 6)
        self.at("1.28s")
        self.play(Create(s0U), run_time=0.5)
        self.at("3.44s")
        self.play(Create(sVU), run_time=0.5)

        # s1: each side extends into its whole line
        L1 = Line(P(-0.7 * U3), P(2.3 * U3)).set_stroke(BLUE, 3)
        L2 = Line(P(V3 - 0.6 * U3), P(V3 + 1.9 * U3)).set_stroke(BLUE, 3)
        t1 = X("cU", size=32, color=BLUE).next_to(L1.get_end(), DOWN, buff=0.12)
        t2 = X("V + dU", size=32, color=BLUE).move_to(P(V3 + 1.45 * U3) + 0.42 * DOWN)
        t1[0][0].set_color(AMBER); t2[0][3].set_color(AMBER)
        self.at("8.08s")
        self.play(ReplacementTransform(s0U, L1), FadeIn(t1), run_time=0.7)
        self.at("12.48s")
        self.play(ReplacementTransform(sVU, L2), FadeIn(t2), run_time=0.7)
        ud = normalize(U3)
        heads = VGroup(*[Triangle().scale(0.11).set_stroke(width=0).set_fill(BLUE, 1).rotate(-PI / 2 + math.atan2(ud[1], ud[0]))
                         .move_to(m) for m in (P(1.85 * U3), P(V3 + 1.45 * U3))])
        self.at("14.56s")
        self.play(FadeIn(heads, scale=1.6), run_time=0.4)

        # s2: the rung, V itself, rides along the pair: its length and direction never change
        rung = Line(P(0.4 * U3), P(0.4 * U3 + V3)).set_stroke(TEAL, 6)
        ends = VGroup(Dot(rung.get_start(), radius=0.06, color=TEAL), Dot(rung.get_end(), radius=0.06, color=TEAL))

        def ride(m, a, base, step, c0, c1):
            c = c0 + (c1 - c0) * there_and_back(a)
            m[0].put_start_and_end_on(P(c * base), P(c * base + step))
            m[1][0].move_to(P(c * base)); m[1][1].move_to(P(c * base + step))
        rg = VGroup(rung, ends)
        self.at("16.08s")
        self.play(FadeIn(rg), run_time=0.2)
        self.play(UpdateFromAlphaFunc(rg, lambda m, a: ride(m, a, U3, V3, 0.4, 1.8)), run_time=1.0, rate_func=linear)
        RX = 0.95
        f1 = X("cU = V + dU", r"\;\Rightarrow\;", "V = (c - d)\\,U", size=36, color=INK).move_to([RX, 1.55, 0], aligned_edge=LEFT)
        self.at("18.24s")
        self.play(Write(f1), run_time=0.6)
        ghost = Arrow(pts["0"], pts["V"], buff=0, color=RED, stroke_width=5, tip_length=0.18).set_opacity(0.8)
        nV = np.linalg.norm(V3) * S
        g_on = Arrow(pts["0"], pts["0"] + nV * ud, buff=0, color=RED, stroke_width=5, tip_length=0.18).set_opacity(0.8)
        self.at("18.96s")
        self.add(ghost)
        self.play(Transform(ghost, g_on), run_time=0.8)
        x = cross(s=0.3).move_to(g_on.get_center() + 0.35 * DOWN + 0.1 * RIGHT)
        self.at("20.40s")
        self.play(Create(x), run_time=0.3)
        self.play(FadeOut(x), Transform(ghost, Arrow(pts["0"], pts["V"], buff=0, color=RED, stroke_width=5, tip_length=0.18)
                                        .set_opacity(0)), run_time=self.fit(0.6, "21.76s"))
        self.remove(ghost)
        ans = answer(T("(a) parallel", size=26, color=INK)).move_to([RX, 0.55, 0], aligned_edge=LEFT)
        self.at("21.76s")
        self.play(FadeIn(ans, scale=0.95), run_time=0.5)

        # s3: swap the roles: the rung, now U, rides along the other pair
        L3 = DashedLine(P(-0.5 * V3), P(1.6 * V3), dash_length=0.1).set_stroke(SLATE, 2.5)
        L4 = DashedLine(P(U3 - 0.5 * V3), P(U3 + 1.6 * V3), dash_length=0.1).set_stroke(SLATE, 2.5)
        rung2 = DashedLine(P(0.2 * V3), P(0.2 * V3 + U3), dash_length=0.1).set_stroke(SLATE, 5)
        ends2 = VGroup(Dot(rung2.get_start(), radius=0.06, color=SLATE), Dot(rung2.get_end(), radius=0.06, color=SLATE))
        rg2 = VGroup(rung2, ends2)
        ans2 = answer(VGroup(T("(a) parallel", size=26, color=INK), T("(b) parallel", size=26, color=INK),
                             T("both pairs of opposite sides", size=22, color=INK))
                      .arrange(DOWN, aligned_edge=LEFT, buff=0.12)).move_to([RX, 0.35, 0], aligned_edge=LEFT)

        def ride2(m, a):
            t = 0.2 + 1.0 * there_and_back(a)
            m[0].put_start_and_end_on(P(t * V3), P(t * V3 + U3))
            m[1][0].move_to(P(t * V3)); m[1][1].move_to(P(t * V3 + U3))
        self.at("22.96s")
        self.play(FadeOut(rg), Create(L3), Create(L4), FadeIn(rg2), run_time=0.4)
        self.play(UpdateFromAlphaFunc(rg2, ride2), run_time=1.0, rate_func=linear)
        self.play(ReplacementTransform(ans, ans2), run_time=0.5)

        # s4: slopes: a rise-over-run triangle on U, lifted onto the side from V to U + V
        run = DashedLine(pts["0"], P(np.array([3, 0, 0])), dash_length=0.07).set_stroke(AMBER, 3)
        rise_ = DashedLine(P(np.array([3, 0, 0])), pts["U"], dash_length=0.07).set_stroke(AMBER, 3)
        lr = X("u_1", size=28, color=AMBER).next_to(run, DOWN, buff=0.08)
        lu = X("u_2", size=28, color=AMBER).next_to(rise_, RIGHT, buff=0.08)
        tri = VGroup(run, rise_, lr, lu)
        self.at("26.68s")
        self.play(Create(run), Create(rise_), FadeIn(lr), FadeIn(lu), run_time=0.7)
        sf = X(r"\frac{(u_2 + v_2) - v_2}{(u_1 + v_1) - v_1}", "=", r"\frac{u_2}{u_1}", size=36, color=INK)
        sf.move_to([RX, -1.6, 0], aligned_edge=LEFT)
        sl = T("slope of the side from V to U + V", size=20, color=DIM).next_to(sf, UP, buff=0.12).align_to(sf, LEFT)
        self.at("30.20s")
        self.play(TransformFromCopy(VGroup(run, rise_), VGroup(run.copy().shift(S * V3), rise_.copy().shift(S * V3))),
                  FadeIn(sf), FadeIn(sl), run_time=0.8)
        bn = banner("Opposite sides are copies of the same vector, so they're parallel.")
        self.at("s5")
        self.play(rise(bn), run_time=0.6)
        self.finish()
