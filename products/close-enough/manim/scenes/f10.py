import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

CS = (0, 1, 4, 9)
assert [math.sqrt(c) for c in CS] == [0, 1, 2, 3]


class F10(Base3D):
    """S3.2 Level sets build the surface. Showpiece: move_camera with a Surface (the hiking map tips up into the hill)."""

    def construct(self):
        self.set_camera_orientation(phi=0, theta=-90 * DEGREES)
        ax = ThreeDAxes(x_range=[-3.3, 3.3, 1], y_range=[-3.3, 3.3, 1], z_range=[0, 9.5, 1], x_length=4.6, y_length=4.6,
                        z_length=3.1, axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False,
                                                   "include_tip": False})
        ax.shift(-ax.c2p(0, 0, 0) + np.array([0.9, -0.35, -1.5]))
        u = ax.x_axis.unit_size
        floor_axes = VGroup(Line(ax.c2p(-3.3, 0, 0), ax.c2p(3.3, 0, 0)), Line(ax.c2p(0, -3.3, 0), ax.c2p(0, 3.3, 0)))
        floor_axes.set_stroke(AXIS, 2)
        zax = Line(ax.c2p(0, 0, 0), ax.c2p(0, 0, 9.5)).set_stroke(AXIS, 2)
        self.add(floor_axes)
        f = X("f(x, y) = x^2 + y^2", color=INK, size=44).move_to([-4.3, 2.35, 0])
        self.add_fixed_in_frame_mobjects(f)
        self.remove(f)
        self.play(Write(f), run_time=1.0)

        O = ax.c2p(0, 0, 0)

        def ring(c, width=3.5, op=1.0):
            if c == 0:
                return Dot(O, radius=0.07, color=AMBER)
            return Circle(radius=u * math.sqrt(c)).move_to(O).set_stroke(AMBER, width, opacity=op)
        rings = [ring(c) for c in CS]
        # tags, fixed in frame (the map view is straight down, so frame = floor)
        ctags = VGroup()
        for c in CS:
            p = O + np.array([u * math.sqrt(c) * math.cos(0.5), u * math.sqrt(c) * math.sin(0.5), 0])
            t = X(f"c = {c}", color=AMBER, size=28)
            t.move_to(p + np.array([0.42, 0.18, 0]) if c else p + np.array([0.35, 0.2, 0]))
            ctags.add(bg_rect(t, buff=0.04), t)
        self.add_fixed_in_frame_mobjects(ctags)
        self.remove(ctags)
        self.at("8.64s")
        self.play(*[Create(r) if c else FadeIn(r) for r, c in zip(rings, CS)], FadeIn(ctags), run_time=0.9)
        rtag = X(r"r = \sqrt{c}:\ 0,\ 1,\ 2,\ 3", color=TEAL, size=34).move_to([-4.3, 1.45, 0])
        radii = VGroup(*[Line(O, O + u * math.sqrt(c) * np.array([math.cos(-0.6), math.sin(-0.6), 0])).set_stroke(TEAL, 2.5)
                         for c in CS[1:]])
        self.add_fixed_in_frame_mobjects(rtag)
        self.remove(rtag)
        self.at("9.68s")
        self.play(Create(radii[-1]), FadeIn(rtag), run_time=0.6)
        cap = T("level sets", size=30, color=AMBER).move_to([-4.3, 0.6, 0])
        self.add_fixed_in_frame_mobjects(cap)
        self.remove(cap)
        self.at("11.36s")
        self.play(FadeIn(cap), run_time=0.5)

        # s1: the showpiece. The camera tips; each ring rises to its height c.
        zt = VGroup()
        for c in (1, 4, 9):
            zt.add(X(str(c), color=DIM, size=28).move_to(ax.c2p(0, 0, c) + np.array([-0.3, 0, 0])))
        self.at("s1")
        self.play(FadeOut(ctags), FadeOut(radii[-1]), run_time=0.15)
        lifts = [r.animate.shift(ax.c2p(0, 0, c) - O) for r, c in zip(rings, CS) if c]
        self.move_camera(phi=68 * DEGREES, theta=-60 * DEGREES, run_time=2.0, added_anims=lifts + [Create(zax)])
        for t in zt:
            self.add_fixed_orientation_mobjects(t)
        self.remove(*zt)
        cap2 = T("contour curves", size=30, color=AMBER).move_to(cap)
        self.add_fixed_in_frame_mobjects(cap2)
        self.remove(cap2)
        self.at("14.96s")
        self.play(ReplacementTransform(cap, cap2), FadeIn(zt), run_time=0.5)

        # s2: more rings, then the bowl fills in through them
        more = [ring(c, width=2.5) for c in (0.25, 2.25, 6.25)]
        for r in more:
            r.move_to(O)
        self.at("s2")
        self.play(*[r.animate.shift(ax.c2p(0, 0, c) - O) for r, c in zip(more, (0.25, 2.25, 6.25))],
                  *[FadeIn(r) for r in more], run_time=1.0)
        bowl = Surface(lambda s, t: ax.c2p(s * math.cos(t), s * math.sin(t), s * s), u_range=[0, 3], v_range=[0, TAU],
                       resolution=(12, 24), fill_opacity=0.28, checkerboard_colors=[AMBER, AMBER], stroke_color=AMBER,
                       stroke_width=0.4, stroke_opacity=0.5)
        self.at("18.32s")
        self.play(Create(bowl), run_time=1.6)
        ghosts = VGroup(*[ring(c, width=2, op=0.35) for c in (1, 2.25, 4, 6.25, 9)])
        self.at("20.60s")
        self.play(FadeIn(ghosts), run_time=0.6)

        # s3: the 3-D view slides left and dims; a disk of temperatures at the right
        hill = VGroup(floor_axes, zax, *rings, *more, bowl, ghosts)
        sh = world_offset(68, -60, -3.6, 0.2)
        self.at("s3")
        self.play(hill.animate.shift(sh).fade(0.6), zt.animate.fade(1), FadeOut(f), FadeOut(rtag), FadeOut(cap2),
                  run_time=0.9)
        dc = np.array([3.3, -0.35, 0])
        R = 2.25
        disk = Circle(radius=R).set_stroke(SLATE, 2).set_fill(GRID, 1).move_to(dc)
        cold = dc + np.array([-1.05, 0.25, 0])
        hot = dc + np.array([1.0, 0.35, 0])

        def loop(c0, a, b, rot=0.0):
            e = Ellipse(width=2 * a, height=2 * b).rotate(rot).move_to(c0)
            return e
        l3 = loop(cold, 0.32, 0.25, 0.3).set_stroke(BLUE, 2.5)
        l4 = loop(cold + np.array([0.05, -0.02, 0]), 0.62, 0.55, 0.3).set_stroke(BLUE, 2.5)
        l8 = loop(hot, 0.3, 0.24, -0.4).set_stroke(RED, 2.5)
        l6 = loop(hot + np.array([-0.04, 0.0, 0]), 0.6, 0.62, -0.4).set_stroke(AMBER, 2.5)
        def lab(s, color, curve, ang, at):
            pt = curve.point_from_proportion(ang)
            t = X(s, color=color, size=30).move_to(at)
            ld = Line(pt, t.get_center() + 0.32 * normalize(pt - t.get_center()) * 1.0).set_stroke(color, 1.2, opacity=0.7)
            return VGroup(ld, t)
        tl = VGroup(lab("t = 3", BLUE, l3, 0.3, dc + np.array([-1.7, 1.95, 0])),
                    lab("t = 4", BLUE, l4, 0.62, dc + np.array([-2.55, -1.2, 0])),
                    lab("t = 6", AMBER, l6, 0.85, dc + np.array([2.4, -1.35, 0])),
                    lab("t = 8", RED, l8, 0.2, dc + np.array([1.85, 1.85, 0])))
        sk = note("sketch").next_to(disk, DOWN, buff=0.12)
        self.add_fixed_in_frame_mobjects(disk, l3, l4, l6, l8, tl, sk)
        self.remove(disk, l3, l4, l6, l8, tl, sk)
        self.at("23.48s")
        self.play(FadeIn(disk), Create(VGroup(l3, l4, l6, l8)), FadeIn(tl), FadeIn(sk), run_time=1.0)
        hd = Dot(hot, radius=0.07, color=AMBER)
        hl = X("t = 10.5", color=AMBER, size=30).move_to(dc + np.array([2.7, 0.45, 0]))
        hl = VGroup(Line(hot, hl.get_left() + 0.08 * LEFT).set_stroke(AMBER, 1.2, opacity=0.7), hl)
        cd = Dot(cold, radius=0.07, color=BLUE)
        cl = X("t = 2", color=BLUE, size=30).move_to(dc + np.array([-2.75, 0.3, 0]))
        cl = VGroup(Line(cold, cl.get_right() + 0.08 * RIGHT).set_stroke(BLUE, 1.2, opacity=0.7), cl)
        self.add_fixed_in_frame_mobjects(hd, hl, cd, cl)
        self.remove(hd, hl, cd, cl)
        self.at("26.52s")
        self.play(FadeIn(hd, scale=2), FadeIn(hl), run_time=0.5)
        self.at("27.20s")
        self.play(FadeIn(cd, scale=2), FadeIn(cl), run_time=0.5)
        # the band t = 5: a strip across the disk between the cold and the hot sides
        xa, xb = dc[0] - 0.28, dc[0] + 0.12
        pts = []
        for k in range(21):
            y = -math.sqrt(R * R - (xa - dc[0]) ** 2) + 2 * math.sqrt(R * R - (xa - dc[0]) ** 2) * k / 20
            pts.append([xa + 0.08 * math.sin(3 * (y - dc[1])), y + dc[1], 0])
        yb = math.sqrt(R * R - (xb - dc[0]) ** 2)
        for k in range(21):
            y = yb - 2 * yb * k / 20
            pts.append([xb + 0.08 * math.sin(3 * y), y + dc[1], 0])
        band = Polygon(*pts).set_stroke(AMBER, 1.5).set_fill(AMBER, 0.45)
        bl = X("t = 5", color=AMBER, size=30).move_to(dc + np.array([-0.08, -1.45, 0]))
        self.add_fixed_in_frame_mobjects(band, bl)
        self.remove(band, bl)
        self.at("30.56s")
        self.play(FadeIn(band), FadeIn(bl), run_time=0.6)
        cap3 = T("a level set can be a region", size=28, color=AMBER).move_to([3.3, 2.6, 0])
        self.add_fixed_in_frame_mobjects(cap3)
        self.remove(cap3)
        self.at("31.84s")
        self.play(FadeIn(cap3), run_time=0.5)
        self.finish()
