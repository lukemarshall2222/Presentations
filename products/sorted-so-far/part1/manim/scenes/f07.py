"""F07 · Three things to show (S2.2). Device: a ladder that ends at a landing; induction's ghost ladder goes on forever."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

LX = -3.95                                  # the ladder's centre line
HALF = 0.55                                 # half its width
RUNG_Y = [-2.35, -1.65, -0.95, -0.25, 0.45]
TOP = 1.0                                   # the landing's top rail
TAG_L, TAG_W = -2.55, 6.7                   # the three tags: left edge and width
TAG_Y = [-2.3, -0.75, 0.9]                  # initialization by the bottom rung, maintenance mid-ladder, termination at the landing


def tag_text(term, desc, color):
    t = T(term, size=28, color=color, weight=BOLD)
    d = desc if isinstance(desc, Mobject) else T(desc, size=23, color=INK)
    return VGroup(t, d).arrange(DOWN, aligned_edge=LEFT, buff=0.14)


class F07(Base):
    def construct(self):
        # the ladder: two rails, five rungs, a flat landing at the top
        rails = VGroup(Line([LX - HALF, -2.85, 0], [LX - HALF, TOP, 0]), Line([LX + HALF, -2.85, 0], [LX + HALF, TOP, 0]))
        rails.set_stroke(SLATE, 4)
        rungs = VGroup(*[Line([LX - HALF, y, 0], [LX + HALF, y, 0]) for y in RUNG_Y]).set_stroke(SLATE, 4)
        landing = Rectangle(width=1.9, height=0.14).set_stroke(SLATE, 2).set_fill(GRID, 1)
        landing.move_to([LX - HALF - 0.2 + 1.9 / 2, TOP + 0.07, 0])

        # the three tags: empty dashed outlines first
        def tag_box(y, color=SLATE):
            return RoundedRectangle(corner_radius=0.12, width=TAG_W, height=1.0).move_to([TAG_L + TAG_W / 2, y, 0])

        outlines = VGroup(*[DashedVMobject(tag_box(y), num_dashes=70).set_stroke(SLATE, 1.8, opacity=0.7) for y in TAG_Y])

        self.at("w:invariant")
        self.play(Create(rails), Create(rungs, lag_ratio=0.2), FadeIn(landing), run_time=1.0)
        self.at("w:three")
        self.play(LaggedStart(*[Create(o) for o in outlines], lag_ratio=0.25), run_time=0.7)

        def fill(k, term, desc, color):
            box = tag_box(TAG_Y[k]).set_stroke(color, 2.2).set_fill(color, 0.08)
            txt = tag_text(term, desc, color)
            txt.move_to(box).align_to(box, LEFT).shift(0.3 * RIGHT)
            return box, txt, [FadeOut(outlines[k]), FadeIn(box), Write(txt)]

        # s1 · initialization: the bottom rung lights green; the first tag fills
        b1, t1, an = fill(0, "initialization", "true before the first pass", GREEN)
        self.at("w:initialization")
        self.play(rungs[0].animate.set_stroke(GREEN, 6), *an, run_time=0.8)

        # s2 · maintenance: a teal arrow climbs from rung 1 to rung 2, which lights; the second tag fills
        def climb(k):
            x = LX - HALF - 0.38
            return Arrow([x, RUNG_Y[k] + 0.06, 0], [x, RUNG_Y[k + 1] - 0.06, 0], buff=0, color=TEAL, stroke_width=5,
                         max_tip_length_to_length_ratio=0.3, tip_length=0.2)

        arrows = [climb(k) for k in range(4)]
        maint = mixed("true before one pass ", r"$\Rightarrow$", " true before the next", size=22)
        b2, t2, an = fill(1, "maintenance", maint, GREEN)
        self.at("w:maintenance")
        self.play(GrowArrow(arrows[0]), rungs[1].animate.set_stroke(GREEN, 6), *an, run_time=1.0)

        # next: the arrow repeats up the ladder, rungs 3, 4 and 5 lighting in turn
        steps = []
        for k in (1, 2, 3):
            steps.append(AnimationGroup(GrowArrow(arrows[k]), rungs[k + 1].animate.set_stroke(GREEN, 6)))
        self.at("w:next")
        self.play(*stagger(steps, lag=0.5), run_time=self.fit(1.2, "w:every"))

        # s3 · every pass: all five rungs pulse together; induction: base case, inductive step
        self.at("w:every")
        self.play(*[r.animate(rate_func=there_and_back).set_stroke(width=11) for r in rungs], run_time=0.6)
        side = VGroup()
        for k, s in enumerate(("base case", "inductive step")):
            lab = T(s, size=20, color=DIM, slant=ITALIC)
            frame = RoundedRectangle(corner_radius=0.08, width=lab.width + 0.3, height=lab.height + 0.24)
            frame.set_stroke(SLATE, 1.4, opacity=0.7)
            g = VGroup(frame, lab.move_to(frame))
            g.move_to([TAG_L + TAG_W + 0.16 + g.width / 2, TAG_Y[k], 0])
            assert g.get_right()[0] < SAFE_X
            side.add(g)
        self.at("w:induction")
        self.play(LaggedStart(*[FadeIn(g, shift=0.3 * LEFT) for g in side], lag_ratio=0.35), run_time=0.8)

        # s4 · termination: the landing lights amber; the third tag fills
        b3, t3, an = fill(2, "termination", "the invariant says something useful", AMBER)
        self.at("w:termination")
        self.play(landing.animate.set_fill(AMBER, 0.85).set_stroke(AMBER), *an, run_time=0.9)

        # s5 · forever: a dashed ghost ladder goes on up from the landing and off the top of the frame
        gy = [1.65, 2.35, 3.05, 3.75]
        ghost = VGroup(DashedLine([LX - HALF, TOP + 0.14, 0], [LX - HALF, 4.3, 0], dash_length=0.12),
                       DashedLine([LX + HALF, TOP + 0.14, 0], [LX + HALF, 4.3, 0], dash_length=0.12),
                       *[DashedLine([LX - HALF, y, 0], [LX + HALF, y, 0], dash_length=0.1) for y in gy])
        ghost.set_stroke(SLATE, 3, opacity=0.6)
        ghost_cap = note("induction: forever", size=22).move_to([LX + HALF + 0.35, 2.5, 0], aligned_edge=LEFT)
        self.at("w:forever")
        self.play(Create(ghost), FadeIn(ghost_cap), run_time=self.fit(0.8, "w:stop"))

        # stop: the ghost ladder fades; read off the answer: an amber card 'sorted' on the landing, with a tick
        self.at("w:stop")
        self.play(FadeOut(ghost), FadeOut(ghost_cap), run_time=0.5)
        word = T("sorted", size=28, color=BG, weight=BOLD)
        plate = RoundedRectangle(corner_radius=0.08, width=word.width + 0.5, height=0.62).set_stroke(AMBER, 2)
        plate.set_fill(AMBER, 1)
        answer = VGroup(plate, word.move_to(plate))
        answer.move_to([LX - 0.15, TOP + 0.14 + 0.31 + 0.02, 0])
        ok = check().next_to(answer, RIGHT, buff=0.22)
        self.at("w:read")
        self.play(FadeIn(answer, shift=0.4 * DOWN), run_time=0.5)
        self.play(Create(ok), run_time=0.35)
        self.finish()
