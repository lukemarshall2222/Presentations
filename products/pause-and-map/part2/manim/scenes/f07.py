import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc
from f06 import tiles

# Appendix A item 3 (illustration): F, g and the three tolerances
ETA, DEL, EPS = 0.3, 0.5, 0.6


def Fm(x, y):
    return x + 0.3 * math.sin(2 * y), y + 0.25 * x * x


def gm(u, v):
    return u + v * v / 2


# checks: F maps the eta disk into the delta disk; g maps the delta disk into (-eps, eps)
_th = np.linspace(0, TAU, 721)
_rr = np.linspace(0, 1, 41)
assert max(math.hypot(*Fm(r * ETA * math.cos(t), r * ETA * math.sin(t))) for r in _rr for t in _th) < DEL
assert max(abs(gm(r * DEL * math.cos(t), r * DEL * math.sin(t))) for r in _rr for t in _th) < EPS

S = 2.0    # scene units per unit in every panel


def grid_disk(c, r, n=5, color=BLUE):
    """A disk of radius r (scene units) at c, filled with a fine grid of short lines clipped to it."""
    g = VGroup()
    rim = Circle(radius=r, num_components=24).set_stroke(color, 2.5).set_fill(color, 0.22).move_to(c)
    g.add(rim)
    for k in range(-n + 1, n):
        t = k * r / n
        h = math.sqrt(r * r - t * t)
        for a, b in (((-h, t), (h, t)), ((t, -h), (t, h))):
            ln = Line(c + np.array([a[0], a[1], 0]), c + np.array([b[0], b[1], 0])).set_stroke(color, 1.4, opacity=0.8)
            ln.insert_n_curves(20)
            g.add(ln)
    rim.insert_n_curves(40)
    return g


class F07(Base):
    """S3.2 W: (a) and (b), chain the precisions. Showpiece: ApplyPointwiseFunction -- the eta disk is pushed
    through F into the delta disk, then g crushes it into the eps band."""

    def construct(self):
        cd = qc.q2()
        t = tiles()
        self.add(cd, t)
        st = qc.s2()
        self.play(ReplacementTransform(cd, st), FadeOut(t), run_time=0.3)

        # three panels: input plane, the plane R^2, the line R
        cy = -0.2
        cx = [-4.3, -0.15, 4.0]
        W, H = 3.5, 3.0
        boxes = VGroup(*[RoundedRectangle(corner_radius=0.16, width=W, height=H).set_stroke(SLATE, 1.4).set_fill(GRID, 0.6)
                         .move_to([x, cy, 0]) for x in cx])
        heads = VGroup(mixed("$\\mathbb{R}^n$", ", n = 2 shown", size=19, color=DIM, tex_size=26),
                       X(r"\mathbb{R}^2", color=DIM, size=28), X(r"\mathbb{R}", color=DIM, size=28))
        for h, b in zip(heads, boxes):
            h.next_to(b.get_corner(UL), DR, buff=0.12)
        c1, c2, c3 = [np.array([x, cy - 0.1, 0]) for x in cx]
        line = Line(c3 + 1.55 * LEFT, c3 + 1.55 * RIGHT).set_stroke(AXIS, 2.5)
        Ad, FAd, gAd = dot(c1, BLUE), dot(c2, AMBER), dot(c3, AMBER)
        Al = X("A", color=BLUE, size=28).move_to(c1 + np.array([-0.8, -0.75, 0]))
        FAl = X("F(A)", color=AMBER, size=26).move_to(c2 + np.array([0, -1.2, 0]))
        gAl = X("g(F(A))", color=AMBER, size=26).move_to(c3 + np.array([0, -0.62, 0]))
        Fa = Arrow(boxes[0].get_right() + 0.5 * UP, boxes[1].get_left() + 0.5 * UP, buff=0.05, color=LILAC, stroke_width=4,
                   max_tip_length_to_length_ratio=0.5)
        ga = Arrow(boxes[1].get_right() + 0.5 * UP, boxes[2].get_left() + 0.5 * UP, buff=0.05, color=LILAC, stroke_width=4,
                   max_tip_length_to_length_ratio=0.5)
        Fal = X("F", color=LILAC, size=28).next_to(Fa, UP, buff=0.05)
        gal = X("g", color=LILAC, size=28).next_to(ga, UP, buff=0.05)
        ill = note("illustration", size=18).next_to(boxes[2].get_corner(UR), DL, buff=0.12)
        panels = VGroup(boxes, heads, line, Ad, FAd, gAd, Al, FAl, gAl, Fa, ga, Fal, gal, ill)
        self.at("0.32s")
        self.play(FadeIn(panels), run_time=0.6)

        # s1: eps band round g(F(A)); a delta disk round F(A) that g keeps inside it
        bnd = VGroup(Rectangle(width=2 * EPS * S, height=0.5).set_stroke(width=0).set_fill(AMBER, 0.18).move_to(c3),
                     Line(c3 + EPS * S * LEFT + 0.25 * UP, c3 + EPS * S * LEFT + 0.25 * DOWN).set_stroke(AMBER, 3),
                     Line(c3 + EPS * S * RIGHT + 0.25 * UP, c3 + EPS * S * RIGHT + 0.25 * DOWN).set_stroke(AMBER, 3))
        bl = X(r"\varepsilon", color=AMBER, size=28).next_to(bnd, UP, buff=0.1).shift(0.6 * RIGHT)
        self.at("2.96s")
        self.play(GrowFromCenter(bnd), FadeIn(bl), run_time=0.5)
        dd = Circle(radius=DEL * S).set_stroke(BLUE, 2.5).set_fill(BLUE, 0.1).move_to(c2)
        dl = X(r"\delta", color=BLUE, size=28).move_to(c2 + DEL * S * np.array([0.72, 0.72, 0]) + 0.2 * UR)
        self.at("5.20s")
        self.play(GrowFromCenter(dd), FadeIn(dl), run_time=0.5)
        lead = VGroup(DashedLine(dd.get_top(), bnd[1].get_top(), dash_length=0.08),
                      DashedLine(dd.get_bottom(), bnd[2].get_bottom(), dash_length=0.08)).set_stroke(DIM, 1.6)
        lnote = note("g keeps this disk inside the band", size=19).move_to([1.9, -2.0, 0])
        self.at("6.32s")
        self.play(Create(lead), FadeIn(lnote), run_time=0.5)

        # s2: the delta disk is now F's tolerance; an eta disk round A
        ddash = DashedVMobject(Circle(radius=DEL * S).move_to(c2).set_stroke(AMBER, 3), num_dashes=40)
        self.at("8.08s")
        self.play(dd.animate.set_stroke(opacity=0), FadeIn(ddash), FadeOut(lead), FadeOut(lnote), run_time=0.4)
        eta = grid_disk(c1, ETA * S)
        el = X(r"\eta", color=BLUE, size=30).move_to(c1 + ETA * S * np.array([0.72, 0.72, 0]) + 0.22 * UR)
        self.at("10.32s")
        self.play(GrowFromCenter(eta), FadeIn(el), run_time=0.5)

        # s3: the showpiece -- pushed through F point by point, then crushed by g onto the line
        blob = eta.copy()

        def push_F(p):
            x, y = (p[0] - c1[0]) / S, (p[1] - c1[1]) / S
            u, v = Fm(x, y)
            return c2 + S * np.array([u, v, 0])

        def push_g(p):
            u, v = (p[0] - c2[0]) / S, (p[1] - c2[1]) / S
            return c3 + S * np.array([gm(u, v), 0, 0])
        self.at("12.08s")
        self.play(ApplyPointwiseFunction(push_F, blob), run_time=0.9)
        left = blob.copy().set_opacity(0.45)
        self.add(left)
        long = CurvedArrow(boxes[0].get_top() + 0.05 * UP, boxes[2].get_top() + 0.05 * UP, angle=-PI / 9, color=LILAC, stroke_width=4)
        lgl = X(r"g \circ F", color=LILAC, size=30).next_to(long, UP, buff=0.02)
        ok = check(s=0.26).next_to(lgl, RIGHT, buff=0.15)
        self.at("13.04s")
        self.play(ApplyPointwiseFunction(push_g, blob), run_time=0.8)
        self.play(Create(long), FadeIn(lgl), Create(ok), run_time=self.fit(0.45, "s4"))

        # s4: (b) -- the panels dim and move up; the sum is at most twice the distance
        top = VGroup(panels, bnd, bl, dd, dl, ddash, eta, el, left, blob, long, lgl, ok)
        x0 = -6.4
        b1 = X(r"(b)\ \ |(x + y) - (a + b)|", r"\le", r"|x - a|", r"+", r"|y - b|", size=36, color=INK)
        b1.move_to([x0, -0.55, 0], aligned_edge=LEFT)
        self.at("s4")
        self.play(top.animate(run_time=0.5).set_opacity(0.3).scale(0.62).move_to([-0.6, 1.0, 0]),
                  Succession(Wait(0.16), Write(b1, run_time=0.9)), run_time=1.06)
        b2 = X(r"\le 2\,\|(x, y) - (a, b)\|", size=36, color=INK).next_to(b1[1], DOWN, buff=0.35, aligned_edge=LEFT)
        self.at("17.08s")
        self.play(self.dock.glow(3, run_time=1.0), Succession(Wait(0.2), Write(b2, run_time=0.8)), run_time=1.0)
        ans = answer_box(r"\delta = \varepsilon/2").next_to(b2, RIGHT, buff=0.6)
        self.at("20.32s")
        self.play(FadeIn(ans, scale=1.1), run_time=0.5)
        ok2 = check().next_to(ans, RIGHT, buff=0.25)
        self.at("21.28s")
        self.play(Create(ok2), run_time=0.3)
        self.finish()
