import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *



def question():
    box = qbox()
    head = qline(r"Show that $\ell(U) = u_1 - 8u_2$ is linear.", size=28, y=2.3)
    m = Machine(label=r"\ell", w=4.4, h=2.0).move_to([-1.4, -0.6, 0])
    r = X(r"\ell(U) =", "u_1", "-", "8u_2", size=46, color=LILAC).move_to(m.side() + 0.3 * UP)
    lp = lamps(m, ["scaling", "adding"])
    return dict(box=box, head=head, m=m, r=r, lp=lp)


class F14(Base):
    """S7.1 Q: is u1 - 8u2 linear? The machine relabelled with its rule; two unlit test lamps on its roof."""

    def construct(self):
        Q = question()
        self.add(Q["box"])
        self.play(slide_in(Q["box"]), run_time=0.6)
        self.at("1.60s")
        self.play(FadeIn(Q["head"]), run_time=0.4)
        r = Q["r"]
        self.at("2.16s")
        self.play(FadeIn(Q["m"]), FadeIn(r[0]), Write(r[1]), run_time=0.6)
        self.at("2.96s")
        self.play(FadeIn(r[2]), run_time=0.3)
        self.at("3.44s")
        self.play(Write(r[3]), run_time=0.4)
        self.at("4.96s")
        self.play(LaggedStart(*[FadeIn(l, shift=0.15 * DOWN) for l in Q["lp"]], lag_ratio=0.3), run_time=0.6)
        self.pause_beat()
        self.finish()
