import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc


def fbox(w=1.5, h=1.3, sockets=3, label="f"):
    """The sealed f box: lilac, input sockets on the left, one output on the right."""
    body = RoundedRectangle(corner_radius=0.16, width=w, height=h).set_stroke(LILAC, 3).set_fill(LILAC, 0.12)
    ys = np.linspace(h * 0.3, -h * 0.3, sockets)
    socks = VGroup(*[RoundedRectangle(corner_radius=0.03, width=0.16, height=0.2).set_stroke(LILAC, 2).set_fill(BG, 1)
                     .move_to([-w / 2, y, 0]) for y in ys])
    out = RoundedRectangle(corner_radius=0.03, width=0.16, height=0.2).set_stroke(LILAC, 2).set_fill(LILAC, 0.5).move_to([w / 2, 0, 0])
    lab = X(label, color=LILAC, size=int(46 * h / 1.3))
    g = VGroup(body, socks, out, lab)
    g.socks, g.out = socks, out
    return g


class F09(Base):
    """S4.1 Q: built from continuous pieces. f as a sealed part, copied into three new parts with 3, 2 and 4 inputs."""

    def construct(self):
        cd = qc.q3()
        self.at(0)
        self.play(FadeIn(cd, shift=0.6 * RIGHT), run_time=0.6)

        fb = fbox().move_to([4.4, 0.9, 0])
        self.at("1.52s")
        self.play(FadeIn(fb, scale=0.8), run_time=0.5)
        tg = VGroup(Line(fb[0].get_bottom(), fb[0].get_bottom() + 0.35 * DOWN).set_stroke(SLATE, 1.5),
                    chip(T("continuous", size=20, color=INK), color=GREEN, pad=(0.14, 0.06)))
        tg[1].next_to(tg[0], DOWN, buff=0)
        self.at("2.80s")
        self.play(FadeIn(tg, shift=0.15 * DOWN), run_time=0.4)
        r3 = X(r"\mathbb{R}^3", color=BLUE, size=32).next_to(fb[1], LEFT, buff=0.18)
        self.at("3.92s")
        self.play(FadeIn(r3), Indicate(fb[1], color=BLUE), run_time=0.5)

        # three copies drop beside the card's lines, each with its own loose input wires
        rows = [cd.parts[k] for k in "abc"]
        n_in = [3, 2, 4]
        spaces = [r"\mathbb{R}^3", r"\mathbb{R}^2", r"\mathbb{R}^4"]
        copies, wires, cnts, qs = VGroup(), VGroup(), VGroup(), VGroup()
        for r, n, sp in zip(rows, n_in, spaces):
            c = fbox().scale(0.5).move_to([1.6, r.get_center()[1], 0])
            copies.add(c)
            ys = np.linspace(0.22, -0.22, n)
            w = VGroup(*[Line([0.0, c.get_center()[1] + y, 0], [c[0].get_left()[0], c.get_center()[1] + y, 0])
                         .set_stroke(PAPER, 2) for y in ys])
            wires.add(w)
            cnts.add(X(sp, color=DIM, size=28).next_to(w, LEFT, buff=0.14))
            qs.add(T("?", size=28, color=DIM).next_to(c, RIGHT, buff=0.25))
        cnts.set_color(BLUE)
        self.at("6.56s")
        self.play(LaggedStart(*[TransformFromCopy(fb, c) for c in copies], lag_ratio=0.15, run_time=0.7),
                  LaggedStart(*[Create(w) for w in wires], lag_ratio=0.15, run_time=0.7),
                  Succession(Wait(0.3), FadeIn(cnts, run_time=0.5)), run_time=0.8)
        self.at("7.80s")
        self.play(FadeIn(qs), run_time=0.4)

        ring = self.ring()
        self.at("s1")
        self.play(FadeIn(ring), run_time=0.3)
        self.countdown()
        self.finish()
