import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

E1, E2 = (1, 3), (2, 1)
assert (E1[0] + E2[0], E1[1] + E2[1]) == (3, 4)
assert 1 * 1 - 3 * 2 == -5


def pin(pt, color=SLATE):
    head = Dot(pt + 0.22 * UP, radius=0.085, color=color)
    stem = Line(pt, pt + 0.2 * UP).set_stroke(color, 2.5)
    return VGroup(stem, head)


class F15(Base):
    """S5.4 Pause: a parallelogram's area. The corners pinned as they are read; countdown ring."""

    def construct(self):
        p = plane((-0.5, 3.6), (-0.5, 4.6), unit=0.88, center=[-4.9, -1.55, 0])
        self.add(p)
        corners = [(0, 0), (1, 3), (2, 1), (3, 4)]
        pins, labs = [], []
        offs = [DL, LEFT, RIGHT, RIGHT]
        for c, d in zip(corners, offs):
            pins.append(pin(p.c2p(*c)))
            labs.append(N(f"({c[0]}, {c[1]})", size=22, color=PAPER).next_to(p.c2p(*c), d, buff=0.18))
        for key, pn, lb in zip(["3.04s", "4.24s", "5.44s", "6.56s"], pins, labs):
            self.at(key)
            self.play(FadeIn(pn, shift=0.3 * DOWN), FadeIn(lb), run_time=0.35)
        q = card(VGroup(T("Area of the parallelogram with corners", size=26, color=INK),
                        N("(0, 0), (1, 3), (2, 1), (3, 4) ?", size=24, color=PAPER)).arrange(DOWN, buff=0.12, aligned_edge=LEFT),
                 pad=0.2, color=AMBER)
        q.move_to([0, -2.6, 0]).align_to([-6.4, 0, 0], LEFT)
        self.at("7.04s")
        self.play(FadeIn(q, shift=0.2 * UP), run_time=0.5)

        # s1: your turn - the ring
        ring = self.ring()
        self.at("8.08s")
        self.play(FadeIn(ring), run_time=0.4)
        self.countdown()

        # s2: the answer
        self.at("s2")
        self.play(FadeOut(ring), run_time=0.4)
        self.at("13.11s")
        self.play(pins[1].animate.set_color(AMBER), pins[2].animate.set_color(AMBER), run_time=0.4)
        a1 = pvec(p, E1)
        a2 = pvec(p, E2)
        self.at("14.67s")
        self.play(GrowArrow(a1), run_time=0.5)
        self.at("16.19s")
        self.play(GrowArrow(a2), run_time=0.5)
        D = Matrix([[1, 2], [3, 1]], left_bracket="|", right_bracket="|",
                   element_to_mobject=lambda v: N(v, size=34, color=BLUE), v_buff=0.75, h_buff=0.9)
        D.get_brackets().set_color(SLATE)
        dl = X(r"\det =", size=42, color=GOLD)
        grp = VGroup(dl, D).arrange(RIGHT, buff=0.2).move_to([1.6, 1.2, 0])
        cols = D.get_columns()
        self.at("17.59s")
        self.play(FadeIn(dl), FadeIn(D.get_brackets()), TransformFromCopy(labs[1], cols[0]), TransformFromCopy(labs[2], cols[1]),
                  run_time=0.7)
        w1 = X(r"1 \cdot 1", size=42, color=INK).next_to(D, RIGHT, buff=0.35)
        self.at("18.75s")
        self.play(FadeIn(w1), run_time=0.4)
        w2 = X(r"-\,3 \cdot 2", size=42, color=INK).next_to(w1, RIGHT, buff=0.15)
        self.at("19.95s")
        self.play(FadeIn(w2), run_time=0.4)
        w3 = X(r"= -5", size=42, color=RED).next_to(w2, RIGHT, buff=0.2)
        self.at("22.19s")
        self.play(FadeIn(w3), run_time=0.4)

        # s3: area five
        par = Polygon(*[p.c2p(*c) for c in ((0, 0), (1, 3), (3, 4), (2, 1))]).set_stroke(RED, 2).set_fill(RED, 0.3)
        par.set_z_index(-1)
        self.at("23.55s")
        self.play(FadeIn(par), run_time=0.5)
        ar = X(r"\text{area} = |-5| = 5", size=44, color=INK).next_to(grp, DOWN, buff=0.6).align_to(grp, LEFT)
        ck = check().next_to(ar, RIGHT, buff=0.25)
        self.at("24.59s")
        self.play(FadeIn(ar), Create(ck), run_time=0.45)
        self.finish()
