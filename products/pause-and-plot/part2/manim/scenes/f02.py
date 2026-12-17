import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F02(Base):
    """S1.1 Toolkit: functions of two vectors. The two-slot Linear Machine and its clamp (born here)."""

    def construct(self):
        tk = toolkit1()
        m = tk.machine
        cl = tk.clamp
        self.at("0.24s")
        self.play(FadeIn(tk.box), FadeIn(tk.glows), Write(tk.title), run_time=0.8)
        self.at("1.60s")
        self.play(tk.glow(0, run_time=0.9))
        self.at("2.72s")
        self.play(FadeIn(m, shift=0.3 * LEFT), run_time=0.6)
        r1, r2, r3 = tk.rows
        self.at("4.32s")
        self.play(FadeIn(r1.lab), Write(r1.body), run_time=1.0)

        # the clamp: V held, an arrow tries U; then U held, an arrow tries V
        cU = put_clamp(clamp(), m.slot_pt(0))
        cV = put_clamp(clamp(), m.slot_pt(1))
        start = cl.copy()
        cl_now = cl.copy()
        self.remove(cl)
        arrow = Arrow(LEFT, RIGHT, buff=0, color=BLUE, stroke_width=5, tip_length=0.18).scale(0.35)

        def tryslot(i):
            p = m.slot_pt(i)
            a = arrow.copy().move_to(p + 1.05 * LEFT)
            return a
        aU = tryslot(0)
        self.at("6.16s")
        self.play(ReplacementTransform(cl_now, cV), FadeIn(aU), run_time=0.45)
        self.play(aU.animate(rate_func=there_and_back).shift(0.62 * RIGHT), run_time=self.fit(0.8, "7.44s"))
        self.remove(aU)
        aV = tryslot(1)
        cU2 = cU.copy()
        self.at("7.44s")
        self.play(ReplacementTransform(cV, cU2, path_arc=-0.8), FadeIn(aV), run_time=0.4)
        self.play(aV.animate(rate_func=there_and_back).shift(0.62 * RIGHT), run_time=self.fit(0.5, "8.32s", 0.02))
        self.remove(aV)
        self.at("8.32s")
        self.play(ReplacementTransform(cU2, start), run_time=0.6)
        cl = start

        # s2: the four products
        self.at("9.80s")
        self.play(FadeIn(r2.lab), Write(r2.body[0]), run_time=1.2)
        f2 = r2.body[0]
        self.at("12.56s")
        self.play(LaggedStart(*[Indicate(f2[i], color=LILAC, scale_factor=1.15) for i in (2, 5, 8, 11)], lag_ratio=0.25),
                  run_time=1.2)
        self.at("13.84s")
        self.play(FadeIn(r2.body[1], shift=0.1 * DOWN), run_time=0.6)

        # s3: combinations
        self.at("16.24s")
        self.play(FadeIn(r3.lab), Write(r3.body), run_time=1.0)
        ok = check().next_to(r3.body, RIGHT, buff=0.3)
        self.at("19.04s")
        self.play(Create(ok), run_time=0.4)

        # s4: dock bottom-right
        self.remove(*tk.rows, tk.box, tk.glows, tk.title, m, cl)
        tk.extra.remove(tk.clamp)
        tk.clamp = cl
        tk.extra.add(cl)
        tk.rows[2].add(ok)
        self.add(tk)
        tgt = tk.dock_target()
        self.at("21.12s")
        self.play(FadeTransform(tk, tgt), run_time=0.9)
        self.finish()
