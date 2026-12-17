import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

C0 = np.array([3.35, 0.55, 0])
RX, RY = 2.05, 1.45


def blob_pt(t):
    r = 1 + 0.13 * math.cos(2 * t) + 0.08 * math.sin(3 * t)
    return C0 + np.array([RX * r * math.cos(t), RY * r * math.sin(t), 0])


def blob():
    return ParametricFunction(blob_pt, t_range=[0, TAU], use_smoothing=True).set_stroke(BLUE, 2.5)


def lines(*rows, size=21, tex=29):
    out = []
    for r in rows:
        if isinstance(r, str):
            out.append(T(r, size=size, color=INK))
        else:
            out.append(mixed(*r, size=size, color=INK, tex_size=tex))
    return VGroup(*out).arrange(DOWN, buff=0.07, aligned_edge=LEFT)


class F11(Base):
    """S5.1 Toolkit: sets and extremes. One set, annotated four ways, one per row."""

    def construct(self):
        r1 = lines("every point has a small ball inside the set")
        r2 = lines("boundary point: every ball around it has", "points in the set and points out",
                   "closed: keeps all its boundary points", "bounded: fits inside some ball")
        r3 = lines(("a continuous ", "$f$", " on a closed, bounded set"), "has a largest and a smallest value")
        r4 = lines(("on a connected set, a continuous ", "$f$", " takes"), "every value between two of its values")
        gl = T("connected: any two points joined by a curve in the set", size=18, color=DIM, slant=ITALIC)
        r4.add(gl)
        gl.next_to(r4[1], DOWN, buff=0.08, aligned_edge=LEFT)
        rows = [row(r1, head="Open", width=6.0), row(r2, head="Boundary point · closed · bounded", width=6.0),
                row(r3, head="Extreme Value Theorem", width=6.0), row(r4, head="Intermediate Value Theorem", width=6.0)]
        tc = ToolCard("Sets and extremes", rows, width=6.5, gap=0.12)
        for r in tc.rows:
            r.set_opacity(0)

        out = blob()
        S = out.copy().set_stroke(width=0).set_fill(BLUE, 0.2)
        dash = DashedVMobject(out, num_dashes=70)
        ill = note("illustration").move_to([5.85, 2.5, 0])
        self.at("0.56s")
        self.play(FadeIn(VGroup(tc.box, tc.title), shift=0.3 * DOWN), Create(dash), FadeIn(S), FadeIn(ill), run_time=0.8)

        def show(i, part=None, rt=0.6):
            m = tc.rows[i] if part is None else part
            m.set_opacity(1)
            return FadeIn(m, shift=0.1 * RIGHT, run_time=rt)

        # s1: open -- balls inside, the one nearest the edge the smallest
        self.at("2.40s")
        self.play(show(0), run_time=0.6)
        pts = [C0 + np.array([-0.9, 0.35, 0]), C0 + np.array([0.6, -0.3, 0]), C0 + np.array([1.85, 0.25, 0])]
        rads = [0.55, 0.45, 0.2]
        dots = VGroup(*[dot(p, BLUE, 0.07) for p in pts])
        self.at("3.68s")
        self.play(LaggedStart(*[FadeIn(d, scale=2) for d in dots], lag_ratio=0.25), run_time=0.6)
        balls = VGroup(*[Circle(radius=r).set_stroke(BLUE, 2.5).set_fill(BLUE, 0.15).move_to(p) for p, r in zip(pts, rads)])
        self.at("4.72s")
        self.play(LaggedStart(*[GrowFromCenter(b) for b in balls], lag_ratio=0.25), run_time=0.9)
        ok = check(s=0.3).move_to(C0 + np.array([0.0, 1.1, 0]))
        self.at("6.08s")
        self.play(Create(ok), run_time=0.4)

        # s2: a boundary point; balls of shrinking radius, half in, half out
        rr2 = tc.rows[1]
        head2, body2 = rr2[0], rr2[1]
        self.at("7.52s")
        self.play(FadeOut(VGroup(balls, dots, ok)), show(1, VGroup(head2, body2[0], body2[1])), run_time=0.6)
        tb = 0.83 * PI
        bp = blob_pt(tb)
        bpd = dot(bp, INK, 0.07)
        self.play(FadeIn(bpd, scale=2), run_time=0.3)
        rings = []
        for r in (0.75, 0.48, 0.26):
            c = Circle(radius=r).move_to(bp)
            inside = Intersection(c, S).set_stroke(width=0).set_fill(BLUE, 0.45)
            outside = Difference(c, S).set_stroke(width=0).set_fill(RED, 0.35)
            rim = c.copy().set_stroke(INK, 1.8).set_fill(opacity=0)
            rings.append(VGroup(inside, outside, rim))
        self.at("11.20s")
        self.play(FadeIn(rings[0]), run_time=0.35)
        self.play(ReplacementTransform(rings[0], rings[1]), run_time=0.35)
        self.play(ReplacementTransform(rings[1], rings[2]), run_time=0.35)
        self.at("13.12s")
        self.play(show(1, body2[2]), run_time=0.5)
        self.at("14.56s")
        self.play(FadeOut(dash), Create(out), run_time=0.7)
        self.at("16.88s")
        self.play(show(1, body2[3]), run_time=0.5)
        pts_all = [blob_pt(t) for t in np.linspace(0, TAU, 400)]
        rb = max(np.linalg.norm(p - C0) for p in pts_all) + 0.06
        big = Circle(radius=7.5).set_stroke(TEAL, 3).move_to(C0).set_z_index(-1)
        self.at("17.92s")
        self.add(big)
        self.play(big.animate.set(width=2 * rb), run_time=1.2, rate_func=smooth)
        self.play(FadeOut(VGroup(rings[2], bpd)), run_time=0.3)

        # s3: extreme values -- a max flag and a min flag
        def flag(p, txt):
            pole = Line(p, p + 0.55 * UP).set_stroke(INK, 2)
            fl = Polygon(p + 0.55 * UP, p + 0.33 * UP, p + 0.44 * UP + 0.32 * RIGHT).set_stroke(AMBER, 1).set_fill(AMBER, 0.9)
            lab = T(txt, size=20, color=AMBER).next_to(fl, RIGHT, buff=0.08)
            return VGroup(pole, fl, lab, dot(p, AMBER, 0.05))
        pmax = C0 + np.array([1.1, 0.55, 0])
        pmin = C0 + np.array([-1.25, -0.6, 0])
        self.at("20.08s")
        self.play(show(2), big.animate.set_stroke(opacity=0.35), run_time=0.6)
        fmax, fmin = flag(pmax, "max"), flag(pmin, "min")
        self.at("23.36s")
        self.play(GrowFromEdge(fmax, DOWN), run_time=0.4)
        self.at("24.32s")
        self.play(GrowFromEdge(fmin, DOWN), run_time=0.4)

        # s4: intermediate values -- a path inside S from min to max, a dot riding it
        path = CubicBezier(pmin, pmin + np.array([0.9, -0.8, 0]), pmax + np.array([-1.3, -0.6, 0]), pmax).set_stroke(AMBER, 3)
        self.at("26.32s")
        self.play(show(3), Create(path), run_time=0.8)
        rider = dot(pmin, INK, 0.08)
        self.add(rider)
        self.at("28.56s")
        self.play(MoveAlongPath(rider, path), run_time=1.2, rate_func=smooth)

        # s5: into the corner, replacing the continuity chips
        dock = Dock("E")
        self.at("s5")
        self.play(FadeOut(VGroup(out, S, ill, big, fmax, fmin, path, rider)), FadeOut(self.dock),
                  tc.to_dock(dock, run_time=0.48), run_time=0.48)
        self.add(dock)
        self.finish()
