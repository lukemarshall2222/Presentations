import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

U = np.array([1, 1, -2])
VA, WA = 2 * U, np.array([3, 2, 1])
VB, WB = np.array([1, 0, 0]), np.array([3, 2, 1])
NB = np.cross(VB, WB)
assert tuple(VA) == (2, 2, -4) and tuple(NB) == (0, -1, 2)
assert U @ NB == -5 and np.dot(U, np.cross(VA, WA)) == 0
# the opening gate (for example): the parallelogram on (2, 0, 0) and (0, 2, 0)
VG, WG = np.array([2, 0, 0]), np.array([0, 2, 0])


def cloud_points(seed=7, step=0.5):
    rng = np.random.default_rng(seed)
    pts = []
    for x in np.arange(-1.2, 3.25, step):
        for y in np.arange(-1.2, 2.45, step):
            for z in np.arange(-0.3, 3.25, step):
                pts.append(np.array([x, y, z]) + rng.uniform(-0.15, 0.15, 3))
    return pts


def crossing(p, V, W, tri=True):
    """Time t in [0, 1] at which p + tU crosses the triangle 0, V, W (or the parallelogram), else None.
    Also returns the barycentric pair (a, b) of the crossing point."""
    n = np.cross(V, W)
    un = U @ n
    if abs(un) < 1e-9:
        return None, None
    t = -(p @ n) / un
    if not (0 <= t <= 1):
        return None, None
    q = p + t * U
    A = np.array([V, W]).T
    ab, *_ = np.linalg.lstsq(A, q, rcond=None)
    a, b = ab
    ok = a >= 0 and b >= 0 and (a + b <= 1 if tri else (a <= 1 and b <= 1))
    return (t, (a, b)) if ok else (None, None)


class F28(Base3D):
    """S9.4 Flux through a triangle: fluid particles carried by PhaseFlow, lighting up as they cross (showpiece)."""

    def construct(self):
        # looking from the normal's side of the triangle (0, V, W), so particles are seen crossing it
        self.set_camera_orientation(phi=55 * DEGREES, theta=-110 * DEGREES)
        u = 1.02
        ax = ThreeDAxes(x_range=[-2, 4, 1], y_range=[-2, 3.5, 1], z_range=[-2.5, 3.5, 1],
                        x_length=6 * u, y_length=5.5 * u, z_length=6 * u,
                        axis_config={"stroke_color": AXIS, "stroke_width": 1.6, "include_ticks": False, "include_tip": False})
        ax.shift(-ax.c2p(0, 0, 0))
        self.ax_to(ax, (2.5, -0.7), at=(1.2, 0.8, 0.3))
        ax.set_stroke(opacity=0.45)
        o = ax.c2p(0, 0, 0)
        Us = U * u   # the field in scene units

        def c2p(v):
            return ax.c2p(*v)

        def make_cloud():
            g = VGroup(*[Dot(c2p(p), radius=0.03, color=BLUE, fill_opacity=0.55) for p in cloud_points()])
            return g

        def arm(cloud, V, W, color, tri=True):
            """Work out each particle's crossing time in advance and recolour it when it passes (plain position updater)."""
            for d in cloud:
                p = np.array(ax.p2c(d.get_center()))
                t, ab = crossing(p, V, W, tri)
                d.t_cross, d.ab, d.c0 = t, ab, d.get_center().copy()
                d.lit = False

            def upd(g):
                for d in g:
                    if d.t_cross is not None and not d.lit:
                        s = (d.get_center() - d.c0) @ Us / (Us @ Us)
                        if s >= d.t_cross - 1e-6:
                            d.set_fill(color, 1).scale(1.7)
                            d.lit = True
            cloud.add_updater(upd)
            return upd

        def show_cloud(cloud):
            self.add_fixed_orientation_mobjects(*cloud)
            self.remove(*cloud)

        self.add(ax)
        cloud = make_cloud()
        show_cloud(cloud)
        self.at("0.64s")
        self.play(FadeIn(cloud), run_time=0.45)
        self.at("1.12s")
        self.play(PhaseFlow(lambda p: Us, cloud, virtual_time=0.35, run_time=0.8, rate_func=linear))

        # U = (1, 1, -2), one arrow from the origin
        uf = X(r"U = (1, 1, -2)", size=40, color=BLUE).move_to([-4.3, 2.55, 0]).align_to([-6.6, 0, 0], LEFT)
        self.fix(uf)
        ua = Arrow3D(o, c2p(U), color=BLUE, thickness=0.02, height=0.25, base_radius=0.08)
        ul = self.fix(X("U", size=36, color=BLUE).move_to(self.proj(c2p(U)) + np.array([0.3, -0.1, 0])))
        self.at("2.00s")
        self.play(FadeIn(uf), Create(ua), FadeIn(ul), run_time=0.6)

        # the gate: a parallelogram (for example)
        gate = Polygon(o, c2p(VG), c2p(VG + WG), c2p(WG)).set_stroke(GOLD, 3).set_fill(GOLD, 0.22)
        gl = self.fix(note("for example: the parallelogram on V and W").move_to([-4.3, 1.95, 0]).align_to([-6.6, 0, 0], LEFT))
        self.at("5.84s")
        self.play(FadeIn(gate), FadeIn(gl), run_time=0.5)
        arm(cloud, VG, WG, AMBER, tri=False)
        self.at("8.32s")
        self.play(PhaseFlow(lambda p: Us, cloud, virtual_time=1, run_time=0.9, rate_func=linear))
        cloud.clear_updaters()
        lab1 = self.fix(VGroup(X(r"U \cdot (V \times W)", size=38, color=AMBER),
                               T("the volume that crossed, per unit of time", size=22, color=INK))
                        .arrange(DOWN, buff=0.12, aligned_edge=LEFT).move_to([-4.3, 1.05, 0]).align_to([-6.6, 0, 0], LEFT))
        self.at("9.28s")
        self.play(FadeIn(lab1), run_time=0.5)
        # cut along the diagonal; the far half fades with the particles that went through it
        diag = DashedLine(c2p(VG), c2p(WG), dash_length=0.1).set_stroke(GOLD, 2.5)
        far_half = Polygon(c2p(VG), c2p(VG + WG), c2p(WG)).set_stroke(width=0).set_fill(GOLD, 0.22)
        near_half = Polygon(o, c2p(VG), c2p(WG)).set_stroke(GOLD, 3).set_fill(GOLD, 0.22)
        gone = VGroup(*[d for d in cloud if d.lit and sum(d.ab) > 1])
        self.at("11.76s")
        self.add(near_half, far_half)
        self.remove(gate)
        self.play(Create(diag), FadeOut(far_half), FadeOut(gone), run_time=0.8)
        half = self.fix(X(r"\tfrac12\, U \cdot (V \times W)", size=38, color=AMBER).next_to(lab1, DOWN, buff=0.3).align_to(lab1, LEFT))
        ht = self.fix(T("through the triangle", size=22, color=INK).next_to(half, RIGHT, buff=0.2))
        self.at("12.96s")
        self.play(FadeIn(half), FadeIn(ht), run_time=0.5)

        # s1: V = 2U - the flow runs along the triangle
        self.at("s1")
        self.play(*[FadeOut(m) for m in (near_half, diag, cloud, gl, lab1, half, ht)], run_time=0.5)
        triA = Polygon(o, c2p(VA), c2p(WA)).set_stroke(SLATE, 3).set_fill(SLATE, 0.2)
        fa = self.fix(VGroup(X(r"V = 2U = (2, 2, -4)", size=34, color=INK), X(r"W = (3, 2, 1)", size=34, color=INK))
                      .arrange(DOWN, buff=0.15, aligned_edge=LEFT).move_to([-4.3, 1.5, 0]).align_to([-6.6, 0, 0], LEFT))
        cloud = make_cloud()
        show_cloud(cloud)
        self.at("15.04s")
        self.play(FadeIn(triA), FadeIn(fa), FadeIn(cloud), run_time=0.6)
        hits = arm(cloud, VA, WA, AMBER)
        assert all(d.t_cross is None for d in cloud)
        self.at("16.16s")
        self.play(PhaseFlow(lambda p: Us, cloud, virtual_time=1, run_time=0.6, rate_func=linear))
        cloud.clear_updaters()
        along = self.fix(T("the flow runs along the triangle", size=24, color=INK).next_to(fa, DOWN, buff=0.3).align_to(fa, LEFT))
        self.at("16.80s")
        self.play(FadeIn(along), run_time=0.4)
        dA = X(r"\det[", r"U", r"\ ", r"2U", r"\ W]", size=40, color=INK)
        dA[1].set_color(RED); dA[3].set_color(RED)
        dA.next_to(along, DOWN, buff=0.4).align_to(fa, LEFT)
        self.fix(dA)
        self.at("19.36s")
        self.play(FadeIn(dA), run_time=0.5)
        z = VGroup(X("= 0", size=40, color=RED), T("nothing crosses", size=24, color=INK)).arrange(RIGHT, buff=0.25)
        z.next_to(dA, RIGHT, buff=0.2)
        self.fix(z)
        self.at("22.16s")
        self.play(FadeIn(z), run_time=0.45)

        # s2: V = (1, 0, 0), W = (3, 2, 1)
        self.at("s2")
        self.play(*[FadeOut(m) for m in (triA, fa, along, dA, z, cloud)], run_time=0.5)
        cloud = make_cloud()
        show_cloud(cloud)
        va = Arrow3D(o, c2p(VB), color=LBLUE, thickness=0.018, height=0.2, base_radius=0.07)
        vf = self.fix(X(r"V = (1, 0, 0)", size=36, color=INK).move_to([-4.3, 1.75, 0]).align_to([-6.6, 0, 0], LEFT))
        vl = self.fix(X("V", size=34, color=LBLUE).move_to(self.proj(c2p(VB)) + np.array([0.38, -0.05, 0])))
        self.at("24.08s")
        self.play(Create(va), FadeIn(vf), FadeIn(vl), FadeIn(cloud), run_time=0.5)
        wa = Arrow3D(o, c2p(WB), color=LBLUE, thickness=0.018, height=0.25, base_radius=0.07)
        wf = self.fix(X(r"W = (3, 2, 1)", size=36, color=INK).next_to(vf, DOWN, buff=0.18).align_to(vf, LEFT))
        wl = self.fix(X("W", size=34, color=LBLUE).move_to(self.proj(c2p(WB)) + np.array([0.38, 0.05, 0])))
        triB = Polygon(o, c2p(VB), c2p(WB)).set_stroke(GOLD, 3).set_fill(GOLD, 0.25)
        self.at("26.56s")
        self.play(Create(wa), FadeIn(wf), FadeIn(wl), FadeIn(triB), run_time=0.6)
        cen = (VB + WB) / 3
        na = Arrow3D(c2p(cen), c2p(cen + NB), color=TEAL, thickness=0.02, height=0.28, base_radius=0.09)
        nl = self.fix(X(r"V \times W", size=32, color=TEAL).move_to(self.proj(c2p(cen + NB)) + np.array([-0.75, 0.12, 0])))
        self.at("28.64s")
        self.play(Create(na), FadeIn(nl), run_time=0.6)
        nf = X(r"V \times W = (", r"0", r",\,", r"-1", r",\,", r"2", r")", size=36, color=INK)
        nf[0].set_color(TEAL)
        nf.next_to(wf, DOWN, buff=0.3).align_to(vf, LEFT)
        self.fix(nf)
        self.at("29.76s")
        self.play(FadeIn(nf[0:3]), run_time=0.35)
        self.at("30.80s")
        self.play(FadeIn(nf[3:5]), run_time=0.35)
        self.at("31.36s")
        self.play(FadeIn(nf[5:]), run_time=0.35)

        # s3: dotting with U - the particles pass through to the back, turning red
        arm(cloud, VB, WB, RED)
        n_hit = sum(d.t_cross is not None for d in cloud)
        assert n_hit >= 8, n_hit
        self.at("s3")
        self.play(PhaseFlow(lambda p: Us, cloud, virtual_time=1, run_time=1.2, rate_func=linear))
        cloud.clear_updaters()
        dotf = X(r"U \cdot (V \times W) = 0 - 1 - 4 = -5", size=36, color=INK).next_to(nf, DOWN, buff=0.3).align_to(vf, LEFT)
        self.fix(dotf)
        self.at("33.92s")
        self.play(FadeIn(dotf), run_time=0.45)
        flux = X(r"\text{flux} =", r"-", r"\tfrac52", size=44, color=INK).next_to(dotf, DOWN, buff=0.35).align_to(vf, LEFT)
        self.fix(flux)
        self.at("36.48s")
        self.play(FadeIn(flux), run_time=0.45)

        # s4: against the triangle's orientation
        self.at("38.00s")
        self.play(flux[1].animate.set_color(RED).scale(1.3), run_time=0.4)
        more = self.fix(note("more than 90° apart", size=22).next_to(flux, RIGHT, buff=0.35))
        self.at("39.52s")
        self.play(Indicate(na, color=TEAL, scale_factor=1.12), Indicate(ua, color=BLUE, scale_factor=1.12),
                  FadeIn(more), run_time=0.8)
        ag = self.fix(T("against the triangle's orientation", size=26, color=RED).next_to(flux, DOWN, buff=0.3).align_to(vf, LEFT))
        self.at("40.72s")
        self.play(FadeIn(ag), run_time=0.5)
        self.finish()
