import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

from fractions import Fraction
assert Fraction(round(np.linalg.det(np.array(HERO_M, float))), 6) == Fraction(-41, 6)


class F01(Base3D):
    """S0.1 A volume with a sign in it: corners lifted into the columns of a grid, fed to a gold det box."""

    def construct(self):
        self.set_camera_orientation(phi=HERO_PHI, theta=HERO_THETA)
        ax = hero_axes(unit=0.95)
        self.ax_to(ax, (-5.1, -1.0))
        faces, near, far, P = hero(ax)
        o = ax.c2p(0, 0, 0)

        self.at("0.56s")
        self.play(Create(ax), run_time=0.9)
        od = Dot3D(o, radius=0.07, color=INK)
        ol = self.fix(X("0", size=30, color=PAPER).move_to(self.proj(o) + np.array([-0.25, -0.22, 0])))
        self.at("2.96s")
        self.play(FadeIn(od, scale=2), FadeIn(ol), run_time=0.4)

        offs = [np.array([0.75, 0.22, 0]), np.array([0.35, 0.36, 0]), np.array([0.45, -0.38, 0])]
        labs = [self.fix(coord(h, size=24).move_to(self.proj(q) + d)) for h, q, d in zip(HERO, P, offs)]
        self.at("4.08s")
        self.play(LaggedStart(*[Create(e) for e in near], lag_ratio=0.25), LaggedStart(*[FadeIn(l) for l in labs], lag_ratio=0.25),
                  run_time=0.75)
        self.at("4.88s")
        self.play(Create(far), FadeIn(faces), run_time=0.8)

        vq = self.fix(card(T("volume?", size=24, color=INK), pad=0.12, color=SLATE, r=0.1))
        vq.move_to(self.proj(ax.c2p(1, 1, 3)) + 1.0 * UP + 0.6 * RIGHT)
        self.at("6.48s")
        self.play(FadeIn(vq, shift=0.2 * DOWN), run_time=0.5)

        # s2: an empty 3 x 3 bracket; the corners drop into its columns
        M = Matrix(HERO_M, element_to_mobject=lambda v: N(v, size=30, color=PAPER), v_buff=0.62, h_buff=0.85,
                   bracket_h_buff=0.2)
        M.get_brackets().set_color(SLATE)
        M.move_to([1.75, 0.3, 0])
        cols = M.get_columns()
        for c in cols:
            c.set_opacity(0)
        self.fix(M)
        self.at("s2")
        self.play(FadeIn(M.get_brackets()), run_time=0.4)
        self.add_fixed_in_frame_mobjects(M)
        for key, i in (("7.84s", 0), ("8.60s", 1), ("10.00s", 2)):
            tgt = cols[i].copy().set_opacity(1).set_color(BLUE)
            self.at(key)
            cp = self.fcopy(labs[i], to=tgt)
            self.play(Transform(cp, tgt), run_time=0.6)
            self.remove(cp)
            cols[i].set_opacity(1).set_color(BLUE)
            self.add_fixed_in_frame_mobjects(cols[i])

        # s3: into a gold box marked det; a slip comes out
        box = RoundedRectangle(corner_radius=0.18, width=2.9, height=2.6).set_stroke(GOLD, 3).set_fill(GOLD, 0.1)
        box.move_to([2.55, 0.3, 0])
        dl = X(r"\det", size=44, color=GOLD).next_to(box, UP, buff=0.12).align_to(box, LEFT).shift(0.15 * RIGHT)
        self.fix(box, dl)
        self.at("s3")
        self.play(FadeIn(box), FadeIn(dl), FadeOut(vq), run_time=0.5)
        self.at("11.60s")
        self.play(M.animate.scale(0.78).move_to(box), run_time=0.6)
        slip_box = RoundedRectangle(corner_radius=0.12, width=1.5, height=1.25).set_stroke(GOLD, 2).set_fill(GRID, 1)
        minus = X("-", size=72, color=RED)
        frac = X(r"\tfrac{41}{6}", size=60, color=INK)
        val = VGroup(minus, frac).arrange(RIGHT, buff=0.08)
        slip = VGroup(slip_box, val)
        val.move_to(slip_box)
        frac.set_opacity(0)
        slip.next_to(box, RIGHT, buff=0.3)
        self.fix(slip)
        self.at("13.12s")
        self.play(FadeIn(slip_box, shift=0.6 * RIGHT), FadeIn(minus, shift=0.6 * RIGHT), run_time=0.5)
        self.add_fixed_in_frame_mobjects(frac)
        self.remove(frac)
        frac.set_opacity(1)
        self.at("14.24s")
        self.play(FadeIn(frac), run_time=0.4)

        # s4: a negative volume
        self.at("15.44s")
        self.play(faces.animate.set_fill(RED, 0.3), run_time=0.6)
        self.at("17.68s")
        self.play(Circumscribe(minus, color=GOLD, shape=Circle, buff=0.12), run_time=0.9)
        self.at("21.00s")
        self.play(Indicate(VGroup(box, dl), color=GOLD, scale_factor=1.04), run_time=0.7)
        self.at("22.56s")
        self.play(Indicate(minus, color=RED, scale_factor=1.4), run_time=0.7)
        self.finish()
