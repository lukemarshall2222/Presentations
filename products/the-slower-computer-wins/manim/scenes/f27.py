"""F27 · A factor of n against a factor of lg n (S7.1). Device: two tape measures pulled out side by side."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

X0 = -5.05          # where the tapes leave their housings
UNIT = 9.0 / 1000   # screen units per item: 1,000 fills the frame


def tape(length, y, tick_every=100, color=TEAL):
    """A teal tape from X0, `length` screen units long, with dark ticks every `tick_every` items."""
    L = max(length, 0.02)
    r = Rectangle(width=L, height=0.34).set_stroke(color, 1.6).set_fill(color, 0.75)
    r.move_to([X0 + L / 2, y, 0])
    ticks = VGroup()
    step = tick_every * UNIT
    k = 1
    while k * step < L - 1e-6:
        h = 0.2 if k % 5 else 0.3
        ticks.add(Line([X0 + k * step, y + 0.17, 0], [X0 + k * step, y + 0.17 - h, 0]).set_stroke(BG, 2))
        k += 1
    end = Rectangle(width=0.07, height=0.46).set_stroke(width=0).set_fill(color, 1).move_to([X0 + L + 0.03, y, 0])
    return VGroup(r, ticks, end)


class F27(Base):
    def construct(self):
        ca = method_card("insertion sort", w=3.3, size=28).move_to([-3.4, 2.4, 0])
        cb = method_card("merge sort", w=3.3, size=28).move_to([3.4, 2.4, 0])
        self.at("w:algorithms")
        self.play(FadeIn(ca, shift=0.3 * DOWN), FadeIn(cb, shift=0.3 * DOWN), run_time=0.7)

        # ---- s1 · c1 n^2
        f1 = X("c_1", "n^2", size=60).move_to([-3.4, 1.25, 0])
        self.at("w:roughly")
        self.play(Write(f1), run_time=0.9)
        self.at("w:constant")
        cap1 = T("doesn't depend on n", size=24, color=TEAL).move_to([-3.4, 0.4, 0])
        self.play(f1[0].animate.set_color(TEAL), FadeIn(cap1, shift=0.1 * DOWN), run_time=0.6)

        # ---- s2 · c2 n lg n, what lg means, c1 < c2
        f2 = X("c_2", r"\,n \lg n", size=60).move_to([3.4, 1.25, 0])
        self.at("w:roughly")
        self.play(Write(f2), run_time=0.9)
        self.at("w:base")
        cap2 = VGroup(X(r"\lg n = \log_2 n", color=DIM, size=36),
                      T("how many times you can halve n", size=24, color=DIM)).arrange(DOWN, buff=0.14).move_to([3.4, 0.2, 0])
        self.play(FadeIn(cap2), run_time=0.6)
        self.at("w:smaller")
        lt = X("c_1", "<", "c_2", size=52).move_to([0, 1.25, 0])
        lt[0].set_color(TEAL)
        lt[2].set_color(TEAL)
        self.play(FadeIn(lt, scale=0.8), f2[0].animate.set_color(TEAL), run_time=0.6)

        # ---- s3 · written as c n n against c n lg n
        self.at("w:write")
        self.play(FadeOut(cap1), FadeOut(cap2), run_time=0.5)
        f1b = X("c_1", r"\cdot", "n", r"\cdot", "n", size=60).move_to(f1)
        f1b[0].set_color(TEAL)
        self.at("w:c")
        self.play(TransformMatchingTex(f1, f1b), run_time=0.9)
        f2b = X("c_2", r"\cdot", "n", r"\cdot", r"\lg n", size=60).move_to(f2)
        f2b[0].set_color(TEAL)
        self.at("w:c")
        self.play(TransformMatchingTex(f2, f2b), run_time=0.9)
        self.at("w:factor")
        b1, b2 = boxed(f1b[4], buff=0.12), boxed(f2b[4], buff=0.12)
        self.play(f1b[:4].animate.set_opacity(0.3), f2b[:4].animate.set_opacity(0.3), lt.animate.set_opacity(0.3),
                  f1b[4].animate.set_color(TEAL), f2b[4].animate.set_color(TEAL), Create(b1), Create(b2), run_time=0.8)

        # ---- s4 · the two tapes
        y1, y2 = -0.85, -2.2
        def housing(y, tex):
            box = RoundedRectangle(corner_radius=0.12, width=1.1, height=0.9).set_stroke(TEAL, 2.6).set_fill(GRID, 1)
            box.move_to([X0 - 0.55, y, 0])
            return box, X(tex, color=TEAL, size=40).move_to(box)
        h1, l1 = housing(y1, "n")
        h2, l2 = housing(y2, r"\lg n")
        t1 = tape(1000 * UNIT, y1)
        t2 = tape(10 * UNIT, y2)
        r1 = N("1,000", size=26, color=TEAL).next_to(t1[2], UP, buff=0.12)
        r2 = N("10", size=26, color=TEAL).next_to(t2[2], RIGHT, buff=0.2)
        same = note("same scale: one tick = 100").next_to(h2, DOWN, buff=0.2).align_to(h2, LEFT)
        self.at("w:thousand")
        self.add(h1, h2)
        h1.set_opacity(0)
        h2.set_opacity(0)
        self.play(h1.animate.set_stroke(opacity=1).set_fill(opacity=1), h2.animate.set_stroke(opacity=1).set_fill(opacity=1), ReplacementTransform(f1b[4].copy(), l1), ReplacementTransform(f2b[4].copy(), l2),
                  run_time=0.45)
        self.play(GrowFromEdge(t1, LEFT), GrowFromEdge(t2, LEFT), run_time=0.8)
        self.play(FadeIn(r1), FadeIn(r2), FadeIn(same), run_time=0.4)

        self.at("w:million")
        t1b = tape(13.0, y1)                  # whips out past the right edge
        r1b = N("1,000,000 →", size=26, color=TEAL).move_to([5.1, y1 + 0.5, 0])
        self.play(Transform(t1, t1b), Transform(r1, r1b), run_time=0.6, rate_func=rush_from)
        t2b = tape(20 * UNIT, y2)
        r2b = N("≈ 20", size=26, color=TEAL).next_to(t2b[2], RIGHT, buff=0.2)
        self.play(Transform(t2, t2b), Transform(r2, r2b), run_time=self.fit(1.8, "w:twenty"), rate_func=linear)
        self.finish()
