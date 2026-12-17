import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *



def question():
    box = qbox()
    head = qline(r"For $U$, $V$, $W$ in the plane, prove:", size=28, y=2.2)
    a = X("(a)", r"\quad U\cdot(V + W)", r"\overset{?}{=}", r"U\cdot V + U\cdot W", size=52, color=INK)
    a[0].set_color(DIM); a[2].set_color(AMBER)
    a.move_to([QX0 + 0.8, 0.8, 0], aligned_edge=LEFT)
    b = X("(b)", r"\quad U\cdot V", r"\overset{?}{=}", r"V\cdot U", size=52, color=INK)
    b[0].set_color(DIM); b[2].set_color(AMBER)
    b.move_to([QX0 + 0.8, -0.7, 0], aligned_edge=LEFT)
    return dict(box=box, head=head, a=a, b=b)


class F26(Base):
    """S13.1 Q: the dot product's two rules, with amber question marks on their equals signs."""

    def construct(self):
        Q = question()
        self.add(Q["box"])
        self.play(slide_in(Q["box"]), run_time=0.6)
        self.at("2.40s")
        self.play(FadeIn(Q["head"]), run_time=0.4)
        self.at("3.28s")
        self.play(Write(Q["a"]), run_time=0.9)
        self.at("6.56s")
        self.play(Write(Q["b"]), run_time=0.7)
        self.pause_beat()
        self.finish()
