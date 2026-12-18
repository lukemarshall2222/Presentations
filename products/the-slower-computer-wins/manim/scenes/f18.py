"""F18 · No list of candidates (S4.6). Device: the wave unweaves into strands that fall as frequency bars;
then a butterfly network drawn as wiring."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

AMPS = [(1, 1.0), (3, 0.6), (5, 0.35)]      # (cycles, amplitude): illustration


def signal(t):
    return sum(a * math.sin(TAU * f * t) for f, a in AMPS)


class F18(Base):
    def construct(self):
        # ---- intro: no candidates to count
        meter = Meter(0, caption="candidates", digits=7, size=30, at=np.array([0, 0.3, 0]))
        meter.glyphs.set_opacity(0)
        self.at("w:candidates")
        self.play(FadeIn(meter, shift=0.2 * UP), run_time=0.6)
        self.at("w:through")
        x = cross(s=0.9).move_to(meter.frame)
        self.play(Create(x), VGroup(meter.frame, meter.cap).animate.set_opacity(0.35), run_time=0.5)
        self.at("w:take")
        self.play(FadeOut(meter), FadeOut(x), run_time=0.4)

        # ---- the wave, on a time axis (top left)
        x0, W, yc, A = -6.2, 5.3, 1.9, 0.5
        taxis = Line([x0 - 0.05, yc, 0], [x0 + W + 0.15, yc, 0]).set_stroke(AXIS, 2)
        tlab = T("time", size=20, color=DIM).next_to(taxis, RIGHT, buff=0.15)
        wave = ParametricFunction(lambda t: np.array([x0 + W * t, yc + A * signal(t), 0]),
                                  t_range=[0, 1, 0.004]).set_stroke(BLUE, 4)
        self.at("w:samples")
        self.play(Create(taxis), FadeIn(tlab), Create(wave), run_time=0.85)
        samples = VGroup(*[dot([x0 + W * k / 16, yc + A * signal(k / 16), 0], color=BLUE, r=0.065) for k in range(16)])
        stems = VGroup(*[Line([s.get_x(), yc, 0], s.get_center()).set_stroke(BLUE, 1.5, opacity=0.5) for s in samples])
        self.play(LaggedStart(*[FadeIn(s, shift=0.35 * DOWN) for s in samples], lag_ratio=0.08),
                  FadeIn(stems), run_time=self.fit(0.9, "w:discrete"))

        # ---- s1: the transform's name, then the strands
        self.at("w:discrete")
        dft = method_card("discrete Fourier transform", w=4.4, h=0.66, size=24).move_to([3.6, 2.35, 0])
        self.play(FadeIn(dft, shift=0.2 * DOWN), run_time=0.6)

        ys = [0.55, -0.4, -1.25]
        strands = VGroup()
        for (f, a), y in zip(AMPS, ys):
            strands.add(ParametricFunction(lambda t, f=f, a=a, y=y: np.array([x0 + W * t, y + A * a * math.sin(TAU * f * t), 0]),
                                           t_range=[0, 1, 0.004]).set_stroke(BLUE, 2.5))
        self.at("w:converts")
        self.play(*[TransformFromCopy(wave, s) for s in strands], run_time=self.fit(1.1, "w:frequency"))

        # the frequency axis (right): ticks 0..6, labels at 1, 3, 5
        fx0, step, yb = 1.4, 0.72, -1.55
        faxis = Line([fx0 - 0.1, yb, 0], [fx0 + 6.6 * step, yb, 0]).set_stroke(AXIS, 2)
        ticks = VGroup(*[Line([fx0 + k * step, yb, 0], [fx0 + k * step, yb - 0.1, 0]).set_stroke(AXIS, 2) for k in range(7)])
        nums = VGroup(*[N(str(f), size=20, color=DIM).move_to([fx0 + f * step, yb - 0.32, 0]) for f, _ in AMPS])
        flab = T("frequency", size=20, color=DIM).move_to([fx0 + 3 * step, yb - 0.72, 0])
        self.play(Create(faxis), FadeIn(ticks), FadeIn(nums), FadeIn(flab), run_time=self.fit(0.7, "w:frequency#1"))

        bars = VGroup()
        for f, a in AMPS:
            h = 2.6 * a
            bars.add(Rectangle(width=0.4, height=h).set_stroke(AMBER, 2).set_fill(AMBER, 0.55)
                     .move_to([fx0 + f * step, yb + h / 2, 0]))
        self.at("w:frequency#1")
        self.play(LaggedStart(*[Transform(s, b) for s, b in zip(strands, bars)], lag_ratio=0.2),
                  run_time=self.fit(1.3, "w:strong"))
        self.remove(*strands)
        self.add(bars)
        self.at("w:strong")
        self.play(Succession(*[Indicate(b, color=AMBER, scale_factor=1.12) for b in bars]),
                  run_time=self.fit(1.4, "s2"))

        # ---- s2: where it is used (tags along the bottom)
        def tag(content):
            return card(content, pad=0.16, color=SLATE, fill=GRID, r=0.1)

        zig = VMobject().set_points_as_corners([[i * 0.09, 0.16 * math.sin(i * 1.3) * (1 - abs(i - 6) / 8), 0]
                                                for i in range(13)]).set_stroke(TEAL, 2.5)
        t1 = tag(VGroup(zig, T("signal processing", size=20, color=INK)).arrange(RIGHT, buff=0.15))
        page = VGroup(Polygon([0, 0, 0], [0.28, 0, 0], [0.28, 0.26, 0], [0.18, 0.36, 0], [0, 0.36, 0]).set_stroke(PAPER, 2),
                      Line([0.18, 0.36, 0], [0.18, 0.26, 0]).set_stroke(PAPER, 1.5),
                      Line([0.18, 0.26, 0], [0.28, 0.26, 0]).set_stroke(PAPER, 1.5))
        t2 = tag(VGroup(page, T("compression", size=20, color=INK)).arrange(RIGHT, buff=0.15))
        t3 = tag(X(r"(x+1)(x+2)", color=INK, size=30))
        t4 = tag(X(r"1234 \times 5678", color=INK, size=30))
        tags = VGroup(t1, t2, t3, t4)
        for t in tags:
            t[0].stretch_to_fit_height(0.62)
        tags.arrange(RIGHT, buff=0.35).move_to([0, -2.78, 0])

        self.at("w:signal processing")
        self.play(FadeIn(t1, shift=0.2 * UP), run_time=0.5)
        self.at("w:compression")
        self.play(FadeIn(t2, shift=0.2 * UP), run_time=0.45)
        self.play(page.animate.scale(0.6, about_point=page.get_bottom()), run_time=self.fit(0.5, "w:polynomials"))
        self.at("w:polynomials")
        self.play(FadeIn(t3, shift=0.2 * UP), run_time=0.5)
        self.at("w:integers")
        self.play(FadeIn(t4, shift=0.2 * UP), run_time=0.5)

        # ---- s3: the butterfly network, then as a circuit
        self.at("s3")
        fgroup = VGroup(faxis, ticks, nums, flab, bars)
        self.play(FadeOut(tags), FadeOut(dft), FadeOut(VGroup(taxis, tlab, wave, samples, stems)),
                  fgroup.animate.shift(0.25 * RIGHT + 0.5 * UP), run_time=self.fit(1.0, "w:fast"))

        cols = [-5.9, -3.95, -2.0, -0.05]
        rows = [1.95 - r * 0.56 for r in range(8)]
        pos = lambda c, r: np.array([cols[c], rows[r], 0])
        nodes = VGroup(*[VGroup(*[Dot(pos(c, r), radius=0.075, color=LILAC) for r in range(8)]) for c in range(4)])
        stages = VGroup()
        for s in range(3):
            span = 4 >> s
            wires = VGroup()
            for r in range(8):
                wires.add(Line(pos(s, r), pos(s + 1, r)).set_stroke(LILAC, 2.4))
                wires.add(Line(pos(s, r), pos(s + 1, r ^ span)).set_stroke(LILAC, 2.4))
            stages.add(wires)
        self.at("w:fast")
        self.play(FadeIn(nodes[0]), run_time=0.3)
        self.play(LaggedStart(*[AnimationGroup(LaggedStart(*[Create(w) for w in stages[s]], lag_ratio=0.04),
                                               FadeIn(nodes[s + 1])) for s in range(3)], lag_ratio=0.75),
                  run_time=self.fit(1.6, "w:fft"))
        self.at("w:fft")
        fft = T("FFT", size=34, color=LILAC, weight=BOLD).move_to([(cols[0] + cols[3]) / 2, 2.62, 0])
        self.play(FadeIn(fft, shift=0.15 * DOWN), run_time=0.5)

        self.at("w:circuit")
        chips = VGroup()
        for c in range(4):
            for r in range(8):
                body = Square(0.2).set_stroke(SLATE, 1.6).set_fill(GRID, 1).move_to(pos(c, r))
                pins = VGroup(*[Line(body.get_top() + dx * RIGHT, body.get_top() + dx * RIGHT + 0.06 * UP)
                                .set_stroke(SLATE, 1.4) for dx in (-0.05, 0.05)],
                              *[Line(body.get_bottom() + dx * RIGHT, body.get_bottom() + dx * RIGHT + 0.06 * DOWN)
                                .set_stroke(SLATE, 1.4) for dx in (-0.05, 0.05)])
                chips.add(VGroup(body, pins))
        cap = caption("the same algorithm, as wiring", size=24, color=INK)
        self.play(stages.animate.set_stroke(SLATE), ReplacementTransform(VGroup(*[d for n in nodes for d in n]), chips),
                  fft.animate.set_color(SLATE), FadeIn(cap, shift=0.15 * UP), run_time=self.fit(0.9, self.tm["duration"]))
        self.finish()
