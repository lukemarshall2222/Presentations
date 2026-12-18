"""F19 · True or false (S5.1). Device: eight signposts, one per claim; each turns green or red as it is judged, and a
false one gets a red plate bolted under it with its counterexample. The 2^(2n) block (callback to S2.5)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

CLAIMS = [r"f = O(g) \Rightarrow g = O(f)", r"f + g = \Theta(\min(f, g))", r"f = O(g) \Rightarrow \lg f = O(\lg g)",
          r"f = O(g) \Rightarrow 2^f = O(2^g)", r"f = O(f^2)", r"f = O(g) \Rightarrow g = \Omega(f)",
          r"f = \Theta(f(n/2))", r"f + o(f) = \Theta(f)"]
TRUE = {2, 5, 7}

# the counterexamples on the plates, checked: each ratio outgrows any constant c (tested up to c = 10^6)
for c in (10, 1000, 10 ** 6):
    n = c + 1
    assert n * n > c * n                                   # 1: n = O(n^2), but n^2 is not O(n)
    assert n + n * n > c * n                               # 2: n + n^2 is not Theta(min) = Theta(n)
    k = int(math.log2(c)) + 1
    assert 4 ** k > c * 2 ** k                             # 4: 2n = O(n), but 4^n = 2^(2n) is not O(2^n)
    assert 4 ** k > c * 2 ** k                             # 7: f = 4^n, f(n/2) = 2^n, and 4^n is not O(2^n)
    assert 1 / n > c / (n * n)                             # 5: f = 1/n is not O(1/n^2)
assert all(2 * n <= 2 * n for n in range(1, 100)) and all(4 ** n == 2 ** (2 * n) for n in range(1, 30))
# the true ones, sampled: transpose symmetry; f + o(f) = Theta(f) with f = n^2, o(f) = n
assert all(n * n <= n * n + n <= 2 * n * n for n in range(1, 2000))
assert all(math.log2(n) <= math.log2(n * n) <= 2 * math.log2(n) for n in range(2, 2000))   # lg, with f = n, g = n^2

COL_X = (-4.95, -1.65, 1.65, 4.95)
BOARD_Y = (2.3, -0.7)
BOARD_W, BOARD_H = 3.05, 0.62
CLAIM_SIZE = 24


class Sign(VGroup):
    """A slate signpost: a post standing on the verge and a board holding the claim."""

    def __init__(self, i):
        super().__init__()
        x, y = COL_X[i % 4], BOARD_Y[i // 4]
        self.claim = X(CLAIMS[i], color=INK, size=CLAIM_SIZE)
        self.board = RoundedRectangle(corner_radius=0.1, width=BOARD_W, height=BOARD_H).set_stroke(SLATE, 2.4)
        self.board.set_fill(GRID, 1).move_to([x, y, 0])
        self.claim.move_to(self.board)
        self.ground = y - 1.65
        self.post = Line([x, self.ground, 0], [x, y - BOARD_H / 2, 0]).set_stroke(SLATE, 5)
        self.face = VGroup(self.board, self.claim)
        self.add(self.post, self.face)

    def verdict(self, ok, scale=1.0):
        """The board turns green or red (and, if it had moved forward, steps back): one MoveToTarget on the face."""
        c = GREEN if ok else RED
        self.face.generate_target()
        self.face.target.scale(scale)
        self.face.target[0].set_stroke(c, 3).set_fill(interpolate_color(ManimColor(GRID), ManimColor(c), 0.22), 1)
        return MoveToTarget(self.face)


def plate(sign, lines, block=False):
    """A red plate bolted to the post under a false sign, carrying its counterexample."""
    txt = VGroup(*[X(t, color=INK, size=24) for t in lines]).arrange(DOWN, buff=0.12)
    body = VGroup(txt)
    if block:
        blk = CopyBlock(w=0.5, h=0.5, stripes=8)
        blk.next_to(txt, RIGHT, buff=0.22)
        body.add(blk)
    box = RoundedRectangle(corner_radius=0.08, width=body.width + 0.36, height=body.height + 0.26)
    box.set_stroke(RED, 2.4).set_fill(interpolate_color(ManimColor(BG), ManimColor(RED), 0.14), 1).move_to(body)
    bolts = VGroup(*[Dot(radius=0.035, color=SLATE).move_to(box.get_corner(UP + d) + 0.1 * DOWN - 0.1 * d)
                     for d in (LEFT, RIGHT)])
    g = VGroup(box, body, bolts)
    g.next_to(sign.board, DOWN, buff=0.14)
    return g


class F19(Base):
    def construct(self):
        signs = [Sign(i) for i in range(8)]
        verges = VGroup(*[Line([-6.5, signs[4 * r].ground, 0], [6.5, signs[4 * r].ground, 0]).set_stroke(HAIR, 2)
                          for r in (0, 1)])
        self.at("w:true")
        self.play(FadeIn(verges), LaggedStart(*[GrowFromEdge(s, DOWN) for s in signs], lag_ratio=0.12), run_time=1.3)

        def forward(i):
            s = signs[i]
            s.face.set_z_index(5)
            return s.face.animate.scale(1.12)

        def judge(i, ok, plate_mob=None, run_time=0.7):
            s = signs[i]
            anims = [s.verdict(ok, scale=1 / 1.12)]
            if plate_mob is not None:
                anims.append(FadeIn(plate_mob, shift=0.4 * DOWN))
            return AnimationGroup(*anims, run_time=run_time)

        # s1 · f = O(g) => g = O(f)?  False: n and n^2
        self.at("w:g O of f")
        self.play(forward(0), run_time=0.5)
        p0 = plate(signs[0], [r"f = n,\ g = n^2"])
        self.at("w:false")
        self.play(judge(0, False, p0))
        signs[0].face.set_z_index(0)

        # s2 · f = O(g) => g = Omega(f)?  True: transpose symmetry
        self.at("w:g omega of f")
        self.play(forward(5), run_time=0.5)
        self.at("w:true")
        self.play(judge(5, True, run_time=0.6))
        signs[5].face.set_z_index(0)

        # s3 · f = O(g) => 2^f = O(2^g)?  False: 2n = O(n), but 4^n = 2^(2n) is not O(2^n): the block of copies
        self.at("w:two to the g")
        self.play(forward(3), run_time=0.5)
        p3 = plate(signs[3], [r"f = 2n,\ g = n", r"4^n \ne O(2^n)"], block=True)
        self.at("w:false")
        self.play(judge(3, False, p3, run_time=0.8))
        signs[3].face.set_z_index(0)

        # s4 · f = Theta(f(n/2))?  False: 4^n again
        self.at("w:n over two")
        self.play(forward(6), run_time=0.5)
        p6 = plate(signs[6], [r"f = 4^n:\ f(n/2) = 2^n"])
        self.at("w:false")
        self.play(judge(6, False, p6))
        signs[6].face.set_z_index(0)

        # s5 · f + o(f) = Theta(f)?  True; and the three not spoken turn at once
        self.at("w:little")
        self.play(forward(7), run_time=0.5)
        p1 = plate(signs[1], [r"f = n,\ g = n^2", r"n + n^2 \ne \Theta(n)"])
        p4 = plate(signs[4], [r"f = 1/n"])
        cond = X(r"\text{when } \lg g \ge 1,\ f \ge 1", color=DIM, size=22).next_to(signs[2].board, DOWN, buff=0.16)
        cond.add_to_back(bg_rect(cond, buff=0.06, opacity=1))
        self.at("w:true")
        self.play(judge(7, True, run_time=0.45),
                  LaggedStart(AnimationGroup(signs[1].verdict(False), FadeIn(p1, shift=0.4 * DOWN)),
                              AnimationGroup(signs[2].verdict(True), FadeIn(cond)),
                              AnimationGroup(signs[4].verdict(False), FadeIn(p4, shift=0.4 * DOWN)),
                              lag_ratio=0.25, run_time=1.0), run_time=self.fit(1.1, self.tm["duration"] + 0.3))
        self.finish()
