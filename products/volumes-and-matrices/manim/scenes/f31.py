import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

from fractions import Fraction
P0, P1, P2 = (np.array(h) for h in HERO)
NC = np.cross(P0, P1)
assert tuple(NC) == (-11, 5, 2) and P2 @ NC == -41
assert Fraction(round(np.linalg.det(np.array(HERO_M, float))), 6) == Fraction(-41, 6)


class F31(Base3D):
    """S10.2 Close: the hero tetrahedron answering three times, then the title."""

    def construct(self):
        self.set_camera_orientation(phi=HERO_PHI, theta=HERO_THETA)
        ax = hero_axes(unit=0.78)
        self.ax_to(ax, (-5.1, -1.2))
        faces, near, far, P = hero(ax)
        o = ax.c2p(0, 0, 0)
        ax.set_stroke(opacity=0.5)
        s = self.fix(X(r"-\tfrac{41}{6}", size=52, color=INK).move_to([0.9, 1.9, 0]))
        self.at("0.00s")
        self.play(FadeIn(ax), FadeIn(faces), FadeIn(near), FadeIn(far), FadeIn(s), run_time=0.7)

        # measures volume
        vol = self.fix(VGroup(T("volume", size=28, color=GOLD), X(r"\tfrac{41}{6}", size=46, color=GOLD)).arrange(RIGHT, buff=0.25))
        vol.next_to(s, DOWN, buff=0.4).align_to(s, LEFT)
        self.at("2.80s")
        self.play(faces.animate.set_fill(GOLD, 0.35), FadeIn(vol), run_time=0.5)

        # knows which way it is turned: a sweep round the three edges in order, then red
        pts = [self.proj(o + 0.42 * (q - o) / np.linalg.norm(q - o) * 2.2) for q in P]
        ch = pts[2] - pts[0]; w1 = pts[1] - pts[0]
        sgn = 1 if ch[0] * w1[1] - ch[1] * w1[0] < 0 else -1
        sw = ArcBetweenPoints(pts[0], pts[2], angle=sgn * 2.2).set_stroke(INK, 3)
        sw.add_tip(tip_length=0.2, tip_width=0.2)
        sw.get_tip().set_color(INK)
        self.fix(sw)
        neg = self.fix(T("negative", size=28, color=RED).next_to(vol, DOWN, buff=0.35).align_to(s, LEFT))
        self.at("4.28s")
        self.play(Create(sw), run_time=0.7)
        self.play(faces.animate.set_fill(RED, 0.35), vol.animate.set_opacity(0.45), FadeIn(neg), run_time=0.5)

        # s1: the cross product of two edges, standing off their face (drawn short)
        g = ax.c2p(*((P0 + P1) / 3))
        nh = NC / np.linalg.norm(NC)
        ca = Arrow3D(g, g + 1.6 * nh * ax.x_axis.get_unit_size(), color=TEAL, thickness=0.03, height=0.28, base_radius=0.09).set_z_index(10)
        short = self.fix(note("drawn short").move_to(self.proj(g + 1.6 * nh * ax.x_axis.get_unit_size()) + np.array([1.0, 0.4, 0])))
        self.at("7.60s")
        self.play(Create(ca), FadeIn(short), run_time=0.5)
        title = self.fix(T("Volumes and Matrices", size=50, color=INK, weight=BOLD).move_to([3.1, -1.5, 0]))
        self.at("8.56s")
        self.play(Write(title), run_time=0.6)
        self.finish()
