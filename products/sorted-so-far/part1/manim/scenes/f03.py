"""F03 · Keys in an array (S1.1). Device: one spare pocket beside an array that grows."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

STRIP_Y = -1.55


class F03(Base):
    def construct(self):
        x0 = -6.3
        inp = X(r"\textbf{Input: }", r"\langle a_1, a_2, \dots, a_n \rangle", color=BLUE, size=42)
        inp[0].set_color(INK)
        inp.move_to([x0 + inp.width / 2, 2.4, 0])
        out = X(r"\textbf{Output: }", r"\langle a'_1, a'_2, \dots, a'_n \rangle", color=AMBER, size=42)
        out[0].set_color(INK)
        out.next_to(inp, DOWN, buff=0.32, aligned_edge=LEFT)
        cond = X(r"a'_1", r"\le", r"a'_2", r"\le", r"\dots", r"\le", r"a'_n", color=AMBER, size=42)
        cond.next_to(out[1], DOWN, buff=0.3, aligned_edge=LEFT)
        les = [cond[1], cond[3], cond[5]]
        for m in les:
            m.set_color(INK)

        # the input, a sequence of n numbers
        self.at("w:precise")
        self.play(Write(inp), run_time=1.1)

        # s1 · the output, a reordering; no bigger than the next: each <= lights in turn
        self.at("w:reordering")
        self.play(Write(out), run_time=1.0)
        self.at("w:no bigger")
        self.play(Write(cond), run_time=0.7)
        self.play(*stagger([m.animate.set_color(TEAL) for m in les], lag=0.6), run_time=0.9)

        # s2 · keys: six blue tokens in a loose row
        vals = FIG22
        toks = VGroup(*[N(v, size=34, color=BLUE) for v in vals]).arrange(RIGHT, buff=0.5)
        for k, t in enumerate(toks):
            t.shift(UP * (0.1 if k % 2 else -0.06) + RIGHT * (0.05 if k % 3 == 1 else 0))
        toks.move_to([0.3, 0.1, 0])
        keys_cap = T("keys", size=22, color=DIM, slant=ITALIC).next_to(toks, RIGHT, buff=0.5)
        self.at("w:keys")
        self.play(LaggedStart(*[FadeIn(t, shift=0.15 * DOWN) for t in toks], lag_ratio=0.15), FadeIn(keys_cap), run_time=0.7)

        # array: the strip sets below, and the tokens drop into its cells
        strip = ArrayStrip([None] * 6).move_to([0.3, STRIP_Y, 0])
        strip.shift(UP * (STRIP_Y - strip.boxes.get_center()[1]))
        self.at("w:array")
        self.play(FadeIn(strip.boxes), FadeIn(strip.idx), run_time=0.4)
        drops = []
        for i, t in enumerate(toks, 1):
            drops += strip.put(t, i)
        self.play(*stagger(drops, lag=0.25), FadeOut(keys_cap), run_time=0.8)
        assert strip.values() == FIG22

        # one through n: the index row lights teal left to right; A[1..n] sets at the strip's left
        lab = X(r"A[1\,..\,n]", color=INK, size=38).next_to(strip.boxes, LEFT, buff=0.4)
        self.at("w:one")
        self.play(*stagger([ix.animate.set_color(TEAL) for ix in strip.idx], lag=0.35), FadeIn(lab, shift=0.1 * RIGHT),
                  run_time=0.8)

        # s3 · inside: a dashed outline round the strip, the array
        box = strip.outline()
        arr_cap = T("the array", size=22, color=DIM, slant=ITALIC).next_to(box, DOWN, buff=0.14)
        self.at("w:inside")
        self.play(Create(box), FadeIn(arr_cap), run_time=0.7)

        # constant number: one spare pocket above the strip, outside the outline
        pocket = key_pocket().move_to([strip.pos(2)[0] - 0.42, -0.1, 0])
        pocket.shift(RIGHT * (strip.pos(2)[0] - pocket[0].get_center()[0]))
        self.at("w:constant")
        self.play(FadeIn(pocket, shift=0.1 * DOWN), run_time=0.4)
        # anywhere else, at any time: the 2 lifts into the pocket and drops back
        self.at("w:anywhere")
        two, lift = strip.lift(2, pocket[0].get_center())
        self.play(lift, run_time=0.5)
        self.at("w:time")
        self.play(*strip.put(two, 2), run_time=0.45)
        assert strip.values() == FIG22

        # That's called sorting in place: the strip grows (12 cells, then 24), the pocket stays one slot
        cap = caption("in place: the same few spare slots, however large n is", size=24, color=INK)
        cap.move_to([0, -2.88, 0])
        self.at("w:that's")
        self.play(FadeIn(cap), run_time=0.4)

        def ghosts(a, b, shift):
            g = VGroup()
            for i in range(a, b + 1):
                c = Square(strip.boxes[0].width).set_stroke(SLATE, 2, opacity=0.45).set_fill(GRID, 0.5)
                g.add(c.move_to(strip.pos(i) + shift))
            return g

        assembly = VGroup(strip, lab, box, arr_cap, pocket)
        dx = RIGHT * (-4.45 - strip.pos(1)[0])
        g12 = ghosts(7, 12, dx)
        self.at("w:sorting")
        box12 = SurroundingRectangle(VGroup(strip.boxes, strip.idx, g12.copy().shift(-dx)), buff=0.16, corner_radius=0.08)
        box12 = DashedVMobject(box12, num_dashes=90).set_stroke(SLATE, 2).shift(dx)
        self.play(VGroup(strip, lab, arr_cap, pocket).animate.shift(dx), Transform(box, box12),
                  FadeIn(g12, lag_ratio=0.15), run_time=self.fit(0.6, "w:place"))
        assembly.add(g12)

        # 24 cells: everything shrinks to half about the strip's left end; the pocket is still one slot
        self.at("w:place")
        # (only the cells shrink; the labels keep their size, and A[1..n] makes way)
        piv = strip.boxes[0].get_left()
        k = 0.62
        sh = RIGHT * (-6.15 - piv[0])

        def f(p):
            return piv + k * (np.array(p) - piv) + sh
        new_box = f(pocket[0].get_center())
        key_to = new_box + LEFT * (k * pocket[0].width / 2 + 0.14 + pocket[1].width / 2)
        cap_to = [f(strip.boxes.get_center())[0], f(box.get_bottom())[1] - 0.26, 0]
        self.play(VGroup(strip, box, g12, pocket[0]).animate.scale(k, about_point=piv).shift(sh), FadeOut(lab),
                  pocket[1].animate.move_to(key_to), arr_cap.animate.move_to(cap_to), run_time=0.45)
        g24 = ghosts(13, 24, ORIGIN)
        box24 = DashedVMobject(SurroundingRectangle(VGroup(strip.boxes, strip.idx, g12, g24), buff=0.1, corner_radius=0.06),
                               num_dashes=120).set_stroke(SLATE, 2)
        self.play(FadeIn(g24, lag_ratio=0.1), Transform(box, box24), run_time=0.45)
        self.finish()
