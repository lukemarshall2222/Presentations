import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

MATS = [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[1, 0, 0], [0, 1, 0], [0, 0, -1]], [[1, 0, 0], [0, -1, 0], [0, 0, -1]],
        [[1, 0, 0], [0, 0, 2], [0, 3, 0]], [[0, 0, 3], [0, 2, 0], [1, 0, 0]]]
assert [round(np.linalg.det(np.array(m))) for m in MATS] == [1, -1, 1, -6, -6]


class F05(Base):
    """S3.1 Q: five 3 x 3 determinants. Five matrices dealt onto the card; brackets turn into det bars."""

    def construct(self):
        card = qcard("Five 3 × 3 determinants")
        self.play(slide_in(card), run_time=0.6)
        ms = VGroup(*[mat(r, size=36, h_buff=0.7) for r in MATS]).arrange(RIGHT, buff=0.5)
        if ms.width > 11.8:
            ms.scale_to_fit_width(11.8)
        ms.move_to([0, -0.55, 0])
        labs = VGroup(*[T(f"({c})", size=28, color=SLATE).next_to(m, UP, buff=0.3) for c, m in zip("abcde", ms)])
        ask = T("Evaluate each determinant.", size=28, color=PAPER).move_to([-6.0, 1.45, 0], aligned_edge=LEFT)
        self.at("2.32s")
        self.play(FadeIn(ask), LaggedStart(*[FadeIn(VGroup(m, l), shift=0.6 * UP) for m, l in zip(ms, labs)], lag_ratio=0.2),
                  run_time=1.2)
        bars = [det_bars(m) for m in ms]
        self.at("3.68s")
        self.play(*[ReplacementTransform(m.get_brackets(), b) for m, b in zip(ms, bars)], run_time=0.7)
        self.pause_beat("s1")
        self.finish()
