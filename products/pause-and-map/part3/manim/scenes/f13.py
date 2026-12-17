import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

F1, T1 = math.radians(40), math.radians(20)
F2, T2 = math.radians(75), math.radians(80)
_lhs = float(sph(1, F1, T1) @ sph(1, F2, T2))
_rhs = math.cos(F2 - F1) - math.sin(F2) * math.sin(F1) * (1 - math.cos(T2 - T1))
assert abs(_lhs - _rhs) < 1e-12 and f"{_lhs:.4f}" == "0.5087"
assert abs(float(sph(1, F1, T1) @ sph(1, F2, T1)) - math.cos(math.radians(35))) < 1e-12
SU = 1.4
S_SHIFT = screen_vec(4.25, -0.1)


_ROT = -100 * DEGREES   # the figure is turned about its z-axis so both pins face the camera
_RZ = np.array([[math.cos(_ROT), -math.sin(_ROT), 0], [math.sin(_ROT), math.cos(_ROT), 0], [0, 0, 1]])


def s5(p):
    return S_SHIFT + SU * (_RZ @ np.array(p, dtype=float))


def s5_sphere():
    sp = Sphere(center=S_SHIFT, radius=SU, resolution=(10, 20)).set_fill(opacity=0).set_stroke(TEAL, 1.0, opacity=0.3)
    zax = Line(s5((0, 0, -1.3)), s5((0, 0, 1.45))).set_stroke(AXIS, 2.2)
    return sp, zax


class F13(Base3D):
    """S7.1 Q: the dot product on a sphere. Two pins set on the sphere; the formula assembled in its three
    spoken pieces. Pause beat 5."""

    def lab3(self, tex, pt, color=INK, size=30, back=False):
        m = X(tex, color=color, size=size).move_to(pt)
        if back:
            m.add_to_back(bg_rect(m, buff=0.05, opacity=0.8))
        self.add_fixed_orientation_mobjects(m)
        self.remove(m)
        return m

    def construct(self):
        l1 = mixed("Two points on the unit sphere,", size=24, color=INK)
        l2 = mixed(r"$(1, \varphi_1, \theta_1)$", " and ", r"$(1, \varphi_2, \theta_2)$", ".", size=24, color=INK)
        l3 = T("Show that their dot product is", size=24, color=INK)
        fA = X(r"P_1\cdot P_2 =", size=34, color=INK)
        fB = X(r"\cos(\varphi_2-\varphi_1)", size=34, color=INK)
        fC = X(r"-\,\sin\varphi_2\sin\varphi_1", size=34, color=INK)
        fD = X(r"\big(1 - \cos(\theta_2-\theta_1)\big)", size=34, color=INK)
        row1 = VGroup(fA, fB, fC).arrange(RIGHT, buff=0.15)
        lines = VGroup(l1, l2, l3, row1, fD).arrange(DOWN, buff=0.25, aligned_edge=LEFT)
        fD.shift(0.6 * RIGHT)
        card_ = qcard(*[l.copy() for l in lines], buff=0.25, width=lines.width + 0.64)
        card_.move_to([QX + card_.width / 2, 0.25, 0])
        lines.move_to(card_.body).align_to(card_.body, LEFT)
        self.fix(card_.box, l1, l2, l3, fA, fB, fC, fD)
        self.at("0.00s")
        self.play(FadeIn(card_.box, shift=0.6 * RIGHT), FadeIn(l1, shift=0.6 * RIGHT), FadeIn(l2, shift=0.6 * RIGHT),
                  FadeIn(l3, shift=0.6 * RIGHT), run_time=0.6)
        sp, zax = s5_sphere()
        zl = self.lab3("z", s5((0, 0, 1.65)), color=PAPER)
        self.at("2.96s")
        self.play(Create(zax), FadeIn(sp), FadeIn(zl), run_time=0.7)
        p1, p2 = s5(sph(1, F1, T1)), s5(sph(1, F2, T2))
        d1 = Dot3D(p1, radius=0.08, color=BLUE)
        d2 = Dot3D(p2, radius=0.08, color=AMBER)
        L1 = self.lab3(r"(1, \varphi_1, \theta_1)", p1 + 0.35 * OUT + 0.2 * LEFT, color=BLUE, back=True)
        L2 = self.lab3(r"(1, \varphi_2, \theta_2)", p2 + 0.4 * OUT + 0.35 * RIGHT, color=AMBER, back=True)
        fe = self.fix(note("for example").move_to([4.2, -2.55, 0]))
        self.at("4.32s")
        self.play(FadeIn(d1, scale=2), FadeIn(L1), run_time=0.5)
        self.at("6.40s")
        self.play(FadeIn(d2, scale=2), FadeIn(L2), FadeIn(fe), run_time=0.5)
        a1 = Line(S_SHIFT, p1).set_stroke(BLUE, 4)
        a2 = Line(S_SHIFT, p2).set_stroke(AMBER, 4)
        self.at("8.40s")
        self.play(Create(a1), Create(a2), run_time=0.6)
        self.at("9.12s")
        self.play(Write(fA), run_time=self.fit(0.6, "10.16s"))
        self.at("10.16s")
        self.play(Write(fB), run_time=0.9)
        self.at("12.80s")
        self.play(Write(fC), run_time=0.9)
        self.at("15.60s")
        self.play(Write(fD), run_time=1.0)
        self.ask("s1")
        self.finish()
