"""F12 · Your turn: twice, or squared? (S2.5). Pause beat. Device: one teal bar standing for 2ⁿ, copied twice, then
packed into a block of 2ⁿ copies (first use of the block)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# the numbers on screen, checked
assert 2 ** 10 == 1024 and 2 ** 11 == 2048 == 2 * 1024
assert 2 ** 20 == 1_048_576 == 1024 * 1024 and grouped(2 ** 20) == "1,048,576"
assert all(2 ** (n + 1) == 2 * 2 ** n for n in range(1, 200))               # c = 2 works for every n
assert [2 ** (2 * n) // 2 ** n for n in (10, 11, 12)] == [1024, 2048, 4096]  # the copies double with n
BAR_W, BAR_H = 2.4, 0.32
BAR_LEFT = -5.75
BLK_TL = np.array([1.25, 1.45, 0])      # the block's top-left corner stays put as it grows


def block(n_stripes, w, h):
    b = CopyBlock(w=w, h=h, stripes=n_stripes)
    b.move_to(BLK_TL + np.array([w / 2, -h / 2, 0]))
    return b


def copies_tag(tex, blk):
    return X(tex, color=TEAL, size=32).next_to(blk.bars, DOWN, buff=0.22).align_to(blk.bars, LEFT)


class F12(Base):
    def construct(self):
        left = X("2^{n+1}", "= O(2^n)", size=60)
        left[0].set_color(BLUE)
        left[1].set_color(AMBER)
        left.move_to([0, 2.15, 0]).align_to([BAR_LEFT, 0, 0], LEFT)
        right = X("2^{2n}", "= O(2^n)", size=60)
        right[0].set_color(BLUE)
        right[1].set_color(AMBER)
        right.move_to([0, 2.15, 0]).align_to(BLK_TL, LEFT)
        self.at("w:n plus one")
        self.play(Write(left[0]), run_time=0.6)
        self.at("w:two to the two n")
        self.play(Write(right[0]), run_time=0.6)
        q = mixed("Is each one ", "$O(2^n)$", "?", size=28, color=INK)
        q[1].set_color(AMBER)
        qc = card(q, pad=0.25, color=SLATE, fill=GRID).move_to([-4.25, -2.5, 0])
        self.at("w:two to the n")
        self.play(FadeIn(qc, shift=0.2 * UP), run_time=0.6)

        # s1 · your turn: the ring, then only the ring moves
        ring = self.ring()
        self.at("w:turn")
        self.play(FadeIn(ring), run_time=0.4)
        self.countdown()

        # s2 · the first: yes. Two copies of the bar: 2^11 = 2 x 1024, so c = 2
        self.at("s2")
        self.play(FadeOut(ring), run_time=0.4)
        self.at("w:yes")
        self.play(Write(left[1]), run_time=0.6)
        bar = Rectangle(width=BAR_W, height=BAR_H).set_stroke(width=0).set_fill(TEAL, 0.75)
        bar.move_to([BAR_LEFT + BAR_W / 2, 0.85, 0])
        lab10 = VGroup(X(r"2^{10} = 1024", color=TEAL, size=36), note("n = 10"))
        lab10.arrange(RIGHT, buff=0.3).next_to(bar, DOWN, buff=0.25).align_to(bar, LEFT)
        self.at("w:two times")
        self.play(GrowFromEdge(bar, LEFT), FadeIn(lab10), run_time=0.5)
        cp = bar.copy()
        lab11 = X(r"2^{11} = 2048 = 2 \times 1024", color=TEAL, size=36).next_to(bar, DOWN, buff=0.25).align_to(bar, LEFT)
        self.at("w:two to the n")
        self.play(cp.animate.next_to(bar, RIGHT, buff=0.04), rewrite(lab10, lab11, 0.7), run_time=0.7)
        ok = check().next_to(left, RIGHT, buff=0.3)
        c2 = X("c = 2", color=TEAL, size=40).next_to(lab11, DOWN, buff=0.4).align_to(lab11, LEFT)
        assert ok.get_right()[0] < right.get_left()[0] - 0.2
        self.at("w:c equals two")
        self.play(Create(ok), Write(c2), run_time=0.5)

        # s3 · the second: no. 2^{2n} = 2^n copies of 2^n: the bar stacks into a block
        self.at("w:no")
        self.play(Write(right[1]), run_time=0.6)
        blk = block(24, 2.4, 2.4)
        n_note = note("n = 10").next_to(blk.bars, RIGHT, buff=0.25).align_to(blk.bars, UP)
        self.at("w:times")
        self.play(Succession(TransformFromCopy(bar, blk.bars[0], run_time=0.4),
                             LaggedStart(*[FadeIn(b, shift=0.1 * DOWN) for b in blk.bars[1:]], lag_ratio=0.08,
                                         run_time=0.9)))
        self.at("w:ten")
        self.play(FadeIn(n_note), run_time=0.4)
        tag = copies_tag(r"1024 \text{ copies} = 1{,}048{,}576", blk)
        self.at("w:copies")
        self.play(FadeIn(tag, shift=0.1 * UP), run_time=0.6)

        # s4 · the copies double with each step of n; no constant keeps up
        for key, n, k, w in (("w:doubles", 11, 48, 2.9), ("w:step", 12, 96, 3.4)):
            nb = block(k, w, w)
            nt = copies_tag(rf"{2 ** n} \text{{ copies}}", nb)
            nn = note(f"n = {n}").next_to(nb.bars, RIGHT, buff=0.25).align_to(nb.bars, UP)
            assert nn.get_right()[0] < SAFE_X and nt.get_bottom()[1] > SAFE_BOT + 0.2
            self.at(key)
            self.play(ReplacementTransform(blk.bars, nb.bars), ReplacementTransform(tag, nt),
                      ReplacementTransform(n_note, nn), run_time=0.7)
            blk, tag, n_note = nb, nt, nn
        no = cross().next_to(right, RIGHT, buff=0.3)
        assert no.get_right()[0] < SAFE_X
        self.at("w:keep")
        self.play(Create(no), run_time=0.4)
        self.finish()
