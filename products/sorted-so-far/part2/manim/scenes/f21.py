"""F21 · Cut the deck (S7.1), the outro. Device: the square beside the strip: the felt square against the band
rectangle as n doubles. Callbacks: the fence post (S0.1), the felt square (S0.2), the band rectangle (S4.3) and the
bush (S4.4), each built with the kit's own class so it looks the same."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from kit import *
from _s2b import *

KEYS = [6, 5, 4, 3, 2, 1]          # S0.1's keys
U = 0.19                            # one key's width in the square and the strip below
SQ_DL = np.array([-4.95, -2.35, 0])  # the square's bottom-left corner
ST_DL = np.array([0.55, -2.35, 0])   # the strip's bottom-left corner


def felt_square(n, label):
    sq = FeltSquare(n, U, edge_label="n", area_label=label, grid=True, label_size=30)
    sq.area.set_color(INK)
    return sq.shift(SQ_DL - sq.patch.get_corner(DL))


def band_rect(n):
    r = BandStrip(n, int(math.log2(n)) + 1, unit=U, band_h=U)
    return r.shift(ST_DL - r.get_corner(DL))


class F21(Captions, Base):
    def construct(self):
        passes, final = insertion_passes(KEYS)
        j, state, mv = passes[2]                     # the pass for j = 4 starts from 4 5 6 3 2 1
        assert j == 4 and state == [4, 5, 6, 3, 2, 1] and mv == 3
        for n, sq, st in ((8, 64, 32), (16, 256, 80)):
            assert n * n == sq and n * (int(math.log2(n)) + 1) == st
        assert int(math.log2(16)) + 1 == 5

        # the strip and its fence post (S0.1), small at the top-left: one more pass, one more cell amber
        a = ArrayStrip(state, cell=0.6, name="A", index=False).at([-4.45, 2.2, 0])
        for t in a.slots[:3]:
            t.txt.set_color(AMBER)
        for c in a.cells[:3]:
            c.set_stroke(AMBER, 2.6).set_fill(SORTED_FILL, 1)
        post = FencePost(a, 3)
        self.at("w:insertion")
        self.play(FadeIn(a), FadeIn(post), run_time=0.5)
        self.at("w:one card")
        anim, m = a.insertion_pass(4, run_time=0.7)
        self.play(anim, post.step(4, run_time=0.7), run_time=0.7)
        assert m == 3 and a.values() == passes[3][1]
        tag = post.hang("sorted so far", slot=1, size=25)
        self.at("w:sorted so far")
        self.play(FadeIn(tag, shift=0.1 * DOWN), run_time=0.4)

        # the felt square (S0.2), small, beside it: Theta(n^2)
        small = FeltSquare(6, 0.16, label_size=24)
        small.move_to([-1.05, 2.1, 0])
        th2 = X(r"\Theta(n^2)", color=INK, size=36).next_to(small.patch, RIGHT, buff=0.35)
        self.at("w:n squared")
        self.play(FadeIn(small, shift=0.1 * UP), Write(th2), run_time=0.6)

        # s1 · merge sort cuts the deck: the bush (S4.4), small at the top-right; one card per step
        bush = Bush(4, width=2.5, height=1.15, band_h=0.2, label="n", label_size=24, dot_r=0.045, stroke=2)
        bush.move_to([3.55, 2.15, 0])
        self.at("w:cuts")
        self.play(FadeIn(bush.bands), Create(bush.tree), FadeIn(bush.labels), run_time=0.8)
        steps = VGroup(*[post_tag(s, LILAC, size=20) for s in ("divides", "conquers", "combines")])
        steps.arrange(RIGHT, buff=0.18).next_to(bush.bands, DOWN, buff=0.22)
        for word, t in zip(("w:divides", "w:conquers", "w:combines"), steps):
            self.at(word)
            self.play(FadeIn(t, shift=0.1 * DOWN), run_time=0.35)
        per = VGroup(X(r"\Theta(n)", color=TEAL, size=34), T("per level", size=22, color=DIM)).arrange(RIGHT, buff=0.15)
        per.next_to(steps, DOWN, buff=0.18)
        self.at("w:one card per step")
        self.play(Write(per[0]), FadeIn(per[1]), run_time=0.5)

        # s2 · the square beside the strip: n = 8, n^2 = 64 against n(lg n + 1) = 32
        sq8 = felt_square(8, "n^2 = 64")
        st8 = band_rect(8)
        st_lab = X(r"n(\lg n + 1) = 32", color=TEAL, size=32).next_to(st8, UP, buff=0.22).align_to(st8, LEFT)
        ill = note("illustration").move_to([5.6, -2.75, 0])
        th2_to = X(r"\Theta(n^2)", color=INK, size=36).move_to([SQ_DL[0] + 8 * U, -2.78, 0])
        self.at("w:log n plus one")
        self.play(ReplacementTransform(small, sq8), ReplacementTransform(th2, th2_to),
                  *[TransformFromCopy(bush.bands[k], st8.bands[k]) for k in range(4)], FadeIn(ill), run_time=1.0)
        self.add(st8)
        self.play(FadeIn(st_lab), run_time=0.35)
        thn = X(r"\Theta(n \lg n)", color=AMBER, size=36).move_to([ST_DL[0] + 8 * U, -2.78, 0])
        self.at("w:theta")
        self.play(Write(thn), run_time=0.6)

        # s3 · prove it, count it, compare how they grow: n = 16
        self.at("w:prove")
        self.play(Indicate(tag, color=LILAC, scale_factor=1.12), run_time=0.6)
        self.at("w:count")
        self.play(Indicate(st_lab, color=TEAL, scale_factor=1.1), Indicate(sq8.area, color=INK, scale_factor=1.15),
                  run_time=0.6)
        sq16 = felt_square(16, "n^2 = 256")
        st16 = band_rect(16)
        st_lab16 = X(r"n(\lg n + 1) = 80", color=TEAL, size=32).next_to(st16, UP, buff=0.22).align_to(st16, LEFT)
        self.at("w:compare")
        self.play(ReplacementTransform(sq8, sq16), ReplacementTransform(st8, st16),
                  ReplacementTransform(st_lab, st_lab16),
                  th2_to.animate.move_to([SQ_DL[0] + 8 * U, -2.78, 0]),
                  thn.animate.move_to([ST_DL[0] + 8 * U, -2.78, 0]), run_time=0.8)

        # cut the deck: the square fades to a dashed outline behind the strip, and the title
        title = T("Cut the Deck", size=48, color=AMBER, weight=BOLD)
        dashed = DashedVMobject(sq16.patch.copy().set_fill(opacity=0).set_stroke(SLATE, 2.4), num_dashes=64)
        self.at("w:cut")
        self.play(*[dimmed(m, 0.3) for m in (a, post, tag, bush, steps, per)], FadeOut(ill), run_time=0.6)
        st_end = st16.copy().shift(SQ_DL - st16.get_corner(DL))
        title.move_to([0, -2.78, 0]).align_to([SQ_DL[0], 0, 0], LEFT)
        # beside the strip, not above it: above, it crosses the dashed square's left edge
        lab_end = st_lab16.copy().next_to(st_end, RIGHT, buff=0.3)
        self.at("w:becomes")
        self.play(FadeOut(sq16), FadeIn(dashed), Transform(st16, st_end), Transform(st_lab16, lab_end),
                  FadeOut(th2_to), FadeOut(thn), run_time=0.7)
        self.play(Write(title), run_time=self.fit(0.9, self.tm["duration"] + 0.3))
        self.finish()
