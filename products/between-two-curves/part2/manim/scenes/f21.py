"""F21 · A rung for every function (S8.1, outro). Device: a new blue chip, clamped between two multiples and clicked onto
its rung (callback to F01's clamp); the growth rail read whole."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *


def g(n):
    return 3 * n * n + 5 * n


# the outline's numbers: 3n^2 <= 3n^2 + 5n <= 4n^2 for every n >= 5 (equal to 4n^2 = 100 at n = 5), and not at n = 4
assert all(3 * n * n <= g(n) <= 4 * n * n for n in range(5, 100_001)) and g(4) > 4 * 16
assert g(5) == 4 * 25 == 100

RAIL_X = 3.4          # the outro stops the rail nearer the centre (the kit's X_ON is 5.92) so the frame is not empty
LAB_X = RAIL_X - 1.12  # group names, right-aligned, left of the brackets
BR1_X, BR2_X = RAIL_X - 0.77, RAIL_X - 0.94


class F21(Base):
    def construct(self):
        rail = GrowthRail("all", state="dim")
        rail.X_ON = RAIL_X                            # slide_in() stops at X_ON
        self.add(rail)
        self.at("w:every")
        self.play(rail.slide_in(0.8))

        def lit(*texs):
            return [rail.chip(t).animate.set_state("lit") for t in texs]

        def group(s, ys):
            return note(s, size=24).move_to([LAB_X, sum(ys) / len(ys), 0], aligned_edge=RIGHT)

        def ys(*texs):
            return [rail.slot(t)[1] for t in texs]

        # ---- s1 · the chips light as they are named
        g1 = group("barely moves", ys(r"\lg^* n"))
        self.at("w:log star")
        self.play(*lit(r"\lg^* n"), FadeIn(g1), run_time=0.45)
        g2 = group("logs", ys(r"\lg n", r"\lg^2 n"))
        self.at("w:logs")
        self.play(*lit(r"\lg n", r"\lg^2 n"), FadeIn(g2), run_time=0.45)
        g3 = group("polynomials", ys("n", "n^2", "n^3"))
        self.at("w:polynomials")
        self.play(*lit(r"\sqrt n", "n", "n^2", "n^3"), FadeIn(g3), run_time=0.5)
        g4 = group("exponentials", ys("F_n", "2^n"))
        self.at("w:every exponential")
        self.play(*lit("F_n", "2^n"), FadeIn(g4), run_time=0.45)

        def bracket(x, y_top, y_bot):
            ch = rail.chip("n").get_left()[0] - 0.04
            b = VMobject().set_points_as_corners([[ch, y_top, 0], [x, y_top, 0], [x, y_bot, 0], [ch, y_bot, 0]])
            return b.set_stroke(GREEN, 2.6)

        # every exponential beats every polynomial; n! beats 2^n
        b1 = bracket(BR1_X, rail.slot("2^n")[1], rail.slot("n")[1])
        self.at("w:beats")
        self.play(Create(b1), run_time=0.6)
        g5 = group("factorial", ys("n!"))
        self.at("w:n factorial")
        self.play(*lit("n!"), FadeIn(g5), run_time=0.45)
        b2 = bracket(BR2_X, rail.slot("n!")[1], rail.slot("2^n")[1])
        self.at("w:beats")
        self.play(Create(b2), run_time=0.5)

        # ---- s2 · a new function, clamped between two multiples of one we know, clicked onto n^2's rung
        names = VGroup(g1, g2, g3, g4, g5)
        self.at("s2")
        self.play(FadeOut(b1), FadeOut(b2), FadeOut(names), run_time=0.4)
        chip = Chip("3n^2 + 5n", color=BLUE, w=1.9).move_to([-2.4, rail.slot("n^2")[1], 0])
        glyphs = chip.label[0]
        assert len(glyphs) == 6                      # 3, n, 2, +, 5, n
        w = max(Clamp.W, chip.width / 2 + 0.22)      # the clamp's spine will stand at the chip's centre less w
        ex = note("for example").move_to([chip.get_center()[0] - w - 0.2, chip.get_center()[1], 0], aligned_edge=RIGHT)
        self.at("w:new function")
        self.play(FadeIn(chip, shift=0.5 * DOWN), FadeIn(ex), run_time=0.5)

        cl = Clamp(top=chip.get_top(), bottom=chip.get_bottom())
        close = cl.close_on(chip)                     # seats the clamp open, then closes onto the chip
        self.at("w:clamp it")
        self.play(FadeIn(cl), run_time=0.2)
        self.play(close, run_time=0.55)
        up = X("4n^2", color=TEAL, size=30).next_to(cl.upper, UP, buff=0.1)
        lo = X("3n^2", color=TEAL, size=30).next_to(cl.lower, DOWN, buff=0.1)
        ms = Milestone(5)                             # full size: at 0.8 its 5 would be under size 20
        plant = ms.plant_at(lo.get_bottom() + 0.22 * DOWN)
        fr = note("from n = 5 on").next_to(ms.stone, RIGHT, buff=0.2)
        self.at("w:two multiples")
        self.play(FadeIn(up, shift=0.1 * DOWN), FadeIn(lo, shift=0.1 * UP), plant, FadeIn(fr), run_time=0.6)

        # the clamp carries the chip across to the rail, beside n^2 (one UpdateFromAlphaFunc re-seats the clamp)
        p_up, p_lo = cl._p_up.copy(), cl._p_lo.copy()
        c0 = chip.get_center()
        target = np.array([rail.chip("n^2").get_left()[0] - 0.55 - chip.width / 2, rail.slot("n^2")[1], 0])
        d = target - c0

        def carry(m, a):
            m.seat_points(p_up + a * d, p_lo + a * d)
        self.at("w:one you know")
        self.play(UpdateFromAlphaFunc(cl, carry), chip.animate.move_to(target), up.animate.shift(d), lo.animate.shift(d),
                  ex.animate.shift(d), FadeOut(ms.stone), FadeOut(fr), run_time=0.9)
        th = X(r"\Theta", color=AMBER, size=32)
        th.move_to([(chip.get_right()[0] + rail.chip("n^2").get_left()[0]) / 2, target[1], 0])
        assert chip.get_right()[0] < th.get_left()[0] - 0.03 and th.get_right()[0] < rail.chip("n^2").get_left()[0] - 0.03
        assert cl.get_left()[0] > -6.6 and up.get_right()[0] < RAIL_X - 0.5
        self.play(FadeIn(th, scale=0.6), Indicate(rail.chip("n^2"), color=AMBER, scale_factor=1.12),
                  run_time=self.fit(0.45, "s3"))

        # ---- s3 · the constants fall away, leaving n^2; the title
        self.at("w:fall away")
        self.play(glyphs[0].animate.set_color(SLATE).set_opacity(0.35),
                  VGroup(*glyphs[3:]).animate.set_color(SLATE).set_opacity(0.35),
                  VGroup(*glyphs[1:3]).animate.set_color(AMBER), run_time=0.6)
        title = T("A Rung for Every Function", size=50, color=INK)
        title.move_to([-6.3, -2.45, 0], aligned_edge=LEFT)
        assert title.get_right()[0] < RAIL_X - 0.5
        self.at("w:its rung")
        self.play(Write(title), run_time=self.fit(1.0, self.tm["duration"] + 0.25))
        self.finish()
