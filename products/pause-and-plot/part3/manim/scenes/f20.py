import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F20(Base):
    """S10.1 Q: height above a line. A line with one side tinted, drop lines measuring height."""

    def construct(self):
        card = qcard("Height above a line")
        self.play(slide_in(card), run_time=0.6)
        o = np.array([1.6, -1.9, 0])
        a = 10 * DEGREES
        d = np.array([np.cos(a), np.sin(a), 0])
        n = np.array([-np.sin(a), np.cos(a), 0])
        ln = Line(o - 1.3 * d, o + 4.8 * d).set_stroke(INK, 3)
        v1 = vec(o, o + 1.6 * d, color=BLUE, width=5, tip=0.18)
        v1l = X("V_1", size=30, color=BLUE).next_to(o + 1.6 * d, DOWN, buff=0.12)
        zl = X("0", size=30, color=INK).next_to(o, DOWN, buff=0.12)
        self.at("2.96s")
        self.play(GrowFromCenter(ln), GrowArrow(v1), FadeIn(v1l), FadeIn(zl), run_time=0.7)
        side = Polygon(o - 1.3 * d, o + 4.8 * d, o + 4.8 * d + 3.3 * n, o - 1.3 * d + 3.3 * n).set_stroke(width=0).set_fill(BLUE, 0.07)
        sl = note("this side", size=24).move_to(o + 3.9 * d + 2.6 * n)
        self.at("3.76s")
        self.play(FadeIn(side), FadeIn(sl), run_time=0.6)

        def drop(pt, name, w):
            pt = np.array(pt)
            foot = o + np.dot(pt - o, d) * d
            dt = dot(pt, color=BLUE)
            nm = X(name, size=30, color=BLUE).next_to(pt, UP, buff=0.1)
            dl = DashedLine(pt, foot, dash_length=0.08).set_stroke(TEAL, 3)
            lb = X(f"s({name})", size=28, color=TEAL).next_to(dl, RIGHT, buff=0.08)
            return dt, nm, dl, lb

        V = o + 1.1 * d + 1.7 * n
        W = o + 3.2 * d + 0.9 * n
        dv = drop(V, "V", None)
        self.at("5.12s")
        self.play(FadeIn(dv[0], scale=2), FadeIn(dv[1]), run_time=0.4)
        self.at("5.76s")
        self.play(Create(dv[2]), FadeIn(dv[3]), run_time=0.6)
        dw = drop(W, "W", None)
        self.at("6.64s")
        self.play(FadeIn(dw[0], scale=2), FadeIn(dw[1]), Create(dw[2]), FadeIn(dw[3]), run_time=0.7)
        x0 = -6.0
        txt = VGroup(mixed(r"$V_1 \ne 0$", ". For points on one side of the line", size=26, color=PAPER),
                     mixed("through ", "$0$", " and ", "$V_1$", ", ", "$s$", " is the distance to the line.", size=26, color=PAPER),
                     T("Sketch why:", size=26, color=PAPER)).arrange(DOWN, aligned_edge=LEFT, buff=0.2)
        txt.move_to([x0 + txt.width / 2, 1.0, 0])
        self.add(txt)
        self.remove(txt)
        self.play(FadeIn(txt), run_time=self.fit(0.6, "9.44s"))
        pa = mixed("(a) ", r"$s(cV) = c\,s(V)$", ", ", r"$c \ge 0$", size=28, color=INK)
        pa[0].set_color(SLATE)
        pa.move_to([x0 + pa.width / 2, -0.55, 0])
        self.at("9.44s")
        self.play(FadeIn(pa), run_time=0.6)
        pb = mixed("(b) ", r"$s(V + W) = s(V) + s(W)$", size=28, color=INK)
        pb[0].set_color(SLATE)
        pb.move_to([x0 + pb.width / 2, -1.35, 0])
        self.at("13.20s")
        self.play(FadeIn(pb), run_time=0.6)
        self.pause_beat("s1")
        self.finish()
