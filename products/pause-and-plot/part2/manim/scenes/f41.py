import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import f40

AV, BV = 4, -2
assert abs(AV - BV) == 6 and abs(AV) <= abs(AV - BV) + abs(BV) and abs(abs(AV) - abs(BV)) == 2
XV, YV = np.array([4.0, 1.0]), np.array([1.0, 2.0])
NX, NY, NXY = np.linalg.norm(XV), np.linalg.norm(YV), np.linalg.norm(XV - YV)
assert (f"{NX:.2f}", f"{NY:.2f}", f"{NXY:.2f}", f"{NX - NY:.2f}") == ("4.12", "2.24", "3.16", "1.89")
assert NX - NY <= NXY

X0 = -6.3
SZ = 34


class F41(Base):
    """S21.2 W: one detour, read four ways. A detour on a number line, then the triangle's sides laid together."""

    def construct(self):
        L = f40.layout()
        tk, q = L["tk"], L["q"]
        rest = VGroup(L["labs"], L["ts"], L["br"], L["nb"], L["vt"])
        self.add(tk, q, rest)
        st = strip(mixed("Use ", r"$|a + b| \le |a| + |b|$", " to prove (a)–(c) for numbers, and (d) ",
                         r"$\big|\,\|X\| - \|Y\|\,\big| \le \|X - Y\|$", size=22, color=PAPER))
        self.play(to_strip(q, st), FadeOut(rest), tk.glow(3), run_time=0.3)

        # the detour, on a number line (for example a = 4, b = -2)
        e0 = X("a = (a - b) + b", size=SZ, color=INK).move_to([X0, 1.85, 0], aligned_edge=LEFT)
        U = 0.62
        OX = 2.5
        NLY = 1.3

        def nx(v, y=NLY):
            return np.array([OX + U * v, y, 0])
        nl = Line(nx(-3.2), nx(5.4)).set_stroke(DIM, 2)
        ticks = VGroup(*[Line(nx(v) + 0.07 * DOWN, nx(v) + 0.07 * UP).set_stroke(DIM, 1.5) for v in range(-3, 6)])
        tl = VGroup(*[N(str(v), size=20, color=DIM).next_to(nx(v), DOWN, buff=0.12) for v in (BV, 0, AV)])
        ex = note("for example: a = 4, b = −2", size=22).move_to([1.0, 2.1, 0], aligned_edge=RIGHT)
        self.at("0.32s")
        self.play(Write(e0), Create(nl), FadeIn(ticks), FadeIn(tl), FadeIn(ex), run_time=0.8)
        h1 = ArcBetweenPoints(nx(0), nx(BV), angle=PI * 0.6).set_stroke(AMBER, 4)
        h2 = ArcBetweenPoints(nx(BV), nx(AV), angle=-PI * 0.4).set_stroke(AMBER, 4)
        h1l = N("2", size=20, color=AMBER).next_to(h1, UP, buff=0.06)
        h2l = N("6", size=20, color=AMBER).next_to(h2, UP, buff=0.06)
        self.at("1.68s")
        self.play(Create(h1), FadeIn(h1l), run_time=0.6)
        self.at("2.80s")
        self.play(Create(h2), FadeIn(h2l), run_time=0.7)

        # s1: the direct span, and (a)
        span = Line(nx(0, NLY - 0.6), nx(AV, NLY - 0.6)).set_stroke(TEAL, 4)
        sl = mixed("$|a| = 4$", "  ≤  2 + 6 = 8", size=22, color=TEAL).next_to(span, DOWN, buff=0.2)
        self.at("4.08s")
        self.play(Create(span), FadeIn(sl), run_time=0.7)
        pa = X("|a|", r"\le", "|a - b|", "+ |b|", size=SZ, color=INK).move_to([X0, 1.2, 0], aligned_edge=LEFT)
        ca = check(color=GREEN, s=0.26).next_to(pa, RIGHT, buff=0.3)
        self.at("5.68s")
        self.play(FadeIn(pa), Create(ca), run_time=0.6)

        # s2: subtract |b|: the + |b| slides across the <=
        pb = X("|a|", "- |b|", r"\le", "|a - b|", size=SZ, color=INK).move_to([X0, 0.55, 0], aligned_edge=LEFT)
        cb = check(color=GREEN, s=0.26).next_to(pb, RIGHT, buff=0.3)
        self.at("6.96s")
        self.play(TransformFromCopy(pa[0], pb[0]), TransformFromCopy(pa[1], pb[2]), TransformFromCopy(pa[2], pb[3]),
                  TransformFromCopy(pa[3], pb[1], path_arc=PI * 0.8), run_time=1.1)
        self.at("10.08s")
        self.play(Create(cb), run_time=0.4)

        # s3: swap a and b; both signs fit in [-|a-b|, |a-b|]
        pc = X("|b|", "- |a|", r"\le", "|b - a|", "= |a - b|", size=SZ, color=INK).move_to([X0, -0.1, 0], aligned_edge=LEFT)
        self.at("10.96s")
        self.play(TransformFromCopy(pb[0], pc[1], path_arc=-PI * 0.7), TransformFromCopy(pb[1], pc[0], path_arc=-PI * 0.7),
                  TransformFromCopy(pb[2], pc[2]), TransformFromCopy(pb[3], pc[3]), run_time=1.0)
        self.play(FadeIn(pc[4], shift=0.1 * LEFT), run_time=0.5)
        V = 0.42
        L2Y = -0.6
        OX2 = 3.4

        def mx(v):
            return np.array([OX2 + V * v, L2Y, 0])
        nl2 = Line(mx(-7), mx(7)).set_stroke(DIM, 2)
        band = Line(mx(-6), mx(6)).set_stroke(TEAL, 7, opacity=0.6)
        bl = VGroup(N("−6", size=20, color=TEAL).next_to(mx(-6), DOWN, buff=0.12),
                    N("6", size=20, color=TEAL).next_to(mx(6), DOWN, buff=0.12))
        pts = VGroup(Dot(mx(2), radius=0.07, color=AMBER), Dot(mx(-2), radius=0.07, color=AMBER))
        pl = VGroup(N("2", size=20, color=AMBER).next_to(mx(2), UP, buff=0.12),
                    N("−2", size=20, color=AMBER).next_to(mx(-2), UP, buff=0.12))
        self.at("13.60s")
        self.play(Create(nl2), Create(band), FadeIn(bl), run_time=0.7)
        self.play(FadeIn(pts), FadeIn(pl), run_time=0.4)
        pcc = X(r"\big|\,|a| - |b|\,\big| \le |a - b|", size=SZ, color=INK).move_to([X0, -0.8, 0], aligned_edge=LEFT)
        cc = check(color=GREEN, s=0.26).next_to(pcc, RIGHT, buff=0.3)
        self.at("16.72s")
        self.play(FadeIn(pcc), Create(cc), run_time=0.6)

        # s4: vectors
        numl = VGroup(nl, ticks, tl, ex, h1, h2, h1l, h2l, span, sl, nl2, band, bl, pts, pl)
        pd = X(r"\big|\,\|X\| - \|Y\|\,\big| \le \|X - Y\|", size=SZ, color=INK).move_to([X0, -1.45, 0], aligned_edge=LEFT)
        dn = mixed("the same three steps, from ", "$X = (X - Y) + Y$", size=22, color=DIM, slant=ITALIC)
        dn.next_to(pd, DOWN, buff=0.18, aligned_edge=LEFT)
        self.at("18.08s")
        self.play(FadeOut(numl), Write(pd), FadeIn(dn), run_time=0.8)
        s = 0.5
        O = np.array([0.9, 0.45, 0])

        def P(v):
            return O + s * np.array([v[0], v[1], 0])
        sx = Line(P((0, 0)), P(XV)).set_stroke(TEAL, 4)
        sy = Line(P((0, 0)), P(YV)).set_stroke(TEAL, 4)
        sxy = Line(P(YV), P(XV)).set_stroke(TEAL, 4)
        dots = VGroup(*[Dot(P(v), radius=0.06, color=INK) for v in ((0, 0), XV, YV)])
        names = VGroup(X("0", size=28, color=DIM).next_to(P((0, 0)), DL, buff=0.08),
                       X("X", size=30, color=INK).next_to(P(XV), RIGHT, buff=0.1),
                       X("Y", size=30, color=INK).next_to(P(YV), UP, buff=0.1))
        lx = X(r"\|X\| \approx 4.12", size=24, color=TEAL).next_to(sx.get_center(), DOWN, buff=0.2).shift(0.3 * RIGHT)
        ly = X(r"\|Y\| \approx 2.24", size=24, color=TEAL).next_to(sy.get_center(), LEFT, buff=0.15)
        lxy = X(r"\|X - Y\| \approx 3.16", size=24, color=TEAL).next_to(sxy.get_center(), UP, buff=0.18).shift(0.5 * RIGHT)
        fe = note("for example: X = (4, 1), Y = (1, 2)", size=22).move_to([2.3, 2.1, 0])
        self.at("22.32s")
        self.play(Create(VGroup(sx, sy, sxy)), FadeIn(dots), FadeIn(names), FadeIn(VGroup(lx, ly, lxy)), FadeIn(fe),
                  run_time=0.8)
        # copies of the sides swing down onto one baseline from a common start
        B0 = np.array([3.6, -0.35, 0])
        bx = Line(B0, B0 + s * NX * RIGHT).set_stroke(TEAL, 6)
        by = Line(B0, B0 + s * NY * RIGHT).set_stroke(BLUE, 6).shift(0.0 * DOWN)
        self.at("23.60s")
        self.play(TransformFromCopy(sx, bx, path_arc=-PI / 3), TransformFromCopy(sy, by, path_arc=PI / 3), run_time=0.75)
        over = Line(by.get_end(), bx.get_end()).set_stroke(AMBER, 6)
        ol = X(r"\approx 1.89", size=24, color=AMBER).next_to(over, UP, buff=0.12)
        self.at("24.44s")
        self.play(Create(over), FadeIn(ol), run_time=0.5)
        bxy = Line(by.get_end(), by.get_end() + s * NXY * RIGHT).set_stroke(TEAL, 6).shift(0.3 * DOWN)
        okd = check(color=GREEN, s=0.26).next_to(pd, RIGHT, buff=0.3)
        self.at("25.84s")
        self.play(TransformFromCopy(sxy, bxy), Create(okd), run_time=0.7)
        self.at("s5")
        self.play(rise(banner("Two sides of a triangle can't differ by more than the third side.")))
        self.finish()
