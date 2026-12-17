import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *

U3 = 0.45          # world units per unit, all three axes (uniform, so the normal looks normal)
PTS = [(x, y) for x in (-1, 0, 1) for y in (-1, 0, 1)]
H = {p: 2 * p[0] + 3 * p[1] for p in PTS}
assert max(H.values()) == 5 and min(H.values()) == -5 and H[(1, 1)] == 5 and H[(-1, -1)] == -5
assert 2 * 1 + 3 * 0 - 2 == 0 and 2 * 0 + 3 * 1 - 3 == 0     # (1, 0, 2) and (0, 1, 3) on the plane


def plane_world(scene, centre=(3.4, 0.05)):
    scene.set_camera_orientation(phi=70 * DEGREES, theta=-80 * DEGREES)
    o = scene.world_at(centre)
    ax = ThreeDAxes(x_range=[-2.4, 2.4, 1], y_range=[-2.4, 2.4, 1], z_range=[-5.6, 5.6, 1],
                    x_length=4.8 * U3, y_length=4.8 * U3, z_length=11.2 * U3,
                    axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False, "include_tip": False})
    ax.shift(o - ax.c2p(0, 0, 0))
    floor = VGroup(*[Dot3D(ax.c2p(x, y, 0), radius=0.05, color=BLUE) for x, y in PTS])
    tips = VGroup(*[Dot3D(ax.c2p(x, y, H[(x, y)]), radius=0.05, color=AMBER) for x, y in PTS])
    stalks = VGroup(*[Line(ax.c2p(x, y, 0), ax.c2p(x, y, H[(x, y)])).set_stroke(AMBER, 3) for x, y in PTS])
    # the patch: wide along the level direction (3, -2, 0), and z from -5.6 to 5.6 up the slope
    u = np.array([3, -2, 0]) / 13 ** 0.5
    w = np.array([2, 3, 13]) / 182 ** 0.5
    bz = 5.6 / w[2]
    corners = [a * 2.6 * u + b * bz * w for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    assert all(abs(2 * p[0] + 3 * p[1] - p[2]) < 1e-9 for p in corners)
    pl = Polygon(*[ax.c2p(*p) for p in corners]).set_stroke(SLATE, 1.5, opacity=0.8).set_fill(SLATE, 0.2)
    tagpt = ax.c2p(*(-2.6 * u + 0.5 * bz * w))
    return ax, floor, stalks, tips, pl, tagpt


class F06(Base3D):
    """S3.1 Q: a plane as a level set. The plane built from its own equation, height by height."""

    def construct(self):
        ax, floor, stalks, tips, pl, tagpt = plane_world(self)
        c = card_p2()
        L = c.lines
        self.fix(c)
        for l in L[1:]:
            l.set_opacity(0)
        self.play(FadeIn(c.box, shift=0.4 * RIGHT), FadeIn(L[0], shift=0.4 * RIGHT), Create(ax), run_time=0.7)
        self.at("1.68s")
        self.play(LaggedStart(*[FadeIn(d, scale=2) for d in floor], lag_ratio=0.08), run_time=0.6)
        movers = floor.copy().set_color(AMBER)
        self.at("2.64s")
        self.play(LaggedStart(*[AnimationGroup(Create(s), m.animate.move_to(t.get_center()))
                                for s, m, t in zip(stalks, movers, tips)], lag_ratio=0.12), run_time=1.2)
        self.at("4.40s")
        self.play(FadeIn(pl), run_time=0.6)
        tag = X(r"\ell = 0", size=36, color=LILAC).move_to(self.screen_of(tagpt) + 0.6 * LEFT)
        self.fix(tag)
        self.at("5.28s")
        L[1].set_opacity(1)
        self.remove(L[1])
        self.play(FadeIn(tag, scale=1.2), FadeIn(L[1]), run_time=0.5)
        L[2].set_opacity(1)
        self.remove(L[2])
        self.at("7.12s")
        self.play(Write(L[2]), run_time=0.6)
        L[3].set_opacity(1)
        self.remove(L[3])
        self.at("9.60s")
        self.play(Write(L[3]), run_time=0.6)
        ring = self.ring()
        self.at("11.12s")
        self.play(FadeIn(ring), run_time=0.35)
        self.countdown()
        self.finish()
