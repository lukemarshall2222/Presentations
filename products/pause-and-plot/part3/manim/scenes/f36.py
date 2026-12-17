import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

Nb = np.cross([0, 1, 1], [-3, 0, 0])
assert (Nb == np.array([0, -3, 3])).all()
assert Nb @ np.array([0, 1, 1]) == 0 and Nb @ np.array([-3, 0, 0]) == 0
assert np.array([1, -3, 5]) @ np.array([1, 1, 1]) == 3


class F36(Base):
    """S18.2 W: one normal, one point. The normal's entries drop into the blanks; the point decides the last one."""

    def construct(self):
        self.add(strip("Three planes: write each as ", "$ax + by + cz = d$"))
        tk = tk_geo().mini()
        self.add(tk)
        tp = template(size=44).move_to([-2.6, 1.6, 0])
        self.add(tp)
        bl = tp.blanks
        tn = tag("normal", color=TEAL, size=22).next_to(VGroup(bl[0], bl[2]), UP, buff=0.12)
        tpt = tag("point", color=AMBER, size=22).next_to(bl[3], UP, buff=0.12)
        self.at("1.28s")
        self.play(FadeIn(tn), tk.glow(TK_GEO["plane"]), run_time=0.4)
        self.at("2.40s")
        self.play(FadeIn(tpt), run_time=0.4)
        fill = [None] * 4

        def drop(vals, idx, rt=0.5, color=TEAL):
            anims = []
            for v, i in zip(vals, idx):
                m = X(v, size=38, color=color).move_to(bl[i])
                if fill[i] is not None:
                    anims.append(FadeOut(fill[i], shift=0.2 * DOWN))
                anims.append(FadeIn(m, shift=0.4 * DOWN))
                fill[i] = m
            self.play(*anims, run_time=rt)

        AX = 4.35
        def ans(tex, lab, y):
            m = X(tex, size=36, color=INK)
            m.move_to([AX, y, 0])
            return VGroup(m, answer(m, label=lab))

        self.at("4.64s")
        drop(["1", "0", "0"], [0, 1, 2])
        self.at("6.96s")
        drop(["0"], [3], rt=0.4, color=AMBER)
        a1 = ans("x = 0", "(a)", 0.75)
        self.play(FadeIn(a1), run_time=self.fit(0.4, "s2"))
        # (b)
        x0 = -6.4
        cells = X(r"(0, 1, 1)\quad(-3, 0, 0)", size=34, color=INK).move_to([x0, 0.55, 0], aligned_edge=LEFT)
        self.at("9.60s")
        self.play(FadeIn(cells), run_time=0.5)
        cr = X(r"(0,1,1)\times(-3,0,0) = (1\cdot0 - 1\cdot0,\ 1\cdot(-3) - 0\cdot0,\ 0\cdot0 - 1\cdot(-3))", size=30, color=INK)
        cr.move_to([x0, -0.25, 0], aligned_edge=LEFT)
        self.at("12.88s")
        self.play(Write(cr), run_time=1.0)
        res = X("=", "(", "0", ",\\ ", "-3", ",\\ ", "3", ")", size=34, color=INK)
        res.move_to([x0 + 2.45, -1.0, 0], aligned_edge=LEFT)
        self.play(FadeIn(VGroup(res[0], res[1], res[3], res[5], res[7])), run_time=self.fit(0.3, "14.08s"))
        for i, w in ((2, "14.08s"), (4, "14.80s"), (6, "15.76s")):
            self.at(w)
            self.play(FadeIn(res[i], shift=0.15 * DOWN), run_time=0.3)
        self.at("16.64s")
        drop(["0", "-3", "3"], [0, 1, 2], rt=0.5)
        drop(["0"], [3], rt=0.3, color=AMBER)
        a2 = ans("y = z", "(b)", -0.25)
        self.at("17.84s")
        self.play(FadeIn(a2), run_time=0.5)
        ch = VGroup(X(r"-3\cdot1 + 3\cdot1 = 0", size=30, color=INK), check(s=0.26),
                    X(r"0 = 0", size=30, color=INK), check(s=0.26)).arrange(RIGHT, buff=0.2)
        ch[2].shift(0.3 * RIGHT); ch[3].shift(0.3 * RIGHT)
        ch.move_to([x0, -1.75, 0], aligned_edge=LEFT)
        self.at("19.28s")
        self.play(FadeIn(ch), run_time=0.5)
        # (c)
        self.play(FadeOut(VGroup(cells, cr, res, ch)), run_time=self.fit(0.4, "22.44s"))
        self.at("22.44s")
        drop(["1", "-3", "5"], [0, 1, 2])
        self.at("24.04s")
        self.play(Indicate(bl[3], color=AMBER, scale_factor=1.3), FadeOut(fill[3]), run_time=0.5)
        fill[3] = None
        pl = X(r"1 - 3 + 5", size=34, color=AMBER).next_to(bl[3], DOWN, buff=0.3)
        pl.shift((min(2.2 - pl.get_right()[0], 0)) * RIGHT)
        self.at("25.52s")
        self.play(Write(pl), run_time=0.6)
        self.at("27.76s")
        drop(["3"], [3], rt=0.3, color=AMBER)
        a3 = ans("x - 3y + 5z = 3", "(c)", -1.25)
        self.play(FadeIn(a3), run_time=self.fit(0.4, "28.48s"))
        bn = banner("A plane is one normal vector and one point.")
        self.at("28.48s")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
