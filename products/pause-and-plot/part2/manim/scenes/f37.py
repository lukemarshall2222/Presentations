import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
from ico import *


def card_lines():
    l0 = mixed("A regular icosahedron sits in the cube", size=24, color=INK)
    l0b = mixed(r"$0 \le x, y, z \le 2$", ".", size=24, color=INK)
    l1 = mixed(r"$A = (2,\ 1 - h,\ 1)$", ",   ", r"$B = (2,\ 1 + h,\ 1)$", size=24, color=INK)
    l2 = mixed("Find  (a) ", "$C, D$", "   (b) ", "$AB$", "   (c) ", "$AD$", size=24, color=INK)
    l3 = mixed("(d) ", "$h = \\ ?$", size=24, color=INK)
    return [l0, l0b, l1, l2, l3]


def picture(self):
    """The 3-D picture, built once (F37-F39 build the same picture)."""
    g = dict()
    g["ico"] = ico_edges()
    g["cube"] = cube_edges()
    g["axes"] = VGroup(self.label3d(X("x", size=30, color=DIM), (2.35, 0, 0)),
                       self.label3d(X("y", size=30, color=DIM), (0, 2.3, 0)),
                       self.label3d(X("z", size=30, color=DIM), (0, 0, 2.3)))
    g["two"] = self.label3d(X("2", size=30, color=SLATE), (2, 1, 0), offset=0.3 * IN + 0.0 * RIGHT)
    g["A"] = self.label3d(Dot(radius=0.075, color=BLUE), A)
    g["B"] = self.label3d(Dot(radius=0.075, color=BLUE), B)
    g["Al"] = self.label3d(X("A", size=30, color=BLUE), A, offset=W((0, 0, 1.28)) - W((0, 0, 1)))
    g["Bl"] = self.label3d(X("B", size=30, color=BLUE), B, offset=W((0, 0, 1.28)) - W((0, 0, 1)))
    g["front"] = cube_face("x", 2, BLUE, 0.08)
    ctr = np.array([2, 1, 1.0])
    lo = np.array([0, 0, -0.14])
    g["hs"] = VGroup(Line(W(A + lo), W(ctr + lo)).set_stroke(AMBER, 3), Line(W(ctr + lo), W(B + lo)).set_stroke(AMBER, 3),
                     *[Line(W(p + lo + np.array([0, 0, -0.08])), W(p + lo + np.array([0, 0, 0.08]))).set_stroke(AMBER, 3)
                       for p in (A, ctr, B)])
    g["hl"] = VGroup(self.label3d(X("h", size=28, color=AMBER), (A + ctr) / 2 + np.array([0, 0, -0.42])),
                     self.label3d(X("h", size=28, color=AMBER), (B + ctr) / 2 + np.array([0, 0, -0.42])))
    g["ctr"] = self.label3d(Dot(radius=0.05, color=AMBER), ctr)
    g["C"] = self.label3d(Circle(radius=0.08).set_stroke(TEAL, 3), C)
    g["D"] = self.label3d(Circle(radius=0.08).set_stroke(TEAL, 3), D)
    g["Cl"] = self.label3d(X("C?", size=28, color=TEAL), C, offset=W((0, 0, 1.3)) - W((0, 0, 1)))
    g["Dl"] = self.label3d(X("D?", size=28, color=TEAL), D, offset=W((0, 0, 1.3)) - W((0, 0, 1)))
    g["AB"] = DashedLine(W(A), W(B), dash_length=0.08).set_stroke(TEAL, 3)
    g["AD"] = DashedLine(W(A), W(D), dash_length=0.08).set_stroke(TEAL, 3)
    return g


class F37(Pic3D):
    """S20.1 Q: an icosahedron in a cube. The card at the left (fixed in frame); the right half a 3-D view."""

    def construct(self):
        tk = self.fixed(toolkit3().dock())
        self.add(tk)
        ls = card_lines()
        q = QCard(*ls, buff=0.18)
        self.fixed(q)
        self.play(FadeIn(q.box, shift=1.2 * RIGHT), FadeIn(ls[0]), FadeIn(ls[1]), run_time=0.9)
        g = picture(self)
        self.at("2.64s")
        self.play(LaggedStart(*[Create(e) for e in g["ico"]], lag_ratio=0.04), run_time=self.fit(1.8, "4.88s"))
        self.at("4.88s")
        self.play(LaggedStart(*[Create(e) for e in g["cube"]], lag_ratio=0.05), FadeIn(g["axes"]), run_time=0.9)
        self.at("5.84s")
        self.play(FadeIn(g["two"]), run_time=0.4)
        self.at("8.20s")
        self.play(FadeIn(g["A"], scale=1.5), FadeIn(g["Al"]), run_time=0.35)
        self.at("8.64s")
        self.play(FadeIn(g["B"], scale=1.5), FadeIn(g["Bl"]), run_time=0.35)
        self.at("9.60s")
        self.play(FadeIn(g["front"]), run_time=0.6)
        self.at("11.28s")
        self.play(FadeIn(g["ctr"]), Create(g["hs"]), FadeIn(g["hl"]), run_time=0.7)
        self.at("12.56s")
        self.play(FadeIn(ls[2], shift=0.1 * DOWN), run_time=0.5)
        self.at("14.64s")
        self.play(FadeIn(g["C"]), FadeIn(g["D"]), FadeIn(g["Cl"]), FadeIn(g["Dl"]), FadeIn(ls[3], shift=0.1 * DOWN),
                  run_time=0.5)
        self.at("16.88s")
        self.play(Create(g["AB"]), Create(g["AD"]), run_time=0.7)
        self.at("20.00s")
        self.play(FadeIn(ls[4], shift=0.1 * DOWN), run_time=0.45)
        r = self.ring()
        self.at("s1")
        self.play(FadeIn(r), run_time=0.4)
        self.countdown()
        self.finish()
