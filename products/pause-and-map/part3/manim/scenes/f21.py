import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

_ts = np.linspace(0, TAU, 3601)
_rim = [abs((2 * complex(math.cos(t), math.sin(t))) ** 2 + 1) for t in _ts]
assert abs(min(_rim) - 3) < 1e-9 and abs(max(_rim) - 5) < 1e-9
for r in np.linspace(1.0, 2.0, 21):
    for t in _ts[::60]:
        zz = r * complex(math.cos(t), math.sin(t))
        assert abs(zz * zz + 1) >= r * (r - 1) - 1e-12


class F21(Base3D):
    """S10.3 W2: (d) growth far out. Showpiece: a Surface under an ambient camera rotation (the video's only moving
    camera): the landscape |z^2 + 1| over the disk |z| <= 2, rising at its rim."""

    def construct(self):
        st = self.fix(strip("Problem 7: every polynomial ", r"$p(z) = p_0 + \dots + p_nz^n$", " has a root"))
        dk = cpx_dock()
        stones = Stones(small=True)
        for i in range(3):
            stones[i][0].set_fill(GREEN, 0.75).set_stroke(GREEN, 2)
            stones[i][1].set_color(BG)
        self.add_fixed_in_frame_mobjects(st, dk, stones)
        u = 0.78
        o = screen_vec(3.75, -1.05)
        f = lambda x, y, h: o + u * np.array([x, y, h])
        floor_ax = VGroup(Line(f(-2.4, 0, 0), f(2.4, 0, 0)), Line(f(0, -2.4, 0), f(0, 2.4, 0))).set_stroke(AXIS, 1.8)
        surf = Surface(lambda r, t: f(r * math.cos(t), r * math.sin(t), 0.5 * abs((r * complex(math.cos(t), math.sin(t))) ** 2 + 1)),
                       u_range=[0, 2], v_range=[0, TAU], resolution=(16, 48))
        surf.set_fill(AMBER, 0.1).set_stroke(AMBER, 0.9, opacity=0.55)
        fe = self.fix(mixed("for example ", r"$p(z) = z^2 + 1$", ", heights ", r"$\tfrac12|p|$", size=17, color=DIM, slant=ITALIC, tex_size=24)
                      .move_to([3.75, 2.45, 0]))
        self.add(floor_ax, surf)
        self.add(fe)
        unit = DashedVMobject(ParametricFunction(lambda t: f(math.cos(t), math.sin(t), 0), t_range=[0, TAU]), num_dashes=36).set_stroke(TEAL, 3)
        self.at("0.52s")
        self.play(Create(unit), glow(dk, 1), run_time=0.7)
        x0 = QX + 0.2
        S = 30

        def line(tex, y, dx=0.0, color=INK, size=S):
            m = X(tex, size=size, color=color).move_to([x0 + dx, y, 0], aligned_edge=LEFT)
            return self.fix(m)
        L1 = line(r"|z| > 1 \;\Rightarrow\; |z|^j \le |z|^{n-1}\ \ (j \le n-1)", 1.9)
        self.at("2.08s")
        self.play(FadeIn(L1), run_time=0.7)
        L2 = line(r"|p_{n-1}z^{n-1} + \dots + p_0| \le P\,|z|^{n-1}", 1.15)
        self.at("6.36s")
        self.play(FadeIn(L2), run_time=0.7)
        L3 = line(r"P = |p_{n-1}| + \dots + |p_0|", 0.45, dx=0.4)
        hp = self.fix(note("here P = 1").next_to(L3, RIGHT, buff=0.35))
        self.at("11.20s")
        self.play(FadeIn(L3), FadeIn(hp), run_time=0.6)
        L4 = line(r"|p(z)| \ge |p_n||z|^n - P|z|^{n-1}", -0.35)
        self.at("14.44s")
        self.play(FadeIn(L4), run_time=0.6)
        L5 = line(r"= |z|^{n-1}\big(|p_n||z| - P\big)", -1.05, dx=1.2)
        self.at("16.16s")
        self.play(FadeIn(L5), run_time=0.6)
        inf = self.fix(X(r"\to \infty", size=S, color=GREEN).next_to(L5, RIGHT, buff=0.25))
        inst = self.fix(mixed("for example: ", r"$|z^2 + 1| \ge |z|(|z| - 1)$", size=20, color=DIM, slant=ITALIC, tex_size=30)
                        .move_to([x0 + 1.2, -1.75, 0], aligned_edge=LEFT))
        self.at("17.68s")
        self.play(FadeIn(inf), FadeIn(inst), stones.fill(3), run_time=self.fit(0.7, "s4"))

        # s4: the showpiece: the camera turns slowly; the rim lights, rising at the edge
        rim = ParametricFunction(lambda t: f(2 * math.cos(t), 2 * math.sin(t), 0.5 * abs((2 * complex(math.cos(t), math.sin(t))) ** 2 + 1)),
                                 t_range=[0, TAU]).set_stroke(AMBER, 5)
        rl = self.fix(mixed("on ", "$|z| = 2$", ": ", r"$3 \le |p| \le 5$", size=20, color=AMBER).move_to([3.75, 2.05, 0]))
        self.at("s4")
        # the camera turns about the world z-axis; move its frame centre with it so the landscape turns in place
        # about its own vertical axis instead of orbiting the origin: R (o - fc) stays R0 o
        rot0 = self.camera.generate_rotation_matrix()
        o0 = rot0 @ np.array(o, dtype=float)
        self.begin_ambient_camera_rotation(rate=0.25)
        pin = Mobject()

        def follow(m):
            self.camera.frame_center = np.array(o, dtype=float) - self.camera.generate_rotation_matrix().T @ o0
        pin.add_updater(follow)
        self.add(pin)
        self.play(Create(rim), FadeIn(rl), run_time=0.9)
        cap = self.fix(T("rising at the rim, and on without bound", size=20, color=INK).next_to(rl, DOWN, buff=0.08))
        self.at("21.20s")
        self.play(FadeIn(cap), run_time=0.5)
        self.at(22.6)
        self.stop_ambient_camera_rotation()
        self.finish()
