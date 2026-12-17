import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

RHO, PHI, TH = 2.0, math.radians(50), math.radians(35)
_p = sph(RHO, PHI, TH)
assert abs(np.linalg.norm(_p) - 2) < 1e-12 and abs(math.degrees(math.acos(_p[2] / 2)) - 50) < 1e-9


class F10(Base3D):
    """S5.1 Toolkit: cylindrical and spherical. P reached by a rod that grows, tilts and swings;
    three coordinate surfaces through it."""

    def lab3(self, tex, pt, color=INK, size=32):
        m = X(tex, color=color, size=size).move_to(pt)
        self.add_fixed_orientation_mobjects(m)
        self.remove(m)
        return m

    def construct(self):
        S = 30
        row1 = VGroup(T("Cylindrical: polar in the floor, plus the height", size=20, color=INK),
                      X(r"(r\cos\theta,\ r\sin\theta,\ z)", size=S, color=INK)).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
        r2a = X(r"x = \rho\sin\varphi\cos\theta,", size=S, color=INK)
        r2b = X(r"y = \rho\sin\varphi\sin\theta,", size=S, color=INK)
        r2c = X(r"z = \rho\cos\varphi", size=S, color=INK)
        r2d = X(r"\rho \ge 0,\ \ 0 \le \varphi \le \pi,\ \ 0 \le \theta \le 2\pi", size=S - 2, color=DIM)
        row2 = VGroup(VGroup(r2a, r2b).arrange(RIGHT, buff=0.25), r2c, r2d).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
        r3a = mixed(r"$\rho$", ": distance from the origin", size=20, color=INK)
        r3b = mixed(r"$\varphi$", ": angle down from the ", "$z$", "-axis", size=20, color=INK)
        r3c = mixed(r"$\theta$", ": the polar angle", size=20, color=INK)
        row3 = VGroup(r3a, r3b, r3c).arrange(DOWN, buff=0.08, aligned_edge=LEFT)
        row4 = mixed(r"$\rho = c$", " sphere · ", r"$\varphi = c$", " cone · ", r"$\theta = c$", " half-plane", size=20, color=INK)
        card_ = toolkit_card("Cylindrical and spherical", [row1, row2, row3, row4], width=6.35, row_buff=0.26)
        self.fix(card_)
        for m in (row1, row2, r2a, r2b, r2c, r2d, row3, r3a, r3b, r3c, row4):
            pass
        sh = screen_vec(3.35, -0.55)
        ax, axl, f = axes3(L=2.5, unit=0.88, shift=sh)
        O = f((0, 0, 0))
        for l in axl:
            self.add_fixed_orientation_mobjects(l)
        self.remove(*axl)
        P = f(sph(RHO, PHI, TH))
        Pd = Dot3D(P, radius=0.07, color=INK)
        Pl = self.lab3("P", P + 0.3 * OUT + 0.15 * RIGHT)
        fe = self.fix(mixed("for example: ", r"$\rho = 2,\ \varphi = 50^\circ,\ \theta = 35^\circ$", size=20, color=DIM, slant=ITALIC).move_to([3.4, -2.6, 0]))
        self.at("0.48s")
        self.play(FadeIn(card_.box), FadeIn(card_.title), Create(ax), FadeIn(axl), FadeIn(Pd), FadeIn(Pl), FadeIn(fe), run_time=0.8)

        # s1: cylindrical: the shadow on the floor, its r arm and theta arc, then the post up to P
        self.at("s1")
        self.play(FadeIn(row1), run_time=0.7)
        rr = RHO * math.sin(PHI)
        sh_pt = f((rr * math.cos(TH), rr * math.sin(TH), 0))
        shadow = Dot3D(sh_pt, radius=0.05, color=SLATE)
        arm = Line(O, sh_pt).set_stroke(TEAL, 4)
        tharc = ParametricFunction(lambda t: f((0.6 * math.cos(t), 0.6 * math.sin(t), 0)), t_range=[0, TH]).set_stroke(AMBER, 4)
        self.at("3.24s")
        self.play(FadeIn(shadow), Create(arm), Create(tharc), run_time=0.7)
        post = Line(sh_pt, P).set_stroke(BLUE, 4)
        zl = self.lab3("z", (sh_pt + P) / 2 + 0.25 * RIGHT, color=BLUE, size=30)
        self.at("5.04s")
        self.play(Create(post), FadeIn(zl), run_time=0.6)

        # s2: spherical, row 2 as read
        self.at("7.76s")
        self.play(FadeIn(r2a), run_time=0.4)
        self.at("8.24s")
        self.play(FadeIn(r2b), run_time=0.4)
        self.at("8.80s")
        self.play(FadeIn(r2c), run_time=0.4)
        self.at("9.76s")
        self.play(FadeIn(r2d), VGroup(post, arm, shadow).animate.set_opacity(0.25), FadeOut(zl), FadeOut(tharc), run_time=0.6)

        # s3: the rod grows (rho), tilts (phi), swings (theta)
        rod = Line(O, f((0, 0, RHO))).set_stroke(TEAL, 6)
        self.at("10.88s")
        self.play(GrowFromPoint(rod, O), FadeIn(r3a), run_time=0.8)
        pharc = ParametricFunction(lambda t: f((0.75 * math.sin(t), 0, 0.75 * math.cos(t))), t_range=[0, PHI]).set_stroke(TEAL, 4)
        self.at("13.36s")
        self.play(Rotate(rod, PHI, axis=UP, about_point=O), Create(pharc), FadeIn(r3b), run_time=1.0)
        thsw = ParametricFunction(lambda t: f((0.6 * math.cos(t), 0.6 * math.sin(t), 0)), t_range=[0, TH]).set_stroke(AMBER, 4)
        rshadow = Line(O, f((rr, 0, 0))).set_stroke(TEAL, 3, opacity=0.5)
        self.add(rshadow)
        self.at("16.40s")
        self.play(Rotate(VGroup(rod, pharc, rshadow), TH, axis=OUT, about_point=O), Create(thsw), FadeIn(r3c), run_time=1.0)
        phl = self.lab3(r"\varphi", f(sph(1.05, PHI / 2, TH)), color=TEAL, size=30)
        thl = self.lab3(r"\theta", f((0.85 * math.cos(TH / 2), 0.85 * math.sin(TH / 2), 0)), color=AMBER, size=30)
        rhl = self.lab3(r"\rho", f(sph(1.3, PHI, TH)) + 0.28 * RIGHT - 0.12 * OUT, color=TEAL, size=30)
        self.play(FadeIn(phl), FadeIn(thl), FadeIn(rhl), run_time=self.fit(0.4, "s4"))

        # s4: the three surfaces through P
        sphere = Sphere(center=O, radius=RHO * 0.88, resolution=(10, 20)).set_fill(TEAL, 0.03).set_stroke(TEAL, 1.0, opacity=0.3)
        self.at("19.76s")
        self.play(FadeIn(sphere), run_time=0.8)
        cone = Surface(lambda u, v: f(sph(u, PHI, v)), u_range=[0, 2.6], v_range=[0, TAU], resolution=(6, 24))
        cone.set_fill(AMBER, 0.06).set_stroke(AMBER, 1.2, opacity=0.6)
        self.at("21.84s")
        self.play(FadeIn(cone), run_time=0.8)
        hp = Polygon(f((0, 0, -2.0)), f((2.6 * math.cos(TH), 2.6 * math.sin(TH), -2.0)), f((2.6 * math.cos(TH), 2.6 * math.sin(TH), 2.4)),
                     f((0, 0, 2.4))).set_stroke(BLUE, 2, opacity=0.8).set_fill(BLUE, 0.18)
        self.at("23.92s")
        self.play(FadeIn(hp), FadeIn(row4), run_time=0.8)

        # s5: into the corner
        dk = self.fix(sph_dock())
        sk = VGroup(ax, Pd, rod, pharc, rshadow, thsw, post, arm, shadow, sphere, cone, hp)
        fades = [FadeOut(m) for m in (axl, Pl, fe, phl, thl, rhl)]
        self.at("25.52s")
        self.play(FadeOut(sk), *fades, to_dock(card_, dk), run_time=0.8)
        self.finish()
