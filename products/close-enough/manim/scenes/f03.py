import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def blob(center, sx=1.0, sy=0.8, seed=0, color=BLUE, op=0.25):
    rng = np.random.default_rng(seed)
    k = 9
    pts = []
    for i in range(k):
        t = TAU * i / k
        r = 1 + 0.16 * rng.uniform(-1, 1)
        pts.append(np.array(center) + np.array([sx * r * math.cos(t), sy * r * math.sin(t), 0]))
    b = VMobject().set_points_smoothly(pts + [pts[0]])
    return b.set_stroke(color, 2.5).set_fill(color, op)


class F03(Base):
    """S1.1 A machine with more slots: the Machine's debut, fed from a blue domain into an amber range."""

    def construct(self):
        M = Machine(n_in=3, n_out=3, dots_in=True, dots_out=True, label="F", w=2.2, h=2.6)
        M.move_to([0, 0.35, 0])
        body = VGroup(M.body, M.label)
        self.at("0.36s")
        self.play(FadeIn(body, scale=0.9), run_time=0.5)
        nl = X("n", color=BLUE, size=38).next_to(M.slots, LEFT, buff=0.32)
        self.at("1.76s")
        self.play(LaggedStart(*[FadeIn(s) for s in M.slots], lag_ratio=0.15), FadeIn(M.gaps[0]), FadeIn(nl), run_time=0.6)
        ml = X("m", color=AMBER, size=38).next_to(M.spouts, RIGHT, buff=0.32)
        self.at("4.00s")
        self.play(LaggedStart(*[FadeIn(s) for s in M.spouts], lag_ratio=0.1), FadeIn(M.gaps[1]), FadeIn(ml), run_time=0.24)
        sig = X(r"F : D \subset \mathbb{R}^n \to \mathbb{R}^m", color=INK, size=44).move_to([0, 2.45, 0])
        sig[0][0].set_color(LILAC)
        self.at("4.24s")
        self.play(Write(sig), run_time=0.9)

        # s1: domain and range
        fl = Rectangle(width=3.2, height=3.0).set_stroke(SLATE, 1.6).move_to([-4.6, 0.35, 0])
        fll = X(r"\mathbb{R}^n", color=SLATE, size=34).next_to(fl, UP, buff=0.1).align_to(fl, LEFT)
        D = blob([-4.6, 0.35, 0], 1.15, 0.95, seed=3)
        Dl = X("D", color=BLUE, size=40).move_to([-4.6, -0.75, 0])
        self.at("5.60s")
        self.play(Create(fl), FadeIn(fll), DrawBorderThenFill(D), FadeIn(Dl), run_time=0.8)
        ins = VGroup(*[Dot([-4.6 + dx, 0.35 + dy, 0], radius=0.08, color=BLUE) for dx, dy in ((-0.4, 0.3), (0.3, 0.1), (-0.1, -0.35))])
        self.add(ins)
        self.at("7.04s")
        self.play(LaggedStart(*[d.animate.move_to(M.slot_pt(i)) for i, d in enumerate(ins)], lag_ratio=0.2),
                  run_time=self.fit(1.3, "9.20s"))
        self.play(FadeOut(ins), run_time=self.fit(0.3, "9.20s"))
        fr = Rectangle(width=3.2, height=3.0).set_stroke(SLATE, 1.6).move_to([4.6, 0.35, 0])
        frl = X(r"\mathbb{R}^m", color=SLATE, size=34).next_to(fr, UP, buff=0.1).align_to(fr, RIGHT)
        R = blob([4.6, 0.35, 0], 1.0, 0.85, seed=7, color=AMBER, op=0.0)
        outs = VGroup(*[Dot(M.spout_pt(i), radius=0.08, color=AMBER) for i in range(3)])
        tgt = [[4.3, 0.7, 0], [4.9, 0.3, 0], [4.5, -0.15, 0]]
        self.at("9.20s")
        self.add(outs)
        self.play(Create(fr), FadeIn(frl), Create(R),
                  LaggedStart(*[d.animate.move_to(t) for d, t in zip(outs, tgt)], lag_ratio=0.2), run_time=1.2)
        self.play(R.animate.set_fill(AMBER, 0.28), run_time=self.fit(0.4, "10.96s"))
        Rl = X("F(D)", color=AMBER, size=38).move_to([4.6, -0.75, 0])
        self.at("10.96s")
        self.play(FadeIn(Rl), run_time=0.4)

        # s2: shrink to the top; the setting cuts the domain down
        top = VGroup(M, nl, ml, sig, fl, fll, D, Dl, fr, frl, R, Rl, outs)
        self.at("s2")
        self.play(top.animate.scale(0.6).move_to([0, 1.95, 0]), run_time=0.8)
        rect = Rectangle(width=1.9, height=1.15).set_stroke(BLUE, 3).set_fill(BLUE, 0.12).move_to([-4.6, -0.6, 0])
        rx = X("x", color=BLUE, size=36).next_to(rect, DOWN, buff=0.1)
        ry = X("y", color=BLUE, size=36).next_to(rect, LEFT, buff=0.1)
        ar = X("a(x, y) = xy", color=INK, size=38).next_to(rect, DOWN, buff=0.6)
        ar[0][0].set_color(LILAC)
        self.at("14.68s")
        self.play(Create(rect), FadeIn(rx), FadeIn(ry), FadeIn(ar), run_time=0.44)
        p = plane((-2, 2), (-2, 2), unit=0.55, center=[-1.85, -1.0, 0])
        self.at("15.12s")
        self.play(FadeIn(p), run_time=0.6)
        qs = []
        for sx, sy in ((1, 1), (-1, 1), (-1, -1), (1, -1)):
            qd = Rectangle(width=1.1, height=1.1).set_stroke(width=0).move_to(p.c2p(sx, sy))
            qd.set_fill(BLUE, 0.3)
            qs.append(qd)
        self.add(*qs, p)
        self.play(*[FadeIn(q) for q in qs], run_time=self.fit(0.4, "19.56s"))
        pos = X(r"x > 0,\ y > 0", color=BLUE, size=36).next_to(p, DOWN, buff=0.15)
        self.at("19.56s")
        self.play(*[q.animate.set_fill(SLATE, 0.1) for q in qs[1:]], qs[0].animate.set_fill(BLUE, 0.45), FadeIn(pos),
                  run_time=0.6)

        # s3: one to one, onto B
        o1 = T("one to one", size=26, color=INK).move_to([1.45, 0.42, 0])
        L = [np.array([0.55, y, 0]) for y in (-0.1, -1.0, -1.9)]
        Rr = [np.array([2.35, y, 0]) for y in (-0.3, -1.2, -2.1)]
        ld = VGroup(*[Dot(q, radius=0.09, color=BLUE) for q in L])
        rd = VGroup(*[Dot(q, radius=0.09, color=AMBER) for q in Rr])
        self.at("21.44s")
        self.play(FadeIn(o1), FadeIn(ld), FadeIn(rd), run_time=0.5)
        arrs = VGroup(*[Arrow(a, b, buff=0.14, color=LILAC, stroke_width=4, tip_length=0.18) for a, b in zip(L, Rr)])
        self.play(LaggedStart(*[GrowArrow(a) for a in arrs], lag_ratio=0.35), run_time=self.fit(1.4, "24.64s"))
        c1 = check().next_to(o1, RIGHT, buff=0.18)
        self.at("24.64s")
        self.play(Create(c1), run_time=0.3)
        o2 = mixed("onto ", "$B$", size=26, color=INK, tex_size=40).move_to([4.75, 0.42, 0])
        Bs = blob([4.75, -1.0, 0], 1.25, 0.95, seed=11, color=AMBER, op=0.06)
        self.at("26.24s")
        self.play(FadeIn(o2), Create(Bs), run_time=0.6)
        pts = []
        for i in range(-5, 6):
            for j in range(-4, 5):
                q = np.array([4.75 + 0.21 * i, -1.0 + 0.2 * j, 0])
                pts.append(q)
        # keep the points that fall inside the blob (winding test on its anchors)
        anchors = Bs.get_anchors()
        poly = anchors[::2]

        def inside_poly(q):
            n = len(poly)
            c = False
            for a in range(n):
                p1, p2 = poly[a], poly[(a + 1) % n]
                if (p1[1] > q[1]) != (p2[1] > q[1]):
                    xi = p1[0] + (q[1] - p1[1]) * (p2[0] - p1[0]) / (p2[1] - p1[1])
                    if q[0] < xi:
                        c = not c
            return c
        rain = VGroup(*[Dot(q, radius=0.05, color=AMBER) for q in pts if inside_poly(q)])
        rng = np.random.default_rng(2)
        order = list(rng.permutation(len(rain)))
        self.at("27.84s")
        self.play(LaggedStart(*[FadeIn(rain[i], shift=0.25 * DOWN) for i in order], lag_ratio=0.03),
                  Bs.animate.set_fill(AMBER, 0.2), run_time=self.fit(1.3, "29.28s"))
        c2 = check().next_to(o2, RIGHT, buff=0.18)
        self.at("29.28s")
        self.play(Create(c2), run_time=0.3)
        self.finish()
