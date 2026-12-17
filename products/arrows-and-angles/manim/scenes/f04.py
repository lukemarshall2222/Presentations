import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F04(Base):
    """S1.2 Scaling: the line through 0 and U as a rail; multiples slide along it,
    the negative one through zero."""

    def construct(self):
        U = np.array([2.0, 1.0])
        assert tuple(2 * U) == (4, 2) and tuple(0.5 * U) == (1, 0.5) and tuple(-1.5 * U) == (-3, -1.5)
        cx = -3.9
        f = X("c", "U", "=", "(", "c", "u_1", ",", "c", "u_2", ")", size=56)
        for k in (0, 4, 7):
            f[k].set_color(AMBER)
        f[1].set_color(BLUE)
        f.move_to([cx, 2.05, 0])
        self.at("0.00s")
        self.play(Write(f), run_time=1.0)
        self.at("3.44s")
        self.play(Indicate(f[4], color=AMBER, scale_factor=1.6), run_time=0.45)
        self.play(Indicate(f[7], color=AMBER, scale_factor=1.6), run_time=0.45)

        p = plane((-5, 5), (-3, 3), unit=0.72, center=[3.0, -0.3, 0])
        u = pvec(p, U, width=7)
        ul = X("U", "=", "(2, 1)", size=36).move_to(p.c2p(0.1, 2.15))
        ul[0].set_color(BLUE)
        self.at("5.68s")
        self.play(FadeIn(p), GrowArrow(u), FadeIn(ul), run_time=0.8)

        rail = DashedLine(p.c2p(-5, -2.5), p.c2p(5, 2.5), dash_length=0.12).set_stroke(SLATE, 2.5)
        self.at("11.04s")
        self.play(Create(rail), run_time=0.8)
        d = np.array([2, 1, 0]) / math.sqrt(5)
        nrm = np.array([d[1], -d[0], 0])          # below-right of the rail
        cs = [-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2]
        ticks, tlabs = VGroup(), VGroup()
        for c in cs:
            q = p.c2p(*(c * U))
            ticks.add(Line(q - 0.1 * nrm, q + 0.1 * nrm).set_stroke(AMBER, 3))
            s = {0.5: "1/2", -0.5: "-1/2"}.get(c, f"{c:g}")
            tlabs.add(N(s, size=17, color=AMBER).move_to(q + 0.36 * nrm))
        self.at("13.60s")
        self.play(LaggedStart(*[FadeIn(VGroup(t, l)) for t, l in zip(ticks, tlabs)], lag_ratio=0.12), run_time=0.9)

        # s1: two U
        list_y = [0.75, -0.25, -1.25]

        def lab(*tex, y):
            m = X(*tex, size=38)
            m.move_to([cx, y, 0])
            return m
        c2 = u.copy().set_color("#8fc0ff")
        l2 = lab("2", "U", "=", "(4, 2)", y=list_y[0])
        l2[0].set_color(AMBER); l2[1].set_color(BLUE)
        self.at("s1")
        self.add(c2)
        self.play(Transform(c2, pvec(p, 2 * U, width=6, color="#8fc0ff")), FadeIn(l2), run_time=1.0)
        b1 = BraceBetweenPoints(p.c2p(0, 0), p.c2p(*U), direction=-nrm, color=SLATE, buff=0.12)
        b2 = BraceBetweenPoints(p.c2p(*U), p.c2p(*(2 * U)), direction=-nrm, color=SLATE, buff=0.12)
        for b in (b1, b2):
            b.shift(0.0 * nrm)
        self.at("17.76s")
        self.play(GrowFromCenter(b1), run_time=0.4)
        self.play(GrowFromCenter(b2), run_time=0.4)

        # s2: half of U
        c3 = u.copy().set_color("#8fc0ff")
        lh = lab(r"\tfrac12", "U", "=", r"(1, \tfrac12)", y=list_y[1])
        lh[0].set_color(AMBER); lh[1].set_color(BLUE)
        self.at("s2")
        self.add(c3)
        self.play(Transform(c3, pvec(p, 0.5 * U, width=6, color="#8fc0ff")), FadeIn(lh), b1.animate.set_opacity(0.35),
                  b2.animate.set_opacity(0.35), run_time=0.8)
        mid = p.c2p(1, 0.5)
        mtick = Line(mid - 0.2 * nrm, mid + 0.2 * nrm).set_stroke(TEAL, 4)
        self.at("21.60s")
        self.play(Create(mtick), run_time=0.4)

        # s3: a negative multiple runs back through zero
        neg = pvec(p, U, width=6, color="#8fc0ff")
        o = p.c2p(0, 0)

        def upd(m, a):
            tip = U * (1 - 2.5 * a)           # straight-line path of the tip: (2, 1) -> (-3, -1.5)
            if np.linalg.norm(tip) < 0.12:
                m.become(Dot(o, radius=0.09, color="#8fc0ff"))
            else:
                m.become(pvec(p, tip, width=6, color="#8fc0ff"))
        self.at("23.12s")
        self.add(neg)
        self.play(UpdateFromAlphaFunc(neg, upd), run_time=self.fit(2.8, "25.92s", margin=0.0), rate_func=linear)
        ln = lab("-1.5", "U", "=", "(-3, -1.5)", y=list_y[2])
        ln[0].set_color(AMBER); ln[1].set_color(BLUE)
        self.at("25.92s")
        self.play(FadeIn(ln), run_time=0.5)
        cap = mixed("$|c|$", " times as far; a negative ", "$c$", " flips the direction", size=24, color=DIM)
        cap.move_to([0, -2.95, 0])
        self.at("30.32s")
        self.play(FadeIn(cap), run_time=0.5)
        self.finish()
