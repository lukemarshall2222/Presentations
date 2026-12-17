import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F35(Base):
    """S18.1 Q: three planes. A blank equation template."""

    def construct(self):
        card = qcard("Three planes")
        self.play(slide_in(card), run_time=0.6)
        tp = template(size=44).move_to([-1.2, 1.35, 0])
        self.at("2.20s")
        self.play(FadeIn(tp), run_time=0.6)
        x0 = -5.9
        items = [mixed("(a) through the origin, normal ", "$(1, 0, 0)$", size=28, color=INK),
                 mixed("(b) through ", "$(0, 0, 0),\\ (0, 1, 1),\\ (-3, 0, 0)$", size=28, color=INK),
                 mixed("(c) through ", "$(1, 1, 1)$", ", parallel to ", "$x - 3y + 5z = 60$", size=28, color=INK)]
        for it, y in zip(items, (0.1, -0.85, -1.8)):
            it.move_to([x0 + it.width / 2, y, 0])
        for it, w in zip(items, ("5.04s", "7.92s", "10.32s")):
            self.at(w)
            self.play(FadeIn(it, shift=0.15 * RIGHT), run_time=0.5)
        self.pause_beat("s1")
        self.finish()
