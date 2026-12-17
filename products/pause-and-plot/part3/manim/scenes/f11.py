import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F11(Base):
    """S5.2 W: rename, then use the definition twice. Name tags hung on the shuffled variables, then lifted off."""

    def construct(self):
        self.add(strip("Show: ", "$s(pq) = s(p)\\,s(q)$", "  (e.g. ", "$p = 132,\\ q = 213,\\ pq = 312$", ")"))
        tk = tk_det().mini()
        self.add(tk)
        x0 = -6.4
        S = 36

        def line(tex, y, reason=None):
            m = X(*tex, size=S, color=INK) if isinstance(tex, (list, tuple)) else X(tex, size=S, color=INK)
            m.move_to([x0 + m.width / 2, y, 0])
            r = None
            if reason:
                r = T(reason, size=24, color=DIM).move_to([0.8, y, 0], aligned_edge=LEFT)
            return m, r

        l1, r1 = line([r"\prod\nolimits_{i<j}(x_{p_{q_i}} - x_{p_{q_j}})", "=", r"s(pq)", r"\prod\nolimits_{i<j}(x_i - x_j)"], 1.7, "definition of s(pq)")
        self.at("0.56s")
        self.play(Write(l1), FadeIn(r1), tk.glow(TK_DET["sig"]), run_time=1.0)
        ul = Underline(l1[3], color=AMBER, buff=0.05)
        self.at("5.60s")
        self.play(Create(ul), run_time=0.5)
        # s1: name tags
        xs = VGroup(*[X(t, size=36, color=PAPER) for t in (r"x_{p_1}", r"x_{p_2}", r"\cdots", r"x_{p_n}")]).arrange(RIGHT, buff=0.42)
        xs.move_to([5.15, -0.45, 0])
        self.at("7.36s")
        self.play(FadeIn(xs), run_time=0.5)
        tags = VGroup()
        for k, m in zip(("y_1", "y_2", None, "y_n"), xs):
            if k is None:
                tags.add(VGroup())
                continue
            t = X(k, size=32, color=INK)
            b = RoundedRectangle(corner_radius=0.08, width=t.width + 0.24, height=t.height + 0.2).set_stroke(SLATE, 1.5).set_fill(GRID, 1)
            t.move_to(b)
            tags.add(VGroup(b, t).next_to(m, UP, buff=0.12))
        self.at("8.56s")
        self.play(LaggedStart(*[FadeIn(t, shift=0.3 * DOWN) for t in tags if len(t)], lag_ratio=0.25), run_time=0.9)
        pin = X(r"y_k = x_{p_k}", size=38, color=AMBER).move_to([5.15, 0.45, 0])
        self.at("9.60s")
        self.play(FadeIn(pin, scale=0.8), run_time=0.5)
        # line 2
        eq2 = X("=", size=S, color=INK)
        src = l1[0].copy()
        eq2.move_to([x0 + 0.9, 0.95, 0])
        self.at("12.32s")
        self.play(FadeIn(eq2), src.animate.next_to(eq2, RIGHT, buff=0.15), run_time=0.7)
        l2 = X(r"\prod\nolimits_{i<j}(y_{q_i} - y_{q_j})", size=S, color=INK).next_to(eq2, RIGHT, buff=0.15)
        r2 = T("for q, in the y's", size=24, color=DIM).move_to([0.8, 0.95, 0], aligned_edge=LEFT)
        self.at("14.80s")
        self.play(ReplacementTransform(src, l2), FadeIn(r2), run_time=0.8)
        # s2
        nb = T("true for any numbers", size=24, color=DIM).next_to(xs, DOWN, buff=0.3)
        self.at("19.20s")
        self.play(FadeIn(nb), run_time=0.5)
        l3 = X("=", r"s(q)", r"\prod\nolimits_{i<j}(y_i - y_j)", size=S, color=INK)
        l3.move_to(eq2.get_center() + 0.75 * DOWN - l3[0].get_center() + l3.get_center())
        r3 = T("definition of s(q)", size=24, color=DIM).move_to([0.8, l3.get_center()[1], 0], aligned_edge=LEFT)
        self.at("21.64s")
        self.play(Write(l3), FadeIn(r3), run_time=0.9)
        # s3: tags lift off
        l4 = X("=", r"s(q)", r"\prod\nolimits_{i<j}(x_{p_i} - x_{p_j})", size=S, color=INK)
        l4.shift(l3[0].get_center() + 0.75 * DOWN - l4[0].get_center())
        self.at("26.64s")
        self.play(*[t.animate.shift(1.6 * UP + 0.6 * RIGHT).set_opacity(0) for t in tags if len(t)], FadeOut(nb), Write(l4),
                  run_time=0.9)
        l5 = X("=", r"s(q)\,s(p)", r"\prod\nolimits_{i<j}(x_i - x_j)", size=S, color=INK)
        l5.shift(l4[0].get_center() + 0.75 * DOWN - l5[0].get_center())
        r5 = T("definition of s(p)", size=24, color=DIM).move_to([0.8, l5.get_center()[1], 0], aligned_edge=LEFT)
        self.at("29.52s")
        self.play(Write(l5), FadeIn(r5), run_time=0.9)
        # s5
        ans = X(r"s(pq) = s(p)\,s(q)", size=42, color=INK).move_to([-4.6, -2.15, 0])
        self.at("33.44s")
        self.play(FadeIn(ans), Create(answer(ans)), run_time=0.7)
        chk = X(r"s(312) = +1 = (-1)(-1) = s(132)\,s(213)", size=32, color=DIM).next_to(ans, RIGHT, buff=0.55)
        self.at("35.32s")
        self.play(FadeIn(chk), run_time=0.6)
        bn = banner("Rename the variables, and the definition does the work twice.")
        self.at("37.44s")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
