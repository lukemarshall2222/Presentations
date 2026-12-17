import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
from ico import *
import f38
from f38 import BIG_SHIFT, BIG_ZOOM, WX

WS = 28


def rodrigues(v, k, ang):
    k = k / np.linalg.norm(k)
    return v * math.cos(ang) + np.cross(k, v) * math.sin(ang) + k * np.dot(k, v) * (1 - math.cos(ang))


class F39(Pic3D):
    """S20.3 W: (d), equal edges. One edge laid on the other: a copy of AD swings about A onto AB."""
    SHIFT = BIG_SHIFT

    def setup(self):
        super().setup()
        self.camera.zoom_tracker.set_value(BIG_ZOOM)

    def construct(self):
        tk = self.fixed(toolkit3().dock().mark(0))
        st = self.fixed(f38.strip38())
        E = f38.end_state(self)
        self.add(tk, st[0], st[1], E["keep"], E["front"], E["top"], E["ab"], E["cd"], E["cdot"], E["ddot"],
                 E["cl"], E["dl"])

        def line(tex, y, size=WS, color=INK):
            m = X(tex, size=size, color=color).move_to([WX, y, 0], aligned_edge=LEFT)
            return self.fixed(m)

        ad = Line(W(A), W(D)).set_stroke(TEAL, 5)
        self.at("0.16s")
        self.play(E["ab"].animate.set_stroke(width=8), run_time=0.3)
        self.play(E["ab"].animate.set_stroke(width=5), run_time=0.3)
        self.at("1.04s")
        self.play(Create(ad), run_time=0.5)
        tag = self.fixed(note("both are edges", size=22).move_to([WX, 2.0, 0], aligned_edge=LEFT))
        self.at("2.08s")
        self.play(FadeIn(tag), run_time=0.4)

        # s1: twenty equilateral faces flash; AD swings onto AB
        faces = ico_faces()
        self.add(faces)
        self.at("4.00s")
        self.play(LaggedStart(*[f.animate(rate_func=there_and_back).set_fill(LILAC, 0.3) for f in faces],
                              lag_ratio=0.08), run_time=1.6)
        self.remove(faces)
        n = np.cross(D - A, B - A)
        ang = 60 * DEGREES
        assert np.allclose(rodrigues(D - A, n, ang), B - A)
        swing = ad.copy().set_stroke(AMBER, 6)
        self.at("7.16s")
        self.add(swing)
        self.play(Rotate(swing, angle=ang, axis=n / np.linalg.norm(n), about_point=W(A)), run_time=1.3)
        self.play(FadeOut(swing), E["ab"].animate.set_stroke(AMBER), run_time=0.5)
        l1 = line(r"AD^2 = AB^2", 1.5)
        self.at("9.60s")
        self.play(Write(l1), E["ab"].animate.set_stroke(TEAL), run_time=0.6)

        # s2: the quadratic
        l2 = line(r"2h^2 - 2h + 2 = 4h^2", 1.0)
        l2b = line(r"h^2 + h - 1 = 0", 1.0)
        self.at("12.08s")
        self.play(Write(l2), run_time=0.8)
        self.at("14.72s")
        self.play(ReplacementTransform(l2, l2b), run_time=0.6)

        # s3: solve, keep the positive root
        l3 = line(r"h = (-1 \pm \sqrt5)/2", 0.48)
        self.at("16.08s")
        self.play(Write(l3), run_time=0.7)
        neg = line(r"(-1 - \sqrt5)/2 \approx -1.618", -0.02, color=DIM)
        strike = self.fixed(Line(neg.get_left() + 0.05 * LEFT, neg.get_right() + 0.05 * RIGHT).set_stroke(RED, 3))
        hp = self.fixed(X("h > 0", size=26, color=RED).next_to(neg, RIGHT, buff=0.2))
        self.at("17.36s")
        self.play(FadeIn(neg), run_time=0.3)
        self.play(Create(strike), FadeIn(hp), run_time=0.4)

        # s4: the answer
        l4 = line(r"h = (\sqrt5 - 1)/2", -0.6)
        bd = self.fixed(answer_box(l4, "(d)"))
        bd[1].next_to(bd[0], RIGHT, buff=0.12)
        self.at("18.64s")
        self.play(FadeIn(l4), Create(bd[0]), FadeIn(bd[1]), run_time=0.6)
        ap = self.fixed(X(r"\approx 0.618", size=WS, color=INK).next_to(bd[1], RIGHT, buff=0.2))
        ed = line(r"\text{each edge } 2h = \sqrt5 - 1 \approx 1.236", -1.12, size=24, color=DIM)
        self.at("21.60s")
        self.play(FadeIn(ap), FadeIn(ed), run_time=0.5)

        # s5: the golden ratio
        gr = self.fixed(X(r"1/h = (1 + \sqrt5)/2 \approx 1.618", size=26, color=DIM).move_to([-6.2, -1.95, 0],
                                                                                         aligned_edge=LEFT))
        gt = self.fixed(note("the golden ratio", size=22).next_to(gr, RIGHT, buff=0.3))
        self.at("23.72s")
        self.play(FadeIn(gr), run_time=0.5)
        self.at("24.80s")
        self.play(FadeIn(gt), run_time=0.4)
        b = self.fixed(banner("Symmetry placed the corners, and one equal-edges equation found the shape."))
        self.at("s6")
        self.play(FadeOut(VGroup(gr, gt)), run_time=0.3)
        self.play(rise(b))
        self.finish()
