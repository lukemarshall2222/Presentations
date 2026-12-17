import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F47(Base):
    """S24.1 Q: flow through a parallelogram. Streamlines through a window (no drifting particles)."""

    def construct(self):
        card = qcard("Flow through a parallelogram")
        self.play(slide_in(card), run_time=0.6)
        d = np.array([1.0, 0.18, 0]); d /= np.linalg.norm(d)
        lines = VGroup(*[Line(np.array([1.7, y, 0]), np.array([1.7, y, 0]) + 4.6 * d).set_stroke(BLUE, 2, opacity=0.55)
                         for y in (1.2, 0.45, -0.3, -1.05, -1.8)])
        ill = note("illustration", size=22).move_to([5.4, -2.75, 0])
        self.at("2.72s")
        self.play(LaggedStart(*[Create(l) for l in lines], lag_ratio=0.15), FadeIn(ill), run_time=1.2)
        chev = VGroup()
        for l in lines:
            for f in (0.25, 0.75):
                p = l.point_from_proportion(f)
                c = VMobject().set_points_as_corners([p - 0.13 * d + 0.1 * np.array([-d[1], d[0], 0]), p,
                                                     p - 0.13 * d - 0.1 * np.array([-d[1], d[0], 0])]).set_stroke(BLUE2, 2.5)
                chev.add(c)
        Uv = vec(np.array([2.0, 1.95, 0]), np.array([2.0, 1.95, 0]) + 1.1 * d, color=BLUE2, width=4, tip=0.16)
        Ul = X("U", size=30, color=BLUE2).next_to(Uv, LEFT, buff=0.1)
        self.at("4.00s")
        self.play(FadeIn(chev), GrowArrow(Uv), FadeIn(Ul), run_time=0.5)
        o = np.array([3.4, -1.6, 0]); v = np.array([0.55, 1.45, 0]); w = np.array([1.35, 0.35, 0])
        win = Polygon(o, o + w, o + v + w, o + v).set_stroke(TEAL, 3).set_fill(TEAL, 0.18)
        self.at("5.28s")
        self.play(Create(win), run_time=0.7)
        vl = X("V", size=30, color=TEAL).next_to(o + v / 2, LEFT, buff=0.1)
        wl = X("W", size=30, color=TEAL).next_to(o + w / 2, DOWN, buff=0.1)
        self.at("7.28s")
        self.play(FadeIn(vl), FadeIn(wl), run_time=0.4)
        x0 = -6.0
        fr = mixed("Flow rate ", r"$U\cdot(V\times W)$", size=30, color=INK).move_to([x0, 1.35, 0], aligned_edge=LEFT)
        fr.shift((x0 - fr.get_left()[0]) * RIGHT)
        self.at("8.96s")
        self.play(FadeIn(fr), run_time=0.5)
        S = 30
        cs = VGroup(X(r"\text{(a)}\ \ U = (2,0,0),\ V = (0,2,0),\ W = (0,0,7)", size=S, color=INK),
                    mixed(r"$\text{(b)}\ \ U = (-2,0,0)$", ", same V, W", size=22, color=INK, tex_size=S),
                    X(r"\text{(c)}\ \ U = (2,1,0),\ V = (1,2,0),\ W = (7,7,7)", size=S, color=INK))
        cs.arrange(DOWN, buff=0.3, aligned_edge=LEFT).move_to([x0, 0.0, 0], aligned_edge=LEFT)
        cs.shift((x0 - cs.get_left()[0]) * RIGHT)
        self.at("9.84s")
        self.play(LaggedStart(*[FadeIn(c, shift=0.15 * RIGHT) for c in cs], lag_ratio=0.15), run_time=0.6)
        sk = T("and sketch the boxes", size=26, color=SLATE, slant=ITALIC).next_to(cs, DOWN, buff=0.35).align_to(cs, LEFT)
        self.at("10.72s")
        self.play(FadeIn(sk), run_time=0.4)
        self.pause_beat("s1")
        self.finish()
