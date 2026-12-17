import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc
from f09 import fbox


def node(tex, c, color=LILAC, r=0.26):
    n = VGroup(Circle(radius=r).set_stroke(color, 2.5).set_fill(BG, 1), X(tex, color=color, size=30))
    n.move_to(c)
    return n


def wire(a, b, color=PAPER):
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    if abs(a[1] - b[1]) < 1e-6:
        return Line(a, b).set_stroke(color, 2.5)
    m = (a[0] + b[0]) / 2
    w = VMobject().set_points_as_corners([a, [m, a[1], 0], [m, b[1], 0], b]).set_stroke(color, 2.5)
    return w


def inlab(tex, p):
    return X(tex, color=BLUE, size=27).next_to(p, LEFT, buff=0.1)


class F10(Base):
    """S4.2 W: name the pieces. Wiring diagrams round the sealed f box (callback), lit green from the inputs forward."""

    def construct(self):
        cd = qc.q3()
        st = qc.s3()
        self.add(cd)
        self.play(ReplacementTransform(cd, st), run_time=0.5)
        XIN, XF = -5.5, -1.7

        def light(ws, marks, rt=0.8):
            return LaggedStart(*[w.animate.set_stroke(GREEN) for w in ws], *[m.animate.set_color(GREEN) for m in marks],
                               lag_ratio=0.08, run_time=rt)

        # (a): 10 + x f(x, y, z)
        ya = 1.25
        la = X("(a)", color=INK, size=32).move_to([-6.3, ya, 0])
        fa = fbox().scale(0.62).move_to([XF, ya, 0])
        ins = [np.array([XIN, ya + d, 0]) for d in (0.25, 0, -0.25)]
        insl = VGroup(*[inlab(t, p) for t, p in zip("xyz", ins)])
        wa = VGroup(*[wire(p, s.get_left()) for p, s in zip(ins, fa.socks)])
        self.at("0.88s")
        ten = node("10", [0.2, ya + 0.75, 0], color=PAPER, r=0.3)
        self.play(FadeIn(la), FadeIn(insl), FadeIn(fa), Create(wa), FadeIn(ten), run_time=0.7)
        tm = node(r"\times", [-0.9, ya, 0])
        xw = VMobject().set_points_as_corners([ins[0] + 0.5 * RIGHT, [ins[0][0] + 0.5, ya + 0.5, 0], [-0.9, ya + 0.5, 0], tm.get_top()]).set_stroke(PAPER, 2.5)
        xdot = dot(ins[0] + 0.5 * RIGHT, PAPER, 0.05)
        fo = wire(fa.out.get_right(), tm.get_left())
        self.at("2.24s")
        self.play(FadeIn(tm), Create(xw), FadeIn(xdot), Create(fo), run_time=0.6)
        pl = node("+", [0.2, ya, 0])
        w10 = Line(ten.get_bottom(), pl.get_top()).set_stroke(PAPER, 2.5)
        wtp = wire(tm.get_right(), pl.get_left())
        outa = Line(pl.get_right(), pl.get_right() + 0.5 * RIGHT).set_stroke(PAPER, 2.5)
        self.at("4.00s")
        self.play(FadeIn(pl), Create(w10), Create(wtp), Create(outa), self.dock.glow(2, run_time=0.7), run_time=0.7)
        ta = mixed("sums and products", size=22, color=INK).next_to(outa, RIGHT, buff=0.3)
        oka = check(s=0.28).next_to(ta, RIGHT, buff=0.2)
        self.at("4.72s")
        self.play(light(VGroup(*wa, xw, fo, wtp, w10, outa), [xdot], rt=0.8), FadeIn(ta), Create(oka), run_time=0.9)

        # (b): f(x, x, y), f after H
        yb = 0.02
        lb = X("(b)", color=INK, size=32).move_to([-6.3, yb, 0])
        fbb = fbox().scale(0.62).move_to([XF, yb, 0])
        H = VGroup(RoundedRectangle(corner_radius=0.12, width=1.2, height=0.95).set_stroke(LILAC, 2.5).set_fill(LILAC, 0.08),
                   X("H", color=LILAC, size=28)).move_to([-3.9, yb, 0])
        H[1].move_to(H[0].get_top() + 0.17 * DOWN + 0.38 * LEFT)
        inb = [np.array([XIN, yb + 0.15, 0]), np.array([XIN, yb - 0.15, 0])]
        inbl = VGroup(inlab("x", inb[0]), inlab("y", inb[1]))
        win = VGroup(*[Line(p, [H[0].get_left()[0], p[1], 0]).set_stroke(PAPER, 2.5) for p in inb])
        self.at("7.92s")
        self.play(FadeIn(lb), FadeIn(inbl), FadeIn(H), Create(win), FadeIn(fbb), run_time=0.7)
        fk = np.array([-3.9, yb + 0.15, 0])
        fkd = dot(fk, PAPER, 0.05)
        hx = Line([H[0].get_left()[0], yb + 0.15, 0], fk).set_stroke(PAPER, 2.5)
        hy = Line([H[0].get_left()[0], yb - 0.15, 0], [-3.9, yb - 0.15, 0]).set_stroke(PAPER, 2.5)
        self.at("10.48s")
        self.play(Create(hx), Create(hy), FadeIn(fkd, scale=2), run_time=0.35)
        outs = [fk, fk, np.array([-3.9, yb - 0.15, 0])]
        wb = VGroup(*[wire(o, s.get_left()) for o, s in zip(outs, fbb.socks)])
        Hl = mixed("$H(x, y) = (x, x, y)$", ", linear", size=20, color=INK, tex_size=28)
        outb = Line(fbb.out.get_right(), fbb.out.get_right() + 0.5 * RIGHT).set_stroke(PAPER, 2.5)
        Hl.next_to(outb, RIGHT, buff=0.3)
        okb = check(s=0.28).next_to(Hl, RIGHT, buff=0.2)
        self.at("11.20s")
        self.play(Create(wb), Create(outb), FadeIn(Hl), run_time=0.45)
        self.play(light(VGroup(*win, hx, hy, *wb, outb), [fkd], rt=0.35), Create(okb), run_time=self.fit(0.4, "s3"))

        # (c): f after K, three product nodes
        yc = -1.3
        lc = X("(c)", color=INK, size=32).move_to([-6.3, yc, 0])
        fc = fbox().scale(0.62).move_to([XF, yc, 0])
        inc = [np.array([XIN, yc + d, 0]) for d in (0.48, 0.16, -0.16, -0.48)]
        incl = VGroup(*[inlab(f"x_{i + 1}", p) for i, p in enumerate(inc)])
        self.at("14.04s")
        self.play(FadeIn(lc), FadeIn(incl), FadeIn(fc), run_time=0.5)
        tn = [node(r"\times", [-3.6, yc + d, 0], r=0.18) for d in (0.44, 0, -0.44)]
        for t in tn:
            t[1].scale(0.8)
        pairs = [(0, 1), (1, 2), (2, 3)]
        wc = VGroup()
        for t, (i, j) in zip(tn, pairs):
            wc.add(wire(inc[i], t.get_left() + 0.05 * UP), wire(inc[j], t.get_left() + 0.05 * DOWN))
        self.at("15.36s")
        self.play(*[FadeIn(t) for t in tn], Create(wc), run_time=0.7)
        wo = VGroup(*[wire(t.get_right(), s.get_left()) for t, s in zip(tn, fc.socks)])
        Kl = X(r"K = (x_1x_2,\ x_2x_3,\ x_3x_4)", color=INK, size=28)
        outc = Line(fc.out.get_right(), fc.out.get_right() + 0.5 * RIGHT).set_stroke(PAPER, 2.5)
        Kl.next_to(outc, RIGHT, buff=0.3)
        Kn = note("polynomials", size=18).next_to(Kl, DOWN, buff=0.08)
        self.at("17.12s")
        self.play(Create(wo), Create(outc), FadeIn(Kl), FadeIn(Kn), run_time=0.6)
        okc = check(s=0.28).next_to(Kl, RIGHT, buff=0.2)
        self.at("18.48s")
        self.play(light(VGroup(*wc, *wo, outc), [], rt=0.8), Create(okc), run_time=0.9)

        # s4: banner; nodes ring, then wires
        bn = self.banner("To show continuity, name the pieces and how they're put together.")
        self.at("s4")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.5)
        nodes = VGroup(fa, fbb, fc, tm, pl, ten, H, *tn)
        self.at("22.56s")
        self.play(LaggedStart(*[Indicate(n, color=GREEN, scale_factor=1.12) for n in nodes], lag_ratio=0.06), run_time=0.9)
        wires_all = VGroup(*wa, xw, fo, wtp, w10, outa, *win, hx, hy, *wb, outb, *wc, *wo, outc)
        self.at("23.92s")
        self.play(LaggedStart(*[w.animate(rate_func=there_and_back).set_stroke(width=6) for w in wires_all], lag_ratio=0.02),
                  run_time=self.fit(0.65, 24.64))
        self.finish()
