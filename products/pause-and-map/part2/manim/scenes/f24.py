import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc
from f23 import O as O23

CV = np.array([1.2, 1.6])
NC = float(np.linalg.norm(CV))
assert abs(NC - 2) < 1e-12
UNIT = 0.82
HALF = 2.0                        # the plane shows [-HALF, HALF]^2
NRM = CV / NC
DIR = np.array([-NRM[1], NRM[0]])
XP = 0.9 * DIR                    # a point on the line C.X = 0 (for example)
assert abs(CV @ XP) < 1e-12


def stripes_at(center, unit, half, ks=range(-3, 4), color=SLATE, width=2):
    """The level lines C.X = k inside the square [-half, half]^2, as segments."""
    out = VGroup()
    for k in ks:
        p0 = k * CV / NC ** 2
        ts = []
        for i in range(2):
            if abs(DIR[i]) > 1e-9:
                for b in (-half, half):
                    ts.append((b - p0[i]) / DIR[i])
        segs = sorted(ts)
        inside = [t for t in segs if all(abs((p0 + t * DIR)[j]) <= half + 1e-9 for j in range(2))]
        if len(inside) < 2:
            continue
        a, b = p0 + min(inside) * DIR, p0 + max(inside) * DIR
        out.add(Line(center + unit * np.array([*a, 0]), center + unit * np.array([*b, 0])).set_stroke(color, width))
    return out


def brackets_at(center, unit, base, ks=range(-3, 3), label=True, size=22):
    """Spacing brackets between neighbouring stripes, along the line through base in the direction of C."""
    out = VGroup()
    for k in ks:
        p = base - (base @ NRM) * NRM + k * NRM / NC
        q = p + NRM / NC
        A, B = center + unit * np.array([*p, 0]), center + unit * np.array([*q, 0])
        perp = unit * 0.09 * np.array([*DIR, 0])
        br = VGroup(Line(A, B), Line(A - perp, A + perp), Line(B - perp, B + perp)).set_stroke(TEAL, 2.5)
        if label:
            lb = X(r"\tfrac12", color=TEAL, size=size).move_to((A + B) / 2 + unit * 0.32 * np.array([*DIR, 0]))
            br.add(lb)
        out.add(br)
    return out


class F24(Base):
    """S12.2 W: (a), one delta for all X. The device: the level lines of C.X as evenly spaced stripes."""

    def construct(self):
        # the state F23 ends in
        cd = qc.q9()
        ax0 = VGroup(Line(O23 + 1.0 * LEFT, O23 + 3.9 * RIGHT), Line(O23 + 0.5 * DOWN, O23 + 3.2 * UP)).set_stroke(AXIS, 2)
        ex0 = note("n = 2 shown, for example", size=19).move_to([4.6, 2.45, 0])
        Cv0 = Arrow(O23, O23 + np.array([2.9, 1.2, 0]), buff=0, color=AMBER, stroke_width=6, tip_length=0.24)
        Xv0 = Arrow(O23, O23 + np.array([0.9, 2.6, 0]), buff=0, color=BLUE, stroke_width=6, tip_length=0.24)
        l0 = VGroup(X("X", color=AMBER, size=34).move_to(Cv0.get_end() + 0.32 * normalize(Cv0.get_end() - O23)),
                    X("Y", color=BLUE, size=34).move_to(Xv0.get_end() + 0.32 * normalize(Xv0.get_end() - O23)))
        old = VGroup(ax0, ex0, Cv0, Xv0, l0)
        self.add(cd, old)

        # s1: strip; the algebra
        st = qc.s9()
        l1 = X(r"|C\cdot X - C\cdot Y|", color=INK, size=36)
        l1.move_to([QX + 0.2 + l1.width / 2, 1.45, 0])
        self.play(FadeOut(cd), FadeOut(old), FadeIn(st), FadeIn(l1, shift=0.1 * RIGHT), run_time=0.6)
        l2 = X(r"= |C\cdot(X - Y)|", color=INK, size=36).next_to(l1, RIGHT, buff=0.15)
        g1, g2 = l1[0], l2[0]
        self.at("2.64s")
        self.play(ReplacementTransform(VGroup(g1[1].copy(), g1[5].copy()), g2[2]),
                  FadeIn(VGroup(*[g2[i] for i in range(len(g2)) if i != 2])), run_time=0.6)

        # the plane: C = (1.2, 1.6) and its level lines C.X = k, k = -3..3, each 1/2 apart (for example: eps = 1)
        cen = np.array([3.2, 0.12, 0])
        frame = Square(side_length=2 * HALF * UNIT).move_to(cen).set_stroke(HAIR, 1.2)
        axp = VGroup(Line(cen + HALF * UNIT * LEFT, cen + HALF * UNIT * RIGHT),
                     Line(cen + HALF * UNIT * DOWN, cen + HALF * UNIT * UP)).set_stroke(AXIS, 1.6)
        stp = stripes_at(cen, UNIT, HALF)
        Ca = Arrow(cen, cen + UNIT * np.array([*CV, 0]), buff=0, color=AMBER, stroke_width=5, tip_length=0.2)
        Cl = X("C", color=AMBER, size=32).next_to(Ca.get_end(), UR, buff=0.04)
        fe = mixed("for example: ", "$C = (1.2, 1.6)$", ", ", "$\\varepsilon = 1$", size=19, color=DIM, tex_size=26, slant=ITALIC)
        fe.next_to(frame, UP, buff=0.12)
        self.at("3.28s")
        self.play(FadeIn(VGroup(frame, axp, fe)), LaggedStart(*[Create(s) for s in stp], lag_ratio=0.1), GrowArrow(Ca), FadeIn(Cl), run_time=0.9)

        self.at("4.48s")
        self.play(self.dock.glow(3, run_time=0.9))
        l3 = X(r"\le \|C\|\,\|X - Y\|", color=INK, size=36).next_to(l2, DOWN, buff=0.35).align_to(l2, LEFT)
        self.at("5.44s")
        self.play(FadeIn(l3, shift=0.1 * RIGHT), run_time=0.5)

        # a point X with its disk of radius 1/2: it just fits the band between C.X - eps and C.X + eps
        P = cen + UNIT * np.array([*XP, 0])
        band = VGroup(*[stp[i].copy().set_stroke(AMBER, 3) for i in (2, 4)])
        disk = Circle(radius=0.5 * UNIT).move_to(P).set_stroke(BLUE, 2.5).set_fill(BLUE, 0.3)
        dX = Dot(P, radius=0.06, color=INK)
        xl = X("X", color=INK, size=26).next_to(dX, DR, buff=0.02)
        self.at("7.76s")
        self.play(GrowFromCenter(disk), FadeIn(dX), FadeIn(xl), FadeIn(band), run_time=0.6)

        # s2: the answer, and the same spacing everywhere
        aa = answer_box(X(r"\delta = \varepsilon / \|C\|", color=INK, size=36), part="a", size=36)
        aa.move_to([QX + 0.1 + aa.width / 2, -0.75, 0])
        self.at("9.28s")
        self.play(FadeIn(aa), run_time=0.5)
        sm = note("the same at every X", size=20).next_to(aa, DOWN, buff=0.15).align_to(aa, LEFT)
        brs = brackets_at(cen, UNIT, 1.3 * DIR, label=False)
        bl = mixed("each ", "$\\tfrac12$", size=21, color=TEAL, tex_size=30).next_to(brs, LEFT, buff=0.12)
        self.at("13.20s")
        self.play(LaggedStart(*[FadeIn(b) for b in brs], lag_ratio=0.12), FadeIn(bl), FadeIn(sm), run_time=0.9)
        self.finish()


def f24_end():
    """Everything F24 ends with, except the strip, the pill and the dock (for F25 to clear)."""
    l1 = X(r"|C\cdot X - C\cdot Y|", color=INK, size=36)
    l1.move_to([QX + 0.2 + l1.width / 2, 1.45, 0])
    l2 = X(r"= |C\cdot(X - Y)|", color=INK, size=36).next_to(l1, RIGHT, buff=0.15)
    l3 = X(r"\le \|C\|\,\|X - Y\|", color=INK, size=36).next_to(l2, DOWN, buff=0.35).align_to(l2, LEFT)
    cen = np.array([3.2, 0.12, 0])
    frame = Square(side_length=2 * HALF * UNIT).move_to(cen).set_stroke(HAIR, 1.2)
    axp = VGroup(Line(cen + HALF * UNIT * LEFT, cen + HALF * UNIT * RIGHT),
                 Line(cen + HALF * UNIT * DOWN, cen + HALF * UNIT * UP)).set_stroke(AXIS, 1.6)
    stp = stripes_at(cen, UNIT, HALF)
    Ca = Arrow(cen, cen + UNIT * np.array([*CV, 0]), buff=0, color=AMBER, stroke_width=5, tip_length=0.2)
    Cl = X("C", color=AMBER, size=32).next_to(Ca.get_end(), UR, buff=0.04)
    fe = mixed("for example: ", "$C = (1.2, 1.6)$", ", ", "$\\varepsilon = 1$", size=19, color=DIM, tex_size=26, slant=ITALIC)
    fe.next_to(frame, UP, buff=0.12)
    P = cen + UNIT * np.array([*XP, 0])
    band = VGroup(*[stp[i].copy().set_stroke(AMBER, 3) for i in (2, 4)])
    disk = Circle(radius=0.5 * UNIT).move_to(P).set_stroke(BLUE, 2.5).set_fill(BLUE, 0.3)
    dX = Dot(P, radius=0.06, color=INK)
    xl = X("X", color=INK, size=26).next_to(dX, DR, buff=0.02)
    aa = answer_box(X(r"\delta = \varepsilon / \|C\|", color=INK, size=36), part="a", size=36)
    aa.move_to([QX + 0.1 + aa.width / 2, -0.75, 0])
    sm = note("the same at every X", size=20).next_to(aa, DOWN, buff=0.15).align_to(aa, LEFT)
    brs = brackets_at(cen, UNIT, 1.3 * DIR, label=False)
    bl = mixed("each ", "$\\tfrac12$", size=21, color=TEAL, tex_size=30).next_to(brs, LEFT, buff=0.12)
    return VGroup(l1, l2, l3, frame, axp, stp, Ca, Cl, fe, band, disk, dX, xl, aa, sm, brs, bl)
