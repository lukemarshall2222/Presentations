import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

ANSWERS = ["$m = \\varepsilon/5$", "$g = xy$", "name the pieces", "open", "interior",
           "$\\max = \\sqrt2$", "a, b, d", "$\\delta = \\varepsilon/\\sqrt{52}$", "$\\delta = \\varepsilon/\\|C\\|$", "$\\delta = 4\\varepsilon$"]


def answer_chip(s, k, w=2.3, h=0.9):
    lab = X(s.strip("$"), color=INK, size=30) if s.startswith("$") else T(s, size=22, color=INK)
    if lab.width > w - 0.3:
        lab.scale_to_fit_width(w - 0.3)
    box = RoundedRectangle(corner_radius=0.1, width=w, height=h).set_stroke(GREEN, 2.5).set_fill(GRID, 1)
    num = N(str(k), size=18, color=DIM).move_to(box.get_corner(UL) + np.array([0.18, -0.17, 0]))
    lab.move_to(box).shift(0.08 * DOWN)
    return VGroup(box, lab, num)


class F28(Base):
    """S14.1 Ten answers. The device: the ten answer boxes return as chips and turn into ticks."""

    def construct(self):
        chips = VGroup(*[answer_chip(s, k + 1) for k, s in enumerate(ANSWERS)])
        chips.arrange_in_grid(rows=2, cols=5, buff=(0.22, 0.25))
        chips.move_to([0, -0.55, 0])
        self.at("0.48s")
        self.play(LaggedStart(*[FadeIn(c, scale=0.9) for c in chips], lag_ratio=0.12), run_time=0.35)
        ticks = VGroup()
        for c in chips:
            tk = check(s=0.42).move_to(c[0])
            ticks.add(VGroup(c[0].copy(), tk, c[2].copy()))
        self.at("0.84s")
        self.play(LaggedStart(*[ReplacementTransform(c[1], t[1]) for c, t in zip(chips, ticks)], lag_ratio=0.08), run_time=0.6)

        title = VGroup(T("Pause and Map", size=48, color=INK, weight=BOLD), T("Tolerance and Precision", size=34, color=INK)).arrange(DOWN, buff=0.12)
        title.move_to([-0.45, 1.95, 0])
        self.at("3.08s")
        self.play(FadeIn(title, shift=0.15 * UP), run_time=0.5)
        c = title.get_right() + np.array([0.75, 0, 0])
        v = ValueTracker(1.0)
        logo = self.ring(center=c, r=0.42, tracker=v)
        self.at("3.84s")
        self.play(FadeIn(logo), run_time=0.4)
        for m in logo:
            m.clear_updaters()
        self.at("6.32s")
        self.play(VGroup(*[ch[0] for ch in chips]).animate.set_stroke(opacity=0.4).set_fill(opacity=0.4),
                  VGroup(*[ch[2] for ch in chips]).animate.set_opacity(0.4),
                  VGroup(*[t[1] for t in ticks]).animate.set_stroke(opacity=0.4), run_time=0.5)
        self.finish()
