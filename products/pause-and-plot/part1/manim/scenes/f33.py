import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from f32 import question, ident, U14, V14


def line(parts, size=42):
    m = X(*parts, size=size, color=INK)
    return m


class F33(Base):
    """S16.2 W: put -V in place of V. An amber -V chip dropped into every V slot; a minus that grows into a plus."""

    def construct(self):
        Q = question()
        for i in (1, 3):
            Q["g"][i].set_color(AMBER); Q["sh"][i].set_color(AMBER)
        self.add(Q["box"], Q["rg"], Q["rs"])
        LX = QX0 + 0.3
        g = ident(-1, size=42).move_to([LX, 1.0, 0], aligned_edge=LEFT)
        g[1].set_color(AMBER); g[3].set_color(AMBER)
        self.open_work("0.00s", Q["box"], [Q["rs"], Q["rg"][0]],
                       r"From the $\|U - V\|^2$ identity, show $\|U + V\|^2 = \|U\|^2 + \|V\|^2 + 2\,U\cdot V$.",
                       "B", "identity", moves=[ReplacementTransform(Q["g"], g)])
        chip = VGroup(RoundedRectangle(corner_radius=0.1, width=0.95, height=0.55).set_stroke(AMBER, 2).set_fill(BG, 1),
                      X("-V", size=34, color=AMBER))
        chip[1].move_to(chip[0]); chip.move_to([LX + 0.6, 1.75, 0])
        self.at("0.72s")
        self.play(FadeIn(chip, scale=0.8), run_time=0.4)
        A = [r"\|U - (-V)\|^2", "=", r"\|U\|^2 +", r"\|-V\|^2", r"- 2\,U\cdot(-V)"]
        B = [r"\|U + V\|^2", "=", r"\|U\|^2 +", r"\|-V\|^2", r"- 2\,U\cdot(-V)"]
        Cc = [r"\|U + V\|^2", "=", r"\|U\|^2 +", r"\|V\|^2", r"- 2\,U\cdot(-V)"]
        D = [r"\|U + V\|^2", "=", r"\|U\|^2 +", r"\|V\|^2", r"+ 2\,U\cdot V"]
        L = [line(x).move_to([LX, 1.0, 0], aligned_edge=LEFT) for x in (A, B, Cc, D)]
        L[0][0][3:7].set_color(AMBER); L[0][3][1:3].set_color(AMBER); L[0][4][4:8].set_color(AMBER)
        slots = [L[0][0][3:7], L[0][3][1:3], L[0][4][4:8]]
        self.at("1.28s")
        self.play(*[TransformFromCopy(chip[1], s) for s in slots], FadeOut(g), FadeIn(VGroup(L[0][0][:3], L[0][0][7:], L[0][1], L[0][2],
                    L[0][3][0], L[0][3][3:], L[0][4][:4])), run_time=0.9)
        cur = L[0]
        self.add(cur)

        def step(nxt, idx, key, rt=0.6):
            nonlocal cur
            self.at(key)
            self.play(*[Transform(cur[i], nxt[i]) for i in range(5)],
                      run_time=rt)
        step(L[1], 0, "2.88s")
        step(L[2], 3, "4.80s")
        self.at("7.68s")
        self.play(Indicate(cur[4], color=AMBER, scale_factor=1.15), run_time=0.6)
        stroke = Line(UP, DOWN).set_stroke(AMBER, 4).scale(0.11).move_to(cur[4][0])
        self.at("8.48s")
        self.play(Create(stroke), run_time=0.3)
        self.play(*[Transform(cur[i], L[3][i]) for i in range(5)], FadeOut(stroke), run_time=self.fit(0.5, "s2"))
        # s2: the clean identity, read out in green
        clean = X(r"\|U + V\|^2 =", r"\|U\|^2", r"+ \|V\|^2", r"+ 2\,U\cdot V", size=44, color=GREEN)
        clean.move_to([LX, -0.05, 0], aligned_edge=LEFT)
        for k, key in zip(range(4), ("10.16s", "12.96s", "14.84s", "16.48s")):
            self.at(key)
            self.play(FadeIn(clean[k], shift=0.1 * RIGHT), run_time=0.4)
        ok = check(s=0.32).next_to(clean, RIGHT, buff=0.3)
        self.at("19.04s")
        self.play(Create(ok), FadeOut(chip), run_time=0.4)
        # s3: the two diagonals of the parallelogram
        O = np.array([2.4, -2.4, 0]); s = 0.85
        P = lambda v: O + s * np.array([v[0], v[1], 0])
        u = vec(P((0, 0)), P(U14), width=5, tip=0.18); v = vec(P((0, 0)), P(V14), width=5, tip=0.18)
        par = Polygon(P((0, 0)), P(U14), P(U14 + V14), P(V14)).set_stroke(BLUE, 1.5, opacity=0.6).set_fill(BLUE, 0.1)
        ul = X("U", size=30, color=BLUE).next_to(u.get_center(), DOWN, buff=0.12)
        vl = X("V", size=30, color=BLUE).next_to(v.get_end(), LEFT, buff=0.08)
        fe = note("for example", size=20).next_to(P((0, 0)), LEFT, buff=0.2)
        self.at("20.24s")
        self.play(FadeIn(par), GrowArrow(u), GrowArrow(v), FadeIn(ul), FadeIn(vl), FadeIn(fe), run_time=0.7)
        dsum = vec(P((0, 0)), P(U14 + V14), color=TEAL, width=5, tip=0.2)
        ddif = vec(P(V14), P(U14), color=TEAL, width=5, tip=0.2)
        ls = X("U", "+", "V", size=30, color=TEAL).next_to(P(U14 + V14), UP, buff=0.1); ls[1].set_color(AMBER)
        ld = X("U", "-", "V", size=30, color=TEAL).next_to(P(U14), RIGHT, buff=0.15); ld[1].set_color(AMBER)
        n1 = X(r"\|U + V\|^2 = 25 = 10 + 5 + 2\cdot5", size=32, color=TEAL)
        n2 = X(r"\|U - V\|^2 = 5 = 10 + 5 - 2\cdot5", size=32, color=TEAL)
        ns = VGroup(n1, n2).arrange(DOWN, aligned_edge=LEFT, buff=0.18).move_to([LX, -1.35, 0], aligned_edge=LEFT)
        self.at("21.76s")
        self.play(GrowArrow(dsum), GrowArrow(ddif), FadeIn(ls), FadeIn(ld), FadeIn(ns), run_time=0.8)
        bn = banner("Swap V for −V, and the identity for a difference becomes the identity for a sum.")
        self.at("s4")
        self.play(rise(bn), run_time=0.6)
        self.finish()
