"""F17 · The Fibonacci squares (S6.1). Showpiece: the Arc golden-ratio construction, squares of sides 1 ... 21 tiling a
21 x 34 rectangle with a quarter Arc in each, joined into one spiral."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# the outline's numbers
FIB = [0, 1]
while len(FIB) < 11:
    FIB.append(FIB[-1] + FIB[-2])
assert FIB == [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55]
PHI, PHIH = (1 + math.sqrt(5)) / 2, (1 - math.sqrt(5)) / 2
assert f"{PHI:.5f}" == "1.61803" and f"{PHIH:.5f}" == "-0.61803"
assert abs(PHI ** 2 - PHI - 1) < 1e-12 and abs(PHIH ** 2 - PHIH - 1) < 1e-12
assert f"{34 / 21:.3f}" == "1.619" and 13 / 8 == 1.625 and f"{21 / 13:.3f}" == "1.615"

# ---- the squares: each new one against the long side of the rectangle so far, turning counter-clockwise
SIDES = FIB[1:9]                       # 1, 1, 2, 3, 5, 8, 13, 21
SQ = [(0, 0, 1)]                       # lower-left corner and side, in Fibonacci units
bx0, by0, bx1, by1 = 0, 0, 1, 1
for s, d in zip(SIDES[1:], "RULDRUL"):
    x0, y0 = {"R": (bx1, by0), "U": (bx0, by1), "L": (bx0 - s, by0), "D": (bx0, by0 - s)}[d]
    SQ.append((x0, y0, s))
    bx0, by0, bx1, by1 = min(bx0, x0), min(by0, y0), max(bx1, x0 + s), max(by1, y0 + s)
assert (bx1 - bx0, by1 - by0) == (34, 21)
assert sum(s * s for _, _, s in SQ) == 34 * 21           # the squares tile the rectangle exactly


def _arc_chain():
    """One counter-clockwise quarter arc per square, each centred on a corner and running between the two corners next
    to it, with every arc ending where the next begins."""
    def cands(x0, y0, s):
        out = []
        for k, c in enumerate([(x0, y0), (x0 + s, y0), (x0 + s, y0 + s), (x0, y0 + s)]):
            a0 = k * PI / 2
            p0 = np.array([c[0] + s * math.cos(a0), c[1] + s * math.sin(a0)])
            p1 = np.array([c[0] + s * math.cos(a0 + PI / 2), c[1] + s * math.sin(a0 + PI / 2)])
            out.append((c, a0, s, p0, p1))
        return out

    def go(i, end, chain):
        if i == len(SQ):
            return [chain]
        return [r for c in cands(*SQ[i]) if end is None or np.linalg.norm(c[3] - end) < 1e-9
                for r in go(i + 1, c[4], chain + [c])]
    sols = go(0, None, [])
    assert len(sols) == 1
    return sols[0]


CHAIN = _arc_chain()
U = 0.175                                          # scene units per Fibonacci unit
OFF = np.array([0.55 + 24 * U, -3.15 + 5 * U, 0])   # the rectangle spans x 0.55 .. 6.5, y -3.15 .. 0.525


def sp(x, y):
    return OFF + U * np.array([x, y, 0])


class F17(Base):
    def construct(self):
        # ---- the rule, in two parts as it is said
        r1 = X(r"F_0 = 0,\ \ F_1 = 1,", color=INK, size=40)
        r2 = X(r"F_i = F_{i-1} + F_{i-2}", color=INK, size=40)
        r1.move_to([-6.3, 2.5, 0], aligned_edge=LEFT)
        r2.next_to(r1, RIGHT, buff=0.35)
        self.at("w:numbers")
        self.play(Write(r1), run_time=1.1)
        self.at("w:sum")
        self.play(Write(r2), run_time=self.fit(1.0, "s1"))

        # ---- s1 · the sequence along the top, one number per number spoken, joined to the two before
        xs = [-5.9 + 1.15 * i for i in range(11)]
        nums = [N(str(v), size=30, color=PAPER).move_to([x, 1.4, 0]) for v, x in zip(FIB, xs)]
        words = ["zero#2", "one#3", "one#4", "two#2", "three#1", "five#1", "eight#1", "thirteen#1", "twenty-one#1",
                 "thirty-four#1", "fifty-five#1"]
        ties = None
        for i, (m, w) in enumerate(zip(nums, words)):
            self.at(f"w:{w}")
            anims = [FadeIn(m, shift=0.15 * DOWN)]
            if i >= 2:
                top = m.get_top() + 0.08 * UP
                new = VGroup(ArcBetweenPoints(nums[i - 2].get_top() + 0.08 * UP, top, angle=-PI * 0.4),
                             ArcBetweenPoints(nums[i - 1].get_top() + 0.08 * UP, top, angle=-PI * 0.6))
                new.set_stroke(LILAC, 2.4)
                anims.append(Create(new))
                if ties is not None:
                    anims.append(FadeOut(ties))
                ties = new
            self.play(*anims, run_time=0.35)
        self.play(FadeOut(ties), run_time=self.fit(0.4, "s2"))

        # ---- s2 · the squares, then one quarter arc in each: a single spiral
        squares = VGroup()
        for x0, y0, s in SQ:
            q = Square(side_length=s * U).move_to(sp(x0 + s / 2, y0 + s / 2))
            q.set_stroke(BLUE, 2.4).set_fill(interpolate_color(ManimColor(BG), ManimColor(BLUE), 0.12), 1)
            squares.add(q)
        labels = VGroup()
        for (x0, y0, s), (c, a0, _, _, _) in zip(SQ, CHAIN):
            if s < 3:                                 # the three smallest squares are too small for a label
                labels.add(VMobject())
                continue
            k = 0.5 if s >= 5 else 0.36               # the 3-square: the label sits inside the arc's corner
            mid = np.array([x0 + s / 2, y0 + s / 2])
            p = np.array(c) + (mid - np.array(c)) * (2 * k)
            labels.add(N(str(s), size=20 if s < 8 else 26, color=PAPER).move_to(sp(*p)))
        self.at("w:squares")
        self.play(FadeIn(squares[0], scale=0.5), run_time=0.35)
        self.play(FadeIn(squares[1], scale=0.5), run_time=0.35)

        def push(i):
            d = "RULDRUL"[i - 1]
            v = {"R": LEFT, "U": DOWN, "L": RIGHT, "D": UP}[d]
            return FadeIn(VGroup(squares[i], labels[i]), shift=-0.25 * v)

        self.at("w:edge to edge")
        self.play(LaggedStart(*[push(i) for i in range(2, 8)], lag_ratio=0.55), run_time=1.4)

        arcs = []
        for c, a0, s, p0, p1 in CHAIN:
            arcs.append(Arc(radius=s * U, start_angle=a0, angle=PI / 2, arc_center=sp(*c)))
        for a, b in zip(arcs, arcs[1:]):
            assert np.linalg.norm(a.get_end() - b.get_start()) < 1e-6          # one continuous spiral
        spiral = VMobject()
        for a in arcs:
            spiral.append_points(a.points)
        spiral.set_stroke(AMBER, 4)
        self.at("w:quarter circle")
        self.play(Create(spiral, rate_func=linear), run_time=1.5)

        # ---- s3 · the 34 x 21 rectangle, and its shape: 34/21 ~ 1.619
        rect = Rectangle(width=34 * U, height=21 * U).move_to(sp(-7, 5.5)).set_stroke(TEAL, 3.4)
        l34 = N("34", size=26, color=TEAL).next_to(rect, UP, buff=0.12)
        l21 = N("21", size=26, color=TEAL).next_to(rect, LEFT, buff=0.12)
        self.at("w:thirty-four by")
        self.play(Create(rect), FadeIn(l34), FadeIn(l21), run_time=0.8)
        q1 = X(r"13/8 = 1.625", color=DIM, size=32)
        q2 = X(r"21/13 \approx 1.615", color=DIM, size=32)
        q3 = X(r"34/21 \approx 1.619", color=TEAL, size=40)
        VGroup(q1, q2, q3).arrange(DOWN, aligned_edge=LEFT, buff=0.22).move_to([-6.3, 0.2, 0], aligned_edge=LEFT)
        self.at("w:one point six one nine")
        self.play(LaggedStart(FadeIn(q1, shift=0.2 * UP), FadeIn(q2, shift=0.2 * UP), FadeIn(q3, shift=0.2 * UP),
                              lag_ratio=0.45), run_time=0.9)

        # ---- s4 · the limit: phi, phi hat, and x^2 = x + 1
        ph = X(r"\phi = \tfrac{1+\sqrt5}{2} \approx 1.61803", color=AMBER, size=38)
        phh = X(r"\hat\phi = \tfrac{1-\sqrt5}{2} \approx -0.61803", color=AMBER, size=38)
        ph.move_to([-6.3, -1.2, 0], aligned_edge=LEFT)
        phh.move_to([-6.3, -1.95, 0], aligned_edge=LEFT)
        self.at("w:golden")
        self.play(Write(ph), run_time=0.9)
        self.at("w:phi hat")
        self.play(Write(phh), run_time=0.8)
        eq = X(r"x^2 = x + 1", color=INK, size=38).move_to([-1.15, -2.78, 0])
        a1 = Arrow(ph.get_right() + 0.1 * RIGHT, eq.get_corner(UR) + 0.3 * LEFT, buff=0.08, stroke_width=3, color=SLATE,
                   tip_length=0.16)
        a2 = Arrow(phh.get_right() + 0.1 * RIGHT, eq.get_corner(UL) + 0.3 * RIGHT, buff=0.08, stroke_width=3, color=SLATE,
                   tip_length=0.16)
        assert eq.get_right()[0] < rect.get_left()[0] - 0.1
        self.at("w:x plus one")
        self.play(Write(eq), GrowArrow(a1), GrowArrow(a2), run_time=self.fit(0.9, self.tm["duration"] + 0.25))
        self.finish()
