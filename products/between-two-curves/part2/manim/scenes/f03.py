"""F03 · Monotone, floor, ceiling (S1.1). Device: a ruler of integer posts, a bead for x, and two clips that snap to
the posts."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# the outline's numbers
assert (math.floor(3.7), math.ceil(3.7), math.floor(-2.3), math.ceil(-2.3)) == (3, 4, -3, -2)
assert math.ceil(7 / 2) + math.floor(7 / 2) == 7 and (math.ceil(7 / 2), math.floor(7 / 2)) == (4, 3)
assert all(x - 1 < math.floor(x) <= x <= math.ceil(x) < x + 1 for x in (3.7, -2.3))

RY = -0.5                       # the ruler's height


def rx(v):
    """Scene x of the ruler value v (posts -4 ... 5)."""
    return (v - 0.5) * 1.2


class Clip(VGroup):
    """An amber clip hanging under the ruler: a hook round the ruler, a stem, and a tag with its label."""

    def __init__(self, tex, drop=0.42):
        super().__init__()
        hook = Arc(radius=0.1, start_angle=-PI / 2, angle=-PI * 1.25, arc_center=[0, RY, 0]).set_stroke(AMBER, 3)
        stem = Line([0, RY - 0.1, 0], [0, RY - drop, 0]).set_stroke(AMBER, 3)
        lab = X(tex, color=AMBER, size=38)
        plate = RoundedRectangle(corner_radius=0.08, width=lab.width + 0.3, height=lab.height + 0.18)
        plate.set_stroke(AMBER, 2).set_fill(interpolate_color(ManimColor(BG), ManimColor(AMBER), 0.14), 1)
        tag = VGroup(plate, lab.move_to(plate)).next_to(stem, DOWN, buff=0)
        self.add(hook, stem, tag)

    def at_x(self, x):
        return self.copy().shift((x - self[1].get_center()[0]) * RIGHT)


class F03(Base):
    def construct(self):
        # ---- monotone: a curve with a flat stretch, and a strictly rising one
        def mini(pts, x0, y0):
            c = VMobject().set_points_as_corners([[x0 + a * 1.4, y0 + b * 0.75, 0] for a, b in pts])
            base = VGroup(Line([x0, y0, 0], [x0 + 1.45, y0, 0]), Line([x0, y0, 0], [x0, y0 + 0.8, 0])).set_stroke(AXIS, 2)
            return VGroup(base, c.set_stroke(BLUE, 4))

        m1 = mini([(0, 0.05), (0.35, 0.45), (0.7, 0.45), (1, 0.95)], -6.45, 2.2)
        m2 = mini([(0, 0.05), (0.35, 0.3), (0.7, 0.6), (1, 0.95)], -6.45, 1.15)
        n1 = VGroup(T("increasing", size=24, color=INK),
                    X(r"m \le n \Rightarrow f(m) \le f(n)", color=PAPER, size=30)).arrange(DOWN, aligned_edge=LEFT, buff=0.1)
        n2 = VGroup(T("strictly increasing", size=24, color=INK),
                    X(r"m < n \Rightarrow f(m) < f(n)", color=PAPER, size=30)).arrange(DOWN, aligned_edge=LEFT, buff=0.1)
        n1.next_to(m1, RIGHT, buff=0.35)
        n2.next_to(m2, RIGHT, buff=0.35)
        self.at("w:monotonically")
        self.play(Create(m1[0]), Create(m1[1]), FadeIn(n1, shift=0.1 * RIGHT), run_time=1.0)
        self.at("w:strictly")
        self.play(Create(m2[0]), Create(m2[1]), FadeIn(n2, shift=0.1 * RIGHT), run_time=1.0)

        # ---- s1 · the ruler of integer posts; the floor clip, then the ceiling clip
        rule = Line([rx(-4) - 0.35, RY, 0], [rx(5) + 0.35, RY, 0]).set_stroke(SLATE, 3)
        posts = VGroup(*[Line([rx(v), RY - 0.12, 0], [rx(v), RY + 0.12, 0]) for v in range(-4, 6)]).set_stroke(SLATE, 3)
        nums = VGroup(*[N(str(v), size=22, color=DIM).move_to([rx(v), RY + 0.36, 0]) for v in range(-4, 6)])
        fl = Clip(r"\lfloor x \rfloor").at_x(rx(3.7))
        ce = Clip(r"\lceil x \rceil", drop=1.02).at_x(rx(3.7))          # hangs lower, so the two tags never meet
        self.at("w:floor")
        self.play(Create(rule), Create(posts), FadeIn(nums), run_time=0.6)
        self.play(FadeIn(fl, shift=0.25 * DOWN), run_time=0.4)
        self.at("w:ceiling")
        self.play(FadeIn(ce, shift=0.25 * DOWN), run_time=0.45)
        self.bring_to_front(fl)

        # ---- s2 · x = 3.7: floor snaps to 3, ceiling to 4
        bead = Circle(radius=0.14).set_stroke(BLUE, 3).set_fill(BLUE, 1).move_to([rx(3.7), RY, 0])
        bl = X("x = 3.7", color=BLUE, size=38).move_to([rx(3.7), RY + 1.05, 0])
        self.at("w:three point seven")
        self.play(FadeIn(bead, shift=0.6 * DOWN), FadeIn(bl, shift=0.3 * DOWN), run_time=0.5)

        def snap(clip, v):
            tgt = clip.at_x(rx(v))
            return Transform(clip, tgt, rate_func=rush_into)

        self.at("w:three")
        self.play(snap(fl, 3), run_time=0.35)
        self.play(Flash(fl[0].get_center(), color=AMBER, line_length=0.12, num_lines=8, flash_radius=0.22), run_time=0.3)
        self.at("w:four")
        self.play(snap(ce, 4), run_time=0.35)
        self.play(Flash(ce[0].get_center(), color=AMBER, line_length=0.12, num_lines=8, flash_radius=0.22), run_time=0.3)

        # ---- s3 · x = -2.3: floor snaps to -3 (down, away from zero), ceiling to -2
        bl2 = X("x = -2.3", color=BLUE, size=38).move_to([rx(-2.3), RY + 1.05, 0])
        self.at("w:minus two point three")
        self.play(bead.animate.move_to([rx(-2.3), RY, 0]), Transform(bl, bl2), fl.animate.become(fl.at_x(rx(-2.3))),
                  ce.animate.become(ce.at_x(rx(-2.3))), run_time=1.0)
        self.at("w:minus three")
        self.play(snap(fl, -3), run_time=0.35)
        self.play(Flash(fl[0].get_center(), color=AMBER, line_length=0.12, num_lines=8, flash_radius=0.22), run_time=0.3)
        self.at("w:minus two")
        self.play(snap(ce, -2), run_time=0.35)
        self.play(Flash(ce[0].get_center(), color=AMBER, line_length=0.12, num_lines=8, flash_radius=0.22), run_time=0.3)
        self.at("w:goes down")
        self.play(Indicate(fl, color=AMBER, scale_factor=1.15), run_time=0.6)

        # ---- s4 · both within one of x; then the ceiling and floor of 7/2
        b1 = Brace(Line([rx(-3), 0, 0], [rx(-2.3), 0, 0]), UP, buff=0).set_color(TEAL).set_stroke(width=0)
        b2 = Brace(Line([rx(-2.3), 0, 0], [rx(-2), 0, 0]), UP, buff=0).set_color(TEAL).set_stroke(width=0)
        for b in (b1, b2):
            b.stretch_to_fit_height(0.16).move_to([b.get_center()[0], RY + 0.68, 0])
        g1 = N("0.7", size=24, color=TEAL).next_to(b1, LEFT, buff=0.12)
        g2 = N("0.3", size=24, color=TEAL).next_to(b2, RIGHT, buff=0.12)
        assert abs((-2.3 - math.floor(-2.3)) - 0.7) < 1e-9 and abs((math.ceil(-2.3) - -2.3) - 0.3) < 1e-9
        ineq = X(r"x - 1 < \lfloor x \rfloor \le x \le \lceil x \rceil < x + 1", color=INK, size=44)
        ineq.move_to([3.15, 2.45, 0])
        self.at("w:within")
        self.play(FadeOut(bl), FadeIn(b1), FadeIn(b2), FadeIn(g1), FadeIn(g2), run_time=0.5)
        self.play(Write(ineq), run_time=self.fit(0.8, "w:ceiling#3"))

        ident = X(r"\lceil n/2 \rceil + \lfloor n/2 \rfloor = n", color=INK, size=40).move_to([-4.15, -2.6, 0])
        self.at("w:ceiling#3")
        self.play(Write(ident), run_time=0.8)

        dots = VGroup(*[Circle(radius=0.15).set_stroke(width=0).set_fill(BLUE, 1) for _ in range(7)])
        dots.arrange(RIGHT, buff=0.22).move_to([1.6, -2.3, 0])
        self.at("w:for seven")
        self.play(LaggedStart(*[FadeIn(d, scale=0.5) for d in dots], lag_ratio=0.15), run_time=0.55)
        four, three = dots[:4], dots[4:]
        lc = X(r"\lceil 7/2 \rceil = 4", color=AMBER, size=34)
        lf = X(r"\lfloor 7/2 \rfloor = 3", color=AMBER, size=34)
        self.at("w:four")
        self.play(four.animate.shift(0.55 * LEFT), three.animate.shift(0.55 * RIGHT), run_time=0.5)
        lc.next_to(four, DOWN, buff=0.22)
        lf.next_to(three, DOWN, buff=0.22)
        self.play(FadeIn(lc), FadeIn(lf), run_time=self.fit(0.5, self.tm["duration"] + 0.25))
        self.finish()
