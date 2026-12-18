"""F04 · Nesting and remainders (S1.2). Device: bundles of bundles; a ring of five slots that tokens walk round."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# the outline's numbers
assert math.ceil(23 / 2) == 12 and math.ceil(12 / 3) == 4 == math.ceil(23 / 6)
assert (17 % 5, -7 % 5, 22 % 5) == (2, 3, 2) and (22 - 17) % 5 == 0
assert 17 - 5 * math.floor(17 / 5) == 2 and -7 - 5 * math.floor(-7 / 5) == 3 and math.floor(-7 / 5) == -2

C = np.array([3.55, -0.25, 0])    # the ring's centre
RS, RT, RT2 = 1.7, 2.5, 3.18      # slot radius, token orbit, outer orbit


def ang(k):
    """Angle of slot k (slot 0 at the top, counting clockwise)."""
    return PI / 2 - k * TAU / 5


def on(r, a):
    return C + r * np.array([math.cos(a), math.sin(a), 0])


class F04(Base):
    def construct(self):
        # ---- the nesting rule
        rule = X(r"\big\lceil", r"\lceil x/a \rceil", r"/ b \big\rceil", "=", r"\lceil x/(ab) \rceil", color=INK, size=48)
        rule.move_to([0, 2.5, 0])
        self.at("w:nest")
        self.play(Write(rule), run_time=0.9)
        self.at("w:dividing")
        self.play(rule[1].animate.set_color(LILAC), run_time=0.4)
        self.at("w:a times b")
        self.play(rule[4].animate.set_color(LILAC), run_time=0.4)

        # ---- s1 · 23 dots in pairs (12 bundles), the bundles in threes (4); 23 dots in sixes (4)
        x0 = -6.25
        row1 = VGroup()
        for i in range(23):
            p, j = divmod(i, 2)
            row1.add(dot([x0 + p * 0.68 + (p // 3) * 0.2 + j * 0.29, 0.95, 0], color=BLUE, r=0.1))
        pairs = VGroup(*[SurroundingRectangle(VGroup(*row1[2 * p:2 * p + 2]), buff=0.08, corner_radius=0.15)
                         for p in range(12)]).set_stroke(TEAL, 2.5)
        assert len(pairs) == math.ceil(23 / 2) and len(row1[22:]) == 1          # eleven pairs and one alone
        self.at("s1")
        self.play(LaggedStart(*[FadeIn(d, scale=0.4) for d in row1], lag_ratio=0.08), run_time=0.7)
        self.at("w:two")
        self.play(LaggedStart(*[Create(b) for b in pairs], lag_ratio=0.12), run_time=0.9)
        cA = X(r"\lceil 23/2 \rceil = 12", color=AMBER, size=42).move_to([2.75, 1.3, 0], aligned_edge=LEFT)
        self.at("w:twelve")
        self.play(FadeIn(cA, shift=0.15 * LEFT), run_time=0.5)
        trip = VGroup(*[SurroundingRectangle(VGroup(*pairs[3 * g:3 * g + 3]), buff=0.09, corner_radius=0.2)
                        for g in range(4)]).set_stroke(TEAL, 3)
        cB = X(r"\lceil 12/3 \rceil = 4", color=AMBER, size=42).next_to(cA, DOWN, buff=0.28, aligned_edge=LEFT)
        self.at("w:over three")
        self.play(LaggedStart(*[Create(b) for b in trip], lag_ratio=0.2), run_time=0.7)
        self.at("w:four")
        self.play(FadeIn(cB, shift=0.15 * LEFT), run_time=0.5)

        row2 = VGroup()
        for i in range(23):
            g, j = divmod(i, 6)
            row2.add(dot([x0 + g * 2.12 + j * 0.3, -1.25, 0], color=BLUE, r=0.1))
        sixes = VGroup(*[SurroundingRectangle(VGroup(*row2[6 * g:6 * g + 6]), buff=0.1, corner_radius=0.16)
                         for g in range(4)]).set_stroke(TEAL, 3)
        assert len(sixes) == math.ceil(23 / 6) and len(row2[18:]) == 5          # three full and one partial
        cC = X(r"\lceil 23/6 \rceil = 4", color=AMBER, size=42).move_to([2.75, -1.25, 0], aligned_edge=LEFT)
        self.at("w:twenty-three#2")
        self.play(LaggedStart(*[FadeIn(d, scale=0.4) for d in row2], lag_ratio=0.08), run_time=0.6)
        self.at("w:six")
        self.play(LaggedStart(*[Create(b) for b in sixes], lag_ratio=0.2), run_time=0.7)
        self.at("w:as well")
        join = Line(cB[0][-1].get_right() + 0.3 * RIGHT, cC[0][-1].get_right() + 0.3 * RIGHT).set_stroke(GREEN, 3)
        ok = check(s=0.32).next_to(join, RIGHT, buff=0.15)
        self.play(FadeIn(cC, shift=0.15 * LEFT), run_time=0.4)
        self.play(Create(join), Create(ok), run_time=self.fit(0.4, "s2"))

        # ---- s2 · a mod n; the ring of five; 17 walks round to slot 2
        old = VGroup(rule, row1, pairs, trip, row2, sixes, cA, cB, cC, join, ok)
        self.at("s2")
        self.play(old.animate.fade(0.65), run_time=0.4)
        track = Circle(radius=RS).move_to(C).set_stroke(HAIR, 3)
        slots = VGroup()
        for k in range(5):
            s = Circle(radius=0.42).set_stroke(SLATE, 2.4).set_fill(GRID, 1).move_to(on(RS, ang(k)))
            slots.add(VGroup(s, N(str(k), size=30, color=PAPER).move_to(s)))
        ring = VGroup(track, slots)
        modf = X(r"a \bmod n = a - n \lfloor a/n \rfloor", color=INK, size=44).move_to([-6.3, 2.5, 0], aligned_edge=LEFT)
        self.at("w:a mod n")
        self.play(FadeOut(old), Write(modf), FadeIn(ring, scale=0.9), run_time=0.9)

        def token(s):
            c = Circle(radius=0.33).set_stroke(BLUE, 2.5).set_fill(interpolate_color(ManimColor(BG), ManimColor(BLUE), 0.3), 1)
            return VGroup(c, N(s, size=24, color=INK).move_to(c)).move_to(on(RT, ang(0)))

        def walk(tok, steps, r0=RT, r1=None, rt=1.2):
            r1 = r0 if r1 is None else r1

            def upd(m, a):
                m.move_to(on(r0 + (r1 - r0) * a, ang(0) - steps * (TAU / 5) * a))
            return UpdateFromAlphaFunc(tok, upd, run_time=rt, rate_func=smooth)

        def light(k):
            s, n = slots[k]
            return AnimationGroup(s.animate.set_stroke(AMBER, 3).set_fill(interpolate_color(ManimColor(BG), ManimColor(AMBER), 0.25), 1),
                                  n.animate.set_color(AMBER))

        t17 = token("17")
        self.at("w:seventeen")
        self.play(FadeIn(t17, scale=0.6), run_time=0.2)
        self.play(walk(t17, 17), run_time=self.fit(1.2, "w:two"))
        assert 17 % 5 == 2 and 17 // 5 == 3          # three full turns and two more
        rA = X(r"17 \bmod 5 = 17 - 5 \cdot 3 = 2", color=AMBER, size=38).move_to([-6.3, 1.1, 0], aligned_edge=LEFT)
        self.at("w:two")
        self.play(light(2), FadeIn(rA, shift=0.15 * RIGHT), run_time=0.6)

        # ---- s3 · minus seven walks backwards to slot 3; the remainder is always 0 to 4
        tm7 = token("-7")
        self.at("w:minus seven")
        self.play(FadeIn(tm7, scale=0.6), run_time=0.2)
        self.play(walk(tm7, -7), run_time=1.1)
        rng = X(r"0 \le a \bmod n < n", color=PAPER, size=38).move_to([-6.3, 1.85, 0], aligned_edge=LEFT)
        self.at("w:zero to four")
        self.play(FadeIn(rng), LaggedStart(*[Indicate(s[1], color=AMBER, scale_factor=1.4) for s in slots], lag_ratio=0.2),
                  run_time=0.9)
        rB = X(r"-7 \bmod 5 = -7 - 5 \cdot (-2) = 3", color=AMBER, size=38).move_to([-6.3, 0.35, 0], aligned_edge=LEFT)
        self.at("w:three")
        self.play(light(3), FadeIn(rB, shift=0.15 * RIGHT), run_time=0.6)

        # ---- s4 · twenty-two walks to slot 2, beside seventeen; 17 = 22 (mod 5)
        t22 = token("22")
        self.at("w:twenty-two")
        self.play(FadeIn(t22, scale=0.6), run_time=0.2)
        self.play(walk(t22, 22, RT, RT2), run_time=1.3)
        rC = X(r"22 \bmod 5 = 2", color=AMBER, size=38).move_to([-6.3, -0.4, 0], aligned_edge=LEFT)
        self.at("w:same remainder")
        self.play(Indicate(VGroup(t17, t22), color=AMBER, scale_factor=1.15), FadeIn(rC, shift=0.15 * RIGHT),
                  run_time=0.7)
        d = X(r"22 - 17 = 5", color=TEAL, size=40).move_to([-6.3, -1.45, 0], aligned_edge=LEFT)
        eq = X(r"17 \equiv 22 \pmod 5", color=AMBER, size=44).move_to([-6.3, -2.3, 0], aligned_edge=LEFT)
        self.at("w:difference")
        self.play(Write(d), Write(eq), run_time=self.fit(0.9, self.tm["duration"] + 0.25))
        self.finish()
