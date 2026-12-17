import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F30(Base):
    """S10.1 One move, everywhere: the machine's side relabelled four times, each old label filed into a list."""

    def construct(self):
        m = Machine("", w=4.0, h=2.8).move_to([-1.6, 0.3, 0])
        cm = m.body.get_center() + 0.1 * RIGHT
        q = VGroup(X("E_n", size=36, color=BLUE), X(r"\dots", size=36, color=BLUE), X("E_2", size=36, color=BLUE),
                   X("E_1", size=36, color=BLUE)).arrange(RIGHT, buff=0.22)
        q.next_to(m.slot, LEFT, buff=0.25)
        self.at("1.76s")
        self.play(FadeIn(m), FadeIn(q, shift=0.2 * RIGHT), run_time=0.6)

        rows = VGroup()
        pairs = [("linear function", "dot product"), ("linear map", "matrix"), ("three rules", "determinant"),
                 ("determinant", "cross product")]
        for a, b in pairs:
            rows.add(VGroup(T(a, size=26, color=INK), X(r"\rightarrow", size=34, color=DIM), T(b, size=26, color=INK)).arrange(RIGHT, buff=0.2))
        rows.arrange(DOWN, buff=0.42, aligned_edge=LEFT).move_to([3.9, 0.3, 0]).align_to([1.55, 0, 0], LEFT)

        def side(mob):
            return mob.move_to(cm)

        # mini Three Rules card for the side (head and the three numerals only, so its text stays readable)
        mini = VGroup(T("three rules", size=26, color=GOLD, weight=BOLD),
                      T("(i)  (ii)  (iii)", size=24, color=DIM)).arrange(DOWN, buff=0.12)
        mini = VGroup(RoundedRectangle(corner_radius=0.12, width=mini.width + 0.45, height=mini.height + 0.35)
                      .set_stroke(GOLD, 2).set_fill(GRID, 1), mini)
        mini[1].move_to(mini[0])
        steps = [  # (first label, key), (second label, key)
            ((X(r"\ell(U)", size=50, color=LILAC), "2.72s"), (X(r"C \cdot U", size=50, color=TEAL), "4.44s")),
            ((X(r"F(V)", size=50, color=LILAC), "6.32s"), (X(r"MV", size=50, color=TEAL), "7.04s")),
            ((mini, "8.40s"), (X(r"\det", size=50, color=GOLD), "9.16s")),
            ((X(r"\det[\,\cdot\ V\ W\,]", size=50, color=GOLD), "10.48s"), (X(r"V \times W", size=50, color=TEAL), "11.68s")),
        ]
        cur = None
        for k, ((a, ka), (b, kb)) in enumerate(steps):
            side(a); side(b)
            self.at(ka)
            if cur is None:
                self.play(FadeIn(a), run_time=0.4)
            else:
                self.play(ReplacementTransform(cur, a), run_time=0.4)
            self.at(kb)
            self.play(ReplacementTransform(a, b), run_time=0.4)
            self.play(TransformFromCopy(b, rows[k]), run_time=self.fit(0.5, steps[k + 1][0][1] if k < 3 else "12.88s"))
            cur = b

        # Decide what happens to the unit vectors: they go in, one after another
        order = [q[3], q[2], q[1], q[0]]
        self.at("12.88s")
        self.play(LaggedStart(*[Succession(it.animate.move_to(m.slot_pt()).scale(0.6), FadeOut(it, run_time=0.1))
                                for it in order], lag_ratio=0.35), run_time=1.6)
        self.at("15.36s")
        self.play(*[r.animate.set_color(GOLD) for r in rows], run_time=0.5)
        self.finish()
