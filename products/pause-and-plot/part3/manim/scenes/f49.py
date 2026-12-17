import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

U, V, W = np.array([2, 1, 0]), np.array([1, 2, 0]), np.array([7, 7, 7])
assert (np.cross(V, W) == np.array([14, -7, -7])).all()
assert (2 * 7 - 0 * 7, 0 * 7 - 1 * 7, 1 * 7 - 2 * 7) == (14, -7, -7)
assert U @ np.cross(V, W) == 2 * 14 + 1 * -7 + 0 == 21 == round(np.linalg.det(np.array([U, V, W]).T))


class F49(Base3D):
    """S24.3 W: (c), a slanted box. Showpiece: ThreeDScene ambient camera rotation; the face slides along U."""

    def construct(self):
        u = 0.6
        ctr = (U + V + W) / 2
        C = self.anchor(2.45, -0.85, 70 * DEGREES, -40 * DEGREES)
        ax = self.axes3((-0.5, 3.5), (-0.5, 3.5), (-0.5, 2.5), u=u)
        # the box's centre sits on the camera's turning axis, so the box turns in place while the camera circles
        ax.shift(C - ax.c2p(*ctr))
        st = strip("(c) ", r"$U = (2,1,0),\ V = (1,2,0),\ W = (7,7,7)$")
        tk = tk_geo().mini()
        self.add_fixed(st, tk)
        o = ax.c2p(0, 0, 0)
        P = lambda q: ax.c2p(*q)
        self.add(ax)
        aU, aV, aW = self.arrow3(o, P(U), AMBER), self.arrow3(o, P(V), BLUE), self.arrow3(o, P(W), BLUE)
        lU = self.flabel(X("U", size=30, color=AMBER).move_to(P(U * 1.25) + 0.25 * IN))
        lV = self.flabel(X("V", size=30, color=BLUE).move_to(P(V * 1.25) + 0.25 * IN))
        lW = self.flabel(X("W", size=30, color=BLUE).move_to(P(W * 1.08) + 0.2 * OUT))
        face = Polygon(o, P(V), P(V + W), P(W)).set_stroke(TEAL, 2).set_fill(TEAL, 0.3)
        self.at("2.00s")
        self.play(GrowFromPoint(aU, o), GrowFromPoint(aV, o), GrowFromPoint(aW, o), FadeIn(lU), FadeIn(lV), FadeIn(lW),
                  FadeIn(face), tk.glow(TK_GEO["cross"]), run_time=0.9)
        x0 = -6.4
        S = 30
        cr = X(r"V\times W = (2\cdot7 - 0\cdot7,\ 0\cdot7 - 1\cdot7,\ 1\cdot7 - 2\cdot7)", "=", "(", "14", ",\\ ", "-7", ",\\ ", "-7", ")",
               size=S, color=INK)
        cr.move_to([x0 + cr.width / 2, 1.8, 0])
        self.fix(cr)
        self.at("3.36s")
        self.play(Write(cr[0]), run_time=0.9)
        self.play(FadeIn(VGroup(cr[1], cr[2], cr[4], cr[6], cr[8])), run_time=self.fit(0.2, "4.56s"))
        for i, w in ((3, "4.56s"), (5, "5.36s"), (7, "6.40s")):
            self.at(w)
            self.play(FadeIn(cr[i], shift=0.15 * DOWN), run_time=0.3)
        dt = X(r"U\cdot(V\times W) = 2\cdot14 + 1\cdot(-7) + 0\cdot(-7)", size=S, color=INK)
        dt.move_to([x0 + dt.width / 2, 1.15, 0])
        self.fix(dt)
        self.at("8.24s")
        self.play(Write(dt), run_time=0.9)
        d2 = X("= 28 - 7", size=S, color=INK).next_to(dt, RIGHT, buff=0.15)
        self.fix(d2)
        self.at("9.84s")
        self.play(FadeIn(d2), run_time=0.4)
        a21 = X("= 21", size=S, color=INK).next_to(d2, RIGHT, buff=0.15)
        self.fix(a21)
        bx = answer(a21[0][1:], buff=0.08)
        self.fix(bx)
        self.at("12.64s")
        self.play(FadeIn(a21), Create(bx), run_time=0.5)
        # s3: the showpiece
        self.at("14.24s")
        self.begin_ambient_camera_rotation(rate=0.15)
        cap = note("illustration: one unit of time", size=22).move_to([-3.4, -1.05, 0])
        self.fix(cap)
        mov = face.copy().set_fill(GOLD, 0.25).set_stroke(GOLD, 2)
        dU = P(U) - o
        base = [o, P(V), P(V + W), P(W)]

        def sides():
            off = mov.get_vertices()[0] - o
            g = VGroup()
            for k in range(4):
                a, b = base[k], base[(k + 1) % 4]
                g.add(Polygon(a, b, b + off, a + off).set_stroke(GOLD, 1.5).set_fill(GOLD, 0.16))
            return g

        sd = always_redraw(sides)
        self.at("14.80s")
        self.add(mov, sd)
        self.play(mov.animate.shift(dU), FadeIn(cap),
                  Succession(Wait(run_time=1.12), Indicate(aU, color=GOLD2, scale_factor=1.0, run_time=0.4),
                             Wait(run_time=0.08), Indicate(aV, color=GOLD2, scale_factor=1.0, run_time=0.4)),
                  run_time=2.0, rate_func=linear)
        sd.clear_updaters()
        lab = mixed("box volume ", "$= 21$", size=28, color=GOLD).move_to([-3.4, -1.65, 0])
        self.fix(lab)
        self.at("16.96s")
        self.play(Indicate(aW, color=GOLD2, scale_factor=1.0), face.animate.set_fill(GOLD, 0.3).set_stroke(GOLD, 2),
                  FadeIn(lab), run_time=0.5)
        bn = banner("Flux is a signed volume: the box of fluid that crosses the parallelogram in one unit of time.")
        self.fix(bn)
        self.at("s4")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.at("23.44s")
        self.stop_ambient_camera_rotation()
        self.finish()
