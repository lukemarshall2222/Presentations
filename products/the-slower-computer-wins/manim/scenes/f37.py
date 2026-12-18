"""F37 · The slower computer won (S10.1). Callbacks: the pigeonhole rack (S1.3, as drawn in f05.py), the candidate
meter (recurring element 5), and the device: the race clock read again (S0.1), hands labelled."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

ROW_Y = 0.95
MORE = [[5, 2, 8], [17, 4, 11, 9], [3, 30, 12, 7, 21]]     # three more instances (illustration)
MORE_Y = [-0.45, -1.15, -1.85]


class F37(Base):
    def construct(self):
        # the instance strip and the pigeonhole rack (as in S1.3)
        strip = InstanceStrip(INSTANCE).move_to([-3.75, ROW_Y, 0])
        holes = VGroup(*[Rectangle(width=0.88, height=0.96).set_stroke(SLATE, 2).set_fill(BG, 1) for _ in range(6)])
        holes.arrange(RIGHT, buff=0).move_to([3.55, ROW_Y, 0])
        frame = SurroundingRectangle(holes, buff=0.06, color=SLATE, stroke_width=3.5)
        ords = VGroup(*[T(s, size=20, color=DIM).next_to(h, DOWN, buff=0.16)
                        for s, h in zip(["1st", "2nd", "3rd", "4th", "5th", "6th"], holes)])
        rack = VGroup(frame, holes, ords)
        self.at("w:precise")
        self.play(FadeIn(strip, shift=0.2 * RIGHT), FadeIn(rack, shift=0.2 * LEFT), run_time=0.8)

        self.at("w:output")
        rank = sort_order(INSTANCE)
        flown = VGroup()
        anims = []
        for i in range(6):
            c = strip.cells[i].copy()
            tgt = c.copy().move_to(holes[rank[i]])
            tgt[0].set_stroke(AMBER).set_fill(AMBER, 0.18)
            anims.append(Transform(c, tgt, path_arc=-0.75 * PI))
            flown.add(c)
        self.play(LaggedStart(*anims, lag_ratio=0.08), run_time=self.fit(0.85, "s1"))

        # s1 · correct on every instance: three more go through, each comes out sorted, with a check
        self.at("s1")
        ins = [InstanceStrip(v, cell=0.44, size=20, tags=False) for v in MORE]
        outs = [InstanceStrip(sorted(v), color=AMBER, cell=0.44, size=20, tags=False) for v in MORE]
        for s_, o_, y in zip(ins, outs, MORE_Y):
            s_.move_to([0, y, 0]).align_to(strip, LEFT)
            o_.move_to([0, y, 0]).align_to(holes, LEFT)
        ex = note("for example").next_to(ins[2], DOWN, buff=0.12).align_to(ins[2], LEFT)
        self.play(LaggedStart(*[FadeIn(s_, shift=0.15 * DOWN) for s_ in ins], lag_ratio=0.25), FadeIn(ex), run_time=0.8)
        self.at("w:halts")
        for k in range(3):
            fly = ins[k].copy()
            self.play(fly.animate.scale(0.3).move_to(frame.get_top()).set_opacity(0), run_time=0.4)
            self.remove(fly)
            ok = check(s=0.28).next_to(outs[k], RIGHT, buff=0.2)
            self.play(FadeIn(outs[k], shift=0.3 * DOWN), Create(ok), run_time=0.45)
            flown.add(ok)

        # s2 · many candidates, few answers; for some, no efficient solution known
        self.at("w:interesting")
        olds = VGroup(strip, rack, flown, *ins, *outs, ex)
        self.play(FadeOut(olds), run_time=0.5)
        self.at("w:many")
        meter = Meter(1262816, caption="routes", digits=7, size=44, at=np.array([0, 0.1, 0]))
        mc = T("many candidates, few answers", size=30, color=INK).move_to([0, 1.45, 0])
        self.play(FadeIn(meter, shift=0.2 * UP), FadeIn(mc), run_time=0.5)
        for v, capt in ((16384, "pairs"), (720, "orders"), (4096, "subsets")):
            self.play(meter.roll_to(v, run_time=0.8), meter.recaption(capt), run_time=0.8)
            self.wait(0.25)
        self.at("w:efficient")
        q = N("?", size=60, color=RED, weight=BOLD).move_to(meter.frame)
        self.play(FadeOut(meter.glyphs), meter.frame.animate.set_stroke(RED), FadeIn(q, scale=1.4), run_time=0.5)

        # s3 · the race clock read again, with its hands labelled
        self.at("s3")
        a, b = cabinets(y=-0.45, gap=10.3, scale=1.0)
        dock = Line([-SAFE_X, a.body.get_bottom()[1], 0], [SAFE_X, a.body.get_bottom()[1], 0]).set_stroke(HAIR, 3)
        for cab, rate, name in ((a, r"10^{10}", "insertion sort"), (b, r"10^{7}", "merge sort")):
            cab.remove(cab.door)
            cab.add(cab.plate_label(rate), cab.make_card(name))
        clock = RaceClock(r=1.75).move_to([0, 0.6, 0])
        self.play(FadeOut(meter), FadeOut(q), FadeOut(mc), run_time=0.4)
        self.play(Create(dock), FadeIn(a, shift=0.3 * DOWN), FadeIn(b, shift=0.3 * DOWN), FadeIn(clock, scale=0.92),
                  run_time=0.8)

        self.at("w:grows")
        la = X(r"2n^2", color=PAPER, size=38)
        lb = X(r"50\, n \lg n", color=TEAL, size=38)
        ha, hb = clock.hands["A"], clock.hands["B"]
        la.add_updater(lambda m: m.next_to(ha.get_end(), LEFT, buff=0.14))
        lb.add_updater(lambda m: m.next_to(hb.get_end(), RIGHT, buff=0.14))
        la.update()
        lb.update()
        la_bg = always_redraw(lambda: bg_rect(la, buff=0.06))
        lb_bg = always_redraw(lambda: bg_rect(lb, buff=0.06))
        self.add(la_bg, lb_bg)
        self.play(FadeIn(la), FadeIn(lb), run_time=0.6)

        self.at("w:thousand")
        blaze = AnimationGroup(*[l.animate.set_fill(AMBER, 1).set_stroke(AMBER, 3).scale(1.35) for l in a.lamps], lag_ratio=0.1)
        self.play(blaze, run_time=0.5)
        self.play(clock.sweep("A", 5.56 * 60, run_time=self.room("w:slower") - 0.45, rate_func=linear))
        ra = N("5.56 h", size=22, color=PAPER).next_to(a.letter, RIGHT, buff=0.25)
        self.play(FadeIn(ra, shift=0.15 * UP), ha.animate.set_stroke(RED), run_time=0.35)

        self.at("w:slower")
        title = T("The Slower Computer Wins", size=36, color=INK, weight=BOLD).move_to([0, -1.76, 0])
        self.play(clock.sweep("B", 19.4, run_time=0.95), Write(title, run_time=1.0), run_time=1.0)
        self.at("w:won")
        rb = N("19.4 min", size=22, color=TEAL).next_to(b.letter, LEFT, buff=0.25)
        ok = check(s=0.26).next_to(b.letter, RIGHT, buff=0.15)
        self.play(b.lamps[0].animate.set_fill(GREEN, 1).set_stroke(GREEN), FadeIn(rb), Create(ok),
                  run_time=self.fit(0.5, self.tm["duration"], margin=0.0))
        la.clear_updaters()
        lb.clear_updaters()
        self.finish()
