"""F09 · Logs lose to any power (S3.2). Device: a scoreboard of lg^2 n against sqrt n whose leader changes at 65,536.
Ends with lg n, lg^2 n and sqrt n clicking onto the growth rail."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

lg = math.log2
# the outline's numbers: ln 1.5 ~ 0.405, between 1/3 and 1/2
assert f"{math.log(1.5):.3f}" == "0.405" and 1 / 3 < math.log(1.5) < 1 / 2
assert abs((0.5 / 1.5) - 1 / 3) < 1e-12
# the scoreboard: (n, lg^2 n, sqrt n); lg^2 n leads below 65,536, they tie there, sqrt n leads from then on
ROWS = [(2 ** 4, "16"), (2 ** 8, "256"), (2 ** 12, "4{,}096"), (2 ** 16, "65{,}536"), (2 ** 20, "1{,}048{,}576"),
        (2 ** 40, "2^{40}")]
VALS = [(int(lg(n) ** 2), math.isqrt(n)) for n, _ in ROWS]
assert VALS == [(16, 4), (64, 16), (144, 64), (256, 256), (400, 1024), (1600, 1048576)]
assert all(math.isqrt(n) ** 2 == n for n, _ in ROWS)
assert all(math.sqrt(n) > lg(n) ** 2 for n in [2 ** 16 + 1, 2 ** 17, 2 ** 24, 2 ** 100, 2 ** 400])

CX = [-4.25, -1.75, 0.75]        # column centres: n, lg^2 n, sqrt n
CW = 2.3                         # cell width
HY, RH = 0.72, 0.5               # header row y, row height


def cell(i, r, s, color=PAPER):
    """Cell text for column i, row r: a comma-grouped number, or MathTex for 2^{40}."""
    m = X(s, color=color, size=38) if "^" in s else N(s.replace("{,}", ","), size=26, color=color)
    return m.move_to([CX[i], HY - (r + 1) * RH, 0])


def cell_bg(i, r, color):
    return RoundedRectangle(corner_radius=0.06, width=CW - 0.14, height=RH - 0.08).set_stroke(color, 1.6) \
        .set_fill(interpolate_color(ManimColor(BG), ManimColor(color), 0.22), 1).move_to([CX[i], HY - (r + 1) * RH, 0])


class F09(Base):
    def construct(self):
        rail = GrowthRail("F09")
        self.add(rail)

        # ---- ln(1 + x) for small x: at one half, 1/3 <= 0.405 <= 1/2
        ser = X(r"\ln(1 + x)", r"= x - \tfrac{x^2}{2} + \tfrac{x^3}{3} - \cdots", size=40)
        ser.move_to([-6.3, 2.5, 0], aligned_edge=LEFT)
        self.at("w:logs")
        self.play(Write(ser[0]), run_time=0.7)
        self.at("w:natural log")
        self.play(Write(ser[1]), run_time=1.2)

        x0, x1, ry = -6.0, -1.6, 1.15

        def rx(v):
            return x0 + (x1 - x0) * v / 0.6

        rule = Line([x0, ry, 0], [x1, ry, 0]).set_stroke(SLATE, 3)
        ends = VGroup(*[Line([rx(v), ry - 0.1, 0], [rx(v), ry + 0.1, 0]) for v in (0, 0.6)]).set_stroke(SLATE, 3)
        endl = VGroup(N("0", size=20, color=DIM).next_to([rx(0), ry - 0.1, 0], DOWN, buff=0.1),
                      N("0.6", size=20, color=DIM).next_to([rx(0.6), ry - 0.1, 0], DOWN, buff=0.1))
        m3, m5, ml = [Line([rx(v), ry - 0.17, 0], [rx(v), ry + 0.17, 0]) for v in (1 / 3, 1 / 2, math.log(1.5))]
        m3.set_stroke(TEAL, 4)
        m5.set_stroke(TEAL, 4)
        ml.set_stroke(BLUE, 5)
        l3 = X(r"\tfrac13", color=TEAL, size=32).next_to(m3, UP, buff=0.1)
        l5 = X(r"\tfrac12", color=TEAL, size=32).next_to(m5, UP, buff=0.1)
        lb = N("0.405", size=22, color=BLUE).next_to(ml, DOWN, buff=0.1)
        ineq = X(r"\tfrac{x}{1+x}", r"\le", r"\ln(1+x)", r"\le", "x", size=40).move_to([-0.9, ry + 0.05, 0],
                                                                                        aligned_edge=LEFT)
        ineq[0].set_color(TEAL)
        ineq[2].set_color(BLUE)
        ineq[4].set_color(TEAL)
        at = mixed("at ", "$x = \\tfrac12$", size=22, color=DIM).next_to(ineq, DOWN, buff=0.18).align_to(ineq, LEFT)
        self.at("w:one half")
        self.play(Create(rule), Create(ends), FadeIn(endl), Create(m3), Create(m5), Create(ml), FadeIn(l3),
                  FadeIn(l5), FadeIn(lb), FadeIn(ineq), FadeIn(at), run_time=0.8)
        self.at("w:zero point four")
        self.play(Indicate(VGroup(ml, lb), color=BLUE, scale_factor=1.3), run_time=0.6)

        # ---- s1 · put lg n for n in n^b = o(a^n)
        oldA = VGroup(ser, rule, ends, endl, m3, m5, ml, l3, l5, lb, ineq, at)
        self.at("s1")
        self.play(FadeOut(oldA), run_time=0.5)
        v1 = X("n", "^b", "=", "o(", "a", "^n", ")", size=46)
        v2 = X(r"(\lg n)", "^b", "=", "o(", "a", r"^{\lg n}", ")", size=46)
        v3 = X(r"(\lg n)", "^b", "=", r"o\big(", r"(2^a)", r"^{\lg n}", r"\big)", r"= o(n^a)", size=46)
        for v in (v1, v2, v3):
            v.move_to([-6.3, 2.45, 0], aligned_edge=LEFT)
        for v in (v2, v3):
            v[0].set_color(LILAC)
            v[5].set_color(LILAC)
        v3[4].set_color(LILAC)
        self.play(Write(v1), run_time=self.fit(0.8, "w:log n for n"))   # straight after the fade: no empty frame
        self.at("w:log n for n")
        self.play(Indicate(VGroup(v1[0], v1[5]), color=LILAC, scale_factor=1.25), run_time=0.7)
        self.at("w:exponentials")
        self.play(*[ReplacementTransform(a, b) for a, b in zip(v1, v2)], run_time=0.8)
        self.at("w:any power")
        self.play(*[ReplacementTransform(a, b) for a, b in zip(v2, v3[:7])], FadeIn(v3[7], shift=0.15 * LEFT),
                  run_time=0.9)
        res = X(r"\lg^b n = o(n^a)", color=AMBER, size=46).move_to([-6.15, 1.5, 0], aligned_edge=LEFT)
        resb = boxed(res, color=AMBER)
        self.at("w:positive power")
        self.play(Write(res), Create(resb), run_time=0.9)

        # ---- s2 · polylogarithmically bounded
        poly = mixed("polylogarithmically bounded: ", "$O(\\lg^k n)$", size=24, color=INK)
        poly.next_to(resb, RIGHT, buff=0.45)
        self.at("w:polylogarithm")
        self.play(FadeIn(poly, shift=0.1 * UP), run_time=0.6)

        # ---- s3 · the scoreboard: lg^2 n leads, then they tie at 65,536
        frame = RoundedRectangle(corner_radius=0.14, width=3 * CW + 0.2, height=7 * RH + 0.2)
        frame.set_stroke(HAIR, 1.6).set_fill(GRID, 0.5).move_to([CX[1], HY - 3 * RH, 0])
        rule2 = Line([CX[0] - CW / 2, HY - RH / 2, 0], [CX[2] + CW / 2, HY - RH / 2, 0]).set_stroke(SLATE, 1.6)
        heads = VGroup(X("n", color=BLUE, size=36), X(r"\lg^2 n", color=INK, size=36), X(r"\sqrt n", color=INK, size=36))
        for i, h in enumerate(heads):
            h.move_to([CX[i], HY, 0])
        self.at("w:log squared")
        self.play(FadeIn(frame), Create(rule2), FadeIn(heads), run_time=0.6)

        def row(r, lead):
            """Row r's cells and (lit) backgrounds; lead is 1 (lg^2 n), 2 (sqrt n) or 0 (a tie, both amber)."""
            n_lab, (a, b) = ROWS[r][1], VALS[r]
            cols = {1: (GREEN, PAPER), 2: (PAPER, GREEN), 0: (AMBER, AMBER)}[lead]
            bgs = VGroup(*[cell_bg(i, r, GREEN if lead else AMBER) for i in (1, 2) if lead in (0, i)])
            cells = VGroup(cell(0, r, n_lab, BLUE), cell(1, r, fmt(a), cols[0]), cell(2, r, fmt(b), cols[1]))
            return bgs, cells

        first = [row(r, 1) for r in range(3)]
        self.at("w:root n")
        self.play(LaggedStart(*[AnimationGroup(FadeIn(bg), FadeIn(c, shift=0.1 * DOWN)) for bg, c in first],
                              lag_ratio=0.35), run_time=1.2)
        tb, tc = row(3, 0)
        self.at("w:tie")
        self.play(FadeIn(tb), FadeIn(tc[0], shift=0.1 * DOWN), run_time=0.5)
        self.at("w:two hundred")
        self.play(FadeIn(tc[1]), FadeIn(tc[2]), run_time=0.3)
        self.play(Indicate(VGroup(tc[1], tc[2]), color=AMBER, scale_factor=1.3), run_time=0.6)

        # ---- s4 · root n pulls ahead and stays ahead; lg n, lg^2 n and sqrt n click onto the rail
        pb, pc = row(4, 2)
        self.at("w:pulls ahead")
        self.play(FadeIn(pb), FadeIn(pc, shift=0.1 * DOWN), run_time=0.5)
        self.play(rail.slide_in(0.5), run_time=self.fit(0.5, "w:stays"))
        sb, sc = row(5, 2)
        self.at("w:stays")
        self.play(FadeIn(sb), FadeIn(sc, shift=0.1 * DOWN), run_time=0.4)
        self.play(rail.click(*RAIL_PLACED["F09"]), run_time=self.fit(1.3, self.tm["duration"] + 0.25))
        self.finish()
