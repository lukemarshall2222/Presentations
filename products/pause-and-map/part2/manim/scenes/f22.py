import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc

A = np.array([[-1, 5], [5, -1]])
U = 0.29                                 # one unit in scene units
C = np.array([3.45, 0.45, 0])
R52 = math.sqrt(52)
XP, YP = np.array([0.6, 0.3]), np.array([-0.2, -0.6])      # for example
FXP, FYP = A @ XP, A @ YP
assert abs(R52 - 7.2111) < 1e-3 and np.allclose(FXP, [0.9, 2.7]) and np.allclose(FYP, [-2.8, -0.4])
ev = np.linalg.eigvalsh(A.astype(float))
assert np.allclose(sorted(abs(ev)), [4, 6])
assert np.linalg.norm(XP) < 1 and np.linalg.norm(YP) < 1
assert np.allclose(A @ (XP - YP), FXP - FYP)


def S(v):
    return C + U * np.array([v[0], v[1], 0])


class F22(Base):
    """S11.2 W: the matrix norm does it. Showpiece: ApplyMatrix carries the unit circle into an ellipse inside the sqrt52 circle."""

    def construct(self):
        # the state F21 ends in
        cd = qc.q8()
        c21 = np.array([3.6, 0.45, 0])
        sk = VGroup(VGroup(Line(c21 + 2.3 * LEFT, c21 + 2.3 * RIGHT), Line(c21 + 1.95 * DOWN, c21 + 2.1 * UP)).set_stroke(AXIS, 2),
                    Circle(radius=0.75).move_to(c21).set_stroke(BLUE, 3).set_fill(BLUE, 0.15),
                    DashedVMobject(Circle(radius=1.85).move_to(c21), num_dashes=48).set_stroke(TEAL, 2.5),
                    Line(c21, c21 + 1.85 * np.array([math.cos(0.6), math.sin(0.6), 0])).set_stroke(TEAL, 2),
                    note("unit circle", size=19, color=BLUE).next_to(c21 + 0.53 * DL, DL, buff=0.05))
        self.add(cd, sk)

        # s1: card to strip; the matrix at the left; entries square in place
        st = qc.s8()
        m = qc.mat(size=40)
        m.move_to([QX + 0.15 + m.width / 2, 1.2, 0])
        self.play(FadeOut(cd), FadeOut(sk), FadeIn(st), FadeIn(m), run_time=0.6)
        self.at("0.64s")
        self.play(self.dock.glow(2, run_time=0.9))
        ents = m.get_entries()
        sq = VGroup()
        for key, i, v in (("1.84s", 0, "1"), ("2.56s", 1, "25"), ("3.64s", 2, "25"), ("4.64s", 3, "1")):
            t = X(v, color=AMBER, size=40 * 0.85).move_to(ents[i])
            sq.add(t)
            self.at(key)
            self.play(ReplacementTransform(ents[i], t), run_time=0.3)
        fm = X(r"\sqrt{1 + 25 + 25 + 1} = \sqrt{52}", color=INK, size=34)
        fm.next_to(m, RIGHT, buff=0.4)
        g = fm[0]
        terms = [g[2], g[4:6], g[7:9], g[10]]
        rest = VGroup(g[0], g[1], g[3], g[6], g[9], g[11], g[12], g[13], g[14], g[15])
        self.at("5.44s")
        self.play(*[TransformFromCopy(s_, t_) for s_, t_ in zip(sq, terms)], FadeIn(rest), run_time=0.8)
        ap = X(r"\approx 7.2", color=INK, size=34).next_to(fm, RIGHT, buff=0.15)
        self.at("6.92s")
        self.play(FadeIn(ap), run_time=0.4)

        # the plane: unit circle with a grid patch, and the sqrt52 circle
        grid = VGroup()
        for k in range(-8, 9, 2):
            grid.add(Line(S((k, -8)), S((k, 8))), Line(S((-8, k)), S((8, k))))
        grid.set_stroke(GRID, 1.2)
        axs = VGroup(Line(S((-8.2, 0)), S((8.2, 0))), Line(S((0, -7.6)), S((0, 7.6)))).set_stroke(AXIS, 2)
        uc = Circle(radius=U).move_to(C).set_stroke(BLUE, 3).set_fill(BLUE, 0.25)
        patch = VGroup()
        for v in (-0.5, 0.0, 0.5):
            h = math.sqrt(1 - v * v)
            patch.add(Line(S((v, -h)), S((v, h))), Line(S((-h, v)), S((h, v))))
        patch.set_stroke(BLUE, 1.2)
        blob = VGroup(uc, patch)
        ghost = DashedVMobject(Circle(radius=U).move_to(C), num_dashes=14).set_stroke(BLUE, 1.5, opacity=0.7)
        big = Circle(radius=R52 * U).move_to(C).set_stroke(TEAL, 3)
        bl = X(r"\sqrt{52}", color=TEAL, size=30).move_to(C + (R52 * U + 0.32) * np.array([math.cos(-0.35), math.sin(-0.35), 0]))
        aa = answer_box(X(r"c = \sqrt{52}", color=INK, size=34), part="a", size=34)
        aa.move_to([QX + 0.05 + aa.width / 2, 0.12, 0])
        self.at("9.04s")
        self.play(FadeIn(aa), FadeIn(VGroup(grid, axs)), FadeIn(blob), Create(big), FadeIn(bl), run_time=0.8)

        # s2: ApplyMatrix -- the unit circle swells into the ellipse, half-axes 6 along (-1, 1) and 4 along (1, 1)
        self.add(ghost)
        self.at("10.40s")
        self.play(ApplyMatrix(A, blob, about_point=C), run_time=1.5)
        tip = S((-6 / math.sqrt(2), 6 / math.sqrt(2)))
        rad = Line(C, tip).set_stroke(TEAL, 3)
        r6 = N("6", size=24, color=TEAL).next_to(rad.get_center(), UR, buff=0.06)
        c6 = DashedVMobject(Circle(radius=6 * U).move_to(C), num_dashes=60).set_stroke(TEAL, 2, opacity=0.8)
        self.at("12.00s")
        self.play(Create(rad), FadeIn(r6), Create(c6), run_time=0.7)
        en = mixed("any ", "$c \\ge 6$", " works; ", "$\\sqrt{52}$", " is one", size=20, color=DIM, tex_size=27, slant=ITALIC)
        en.next_to(aa, RIGHT, buff=0.3)
        self.at("14.16s")
        self.play(FadeIn(en), run_time=0.4)

        # s3: F(X) - F(Y) = F(X - Y)
        dX, dY = Dot(S(XP), radius=0.05, color=INK), Dot(S(YP), radius=0.05, color=INK)
        aXY = Arrow(S(YP), S(XP), buff=0.04, color=AMBER, stroke_width=3, tip_length=0.1, max_tip_length_to_length_ratio=0.3)
        fe = note("X, Y: for example", size=18).move_to([5.6, 2.45, 0])
        self.at("15.92s")
        self.play(FadeIn(dX), FadeIn(dY), GrowArrow(aXY), FadeIn(fe), rad.animate.set_stroke(opacity=0.35), r6.animate.set_opacity(0.35), run_time=0.5)
        iX, iY = Dot(S(FXP), radius=0.07, color=INK), Dot(S(FYP), radius=0.07, color=INK)
        aF = Arrow(S(FYP), S(FXP), buff=0.06, color=AMBER, stroke_width=4, tip_length=0.18)
        lX = X("F(X)", color=INK, size=26).next_to(iX, RIGHT, buff=0.08)
        lY = X("F(Y)", color=INK, size=26).next_to(iY, LEFT, buff=0.08)
        for l_ in (lX, lY):
            l_.add_background_rectangle(color=BG, opacity=0.7, buff=0.04)
        self.at("16.80s")
        self.play(TransformFromCopy(dX, iX), TransformFromCopy(dY, iY), TransformFromCopy(aXY, aF), FadeIn(lX), FadeIn(lY), run_time=0.8)
        fl = X(r"F(X) - F(Y) = F(X - Y)", color=AMBER, size=30)
        fl.move_to([QX + 0.1 + fl.width / 2, -0.85, 0])
        self.at("20.16s")
        self.play(FadeIn(fl), Indicate(aF, color=AMBER, scale_factor=1.15), run_time=0.6)
        ab = answer_box(X(r"d = \sqrt{52}", color=INK, size=34), part="b", size=34)
        ab.next_to(fl, RIGHT, buff=0.35)
        self.at("22.40s")
        self.play(FadeIn(ab), run_time=0.5)

        # s4: one delta for every point
        dl = X(r"\delta = \varepsilon / \sqrt{52}", color=INK, size=34)
        dl.move_to([QX + 0.1 + dl.width / 2, -1.82, 0])
        self.at("23.92s")
        self.play(FadeIn(dl, shift=0.1 * RIGHT), run_time=0.5)
        acx = answer_box(T("yes, uniformly continuous", size=26, color=INK), part="c", size=34)
        ok = check()
        gc = VGroup(acx, ok).arrange(RIGHT, buff=0.18).next_to(dl, RIGHT, buff=0.4)
        self.at("29.60s")
        self.play(FadeIn(gc), run_time=0.5)

        # s5: banner; the ellipse and the sqrt52 circle pulse together
        bn = self.banner("Every linear function is uniformly continuous: its stretch is bounded once and for all.")
        self.at("s5")
        self.play(FadeIn(bn), run_time=0.5)
        self.at("32.96s")
        self.play(uc.animate(rate_func=there_and_back).set_stroke(width=6), big.animate(rate_func=there_and_back).set_stroke(width=6.5),
                  run_time=0.6)
        self.finish()
