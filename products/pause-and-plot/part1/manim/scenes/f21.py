import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from f20 import question, on_circle, ANG9, NAMES

STRIP9 = r"$U$, $V$, $W$ cut the circle in thirds. Show $U + V + W = 0$; then the sums."
C9, R9 = np.array([-3.6, -0.3, 0]), 1.85


def labels_for(dots, c, r):
    return [X(n, size=36, color=BLUE).move_to(c + (r + 0.38) * normalize(d.get_center() - c)) for n, d in zip(NAMES, dots)]


class F21(Base):
    """S10.2 W: (a), a sum a turn can't move. The whole picture turned rigidly by 120 degrees."""

    def construct(self):
        Q = question()
        self.add(*[v for k, v in Q.items() if k not in ("c", "r")])
        c, r = C9, R9
        circ = Circle(radius=r).move_to(c).set_stroke(PAPER, 2.5)
        dots = VGroup(*[Dot(on_circle(c, r, a), radius=0.1, color=BLUE) for a in ANG9])
        labs = VGroup(*labels_for(dots, c, r))
        cen = Dot(c, radius=0.07, color=INK)
        ghosts = VGroup(*[Circle(radius=0.17).move_to(on_circle(c, r, a)).set_stroke(SLATE, 2, opacity=0.8) for a in ANG9])
        moves = [ReplacementTransform(Q["circ"], circ), ReplacementTransform(Q["dots"], dots), ReplacementTransform(Q["labs"], labs)]
        self.open_work("0.00s", Q["box"], [Q[k] for k in ("arcs", "tags", "turn", "rd", "h1", "h2", "pa", "pb", "pc")], STRIP9,
                       "A", "picture", moves=moves)
        self.play(FadeIn(ghosts), FadeIn(cen), run_time=0.4)
        # s1: everything turns 120 degrees; the points trade places
        for lab, d in zip(labs, dots):
            lab.add_updater(lambda m, d=d: m.move_to(c + (r + 0.38) * normalize(d.get_center() - c)))
        self.at("s1")
        self.play(Rotate(VGroup(circ, dots), 2 * PI / 3, about_point=c), run_time=1.6)
        for lab in labs:
            lab.clear_updaters()
        for k in range(3):
            assert np.allclose(dots[k].get_center(), on_circle(c, r, ANG9[(k + 1) % 3]), atol=1e-6)
        same = note("the same three points", size=22, color=SLATE).move_to(c + (r + 0.75) * DOWN)
        self.at("6.08s")
        self.play(FadeIn(same), Indicate(ghosts, color=AMBER, scale_factor=1.2), run_time=0.6)

        # s2: a turn respects adding: a parallelogram turned as one rigid piece
        pu, pv = dots[2].get_center(), dots[0].get_center()      # the points now at 30 and 150 degrees
        au = vec(c, pu, color="#8fc0ff", width=4, tip=0.16); av = vec(c, pv, color="#8fc0ff", width=4, tip=0.16)
        diag = vec(c, pu + pv - c, color=INK, width=4, tip=0.16)
        par = Polygon(c, pu, pu + pv - c, pv).set_stroke(SLATE, 1.5).set_fill(SLATE, 0.12)
        piece = VGroup(par, au, av, diag)
        resp = note("a turn respects adding", size=22, color=INK).move_to(c + (r + 0.75) * DOWN)
        self.at("7.68s")
        self.play(FadeIn(piece), FadeOut(same), FadeIn(resp), run_time=0.4)
        self.play(Rotate(piece, 2 * PI / 3, about_point=c), run_time=1.0)
        RX = 0.6
        f1 = X("U + V + W", r"\;\to\;", "V + W + U", size=40, color=INK).move_to([RX, 1.35, 0], aligned_edge=LEFT)
        self.at("9.36s")
        self.play(Write(f1), FadeOut(piece), run_time=0.8)
        f2 = X("=", "U + V + W", size=40, color=INK).next_to(f1[2], DOWN, buff=0.3).align_to(f1[1], LEFT)
        self.at("12.52s")
        self.play(FadeIn(f2), run_time=0.4)

        # s3: anything off the centre would move
        S = DashedLine(c, c + np.array([0.9, 0.55, 0]), dash_length=0.08).set_stroke(AMBER, 3.5).add_tip(tip_length=0.16, tip_width=0.16)
        Sl = X("S", size=32, color=AMBER).next_to(S.get_end(), RIGHT, buff=0.08)
        il = note("illustration: if the sum were not 0", size=20, color=AMBER).move_to([RX, -0.05, 0], aligned_edge=LEFT)
        ghostS = S.copy().set_stroke(opacity=0.3)
        self.at("14.80s")
        self.play(Create(S), FadeIn(Sl), FadeIn(il), FadeOut(resp), run_time=0.4)
        self.add(ghostS)
        Sl.add_updater(lambda m: m.move_to(S.get_end() + 0.3 * normalize(S.get_end() - c)))
        self.play(Rotate(VGroup(circ, dots, S), 2 * PI / 3, about_point=c), run_time=1.0)
        Sl.clear_updaters()
        x = cross(s=0.3).next_to(S.get_end(), UP, buff=0.12)
        self.play(Create(x), run_time=self.fit(0.3, "s4"))

        # s4: only the origin stays put
        self.at("18.16s")
        self.play(cen.animate.set_color(GREEN).scale(1.8), FadeOut(VGroup(S, Sl, x, ghostS)), run_time=0.5)
        box = answer(X("U + V + W = 0", size=44, color=INK), label="(a)").move_to([RX, -1.3, 0], aligned_edge=LEFT)
        self.at("21.52s")
        self.play(FadeIn(box, scale=0.95), run_time=0.5)
        self.finish()
