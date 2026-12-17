import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

A = 10 * DEGREES
D = np.array([np.cos(A), np.sin(A), 0])
NRM = np.array([-np.sin(A), np.cos(A), 0])
Vv, Wv = np.array([1.2, 1.1, 0]), np.array([0.9, 0.6, 0])
s_ = lambda p: float(np.dot(p, NRM))
assert abs(s_(Vv) - 0.875) < 0.001 and abs(s_(Wv) - 0.435) < 0.001
assert abs(s_(Vv + Wv) - (s_(Vv) + s_(Wv))) < 1e-12 and abs(s_(2 * Vv) - 2 * s_(Vv)) < 1e-12


class F21(Base):
    """S10.2 W: similar triangles, stacked heights (showpiece: ValueTracker driving always_redraw)."""

    def construct(self):
        self.add(strip("Sketch why ", r"$s(cV) = c\,s(V)$", " and ", r"$s(V + W) = s(V) + s(W)$"))
        tk = tk_vol().mini()
        self.add(tk)
        sc = 1.05
        oa = np.array([-6.1, -2.25, 0])
        ob = np.array([0.3, -1.85, 0])

        def base(o, L):
            return Line(o - 0.25 * D, o + L * D).set_stroke(INK, 3)

        def foot(o, pt):
            return o + np.dot(pt - o, D) * D

        la, lb = base(oa, 5.4), base(ob, 5.9)
        ta = mixed("(a) ", r"$s(cV) = c\,s(V)$", size=26, color=INK).move_to([-6.1, 1.95, 0], aligned_edge=LEFT)
        tb = mixed("(b) ", r"$s(V + W) = s(V) + s(W)$", size=26, color=INK).move_to([0.3, 1.35, 0], aligned_edge=LEFT)
        ta[0].set_color(SLATE); tb[0].set_color(SLATE)
        fe = note("for example", size=24).move_to([-1.3, -2.35, 0])
        self.at("1.12s")
        self.play(Create(la), Create(lb), FadeIn(ta), FadeIn(tb), FadeIn(fe), tk.glow(TK_VOL["height"]), run_time=0.8)
        # panel (a)
        V = oa + sc * Vv
        z = X("0", size=28, color=INK).next_to(oa, DOWN, buff=0.1)
        self.at("3.92s")
        self.play(FadeIn(z), FadeIn(dot(oa, color=INK, r=0.06)), run_time=0.4)
        vd = dot(V); vl = X("V", size=30, color=BLUE).next_to(V, LEFT, buff=0.1)
        self.at("4.88s")
        self.play(FadeIn(vd, scale=2), FadeIn(vl), run_time=0.4)
        ray = DashedLine(oa, oa + 2.6 * sc * Vv, dash_length=0.1).set_stroke(SLATE, 2)
        self.at("5.60s")
        self.play(Create(ray), run_time=0.7)
        fv = foot(oa, V)
        pv = Line(V, fv).set_stroke(TEAL, 4)
        rav = RightAngle(Line(fv, fv + D), Line(fv, V), length=0.16, quadrant=(-1, 1)).set_stroke(TEAL, 2)
        pvl = X("s(V)", size=28, color=TEAL).next_to(pv, RIGHT, buff=0.06).shift(0.1 * DOWN)
        self.at("7.68s")
        self.play(Create(pv), Create(rav), FadeIn(pvl), run_time=0.7)
        # the showpiece: c as a tracker
        c = ValueTracker(1.0)
        P = lambda: oa + c.get_value() * sc * Vv
        tri = always_redraw(lambda: Polygon(oa, foot(oa, P()), P()).set_stroke(width=0).set_fill(TEAL, 0.18))
        cv = always_redraw(lambda: dot(P(), color=AMBER, r=0.08))
        perp = always_redraw(lambda: Line(P(), foot(oa, P())).set_stroke(TEAL, 4))
        ra = always_redraw(lambda: RightAngle(Line(foot(oa, P()), foot(oa, P()) + D), Line(foot(oa, P()), P()), length=0.16,
                                              quadrant=(-1, 1)).set_stroke(TEAL, 2))
        cvl = always_redraw(lambda: X("cV", size=30, color=AMBER).next_to(P(), LEFT, buff=0.12))
        rc = VGroup(X("c =", size=34, color=AMBER), DecimalNumber(1.0, num_decimal_places=2, font_size=34, color=AMBER))
        rr = VGroup(X(r"s(cV) \div s(V) =", size=34, color=TEAL), DecimalNumber(1.0, num_decimal_places=2, font_size=34, color=TEAL))
        for g in (rc, rr):
            g.arrange(RIGHT, buff=0.15)
        rc.move_to([-1.2, 0.5, 0]); rr.move_to([-1.2, 0.0, 0])
        rc[1].add_updater(lambda m: m.set_value(c.get_value()))
        rr[1].add_updater(lambda m: m.set_value(s_(P() - oa) / s_(V - oa)))
        self.at("10.72s")
        self.play(FadeIn(tri), FadeIn(cv), FadeIn(perp), FadeIn(ra), FadeIn(cvl), FadeIn(rc), FadeIn(rr), run_time=0.5)
        self.at("11.44s")
        self.play(c.animate.set_value(2.0), run_time=1.6, rate_func=smooth)
        self.at("13.76s")
        self.play(c.animate.set_value(2.5), run_time=0.45)
        self.play(c.animate.set_value(2.0), run_time=0.45)
        cka = check().next_to(ta, RIGHT, buff=0.25)
        self.at("14.80s")
        self.play(Create(cka), run_time=0.4)
        for m in (tri, cv, perp, ra, cvl):
            m.clear_updaters()
        rc[1].clear_updaters(); rr[1].clear_updaters()
        # panel (b)
        Vb = ob + sc * Vv
        Wb = ob + sc * Wv
        S = ob + sc * (Vv + Wv)
        vb = vec(ob, Vb, color=BLUE, width=4, tip=0.16)
        wb = vec(ob, Wb, color=BLUE2, width=4, tip=0.16)
        vbl = X("V", size=28, color=BLUE).next_to(Vb, LEFT, buff=0.1)
        wbl = X("W", size=28, color=BLUE2).next_to(Wb, UP, buff=0.1)
        fw = foot(ob, Wb)
        pw = Line(Wb, fw).set_stroke(TEAL, 3)
        pwl = X("s(W)", size=26, color=TEAL).next_to(pw, RIGHT, buff=0.05)
        self.at("s3")
        self.play(GrowArrow(vb), GrowArrow(wb), FadeIn(vbl), FadeIn(wbl), Create(pw), FadeIn(pwl), run_time=0.7)
        cp = DashedVMobject(vec(ob, Wb, color=BLUE2, width=4, tip=0.16), num_dashes=10)
        self.add(cp)
        self.at("17.28s")
        self.play(cp.animate.shift(Vb - ob), run_time=1.6)
        sd = dot(S, color=INK, r=0.07)
        sl = X("V + W", size=28, color=INK).next_to(S, UP, buff=0.1)
        self.at("19.04s")
        self.play(FadeIn(sd), FadeIn(sl), run_time=0.4)
        par = DashedLine(Vb - 0.6 * D, Vb + 2.2 * D, dash_length=0.08).set_stroke(SLATE, 2)
        fs = foot(ob, S)
        mid = foot(Vb, S)
        up_ = Line(S, mid).set_stroke("#a8eef5", 5)
        lo_ = Line(mid, fs).set_stroke(TEAL, 5)
        self.at("19.96s")
        self.play(Create(par), run_time=0.6)
        upl = X("s(W)", size=26, color="#a8eef5").next_to(up_, RIGHT, buff=0.08)
        self.at("21.20s")
        self.play(Create(up_), FadeIn(upl), run_time=0.5)
        lol = X("s(V)", size=26, color=TEAL).next_to(lo_, RIGHT, buff=0.08)
        self.at("23.80s")
        self.play(Create(lo_), FadeIn(lol), run_time=0.5)
        ckb = check().next_to(tb, RIGHT, buff=0.25)
        self.at("24.64s")
        self.play(Create(ckb), run_time=0.4)
        # s5: signed
        under = Polygon(ob - 0.25 * D, ob + 5.9 * D, ob + 5.9 * D - 0.9 * NRM, ob - 0.25 * D - 0.9 * NRM).set_stroke(width=0).set_fill(RED, 0.1)
        Q = ob + 4.3 * D - 0.6 * NRM
        qd = dot(Q, color=RED, r=0.07)
        ql = Line(Q, foot(ob, Q)).set_stroke(RED, 3)
        qlab = X("s < 0", size=26, color=RED).next_to(Q, LEFT, buff=0.15)
        self.at("26.64s")
        self.play(FadeIn(under), FadeIn(qd), Create(ql), FadeIn(qlab), run_time=0.7)
        cap = T("signed: s is linear everywhere", size=26, color=INK).move_to([3.3, 1.35, 0])
        cap.move_to([0.3 + cap.width / 2, 0.85, 0])
        self.at("29.52s")
        self.play(FadeIn(cap), run_time=0.5)
        bn = banner("Height above a line is linear, which is why area, and then volume, is linear in each edge.")
        self.at("30.56s")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
