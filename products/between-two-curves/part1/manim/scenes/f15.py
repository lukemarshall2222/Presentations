"""F15 · Little o (S4.1). Device: a tall slate frame standing for g(n), filled from the bottom by f's share of it
(first use; recalled in S4.2)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# the ratios on screen, checked
assert [2 * n / (n * n) for n in (10, 100)] == [0.2, 0.02]
assert all(2 * n * n / (n * n) == 2 for n in (1, 10, 100, 1000))
assert all(2 * n * n <= 2 * n * n for n in range(1, 100))                # 2n^2 = O(n^2) with c = 2 (tight)
assert all(2 * n <= n * n for n in range(2, 1000))                       # 2n = O(n^2) with c = 1 (loose)

FR_H, FR_W, FR_BOT = 3.6, 1.2, -3.0      # the frames: height, width, bottom edge
LEFT_X, RIGHT_X = -4.6, 1.6


def parts(fr):
    """FillFrame keeps its scale marks in .scale, which hides Mobject.scale, so FadeIn(fr) fails: fade a plain
    VGroup of its parts instead."""
    return VGroup(*fr.submobjects)


def frame(title, value, x):
    fr = FillFrame(title, value=value, w=FR_W, h=FR_H)
    fr.shift(np.array([x, FR_BOT, 0]) - fr.box.get_bottom())
    return fr


class F15(Base):
    def construct(self):
        # big O, tight and loose
        r1 = X(r"2n^2", r"= O(n^2)", size=42)
        r2 = X(r"2n", r"= O(n^2)", size=42)
        for r in (r1, r2):
            r[0].set_color(BLUE)
            r[1].set_color(AMBER)
        r1.move_to([-1.2, 1.7, 0])
        r2.move_to([-1.2, 0.5, 0]).align_to(r1[1], RIGHT)
        self.at("w:big")
        self.play(Write(r1), run_time=0.9)
        t1 = T("tight", size=26, color=TEAL).next_to(r1, RIGHT, buff=0.45)
        self.at("w:tightly")
        self.play(FadeIn(t1, shift=0.1 * LEFT), run_time=0.5)
        self.at("w:two#2")
        self.play(Write(r2), run_time=0.8)
        t2 = T("not tight", size=26, color=TEAL).next_to(r2, RIGHT, buff=0.45).align_to(t1, LEFT)
        self.at("w:loosely")
        self.play(FadeIn(t2, shift=0.1 * LEFT), run_time=0.5)

        # s1 · little o: for every positive c
        d = SetDef("o", size=34)
        d.to_edge(LEFT, buff=0.7)
        d.shift((2.65 - d.head.get_center()[1]) * UP)
        self.at("s1")
        self.play(Indicate(VGroup(r2, t2), color=TEAL, scale_factor=1.08), run_time=0.8)
        self.at("w:little")
        self.play(LaggedStart(FadeOut(VGroup(r1, r2, t1, t2)), Write(d.head), lag_ratio=0.3), run_time=1.3)
        self.at("w:below")
        self.play(Write(d.cond), run_time=1.0)

        # s2 · big O needs some c; little o needs every c; so f/g goes to 0
        oline = X(r"O(g(n)):\ ", r"\text{there exist positive } c", r",\ n_0 \text{ with } 0 \le f(n) \le c\,g(n)",
                  color=DIM, size=32)
        oline.next_to(d.cond, DOWN, buff=0.55).align_to(d.head, LEFT)
        some = SurroundingRectangle(oline[1], color=SLATE, buff=0.08, corner_radius=0.06, stroke_width=2.4)
        some_t = T("some c", size=22, color=SLATE).next_to(some, DOWN, buff=0.1)
        self.at("w:some")
        self.play(FadeIn(oline, shift=0.15 * UP), Create(some), FadeIn(some_t), run_time=0.7)
        every = SurroundingRectangle(VGroup(d.lead[0], d.lead[1]), color=AMBER, buff=0.07, corner_radius=0.06,
                                     stroke_width=2.6)
        self.at("w:every")
        self.play(Create(every), run_time=0.5)
        lim = X(r"\lim_{n\to\infty} \frac{f(n)}{g(n)} = 0", color=INK, size=40).move_to([-2.2, -0.35, 0])
        self.at("w:zero")
        self.play(Write(lim), run_time=0.7)

        # s3 · the left frame: 2n / n^2 = 2/n, full at n = 1, drains toward 0
        left = frame(r"\frac{2n}{n^2}", 2.0, LEFT_X)
        self.at("s3")
        self.play(Succession(FadeOut(VGroup(d, oline, some, some_t, every), run_time=0.4),
                             AnimationGroup(lim.animate.move_to([0, 2.55, 0]), FadeIn(parts(left), shift=0.2 * UP),
                                            run_time=0.7)), run_time=1.1)

        rx = left.box.get_right()[0] + 0.55
        ratio = X(r"\tfrac{2}{n}", color=TEAL, size=44).move_to([rx, 0.0, 0], aligned_edge=LEFT)
        self.at("w:two over n")
        self.play(FadeIn(ratio, shift=0.1 * LEFT), run_time=0.5)
        nlab = None
        for key, n, v in (("w:ten", 10, "0.2"), ("w:hundred", 100, "0.02")):
            new_n = N(f"n = {n}", size=26, color=PAPER).move_to([rx, 0.75, 0], aligned_edge=LEFT)
            new_r = X(r"\tfrac{2}{n} = " + v, color=TEAL, size=44).move_to([rx, 0.0, 0], aligned_edge=LEFT)
            self.at(key)
            anims = [left.fill_to(2 / n, run_time=0.8), ReplacementTransform(ratio, new_r)]
            anims.append(ReplacementTransform(nlab, new_n) if nlab else FadeIn(new_n))
            self.play(*anims, run_time=0.8)
            ratio, nlab = new_r, new_n
        ok = VGroup(X(r"2n = o(n^2)", color=AMBER, size=40), check())
        ok.arrange(RIGHT, buff=0.28).move_to([rx, -2.2, 0], aligned_edge=LEFT)
        self.at("w:zero")
        self.play(Succession(AnimationGroup(left.fill_to(0, run_time=0.5), FadeIn(ok[0], shift=0.1 * UP)),
                             Create(ok[1], run_time=0.3)), run_time=self.fit(0.8, "s4"))

        # s4 · the right frame: 2n^2 / n^2 = 2 for every n; never below c = 1
        right = frame(r"\frac{2n^2}{n^2}", 2.0, RIGHT_X)
        qx = right.box.get_right()[0] + 0.55
        cnt = N("n = 1", size=26, color=PAPER).move_to([qx, 0.75, 0], aligned_edge=LEFT)
        val = X(r"\tfrac{2n^2}{n^2} = 2", color=TEAL, size=44).move_to([qx, 0.0, 0], aligned_edge=LEFT)
        self.at("s4")
        self.play(FadeIn(parts(right), shift=0.2 * UP), FadeIn(cnt), FadeIn(val), run_time=0.8)
        ticks = []
        for n in (10, 100, 1000):
            ticks.append(N(f"n = {grouped(n)}", size=26, color=PAPER).move_to(cnt, aligned_edge=LEFT))
        self.at("w:is#4")
        rt = self.fit(1.1, "w:below")
        self.play(Succession(*[ReplacementTransform(a, b, run_time=rt / 3)
                               for a, b in zip([cnt] + ticks[:-1], ticks)]), run_time=rt)
        y1 = right.level(1)
        bar1 = Line([right.box.get_left()[0] - 0.2, y1, 0], [right.box.get_right()[0] + 0.2, y1, 0])
        bar1.set_stroke(RED, 4).set_z_index(3)
        c1 = X(r"c = 1", color=RED, size=36).next_to(bar1, RIGHT, buff=0.2)
        self.at("w:below")
        self.play(Create(bar1), FadeIn(c1), run_time=0.6)
        no = VGroup(X(r"2n^2 \ne o(n^2)", color=AMBER, size=40), cross())
        no.arrange(RIGHT, buff=0.28).move_to([qx, -2.2, 0], aligned_edge=LEFT)
        self.at("w:not")
        self.play(FadeIn(no[0], shift=0.1 * UP), Create(no[1]), run_time=0.6)
        self.finish()
