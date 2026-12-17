import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F12(Base):
    """S6.1 Q: a swapped basis. Order tags hung on a tripod of unit vectors."""

    def construct(self):
        card = qcard("A swapped basis")
        self.play(slide_in(card), run_time=0.6)
        o = np.array([2.6, -1.6, 0])
        tp = tripod(o, s=2.0)
        self.at("1.68s")
        self.play(*[GrowArrow(a) for a in tp[0]], FadeIn(tp[1]), run_time=0.7)
        offs = [0.45 * UP + 0.1 * RIGHT, 0.45 * UP + 0.3 * RIGHT, 0.5 * RIGHT]
        tg = {}
        for name, k, w in (("1st", 0, "2.56s"), ("2nd", 2, "3.36s"), ("3rd", 1, "4.24s")):
            t = tag(name).move_to(tp.ends[k] + offs[k])
            tg[k] = t
            self.at(w)
            self.play(FadeIn(t, shift=0.2 * DOWN), run_time=0.4)
        x0 = -6.0
        pa = mixed("(a) ", r"$E_1, E_3, E_2$", " is negatively oriented", size=28, color=INK)
        pa[0].set_color(SLATE)
        pa.move_to([x0 + pa.width / 2, 0.9, 0])
        show = T("Show:", size=28, color=SLATE).move_to([x0, 1.6, 0], aligned_edge=LEFT)
        self.at("5.04s")
        self.play(FadeIn(show), FadeIn(pa), run_time=0.7)
        pb = mixed("(b) ", r"$s(132) < 0$", size=28, color=INK)
        pb[0].set_color(SLATE)
        pb.move_to([x0 + pb.width / 2, -0.2, 0])
        row = disc_row([1, 3, 2], gap=0.75, r=0.28, size=26).next_to(pb, RIGHT, buff=0.5)
        self.at("7.04s")
        self.play(FadeIn(pb), FadeIn(row), run_time=0.7)
        self.pause_beat("s1")
        self.finish()
