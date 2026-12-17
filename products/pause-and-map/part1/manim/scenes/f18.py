import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *

KP = 1.3          # panel: screen units per unit of x (the panel shows |x|, |y| <= 1)
SL = 0.155          # arrow length: screen units per unit of length (both panels, and the ruler)
RINGS = [(0.5, 8), (2 ** -0.5, 10), (1.0, 14)]
DIAG = [(1.3, 4)]
assert all(abs(1 / r ** 2 - g) < 1e-12 for (r, _), g in zip(RINGS, (4, 2, 1)))
assert 4 * SL < 0.5 * KP          # the longest G arrow stops short of the hole


def panel(cx, cy):
    sq = Square(2 * KP).set_stroke(SLATE, 1.5).set_fill(GRID, 1).move_to([cx, cy, 0])
    hole = Circle(radius=0.07).set_stroke(RED, 2.5).set_fill(BG, 1).move_to([cx, cy, 0])
    return VGroup(sq, hole)


def field(cx, cy, which):
    """Arrows on rings; F: length 1 pointing out; G: length 1/r^2 pointing in (to scale)."""
    g = VGroup()
    meta = []
    for r, n in RINGS + DIAG:
        off = 0.0 if (r, n) not in DIAG else PI / 4
        for k in range(n):
            a = off + TAU * k / n + (0.15 if n != 4 else 0)
            d = np.array([math.cos(a), math.sin(a), 0])
            p = np.array([cx, cy, 0]) + KP * r * d
            L = SL * (1.0 if which == "F" else 1 / r ** 2)
            q = p + (L if which == "F" else -L) * d
            ar = Arrow(p, q, buff=0, stroke_width=3, tip_length=min(0.09, 0.45 * L), max_tip_length_to_length_ratio=0.5,
                       max_stroke_width_to_length_ratio=30, color=BLUE)
            g.add(ar)
            meta.append(r)
    g.radii = meta
    return g


def ruler(c):
    bar = Line(c, c + 4 * SL * RIGHT).set_stroke(TEAL, 4)
    ticks = VGroup(*[Line(c + k * SL * RIGHT + 0.07 * DOWN, c + k * SL * RIGHT + 0.07 * UP).set_stroke(TEAL, 2) for k in range(5)])
    nums = VGroup(*[N(str(k), size=20, color=TEAL).next_to(c + k * SL * RIGHT, DOWN, buff=0.1) for k in (0, 2, 4)])
    return VGroup(bar, ticks, nums)


PF, PG = (-4.35, -0.95), (-0.15, -0.95)


def chipm(tex, color=AMBER):
    return card(X(tex, size=30, color=color), pad=0.1, color=color, r=0.08, stroke=1.6)


def setup18(dy=0.0):
    pf = panel(PF[0], PF[1] + dy)
    pg = panel(PG[0], PG[1] + dy)
    fF = field(PF[0], PF[1] + dy, "F")
    fG = field(PG[0], PG[1] + dy, "G")
    capF = X("F", size=32, color=BLUE).next_to(pf[0], UP, buff=0.08).align_to(pf[0], LEFT)
    capF2 = note("drawn in the plane").next_to(capF, RIGHT, buff=0.2)
    capG = X("G", size=32, color=BLUE).next_to(pg[0], UP, buff=0.08).align_to(pg[0], LEFT)
    capG2 = note("illustration, to scale").next_to(capG, RIGHT, buff=0.2)
    ru = ruler(np.array([(PF[0] + PG[0]) / 2 - 2 * SL, PF[1] + dy + 0.55, 0]))
    rl = VGroup(X(r"f = \|F\|", size=28, color=TEAL), X(r"g = \|G\|", size=28, color=TEAL)).arrange(DOWN, buff=0.08)
    rl.next_to(ru, DOWN, buff=0.15)
    chF = VGroup(chipm("f = 1"), chipm(r"f = 2\ ?")).arrange(RIGHT, buff=0.2).next_to(pf[0], DOWN, buff=0.15)
    chG = VGroup(chipm("g = 1"), chipm("g = 2"), chipm("g = 4")).arrange(RIGHT, buff=0.2).next_to(pg[0], DOWN, buff=0.15)
    return pf, pg, fF, fG, VGroup(capF, capF2), VGroup(capG, capG2), VGroup(ru, rl), chF, chG


class F18(Base):
    """S9.1 Q: two vector fields, measured. The two fields side by side as arrow fields, with a ruler."""

    def construct(self):
        c = card_p7()
        L = c.lines
        self.play(FadeIn(c.box, shift=0.4 * RIGHT), FadeIn(L[0], shift=0.4 * RIGHT), run_time=0.6)
        pf, pg, fF, fG, capF, capG, ru, chF, chG = setup18()
        self.at("3.76s")
        self.play(FadeIn(VGroup(*pf)), FadeIn(capF), LaggedStart(*[GrowArrow(a) for a in fF], lag_ratio=0.02), run_time=0.9)
        self.at("7.20s")
        self.play(FadeIn(VGroup(*pg)), FadeIn(capG), LaggedStart(*[GrowArrow(a) for a in fG], lag_ratio=0.02), run_time=0.9)
        self.at("9.68s")
        self.play(FadeIn(ru), FadeIn(L[1]), run_time=0.5)
        self.at("10.64s")
        self.play(FadeIn(L[2]), run_time=0.4)
        self.at("12.72s")
        self.play(FadeIn(chF[0], shift=0.15 * UP), run_time=0.4)
        self.at("15.68s")
        self.play(LaggedStart(*[FadeIn(k, shift=0.15 * UP) for k in chG], lag_ratio=0.3), run_time=0.6)
        self.at("17.60s")
        self.play(FadeIn(chF[1], shift=0.15 * UP), run_time=0.4)
        ring = self.ring()
        self.at("18.56s")
        self.play(FadeIn(ring), run_time=0.35)
        self.countdown()
        self.finish()
