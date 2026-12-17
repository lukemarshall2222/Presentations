import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F18(Base):
    """S9.1 Q: the area of a parallelogram. Corners plotted as they are read."""

    def construct(self):
        card = qcard("The area of a parallelogram")
        self.play(slide_in(card), run_time=0.6)
        q = mixed("Find the area of the parallelogram with corners", size=28, color=PAPER)
        q2 = X(r"(0, 0),\quad (1, 3),\quad (2, 1),\quad (3, 4).", size=40, color=INK)
        q.move_to([-6.0 + q.width / 2, 1.4, 0])
        q2.move_to([-6.0 + q2.width / 2, 0.75, 0])
        p = plane((0, 4), (0, 5), unit=0.72, center=[2.9, -2.45, 0])
        nums = VGroup(*[N(str(k), size=22, color=DIM).next_to(p.c2p(k, 0), DOWN, buff=0.1) for k in range(1, 5)],
                      *[N(str(k), size=22, color=DIM).next_to(p.c2p(0, k), LEFT, buff=0.1) for k in range(1, 6)])
        self.at("2.80s")
        self.play(FadeIn(p), FadeIn(nums), FadeIn(q), FadeIn(q2), run_time=0.7)
        pts = [(0, 0), (1, 3), (2, 1), (3, 4)]
        offs = [DL, UP, RIGHT, RIGHT]
        for w, pt, of in zip(("5.12s", "6.16s", "7.40s", "8.72s"), pts, offs):
            d = dot(p.c2p(*pt), color=INK, r=0.09)
            lb = N(f"({pt[0]}, {pt[1]})", size=24, color=PAPER).next_to(d, of, buff=0.12)
            self.at(w)
            anims = [FadeIn(d, scale=2), FadeIn(lb)]
            if pt == (3, 4):
                anims.append(Create(Polygon(*[p.c2p(*c) for c in ((0, 0), (1, 3), (3, 4), (2, 1))]).set_stroke(SLATE, 2.5)))
            self.play(*anims, run_time=0.6)
        self.pause_beat("s1")
        self.finish()
