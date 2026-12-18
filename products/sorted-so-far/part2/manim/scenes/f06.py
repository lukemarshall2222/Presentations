"""F06 · Sentinels (S2.1). Device: an infinity card at the floor of each pile."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from kit import *
from _s2a import Stage, floor_stripe, pulse_cells

VALS = [2, 4, 5, 7, 1, 2, 3, 6]        # A[9..16], the merge of Figure 2.3
P, Q, R = 9, 12, 16
CW = 0.62                              # cell size of A, L and R
X0 = 0.78                              # left edge of the three strips (right of the listing)
CX = 3.3                               # centre of the right-hand stage (captions, readout)


class F06(Stage, Base):
    def construct(self):
        n1, n2 = Q - P + 1, R - Q
        lv, rv = VALS[:n1], VALS[n1:]
        assert (n1, n2) == (4, 4) and lv == sorted(lv) and rv == sorted(rv)
        trace = merge_trace(lv, rv)
        assert len(trace) == R - P + 1 == 8 and "".join(s for s, _ in trace) == "RLRRLLRL"

        # the listing at the left; the array A[9..16] at the right, its three positions marked
        lst = Listing(MERGE, size=20, pitch=0.27)
        lst.move_to([-6.62 + lst.width / 2, -0.12, 0])
        self.at("w:merge")
        self.play(FadeIn(lst, shift=0.12 * RIGHT), run_time=0.6)

        a = ArrayStrip(VALS, start=P, cell=CW, name="A").at([X0 + 4 * CW, 1.62, 0])
        self.at("w:array")
        self.play(FadeIn(a, shift=0.12 * DOWN), run_time=0.5)
        mk = [a.marker(m, i) for m, i in (("p", P), ("q", Q), ("r", R))]
        self.at("w:p")
        self.play(LaggedStart(*[GrowFromEdge(m, UP) for m in mk], lag_ratio=0.9), run_time=self.fit(1.0, "w:where"))
        self.at("w:p through q")
        self.play(a.restyle(P, Q, "sorted"), run_time=0.45)
        self.at("w:q plus one")
        self.play(a.restyle(Q + 1, R, "sorted"), *self.stage("each run already sorted", CX, rt=0.45),
                  run_time=0.45)

        # s1 · the runs copy down into L and R, each with one extra slot
        L = ArrayStrip([None] * (n1 + 1), cell=CW, name="L", kind="sorted").at([X0 + 2.5 * CW, -0.12, 0])
        Rs = ArrayStrip([None] * (n2 + 1), cell=CW, name="R", kind="sorted").at([X0 + 2.5 * CW, -1.52, 0])
        for s in (L, Rs):
            s.cells[-1].set_stroke(SLATE, 2).set_fill(BG, 1)          # the extra slot: a plain empty cell
        copies = [a.tok(P + k).copy() for k in range(n1)] + [a.tok(Q + 1 + k).copy() for k in range(n2)]
        dests = [L.pos(1 + k) for k in range(n1)] + [Rs.pos(1 + k) for k in range(n2)]
        for c in copies:
            c.set_z_index(4)                  # over the new cells as they fade in
        bar = lst.bar(1, 7)
        self.at("s1")                     # "It copies": the copy starts on the cue, so it lands by "copies"
        self.play(FadeIn(L), FadeIn(Rs), FadeIn(bar), *[Slide(c, d) for c, d in zip(copies, dests)],
                  *self.stage("copy the two runs into new arrays L and R", CX, rt=0.5), run_time=0.5)
        self.remove(*copies)
        for k in range(n1):
            L.put(1 + k, lv[k], "sorted")
        for k in range(n2):
            Rs.put(1 + k, rv[k], "sorted")
        assert L.values()[:n1] == lv and Rs.values()[:n2] == rv
        self.at("w:extra")
        self.play(*[Restyle(s.cells[-1], lambda c: c.set_stroke(LILAC, 3.2)) for s in (L, Rs)], run_time=0.4)

        # s2 · the device: an infinity card at the floor of each pile
        floors = VGroup(floor_stripe(L, n1 + 1), floor_stripe(Rs, n2 + 1))
        inf_l, inf_r = L.put(n1 + 1, "inf"), Rs.put(n2 + 1, "inf")
        self.at("w:sentinel")
        self.play(Appear(inf_l, shift=0.55 * DOWN), Appear(inf_r, shift=0.55 * DOWN),
                  Create(floors, rate_func=squish_rate_func(smooth, 0.4, 1.0)),
                  *self.stage(mixed("sentinel: an ", "$\\infty$", " card at the floor of each pile", size=22,
                                    color=DIM), CX, rt=0.6), run_time=0.6)
        self.at("w:infinity")
        self.play(lst.bar_to(bar, 8, 9), run_time=0.4)

        # s3 · the code never asks whether a pile is empty
        tag = post_tag("pile empty?", RED, size=22).move_to([5.35, (L.pos(1)[1] + Rs.pos(1)[1]) / 2, 0])
        strike = Line(tag.get_left() + LEFT * 0.08, tag.get_right() + RIGHT * 0.08).set_stroke(RED, 4)
        self.at("w:empty")
        self.play(FadeIn(tag, shift=0.1 * DOWN), run_time=0.3)
        rt = self.fit(0.4, "w:both")
        self.play(Create(strike), *self.stage(mixed("$\\infty$", " is never taken while a real card shows",
                                                    size=22, color=DIM), CX, rt=rt), run_time=rt)
        self.at("w:both")
        self.play(*[Restyle(t, lambda m: m[0].set_stroke(INK, 5), rate_func=there_and_back) for t in (inf_l, inf_r)],
                  run_time=0.6)
        self.at("w:every real")
        self.play(pulse_cells(L, 1, n1), pulse_cells(Rs, 1, n2), run_time=0.6)

        # s4 · so the loop just runs r - p + 1 steps
        self.at("w:loop")
        self.play(lst.bar_to(bar, 12, 17), FadeOut(tag), FadeOut(strike), run_time=0.4)
        rd = VGroup(X(r"r - p + 1 = 16 - 9 + 1 = 8", color=TEAL, size=36), T("steps", size=24, color=DIM))
        rd.arrange(RIGHT, buff=0.22).move_to([CX, -2.72, 0])
        rd[1].align_to(rd[0], DOWN)
        self.at("w:r minus")
        self.play(Write(rd[0]), FadeIn(rd[1]), *self.unstage(rt=0.7), run_time=0.7)
        self.finish()
