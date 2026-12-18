"""F16 · Little omega (S4.2). Device: a teal flagpole marked every 10 and a blue flag that rises to the ratio n/2;
the drained frame (callback to S4.1). Showpiece: the MovingCameraScene climb, which follows the flag to 500 at
n = 1000 at a fixed scale, then drops back."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# the ratios on screen, checked
assert [(n * n / 2) / n for n in (10, 100, 1000)] == [5, 50, 500]
assert all((n * n / 2) / (n * n) == 0.5 for n in (10, 100, 1000))
assert 2 * 1000 / 1000 ** 2 < 0.01                       # the frame from S4.1 has drained

Y0 = -3.05                 # the pole's 0
U = 6.1 / 60               # screen units per unit of ratio: the first 60 fill the screen's height
P1X, P2X, FRX = 2.5, 4.2, 6.0
TOP = 560                  # the pole runs on past 500, off the top even at the end of the climb
assert Y0 + 500 * U > 4.0 + 40                           # 500 is far above the first frame


def yv(v):
    return Y0 + v * U


def pole(x, top, labelled=True, big=()):
    """A teal pole from 0 to `top`, ticks every 10 on its left; DIM labels every 10 up to 60, larger labels at `big`."""
    stick = Line([x, Y0, 0], [x, yv(top), 0]).set_stroke(TEAL, 6)
    ticks, labels = VGroup(), VGroup()
    for v in range(0, top, 10):
        w = 0.22 if v % 100 == 0 else 0.13
        ticks.add(Line([x - w, yv(v), 0], [x, yv(v), 0]).set_stroke(TEAL, 2.6 if v % 100 == 0 else 2))
        if labelled and v <= 60:
            labels.add(N(str(v), size=20, color=DIM).next_to([x - w, yv(v), 0], LEFT, buff=0.1))
        if v in big:
            labels.add(N(str(v), size=30, color=PAPER).next_to([x - w, yv(v), 0], LEFT, buff=0.12))
    return VGroup(stick, ticks, labels)


def flag(x, v, tex, w=0.9, h=0.5):
    """A blue flag on the pole at x, its bottom edge at the ratio v, with its tex on the cloth."""
    cloth = Rectangle(width=w, height=h).set_stroke(BLUE, 2).set_fill(BLUE, 0.85)
    cloth.move_to([x + 0.04 + w / 2, yv(v) + h / 2, 0])
    lab = X(tex, color=BG, size=30).move_to(cloth)
    return VGroup(cloth, lab)


def readout(n, v, fl):
    return N(f"n = {grouped(n)}: {grouped(v)}", size=24, color=TEAL).next_to(fl, RIGHT, buff=0.18)


class F16(BaseCam):
    def construct(self):
        # little omega: for every positive c, f eventually stays above c g
        d = SetDef("omega", size=30)
        d.to_edge(LEFT, buff=0.7)
        d.shift((2.65 - d.head.get_center()[1]) * UP)
        self.at("w:omega")
        self.play(Write(d.head), run_time=1.0)
        self.at("w:below")
        self.play(Write(d.cond), run_time=0.9)

        # s1 · the transpose, and the limit
        lx = d.head.get_left()[0]
        iff = X(r"f \in \omega(g) \iff g \in o(f)", color=INK, size=36).move_to([0, 1.25, 0]).align_to([lx, 0, 0], LEFT)
        lim = X(r"\lim_{n\to\infty} \frac{f(n)}{g(n)} = \infty", color=INK, size=36).move_to([0, 0.25, 0])
        lim.align_to([lx, 0, 0], LEFT)
        self.at("w:equivalently")
        self.play(Write(iff), run_time=0.8)
        self.at("w:without")
        self.play(Write(lim), run_time=0.7)

        # s2 · n^2/2 against n: the ratio n/2 on a pole whose first 60 fill the screen
        st1 = X(r"n^2/2", r"= \omega(n)", size=38).move_to([0, -0.95, 0]).align_to([lx, 0, 0], LEFT)
        st1[0].set_color(BLUE)
        st1[1].set_color(AMBER)
        p1 = pole(P1X, TOP, big=(100, 200, 300, 400, 500))
        vis = Line([P1X, Y0, 0], [P1X, 4.1, 0]).set_stroke(TEAL, 6)       # the part the first frame shows
        low_ticks = VGroup(*[t for t in p1[1] if t.get_center()[1] < 4.1])
        self.at("s2")
        self.play(Write(st1), Create(vis), LaggedStart(*[Create(t) for t in low_ticks], lag_ratio=0.1),
                  FadeIn(p1[2][:7]), run_time=1.1)
        self.remove(vis, *low_ticks, p1[2][:7])
        self.add(p1)                       # the whole pole: the part above the frame is off screen
        f1 = flag(P1X, 0, r"n/2")
        self.at("w:divide")
        self.play(FadeIn(f1[0], shift=0.15 * UP), run_time=0.5)
        self.at("w:n over two")
        self.play(FadeIn(f1[1]), run_time=0.4)
        ro = None
        for key, n in (("w:five", 10), ("w:fifty", 100)):
            v = n // 2
            tgt = flag(P1X, v, r"n/2")
            new = readout(n, v, tgt)
            self.at(key)
            self.play(f1.animate.move_to(tgt), ReplacementTransform(ro, new) if ro else FadeIn(new),
                      run_time=0.7 if n == 100 else 0.6)
            ro = new

        # the climb: the camera follows the flag up the pole to 500 (no zoom), then drops back
        frame = self.camera.frame
        frame.save_state()
        rise = (yv(500) - yv(50)) * UP
        cam_to = np.array([0, yv(500) + 0.3, 0])
        self.at("w:still")
        self.play(frame.animate.move_to(cam_to), VGroup(f1, ro).animate.shift(rise), run_time=1.6, rate_func=smooth)
        top_ro = readout(1000, 500, f1)
        self.play(ReplacementTransform(ro, top_ro), run_time=0.4)
        ro = top_ro

        # s3 · back at the start: against n^2 the ratio sits at one half
        up = Arrow([P1X + 0.35, 2.15, 0], [P1X + 0.35, 3.0, 0], buff=0, color=AMBER, stroke_width=5, tip_length=0.2,
                   max_tip_length_to_length_ratio=0.4)
        up_t = X(r"500 \text{ at } n = 1000", color=AMBER, size=28).next_to(up, RIGHT, buff=0.15).shift(0.12 * UP)
        self.at("w:n squared#2")
        self.play(Succession(Restore(frame, run_time=0.8), AnimationGroup(GrowArrow(up), FadeIn(up_t),
                                                                          run_time=0.4)), run_time=1.2)

        p2 = pole(P2X, 41, labelled=False)
        p2t = X(r"\frac{n^2/2}{n^2}", color=BLUE, size=34).next_to(p2[0].get_end(), UP, buff=0.18)
        self.at("w:ratio")
        self.play(GrowFromEdge(p2, DOWN), FadeIn(p2t), run_time=0.7)
        f2 = flag(P2X, 0.5, r"1/2", w=0.75)
        cnt = N("n = 10", size=21, color=PAPER).next_to(f2, RIGHT, buff=0.15)
        self.at("w:one half")
        self.play(FadeIn(f2, shift=0.2 * UP), FadeIn(cnt), run_time=0.5)
        ticks = [N(f"n = {grouped(n)}", size=21, color=PAPER).move_to(cnt, aligned_edge=LEFT) for n in (100, 1000)]
        no = VGroup(X(r"n^2/2", r"\ne \omega(n^2)", size=38), cross())
        no[0][0].set_color(BLUE)
        no[0][1].set_color(AMBER)
        no.arrange(RIGHT, buff=0.28).move_to([0, -1.9, 0]).align_to([lx, 0, 0], LEFT)
        self.at("w:forever")
        rt = self.fit(1.0, "w:both")
        self.play(Succession(ReplacementTransform(cnt, ticks[0], run_time=0.3 * rt),
                             ReplacementTransform(ticks[0], ticks[1], run_time=0.3 * rt),
                             AnimationGroup(FadeIn(no[0], shift=0.1 * UP), Create(no[1]), run_time=0.4 * rt)),
                  run_time=rt)

        # s4 · the drained frame from S4.1 beside the poles: nothing is both o and omega of the same g
        fr = FillFrame(r"\frac{2n}{n^2}", value=0, w=0.9, h=3.0)
        fr.shift(np.array([FRX, -1.75, 0]) - fr.box.get_bottom())
        to0 = X(r"\to 0", color=TEAL, size=34).next_to(fr.box, DOWN, buff=0.15)
        frg = VGroup(*fr.submobjects, to0)             # (FillFrame's .scale hides Mobject.scale: move a plain group)
        frg.shift(2.0 * RIGHT)
        self.at("w:both")
        self.play(frg.animate.shift(2.0 * LEFT), run_time=0.8)
        cap = X(r"o(g(n))", r"\cap", r"\omega(g(n))", r"= \emptyset", color=AMBER, size=38)
        cap.move_to([0, -2.8, 0]).align_to([lx, 0, 0], LEFT)
        self.at("w:omega#3")
        self.play(Write(cap), run_time=0.8)
        x_cap = cross(s=0.24).next_to(cap[1], UP, buff=0.12)
        self.at("w:same#2")
        self.play(Create(x_cap), run_time=0.4)
        self.finish()
