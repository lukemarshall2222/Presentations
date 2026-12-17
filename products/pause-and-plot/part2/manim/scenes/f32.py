import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import f31

CX = [-4.75, -3.35, -2.25, -0.55, 1.15]     # (u-v)^2 | = | u^2 | -2uv | +v^2  (centres)
RY = [1.75, 1.2, 0.65, 0.12, -0.38]
RULE_Y = -0.78
SUM_Y = -1.38
SZ = 38


def row(k):
    if k == "dots":
        parts = [r"\vdots", "", r"\vdots", r"\vdots", r"\vdots"]
    else:
        parts = [f"(u_{k} - v_{k})^2", "=", f"u_{k}^2", f"- 2u_{k}v_{k}", f"+ v_{k}^2"]
    g = VGroup()
    for x, p, y in zip(CX, parts, [0] * 5):
        m = X(p, size=SZ, color=PAPER) if p else VectorizedPoint()
        g.add(m.move_to([x, 0, 0]))
    return g


class F32(Base):
    """S17.2 W: add the rows. Each column folds down like an accordion into its sum."""

    def construct(self):
        L = f31.layout()
        tk, q = L["tk"], L["q"]
        rest = VGroup(L["num"], L["xn"], L["vec"], L["tag"])
        self.add(tk, q, rest)
        st = strip(mixed("Use ", "$(u - v)^2 = u^2 - 2uv + v^2$", ", ", "$n$", " times, to prove ",
                         r"$\|U - V\|^2 = \|U\|^2 + \|V\|^2 - 2\,U\cdot V$", " in ", r"$\mathbb{R}^n$",
                         size=22, color=PAPER))
        self.play(to_strip(q, st), FadeOut(rest), tk.glow(0), run_time=0.8)

        rows = []
        for i, (k, y) in enumerate(zip(["1", "2", "3", "dots", "n"], RY)):
            r = row(k)
            for m in r:
                m.set_y(y)
            rows.append(r)
        self.at("1.68s")
        self.play(Write(rows[0]), run_time=0.9)
        for r, key in zip(rows[1:], ("3.52s", "4.36s", "5.76s", "6.40s")):
            self.at(key)
            self.play(FadeIn(r, shift=0.3 * DOWN), run_time=0.4)

        rule = Line([CX[0] - 1.1, RULE_Y, 0], [CX[4] + 0.75, RULE_Y, 0]).set_stroke(SLATE, 2.5)
        self.at("s2")
        self.play(Create(rule), run_time=0.6)

        def fold(c, rt=0.6):
            ents = [r[c].copy() for r in rows]
            self.add(*ents)
            for r in rows:
                r[c].set_opacity(0.2)
            anims = [e.animate.stretch(0.08, 1).set_opacity(0.2).move_to([CX[c], RULE_Y + 0.12, 0]) for e in ents]
            self.play(LaggedStart(*anims[::-1], lag_ratio=0.12), run_time=rt)
            self.remove(*ents)

        res = [X(r"\textstyle\sum_k (u_k - v_k)^2", size=SZ, color=TEAL), X(r"\|U - V\|^2", size=SZ + 4, color=TEAL),
               X(r"\|U\|^2", size=SZ + 4, color=TEAL), X(r"- 2\,U\cdot V", size=SZ + 4, color=TEAL),
               X(r"+ \|V\|^2", size=SZ + 4, color=TEAL)]
        for c, m in zip((0, 0, 2, 3, 4), res):
            m.move_to([CX[c], SUM_Y, 0])
        eq = X("=", size=SZ + 4, color=TEAL).move_to([CX[1], SUM_Y, 0])

        # the left column
        self.at("9.12s")
        fold(0, self.fit(0.75, "9.92s"))
        self.at("9.92s")
        self.play(GrowFromEdge(res[0], UP), run_time=0.6)
        self.at("11.12s")
        self.play(ReplacementTransform(res[0], res[1]), run_time=self.fit(0.9, "12.24s", margin=-0.3))

        # the right columns, one at a time
        self.at("s3")
        self.play(*[r[1].animate.set_opacity(0.2) for r in rows], FadeIn(eq), run_time=0.4)
        for c, key in ((2, "15.76s"), (3, "16.80s"), (4, "18.72s")):
            self.at(self.key_time(key) - 0.55)
            fold(c, 0.5)
            self.at(key)
            self.play(GrowFromEdge(res[c], UP), run_time=0.5)
        self.remove(rule)
        self.add(rule)
        ok = check(color=GREEN).next_to(res[4], RIGHT, buff=0.35)
        self.at("19.84s")
        self.play(Create(ok), run_time=0.4)
        self.at("s4")
        self.play(rise(banner("An identity for numbers, added up n times, becomes an identity for vectors.")))
        self.finish()
