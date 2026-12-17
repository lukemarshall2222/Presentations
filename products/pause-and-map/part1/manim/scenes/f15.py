import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *

Uv = np.array([2.0, 1.0, 2.0]) / 3.0
assert abs(np.linalg.norm(Uv) - 1) < 1e-12
E1 = np.cross(Uv, [0, 0, 1.0]); E1 /= np.linalg.norm(E1)
E2 = np.cross(Uv, E1)
AX_, VX_ = 1.3, 0.9                   # X = 1.3 U + 0.9 E2 (illustration)
Xv = AX_ * Uv + VX_ * E2
assert abs(Uv @ Xv - AX_) < 1e-12 and abs(Uv @ E2) < 1e-12
S = 1.55                              # world units per unit


def uworld(scene, centre=(2.2, -1.35)):
    scene.set_camera_orientation(phi=70 * DEGREES, theta=-40 * DEGREES)
    o = scene.world_at(centre)
    ax = ThreeDAxes(x_range=[-1.2, 2.6, 1], y_range=[-1.2, 2.6, 1], z_range=[-0.8, 2.4, 1],
                    x_length=3.8 * S, y_length=3.8 * S, z_length=3.2 * S,
                    axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False, "include_tip": False})
    ax.shift(o - ax.c2p(0, 0, 0))
    return ax


def a3(ax, p, q, color, th=0.02):
    return Arrow3D(ax.c2p(*p), ax.c2p(*q), color=color, thickness=th, height=0.22, base_radius=0.07)


def box_parts(ax):
    foot = AX_ * Uv
    side1 = DashedLine(ax.c2p(0, 0, 0), ax.c2p(*foot), dash_length=0.08).set_stroke(TEAL, 3)
    side2 = DashedLine(ax.c2p(*foot), ax.c2p(*Xv), dash_length=0.08).set_stroke(BLUE, 3)
    k = 0.18
    ra = VMobject().set_points_as_corners([ax.c2p(*(foot - k * Uv)), ax.c2p(*(foot - k * Uv + k * E2)), ax.c2p(*(foot + k * E2))])
    ra.set_stroke(INK, 2.5)
    return side1, side2, ra


class F15(Base3D):
    """S8.1 Q: spheres and planes. X as the diagonal of a box with one side along U."""

    def construct(self):
        ax = uworld(self)
        c = card_p6()
        L = c.lines
        self.fix(c)
        for l in L[1:]:
            l.set_opacity(0)
        self.play(FadeIn(c.box, shift=0.4 * RIGHT), FadeIn(L[0], shift=0.4 * RIGHT), run_time=0.6)
        for l in L[1:]:
            l.set_opacity(1)
            self.remove(l)
        self.at("6.80s")
        self.play(LaggedStart(*[FadeIn(L[i]) for i in (1, 2, 3)], lag_ratio=0.25), run_time=0.8)
        hl = SurroundingRectangle(L[3], color=TEAL, buff=0.07, corner_radius=0.08, stroke_width=2)
        self.fix(hl)
        self.at("8.08s")
        self.play(Create(hl), L[1].animate.set_opacity(0.45), L[2].animate.set_opacity(0.45), run_time=0.4)
        U = a3(ax, (0, 0, 0), Uv, TEAL, 0.025)
        ul = X(r"U,\ \|U\| = 1", size=32, color=TEAL).move_to(self.screen_of(ax.c2p(*(Uv * 0.5))) + np.array([-1.0, 0.45, 0]))
        self.fix(ul)
        self.at("10.48s")
        self.play(Create(ax), Create(U), FadeIn(ul), run_time=0.7)
        Xa = a3(ax, (0, 0, 0), Xv, BLUE)
        xl = X("X", size=36, color=BLUE).move_to(self.screen_of(ax.c2p(*Xv)) + np.array([-0.05, 0.3, 0]))
        self.fix(xl)
        self.at("12.16s")
        self.play(FadeIn(L[4]), Create(Xa), FadeIn(xl), run_time=0.7)
        side1, side2, ra = box_parts(ax)
        self.at("14.32s")
        self.play(Create(side1), run_time=0.6)
        cap = mixed("$X$", " = (along ", "$U$", ") + (", r"$\perp U$", ")", size=26, color=INK)
        cap.move_to([3.2, 2.1, 0])
        self.fix(cap)
        self.at("15.68s")
        self.play(Create(side2), Create(ra), FadeIn(cap), run_time=0.6)
        ring = self.ring()
        self.at("17.60s")
        self.play(FadeIn(ring), run_time=0.35)
        self.countdown()
        self.finish()
