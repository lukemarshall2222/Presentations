import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc
from f12 import R, HH, PHI, THETA, axes3, wall, cylinder, off_for

R0, ZP = 0.6, 0.8 / 1.45 * HH / R      # for example: r0 = 0.6 (units of the radius), at height 0.8 (drawn)
assert abs((R0 + (1 - R0)) - 1) < 1e-12 and abs((1 - R0) - 0.4) < 1e-12


class F13(Base3D):
    """S6.2 W: room before the wall. Showpiece: move_camera -- the camera looks straight down the z axis;
    the ball becomes a disk that touches the wall from inside."""

    def fixed(self, *ms):
        self.add_fixed_in_frame_mobjects(*ms)
        self.remove(*ms)

    def construct(self):
        self.set_camera_orientation(phi=PHI, theta=THETA)
        O = off_for(THETA, -0.1)
        ax = axes3()
        labs = [X(s, color=DIM, size=30) for s in "xyz"]
        labs[0].move_to(ax.c2p(1.95, 0, 0)); labs[1].move_to(ax.c2p(0, 1.95, 0)); labs[2].move_to(ax.c2p(0, 0, 1.95))
        cyl, wl = cylinder(), wall()
        disk = Circle(radius=R).set_stroke(width=0).set_fill(BLUE, 0.12)
        world = VGroup(ax, cyl, wl, disk, *labs)
        world.shift(O)
        self.add(ax, cyl, wl, disk)
        self.add_fixed_orientation_mobjects(*labs)
        cd = qc.q4()
        self.add_fixed_in_frame_mobjects(cd)

        # s1: card to strip; z is free; the axis; the wall thins
        st = qc.s4()
        self.fixed(st)
        self.play(FadeOut(cd), FadeIn(st), run_time=0.5)
        zax = Line(ax.c2p(0, 0, -1.6), ax.c2p(0, 0, 1.6)).set_stroke(INK, 3)
        za = VGroup(Arrow3D(ax.c2p(0, 0, 0.6), ax.c2p(0, 0, 1.6), color=AMBER, thickness=0.015, height=0.22, base_radius=0.07),
                    Arrow3D(ax.c2p(0, 0, -0.6), ax.c2p(0, 0, -1.6), color=AMBER, thickness=0.015, height=0.22, base_radius=0.07))
        zn = note("no condition on z", size=22).move_to([5.6, 1.6, 0])
        self.fixed(zn)
        world.add(za)
        self.at("1.20s")
        self.play(FadeIn(za), FadeIn(zn), run_time=0.6)
        world.add(zax)
        self.at("4.48s")
        self.play(Create(zax), run_time=0.5)
        self.at("5.52s")
        self.play(wl.animate.set_stroke(opacity=0.22), cyl.animate.set_fill(BLUE, 0.06), run_time=0.6)

        # s2: a point P at distance r0 from the axis (for example)
        al = -25 * DEGREES
        u = np.array([math.cos(al), math.sin(al), 0])
        zP = 0.8 * HH / 1.45
        Pw = ax.c2p(0, 0, 0) + R0 * R * u + zP * OUT
        Pd = Dot3D(Pw, radius=0.07, color=INK)
        fe = VGroup(note("for example:", size=19), X(r"r_0 = 0.6,\ \text{height } 0.8", color=DIM, size=26)).arrange(DOWN, buff=0.06, aligned_edge=LEFT)
        fe = mixed("for example: ", "$r_0 = 0.6$", ", at height 0.8", size=19, color=DIM, slant=ITALIC, tex_size=26)
        fe.move_to([-6.45 + fe.width / 2, 1.75, 0])
        self.fixed(fe)
        world.add(Pd)
        self.at("7.04s")
        self.play(FadeIn(Pd), FadeIn(fe), run_time=0.4)
        A0 = ax.c2p(0, 0, 0) + zP * OUT
        seg = Line(A0, Pw).set_stroke(TEAL, 5)
        world.add(seg)
        self.at("7.44s")
        self.play(Create(seg), run_time=0.5)
        r0l = X("r_0", color=TEAL, size=30).move_to((A0 + Pw) / 2 + 0.28 * OUT)
        self.add_fixed_orientation_mobjects(r0l)
        self.remove(r0l)
        world.add(r0l)
        self.at("8.32s")
        self.play(FadeIn(r0l), run_time=0.4)

        # s3: the ball of radius 1 - r0, then the camera looks straight down
        ball = Sphere(center=Pw, radius=(1 - R0) * R, resolution=(14, 10), fill_opacity=0.22, stroke_width=0.5,
                      checkerboard_colors=False, fill_color=BLUE, stroke_color=BLUE)
        world.add(ball)
        self.at("10.64s")
        self.play(GrowFromCenter(ball), run_time=0.7)
        Z = 1.75                       # the top view is zoomed; world sizes below are screen sizes / Z
        cur = ax.c2p(0, 0, 0)
        shift = np.array([1.9 / Z - cur[0], 0.12 / Z - cur[1], 0])
        world.remove(ax, zax)          # the 3-D axes go: seen from above their far ends would cross the top of the frame
        self.at("13.04s")
        self.move_camera(phi=0, theta=-90 * DEGREES, focal_distance=400, zoom=Z, run_time=1.2,
                         added_anims=[world.animate.shift(shift), FadeOut(zn), FadeOut(za), FadeOut(r0l), FadeOut(VGroup(*labs)),
                                      FadeOut(ax), FadeOut(zax)])
        # now screen = Z * world (x, y); the segment runs on to the wall
        Pw2 = Pw + shift
        A2 = A0 + shift
        Ww = A2 + R * u
        seg2 = Line(Pw2, Ww).set_stroke(TEAL, 5)
        nrm = np.array([-u[1], u[0], 0])
        self.camera.reset_rotation_matrix()
        q1 = self.camera.project_point(A2 + 0.2 * (Pw2 - A2) - 0.28 * nrm)     # r0's label, pinned to the screen above the ball
        l1 = X("r_0", color=TEAL, size=30).move_to([q1[0], q1[1], 0])
        self.fixed(l1)
        l2 = X("1 - r_0", color=TEAL, size=30 / Z).move_to(Ww + 0.42 * u + 0.12 * nrm)
        self.at("14.40s")
        self.play(Create(seg2), FadeIn(l1), FadeIn(l2), run_time=0.6)
        eq = X(r"r_0 + (1 - r_0) = 1", color=INK, size=38)
        eq[0][0:2].set_color(TEAL)
        eq.move_to([-6.45 + eq.width / 2, 0.75, 0])
        why = note("from the axis, at most", size=19).next_to(eq, UP, buff=0.1).align_to(eq, LEFT)
        self.fixed(eq, why)
        self.at("17.36s")
        self.play(FadeIn(eq), FadeIn(why), Indicate(VGroup(seg, seg2), color=INK, scale_factor=1.0), run_time=0.6)
        ok = check(s=0.3 / Z).move_to(Pw2 + (1 - R0) * R * nrm * 1.0 + 0.12 * nrm)
        self.at("19.76s")
        self.play(Create(ok), run_time=0.4)

        # s4: more points, each with its own ball sized by its room to the wall
        C = A2
        ps = [(-0.35, 0.45), (0.1, -0.68), (-0.72, -0.25), (0.55, 0.62), (-0.2, 0.86)]
        pts = [C + R * np.array([x, y, 0]) for x, y in ps]
        dts = VGroup(*[Dot(p, radius=0.055 / Z, color=INK) for p in pts])
        balls = VGroup(*[Circle(radius=0.94 * R * (1 - math.hypot(x, y))).set_stroke(BLUE, 2).set_fill(BLUE, 0.18).move_to(p)
                         for (x, y), p in zip(ps, pts)])
        self.at("21.60s")
        self.play(LaggedStart(*[FadeIn(d, scale=2) for d in dts], lag_ratio=0.15), run_time=0.6)
        self.at("22.40s")
        self.play(LaggedStart(*[GrowFromCenter(b) for b in balls], lag_ratio=0.15), run_time=1.0)
        ans = answer_box(T("open", size=30, color=INK)).move_to([-4.9, -0.6, 0])
        okk = check().next_to(ans, RIGHT, buff=0.25)
        self.fixed(ans, okk)
        self.at("24.08s")
        self.play(FadeIn(ans, scale=1.1), Create(okk), run_time=0.5)

        # s5: banner; a teal bracket on the smallest ball's room
        bn = self.banner("Open means there's always a little room left before the edge.")
        self.fixed(bn)
        self.at("s5")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.5)
        k = int(np.argmax([math.hypot(x, y) for x, y in ps]))
        x, y = ps[k]
        v = np.array([x, y, 0]) / math.hypot(x, y)
        a = pts[k] + 0.94 * R * (1 - math.hypot(x, y)) * v
        b = C + R * v
        w = np.array([-v[1], v[0], 0])
        brk = VGroup(Line(a, b).set_stroke(TEAL, 4),
                     Line(a - 0.05 * w, a + 0.05 * w).set_stroke(TEAL, 3), Line(b - 0.05 * w, b + 0.05 * w).set_stroke(TEAL, 3))
        rm = T("room", size=20 / Z, color=TEAL).next_to(b, UP, buff=0.06)
        self.at("26.88s")
        self.play(Create(brk), FadeIn(rm), run_time=0.5)
        self.finish()
