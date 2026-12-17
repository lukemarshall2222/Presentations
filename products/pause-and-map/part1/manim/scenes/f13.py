import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *

FORMS = [r"x^2 + y^2", r"\sqrt{x^2 + y^2}", r"\frac{1}{x^2 + y^2}"]
XS = [-4.2, 0.0, 4.2]
FS = 1.7          # floor side


def floor(cx, cy):
    sq = Square(FS).set_stroke(SLATE, 1.5).set_fill(GRID, 1).move_to([cx, cy, 0])
    lines = VGroup(*[Line([cx + d, cy - FS / 2, 0], [cx + d, cy + FS / 2, 0]) for d in np.linspace(-FS / 2, FS / 2, 7)[1:-1]],
                   *[Line([cx - FS / 2, cy + d, 0], [cx + FS / 2, cy + d, 0]) for d in np.linspace(-FS / 2, FS / 2, 7)[1:-1]])
    lines.set_stroke(HAIR, 1.2)
    ax = VGroup(Line([cx - FS / 2, cy, 0], [cx + FS / 2, cy, 0]), Line([cx, cy - FS / 2, 0], [cx, cy + FS / 2, 0])).set_stroke(AXIS, 1.8)
    return VGroup(sq, lines, ax)


def floors_and_slots(ys=-0.85):
    fl, heads, slots = VGroup(), VGroup(), VGroup()
    for k, (cx, f) in enumerate(zip(XS, FORMS)):
        F = floor(cx, ys)
        h = X(r"\text{(" + "abc"[k] + r")}\ \ ", f, size=32, color=INK)
        h[0].set_color(DIM)
        h.next_to(F, UP, buff=0.18)
        row = VGroup()
        for cval in (0, 1, 2):
            lab = X(f"c = {cval}", size=26, color=AMBER)
            bx = RoundedRectangle(corner_radius=0.06, width=0.75, height=0.42).set_stroke(AMBER, 1.6).set_fill(GRID, 1)
            row.add(VGroup(lab, bx).arrange(DOWN, buff=0.06))
        row.arrange(RIGHT, buff=0.18).next_to(F, DOWN, buff=0.2)
        fl.add(F)
        heads.add(h)
        slots.add(row)
    return fl, heads, slots


class F13(Base):
    """S7.1 Q: three rings of level sets. Three blank floors waiting for nine answers."""

    def construct(self):
        c = card_p5()
        L = c.lines
        self.play(FadeIn(c.box, shift=0.4 * RIGHT), FadeIn(L[0], shift=0.4 * RIGHT), run_time=0.6)
        fl, heads, slots = floors_and_slots()
        self.at("1.60s")
        self.play(FadeIn(L[1]), LaggedStart(*[FadeIn(VGroup(f, h), shift=0.15 * UP) for f, h in zip(fl, heads)], lag_ratio=0.2),
                  run_time=0.8)
        for j, key in enumerate(("4.32s", "4.96s", "5.64s")):
            self.at(key)
            self.play(*[FadeIn(slots[k][j], shift=0.2 * DOWN) for k in range(3)], run_time=0.35)
        em = card(X(r"\varnothing", size=34, color=RED), pad=0.1, color=RED, r=0.1)
        em[0] = DashedVMobject(em[0], num_dashes=20).set_stroke(RED, 2)
        em.move_to([XS[2], heads[2].get_top()[1] + 0.42, 0])
        self.at("7.60s")
        self.play(FadeIn(em, scale=1.3), FadeIn(L[2]), run_time=0.45)
        self.at("8.56s")
        self.play(em.animate(rate_func=there_and_back).shift((XS[0] - XS[2]) * RIGHT), run_time=0.8)
        ring = self.ring()
        self.at("9.44s")
        self.play(FadeIn(ring), run_time=0.35)
        self.countdown()
        self.finish()
