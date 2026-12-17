import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
from ico import *
import f37

BIG_SHIFT = np.array([-2.5, 0.2, 0.0])
BIG_ZOOM = 1.08
WX = 2.55          # working column, fixed in frame
WS = 30


def strip38():
    return strip(mixed("Icosahedron in the cube ", r"$0 \le x, y, z \le 2$", ":  ", r"$A = (2, 1 - h, 1)$", ",  ",
                       r"$B = (2, 1 + h, 1)$", ".  Find (a) ", "$C, D$", " (b) ", "$AB$", " (c) ", "$AD$", " (d) ",
                       "$h$", size=22, color=PAPER))


def end_state(self):
    """The picture as F38 leaves it (F39 starts from here)."""
    g = f37.picture(self)
    keep = VGroup(g["ico"], g["cube"], g["axes"], g["two"], g["A"], g["B"], g["Al"], g["Bl"])
    front = cube_face("x", 2, AMBER, 0.14)
    top = cube_face("z", 2, TEAL, 0.14)
    ab = Line(W(A), W(B)).set_stroke(TEAL, 5)
    cd = Line(W(C), W(D)).set_stroke(TEAL, 5)
    cdot = self.label3d(Dot(radius=0.075, color=TEAL), C)
    ddot = self.label3d(Dot(radius=0.075, color=TEAL), D)
    cl = self.label3d(X("C", size=30, color=TEAL), C, offset=W((0, 0, 1.3)) - W((0, 0, 1)))
    dl = self.label3d(X("D", size=30, color=TEAL), D, offset=W((0, 0, 1.3)) - W((0, 0, 1)))
    return dict(g=g, keep=keep, front=front, top=top, ab=ab, cd=cd, cdot=cdot, ddot=ddot, cl=cl, dl=dl)


class F38(Pic3D):
    """S20.2 W: (a), (b), (c). The camera makes one slow full turn round the cube (ambient rotation)."""

    def construct(self):
        tk = self.fixed(toolkit3().dock())
        ls = f37.card_lines()
        q = self.fixed(QCard(*ls, buff=0.18))
        g = f37.picture(self)
        start = [g[k] for k in ("ico", "cube", "axes", "two", "A", "B", "Al", "Bl", "front", "hs", "hl", "ctr",
                                "C", "D", "Cl", "Dl", "AB", "AD")]
        self.add(tk, q, *start)
        st = self.fixed(strip38())
        self._shift1 = BIG_SHIFT
        self.play(to_strip(q, st), tk.glow(0), FadeOut(VGroup(g["hs"], g["hl"], g["ctr"], g["AB"], g["AD"])),
                  self.pic_shift.animate.set_value(1), self.camera.zoom_tracker.animate.set_value(BIG_ZOOM),
                  run_time=0.46)
        self.at("0.48s")
        self.begin_ambient_camera_rotation(rate=0.5)
        t_start = self.now

        # s1: each face holds one edge, centred on it
        tints, lit, dots = VGroup(), VGroup(), VGroup()
        for axis, val in FACES6:
            tints.add(cube_face(axis, val, LILAC, 0.0))
            a, b = edge_on_face(axis, val)
            lit.add(Line(W(PTS[a]), W(PTS[b])).set_stroke(LILAC, 5, opacity=0.0))
            p = [1.0, 1.0, 1.0]; p["xyz".index(axis)] = val
            dots.add(self.label3d(Dot(radius=0.06, color=INK), p))
        self.add(tints, lit)
        self.at("3.76s")
        self.play(LaggedStart(*[AnimationGroup(t.animate.set_fill(LILAC, 0.1), l.animate.set_stroke(opacity=1.0))
                                for t, l in zip(tints, lit)], lag_ratio=0.45), run_time=self.fit(3.2, "7.04s"))
        self.at("7.04s")
        self.play(LaggedStart(*[FadeIn(d, scale=1.6) for d in dots], lag_ratio=0.1), run_time=0.7)

        # the front face and its edge AB; the top face and its edge CD
        self.at("9.12s")
        self.play(tints[0].animate.set_fill(AMBER, 0.14), lit[0].animate.set_stroke(AMBER),
                  *[FadeOut(VGroup(tints[i], lit[i], dots[i])) for i in (1, 3, 4, 5)], run_time=0.6)
        self.at("11.60s")
        self.play(tints[2].animate.set_fill(TEAL, 0.14), lit[2].animate.set_stroke(TEAL), run_time=0.6)
        self.at("13.04s")
        self.stop_ambient_camera_rotation()
        turned = (self.now - t_start) * 0.5
        assert abs(turned - TAU) < 0.02, turned
        self.set_camera_orientation(theta=THETA)
        self.play(FadeOut(VGroup(dots[0], dots[2])), run_time=0.3)

        # s2: the working, fixed in frame at the right
        def line(tex, y, size=WS, color=INK):
            m = X(*tex, size=size, color=color) if isinstance(tex, (list, tuple)) else X(tex, size=size, color=color)
            m.move_to([WX, y, 0], aligned_edge=LEFT)
            return self.fixed(m)
        lc = line(["C = (", "1 - h", ",\\ 1,\\ ", "2", ")"], 1.95)
        ld = line(["D = (", "1 + h", ",\\ 1,\\ ", "2", ")"], 1.42)
        E = end_state(self)
        self.at("14.40s")
        self.play(FadeIn(lc), ReplacementTransform(g["Cl"], E["cl"]), ReplacementTransform(g["C"], E["cdot"]), run_time=0.45)
        self.at("14.96s")
        self.play(FadeIn(ld), ReplacementTransform(g["Dl"], E["dl"]), ReplacementTransform(g["D"], E["ddot"]), run_time=0.45)
        self.at("16.00s")
        self.play(Indicate(lc[1], color=AMBER, scale_factor=1.2), run_time=0.7)
        self.at("17.44s")
        self.play(Indicate(ld[1], color=AMBER, scale_factor=1.2), run_time=0.7)
        ba = self.fixed(answer_box(VGroup(lc, ld), "(a)"))
        ba[1].next_to(ba[0], RIGHT, buff=0.12)
        self.at("19.28s")
        self.play(Indicate(VGroup(lc[3], ld[3]), color=AMBER, scale_factor=1.3), Create(ba[0]), FadeIn(ba[1]), run_time=0.8)

        # s3: AB = 2h
        lab = line("AB = 2h", 0.76)
        bb = self.fixed(answer_box(lab, "(b)"))
        bb[1].next_to(bb[0], RIGHT, buff=0.12)
        self.at("21.84s")
        self.play(lit[0].animate.set_stroke(TEAL), lit[2].animate.set_stroke(TEAL), FadeIn(lab), Create(bb[0]),
                  FadeIn(bb[1]), run_time=0.6)

        # s4: AD
        l1 = line(r"D - A = (h - 1,\ h,\ 1)", 0.16)
        l2 = line(r"AD^2 = (h - 1)^2 + h^2 + 1", -0.4)
        l3 = line(r"= 2h^2 - 2h + 2", -0.94)
        l3.align_to(l2[0][4], LEFT) if False else None
        self.at("24.08s")
        self.play(Write(l1), run_time=0.7)
        self.at("26.08s")
        self.play(Write(l2), run_time=0.8)
        self.at("26.96s")
        self.play(Write(l3), run_time=self.fit(2.3, "29.28s", margin=-0.2))
        bc = self.fixed(answer_box(VGroup(l2, l3), "(c)"))
        bc[1].next_to(bc[0], RIGHT, buff=0.12)
        self.play(Create(bc[0]), FadeIn(bc[1]), run_time=0.5)
        self.finish()
