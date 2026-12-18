"""F19 · Functions in disguise (S7.1). Device: masks that lift off disguised functions (first use of the thirty; recalled
in F20). F19 ends on the picture _c2b.f19_end() rebuilds, so F20 opens on it."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from kit import *
from _c2b import DISGUISES, DIM_OTHERS, checks, face, forward, lifted, mask


class F19(Base):
    def construct(self):
        # ---- the thirty functions scatter in slate; five move forward behind masks
        fs = thirty_scatter()
        idx = [THIRTY.index(d) for d, _ in DISGUISES]
        five = [fs[k] for k in idx]
        others = [m for k, m in enumerate(fs) if k not in idx]
        self.at("w:thirty functions")
        self.play(LaggedStart(*[FadeIn(m, scale=0.8) for m in fs], lag_ratio=0.04), run_time=1.3)

        masks = [mask(i) for i in range(5)]
        for mk in masks:                     # under the five from the start, so each disguise lands on its mask
            mk.set_fill(opacity=0).set_stroke(opacity=0)
            self.add(mk)
        self.bring_to_front(*five)
        self.at("w:disguise")
        self.play(*[m.animate.set_opacity(DIM_OTHERS) for m in others],
                  *[mk.animate.set_fill(GRID, 1).set_stroke(SLATE, opacity=1) for mk in masks],
                  *[Transform(f, forward(i)) for i, f in enumerate(five)], run_time=0.9)

        # ---- each mask lifts as the voice names the true face
        faces = [face(i) for i in range(5)]

        def unmask(i):
            mk = masks[i]
            return [mk.animate.shift((lifted(i).get_center()[1] - mk.get_center()[1]) * UP).set_opacity(0),
                    Transform(five[i], lifted(i)), FadeIn(faces[i], scale=0.85)]

        for i, word in enumerate(("w:just n", "w:n squared", "w:root n", "w:two", "w:log log n")):
            self.at(word)
            self.play(*unmask(i), run_time=0.6)
        for mk in masks:
            self.remove(mk)

        # ---- the checks at n = 256, lg n = 8
        ck = checks()
        self.at("w:is eight")
        self.play(FadeIn(ck["tag"], shift=0.15 * UP), Write(ck["c4"]), run_time=0.8)
        self.at("w:two fifty-six")
        self.play(Write(ck["c3"]), run_time=0.8)
        self.at("w:squared")
        self.play(Write(ck["c2"]), run_time=0.8)
        self.at("w:cubed")
        self.play(Write(ck["c5"]), run_time=0.8)
        self.at("w:is three")
        self.play(FadeIn(ck["c5b"], shift=0.1 * UP), Indicate(ck["c5"][1], color=TEAL, scale_factor=1.1),
                  run_time=self.fit(0.7, self.tm["duration"] + 0.25))
        self.finish()
