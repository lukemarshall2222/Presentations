import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

C0 = np.array([3.45, 0.55, 0])
RX, RY = 2.15, 1.45
RD = 0.3                                   # the one delta, in scene units


def blob_pt(t):
    r = 1 + 0.12 * math.cos(2 * t + 0.6) + 0.07 * math.sin(3 * t)
    return C0 + np.array([RX * r * math.cos(t), RY * r * math.sin(t), 0])


class F20(Base):
    """S10.1 Toolkit: uniform continuity. The device: one delta disk cloned across a set, every copy the same size."""

    def construct(self):
        TS, TT = 21, 29
        r1 = VGroup(mixed("for every ", "$\\varepsilon > 0$", ", one ", "$\\delta > 0$", " works", size=TS, tex_size=TT, color=INK),
                    mixed("at every point of ", "$S$", size=TS, tex_size=TT, color=INK)).arrange(DOWN, buff=0.07, aligned_edge=LEFT)
        b2a = X(r"\|F(X) - F(Y)\| \le ", "K", r"\,\|X - Y\|", size=TT, color=INK)
        b2b = X(r"\Rightarrow\ \delta = \varepsilon\,/\,", "K", size=TT, color=INK)
        r2 = VGroup(b2a, b2b).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
        b3a = X(r"\|C\| = \sqrt{\textstyle\sum c_{ij}^2}", size=TT, color=INK)
        b3b = X(r"\|CX\| \le \|C\|\,\|X\|", size=TT, color=INK)
        r3 = VGroup(b3a, b3b).arrange(RIGHT, buff=0.5)
        b4a = mixed("Cauchy–Schwarz   ", "$|A\\cdot B| \\le \\|A\\|\\,\\|B\\|$", size=TS, tex_size=TT, color=INK)
        b4b = mixed("reverse triangle   ", "$\\big|\\,\\|X\\| - \\|Y\\|\\,\\big| \\le \\|X - Y\\|$", size=TS, tex_size=TT, color=INK)
        r4 = VGroup(b4a, b4b).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
        rows = [row(r1, head="Uniformly continuous on S", width=5.8), row(r2, head="A bound is enough", width=5.8),
                row(r3, head="Matrix norm", width=5.8), row(r4, head="Two inequalities", width=5.8)]
        tc = ToolCard("Uniform continuity", rows, width=6.3, gap=0.16)
        for r in tc.rows:
            r.set_opacity(0)
        self.at("0.56s")
        self.play(FadeIn(VGroup(tc.box, tc.title), shift=0.3 * DOWN), run_time=0.6)

        def show(i, part=None, rt=0.6):
            m = tc.rows[i] if part is None else part
            m.set_opacity(1)
            return FadeIn(m, shift=0.1 * RIGHT, run_time=rt)

        # s1: one delta, everywhere
        out = ParametricFunction(blob_pt, t_range=[0, TAU]).set_stroke(SLATE, 2.5)
        S = out.copy().set_stroke(width=0).set_fill(SLATE, 0.16)
        sl = X("S", color=SLATE, size=32).move_to(blob_pt(2.3) + np.array([-0.25, 0.25, 0]))
        ill = note("illustration").move_to([5.75, 2.45, 0])
        self.at("s1")
        self.play(show(0, VGroup(tc.rows[0][0], tc.rows[0][1])), FadeIn(VGroup(out, S, sl, ill)), run_time=0.7)
        p0 = C0 + np.array([-0.35, 0.15, 0])
        disk0 = VGroup(Circle(radius=RD).set_stroke(BLUE, 2.5).set_fill(BLUE, 0.3), Dot(radius=0.05, color=INK)).move_to(p0)
        self.at("3.68s")
        self.play(GrowFromCenter(disk0), run_time=0.5)
        pts = [C0 + np.array(v + (0,)) for v in ((-1.55, 0.35), (-0.9, -0.8), (0.45, 0.85), (0.75, -0.55), (1.6, 0.2), (-1.4, 0.95 - 0.35))]
        pts[5] = C0 + np.array([0.0, -1.0, 0])
        copies = VGroup(*[disk0.copy().move_to(p) for p in pts])
        self.at("4.80s")
        self.play(LaggedStart(*[TransformFromCopy(disk0, c) for c in copies], lag_ratio=0.15), run_time=1.1)
        sm = note("same ε, same δ", size=21).next_to(out, DOWN, buff=0.15)
        self.at("6.16s")
        self.play(FadeIn(sm), run_time=0.4)

        # s2: a bound is enough
        hd2 = tc.rows[1][0]
        b2b_main = VGroup(b2b[0])
        self.at("7.36s")
        self.play(show(1, VGroup(hd2, b2a)), out.animate.set_stroke(opacity=0.35), S.animate.set_fill(opacity=0.06),
                  *[d[0].animate.set_stroke(opacity=0.35).set_fill(opacity=0.1) for d in [disk0, *copies]],
                  *[d[1].animate.set_opacity(0.35) for d in [disk0, *copies]],
                  sl.animate.set_opacity(0.35), sm.animate.set_opacity(0.35), run_time=0.6)
        self.at("10.64s")
        self.play(show(1, b2b_main), run_time=0.5)
        kt = b2b[1].copy().set_opacity(1)
        self.at("12.64s")
        self.play(TransformFromCopy(b2a[1], kt), Indicate(b2a[1], color=AMBER, scale_factor=1.2), run_time=0.6)

        # s3: the matrix norm
        self.at("14.32s")
        self.play(show(2, VGroup(tc.rows[2][0], b3a)), run_time=0.6)
        self.at("19.84s")
        self.play(show(2, b3b), run_time=0.5)

        # s4: two inequalities; the pocket: X, Y and the side X - Y
        O = np.array([1.3, -1.25, 0])
        Xv, Yv = np.array([3.6, 1.0, 0]), np.array([1.45, 2.55, 0])
        ax_ = vec(O, O + Xv, BLUE, 5)
        ay_ = vec(O, O + Yv, LILAC, 5)
        side = Line(O + Xv, O + Yv).set_stroke(TEAL, 4)
        lx = X("X", color=BLUE, size=32).next_to(O + Xv, RIGHT, buff=0.1)
        ly = X("Y", color=LILAC, size=32).next_to(O + Yv, UP, buff=0.1)
        ls = X("X - Y", color=TEAL, size=28).move_to((O + Xv + O + Yv) / 2 + np.array([0.45, 0.4, 0]))
        o0 = Dot(O, radius=0.05, color=INK)
        pocket = VGroup(ax_, ay_, side, lx, ly, ls, o0)
        self.at("s4")
        self.play(FadeOut(VGroup(out, S, sl, disk0, copies, sm)), FadeIn(pocket), run_time=0.6)
        self.at("22.84s")
        self.play(show(3, VGroup(tc.rows[3][0], b4a)), run_time=0.5)
        self.at("24.24s")
        self.play(show(3, b4b, rt=0.4), run_time=0.4)
        nx, ny = np.linalg.norm(Xv), np.linalg.norm(Yv)
        ang = math.atan2(Xv[1], Xv[0]) - math.atan2(Yv[1], Yv[0])
        self.at("24.72s")
        self.play(Rotate(ay_, ang, about_point=O), ly.animate.next_to(O + Xv * ny / nx, DOWN, buff=0.12), run_time=0.5)
        self.bring_to_front(ax_)
        over = Line(O + Xv * ny / nx, O + Xv).set_stroke(TEAL, 7)
        u = (Yv - Xv) / np.linalg.norm(Yv - Xv)
        laid = Line(O + Xv, O + Xv + (nx - ny) * u).set_stroke(TEAL, 7)
        self.add(over)
        self.at("25.28s")
        self.play(TransformFromCopy(over, laid), side.animate.set_stroke(opacity=0.5), run_time=0.5)

        # s5: into the corner, replacing the sets-and-extremes chips
        dock = Dock("F")
        self.at("s5")
        self.play(FadeOut(VGroup(pocket, over, laid, ill)), FadeOut(kt), FadeOut(self.dock), tc.to_dock(dock, run_time=0.48), run_time=0.48)
        self.add(dock)
        self.finish()
