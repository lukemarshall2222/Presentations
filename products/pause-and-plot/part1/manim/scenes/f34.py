import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

A15, B15 = 1.2, 0.7              # the illustration's recipe (for example)
DIR_C, DIR_D = np.array([2.0, 1.0, 0]), np.array([-1.0, 2.0, 0])
assert DIR_C @ DIR_D == 0


def right_mark(o, u, v, s=0.2, color=TEAL):
    u, v = normalize(u), normalize(v)
    return VMobject().set_points_as_corners([o + s * u, o + s * (u + v), o + s * v]).set_stroke(color, 3)


def picture(o, s):
    """C, D (perpendicular), U = aC + bD hung with its recipe tag."""
    o = np.array(o, dtype=float)
    C = vec(o, o + s * DIR_C, width=5, tip=0.18)
    D = vec(o, o + s * DIR_D, width=5, tip=0.18)
    U = vec(o, o + s * (A15 * DIR_C + B15 * DIR_D), color=INK, width=5, tip=0.18)
    Cl = X("C", size=30, color=BLUE).next_to(C.get_end(), DR, buff=0.04)
    Dl = X("D", size=30, color=BLUE).next_to(D.get_end(), LEFT, buff=0.08)
    mk = right_mark(o, DIR_C, DIR_D)
    tag = X("U", "=", "a", "C", "+", "b", "D", size=30, color=INK)
    tag[2].set_color(AMBER); tag[5].set_color(AMBER)
    tag.next_to(U.get_end(), RIGHT, buff=0.15)
    fe = note("for example", size=20).next_to(o, LEFT, buff=0.15)
    return dict(C=C, D=D, Cl=Cl, Dl=Dl, mk=mk, U=U, tag=tag, fe=fe)


def question():
    box = qbox()
    l0 = qline(r"$C \perp D$, both nonzero, and $U = \A{a}C + \A{b}D$.", y=2.3)
    la = qline(r"(a) Dot both sides with $C$ to show $a = \dfrac{C\cdot U}{\|C\|^2}$.", y=1.45)
    lb = qline(r"(b) Find a formula for $b$.", y=0.65)
    lc = qline(r"(c) If $(8, 9) = a\,(\tfrac35, \tfrac45) + b\,(-\tfrac45, \tfrac35)$, find $a$.", y=-0.05)
    pic = picture([-1.3, -2.85, 0], 0.62)
    return dict(box=box, l0=l0, la=la, lb=lb, lc=lc, pic=pic)


class F34(Base):
    """S17.1 Q: coefficients by dot product. Two perpendicular arrows, their right-angle mark, and U hung with its recipe."""

    def construct(self):
        Q = question(); P = Q["pic"]
        self.add(Q["box"])
        self.play(slide_in(Q["box"]), run_time=0.6)
        self.play(FadeIn(Q["l0"]), run_time=0.4)
        self.at("1.92s")
        self.play(GrowArrow(P["C"]), GrowArrow(P["D"]), FadeIn(P["Cl"]), FadeIn(P["Dl"]), FadeIn(P["fe"]), run_time=0.6)
        self.at("3.20s")
        self.play(Create(P["mk"]), run_time=0.4)
        self.at("4.56s")
        self.play(GrowArrow(P["U"]), run_time=0.5)
        self.at("5.28s")
        self.play(FadeIn(P["tag"], shift=0.1 * RIGHT), run_time=0.4)
        self.at("7.68s")
        self.play(FadeIn(Q["la"]), run_time=0.5)
        self.at("12.24s")
        self.play(FadeIn(Q["lb"]), run_time=0.4)
        self.at("14.96s")
        self.play(FadeIn(Q["lc"]), run_time=0.5)
        self.pause_beat()
        self.finish()
