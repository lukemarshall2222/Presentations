import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from f37 import question, axes_pic, E1, E2, U16, V16

STRIP = r"Turn the axes $\tfrac{\pi}{4}$; write $U = (1, 0)$, $V = (2, 2)$ in new coordinates."
R2 = math.sqrt(2)
assert abs(np.linalg.norm(U16) - 1) < 1e-12 and abs(np.linalg.norm(V16) - 2 * R2) < 1e-12
assert U16 @ V16 == 2 and abs((R2 / 2) * 2 * R2 + (-R2 / 2) * 0 - 2) < 1e-12


class F38(Base):
    """S18.2 W: dot with the new axes. The whole picture turned back by 45 degrees so the new axes stand square."""

    def construct(self):
        Q = question(); g0, L0 = Q["geo"], Q["labs"]
        self.add(Q["box"], Q["l1"], Q["l2"], *g0.values(), *L0.values(), Q["arc"], Q["pl"])
        o, s = np.array([2.75, -0.55, 0]), 1.0
        g, L, A = axes_pic(o, s, xr=(-1.3, 2.4), yr=(-1.9, 2.2), nxr=(-1.0, 3.3), nyr=(-1.3, 2.1), lab=32)
        moves = [ReplacementTransform(g0[k], g[k]) for k in g0] + [ReplacementTransform(L0[k], L[k]) for k in L0]
        moves += [FadeOut(Q["arc"]), FadeOut(Q["pl"])]
        self.open_work("0.00s", Q["box"], [Q["l1"], Q["l2"]], STRIP, "B", "turning", moves=moves, rt=0.8)
        LX = QX0 + 0.3
        # s1: the new unit axes
        e1 = vec(o, o + s * E1, color=TEAL, width=7, tip=0.2); e2 = vec(o, o + s * E2, color=TEAL, width=7, tip=0.2)
        r1 = X(r"E_1' = \left(\tfrac{\sqrt2}{2}, \tfrac{\sqrt2}{2}\right)", size=34, color=TEAL)
        r2 = X(r"E_2' = \left(-\tfrac{\sqrt2}{2}, \tfrac{\sqrt2}{2}\right)", size=34, color=TEAL)
        VGroup(r1, r2).arrange(RIGHT, buff=0.45).move_to([LX, 1.5, 0], aligned_edge=LEFT)
        self.at("6.08s")
        self.play(GrowArrow(e1), GrowArrow(e2), FadeIn(r1), FadeIn(r2), run_time=0.6)
        rule = X(r"x' = X\cdot E_1',\ \ y' = X\cdot E_2'", size=36, color=INK).move_to([LX, 0.75, 0], aligned_edge=LEFT)
        why = note("as in problem 15", size=22).next_to(rule, RIGHT, buff=0.3)
        self.at("8.96s")
        self.play(Write(rule), FadeIn(why), run_time=0.7)
        # s2: U
        self.at("11.68s")
        self.play(Indicate(g["U"], color=AMBER, scale_factor=1.15), run_time=0.6)
        ux = X(r"x' = U\cdot E_1' = \tfrac{\sqrt2}{2}", size=36, color=INK).move_to([LX, 0.0, 0], aligned_edge=LEFT)
        uy = X(r"y' = U\cdot E_2' = -\tfrac{\sqrt2}{2}", size=36, color=INK).move_to([LX, -0.7, 0], aligned_edge=LEFT)
        self.at("13.28s")
        self.play(FadeIn(ux), run_time=0.4)
        self.at("14.64s")
        self.play(FadeIn(uy), run_time=0.4)
        # the turn: everything on the plane by -45 degrees about the origin; labels ride upright
        geo = VGroup(*g.values(), e1, e2)
        ride = [UpdateFromAlphaFunc(lab, lambda m, a, k=k: m.move_to(o + rotate_vector(A[k], -PI / 4 * a))) for k, lab in L.items()]
        self.at("17.04s")
        self.play(Rotate(geo, -PI / 4, about_point=o), *ride, run_time=1.0)
        # U's dashed feet on x' (now horizontal) and y' (now vertical)
        ut = o + s * rotate_vector(U16, -PI / 4)
        fx = DashedLine(ut, [ut[0], o[1], 0], dash_length=0.07).set_stroke(AMBER, 2.5)
        fy = DashedLine(ut, [o[0], ut[1], 0], dash_length=0.07).set_stroke(AMBER, 2.5)
        tx = X(r"\tfrac{\sqrt2}{2}", size=28, color=AMBER).next_to([ut[0], o[1], 0], UP, buff=0.24)
        ty = X(r"-\tfrac{\sqrt2}{2}", size=28, color=AMBER).next_to([o[0], ut[1], 0], LEFT, buff=0.12)
        self.play(Create(fx), Create(fy), FadeIn(tx), FadeIn(ty), run_time=self.fit(0.6, "s3"))
        # s3: V lies flat on x'
        self.at("20.24s")
        self.play(Indicate(g["V"], color=AMBER, scale_factor=1.1), run_time=0.6)
        flash = Line(o, o + s * 2 * R2 * RIGHT).set_stroke(TEAL, 10)
        self.at("21.28s")
        self.play(ShowPassingFlash(flash, time_width=0.6), run_time=1.0)
        vrow = X(r"V:\ x' = 2\sqrt2,\ \ y' = 0", size=36, color=INK).move_to([LX, -1.4, 0], aligned_edge=LEFT)
        self.at("24.00s")
        self.play(FadeIn(vrow), run_time=0.4)
        # s4: the answer box gathers the coordinate rows
        box = answer(X(r"U = \left(\tfrac{\sqrt2}{2}, -\tfrac{\sqrt2}{2}\right),\ \ V = (2\sqrt2, 0)", size=38, color=INK))
        box.move_to([LX, -0.35, 0], aligned_edge=LEFT)
        self.at("26.00s")
        self.play(FadeTransform(VGroup(ux, uy, vrow), box), run_time=0.6)
        k1 = X(r"\|U\| = 1,\ \ \|V\| = 2\sqrt2\ \ \text{in both systems}", size=32, color=TEAL)
        k1.move_to([LX, -1.35, 0], aligned_edge=LEFT)
        self.at("27.36s")
        self.play(FadeIn(k1), run_time=0.4)
        k2 = X(r"U\cdot V:\ 1\cdot2 + 0\cdot2 = 2 = \tfrac{\sqrt2}{2}\cdot2\sqrt2 + \left(-\tfrac{\sqrt2}{2}\right)\cdot0", size=32, color=TEAL)
        if k2.width > 7.6:
            k2.scale_to_fit_width(7.6)
        k2.move_to([LX, -2.05, 0], aligned_edge=LEFT)
        self.at("28.36s")
        self.play(FadeIn(k2), run_time=0.5)
        bn = banner("Turning the axes changes coordinates, but never lengths or dot products.")
        self.at("s6")
        self.play(rise(bn), run_time=0.6)
        self.finish()
