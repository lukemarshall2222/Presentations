import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

FN = [r"s_1 = e^{-\rho}", r"s_2 = (1-\rho)\,\rho\, e^{-\rho}", r"d_3 = (3\cos^2\varphi - 1)\,\rho^2e^{-\rho}"]


class F15(Base):
    """S8.1 Q: shapes of orbitals. Each function keeps one colour; each question carries chips for the functions it asks
    about. Pause beat 6."""

    def construct(self):
        box = RoundedRectangle(corner_radius=0.18, width=12.4, height=4.85).set_stroke(SLATE, 1.8).set_fill(GRID, 1)
        box.move_to([QX + 6.2, -0.15, 0])
        self.at("0.00s")
        self.play(FadeIn(box, shift=0.6 * RIGHT), run_time=0.6)
        fns = VGroup(*[X(t, size=36, color=INK) for t in FN])
        for m, x in zip(fns, (-4.9, -1.25, 3.2)):
            m.move_to([x, 1.65, 0])
        self.at("1.84s")
        self.play(LaggedStart(*[Write(m) for m in fns], lag_ratio=0.5), run_time=self.fit(2.2, "5.92s"))
        tag = note("the kind used to describe electron orbitals").next_to(fns, DOWN, buff=0.26).align_to(fns, RIGHT)
        tag.add_to_back(bg_rect(tag, buff=0.05, opacity=1).set_fill(GRID, 1))
        self.at("5.92s")
        self.play(FadeIn(tag), run_time=0.5)

        qs = [mixed("(a) The maximum of ", "$s_1$", ", and its level sets below it?", size=22, color=INK),
              mixed("(b) Which one is zero on a sphere about the origin?", size=22, color=INK),
              mixed("(c) The limits as ", r"$\rho \to \infty$", "?", size=22, color=INK),
              mixed("(d) ", r"$d_3 \ge 0$", " on the ", "$z$", "-axis and inside a double cone: sketch it.", size=22, color=INK),
              mixed("(e) Is ", "$d_3$", " positive or negative outside it?", size=22, color=INK)]
        for k, q in enumerate(qs):
            q.move_to([QX + 0.4, 0.55 - 0.6 * k, 0], aligned_edge=LEFT)
            q.add_to_back(bg_rect(q, buff=0.06, opacity=1).set_fill(GRID, 1))

        # each function keeps one colour; each question carries chips for the functions it asks about,
        # in three columns at the right of the card (no leaders crossing text)
        cols = [AMBER, TEAL, LILAC]
        names = [r"s_1", r"s_2", r"d_3"]
        unders = VGroup(*[Line(m.get_corner(DL) + 0.1 * DOWN, m.get_corner(DR) + 0.1 * DOWN).set_stroke(c, 3)
                          for m, c in zip(fns, cols)])
        CX = [3.6, 4.4, 5.2]

        def chips(q, idx):
            out = VGroup()
            for i in idx:
                t = X(names[i], size=28, color=cols[i])
                r = RoundedRectangle(corner_radius=0.1, width=0.62, height=0.44).set_stroke(cols[i], 1.8).set_fill(cols[i], 0.12)
                out.add(VGroup(r, t).move_to([CX[i], q.get_center()[1], 0]))
            return out
        plan = [("7.60s", 0, [0]), ("11.28s", 1, [0, 1, 2]), ("13.76s", 2, [0, 1, 2]), ("15.52s", 3, [2]), ("17.28s", 4, [2])]
        for n, (key, k, idx) in enumerate(plan):
            ch = chips(qs[k], idx)
            self.at(key)
            anims = [FadeIn(qs[k], shift=0.1 * RIGHT), LaggedStart(*[FadeIn(c, scale=0.8) for c in ch], lag_ratio=0.2)]
            if n == 0:
                anims.append(LaggedStart(*[Create(u) for u in unders], lag_ratio=0.2))
            self.play(*anims, run_time=self.fit(0.7, "s1"))
        self.ask("s1")
        self.finish()
