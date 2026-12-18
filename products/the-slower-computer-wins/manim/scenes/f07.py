"""F07 · Correct on every instance (S2.1). Device: a gate every instance must pass; a spinner that never stops;
an error-rate dial."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

GATE_Y = 0.25
QX, OX = -4.6, 4.45
SLOTS = [1.6, 0.9, 0.2, -0.5, -1.2, -1.9]


def mini(values, color=BLUE):
    return InstanceStrip(values, color=color, cell=0.42, size=20, tags=False)


class F07(Base):
    def construct(self):
        # on "correct" the gate: the algorithm, a slot on each side
        post_l = RoundedRectangle(corner_radius=0.05, width=0.2, height=2.1).set_stroke(LILAC, 2.4).set_fill(LILAC, 0.25)
        post_r = post_l.copy()
        post_l.move_to([-0.6, GATE_Y, 0])
        post_r.move_to([0.6, GATE_Y, 0])
        lintel = RoundedRectangle(corner_radius=0.05, width=1.6, height=0.22).set_stroke(LILAC, 2.4).set_fill(LILAC, 0.25)
        lintel.next_to(VGroup(post_l, post_r), UP, buff=0)
        slots = VGroup(Line([-0.95, GATE_Y - 0.3, 0], [-0.95, GATE_Y + 0.3, 0]),
                       Line([0.95, GATE_Y - 0.3, 0], [0.95, GATE_Y + 0.3, 0])).set_stroke(LILAC, 3)
        glab = T("algorithm", size=22, color=LILAC).next_to(post_l, DOWN, buff=0.12).set_x(0)
        gate = VGroup(post_l, post_r, lintel, slots, glab)
        self.at("w:correct")
        self.play(FadeIn(gate, shift=0.2 * UP), run_time=0.6)

        # on "every" a queue of instance strips forms at the left: long, short, some already sorted
        qvals = [[5, 2, 8], [9, 1, 4, 7, 3], [3, 4, 6, 8], [7, 7, 2, 5, 1, 6], [8, 3], [41, 26, 31, 58]]
        queue = [mini(v).move_to([QX, y, 0]) for v, y in zip(qvals, SLOTS)]
        self.at("w:every")
        self.play(LaggedStart(*[FadeIn(q, shift=0.3 * RIGHT) for q in queue], lag_ratio=0.15), run_time=0.9)

        outs = VGroup()

        def pass_through(q, values, slot, rt_in=0.3, rt_out=0.5, ok=True, shown=None):
            """Carry a strip up to the gate, then through it to an outflow slot; returns the new strip."""
            self.play(q.animate.move_to([-2.0, GATE_Y, 0]), run_time=rt_in)
            shown = shown if shown is not None else sorted(values)
            o = mini(shown, color=AMBER).move_to([OX, slot, 0])
            self.play(ReplacementTransform(q, o, path_arc=0), run_time=rt_out)
            if ok:
                c = check(s=0.24).next_to(o, RIGHT, buff=0.15)
                self.play(Create(c), run_time=0.15)
                o.mark = c
                outs.add(VGroup(o, c))
            return o

        # on "halts" they pass through one after another and come out amber, each with a small check
        self.at("w:halts")
        for k in range(3):
            pass_through(queue[k], qvals[k], SLOTS[k])

        # on "solves" a green bracket over the outflow
        self.at("w:solves")
        br = Brace(VGroup(*[o[0] for o in outs]), UP, buff=0.12, color=GREEN)
        bl = T("solves the problem", size=24, color=GREEN).next_to(br, UP, buff=0.08)
        self.play(GrowFromCenter(br), FadeIn(bl), run_time=0.6)

        # s1 · on "never halt" one strip enters and doesn't come out; a spinner over the gate keeps turning
        self.at("w:never halt")
        hung = queue[3]
        self.play(hung.animate.move_to([0, GATE_Y, 0]).scale(0.55), run_time=0.5)
        spin = Arc(radius=0.24, start_angle=0, angle=1.5 * PI).set_stroke(LILAC, 5)
        spin.move_to([0, 2.05, 0])
        spin.add_updater(lambda m, dt: m.rotate(-3.2 * dt))
        running = T("still running…", size=22, color=RED).next_to(spin, RIGHT, buff=0.25)
        self.play(FadeIn(spin), FadeIn(running), run_time=0.4)

        # on "inputs," the spinner dims (still turning) and the queue resumes
        self.at("w:inputs")
        self.play(spin.animate.set_stroke(opacity=0.35), running.animate.set_opacity(0.45),
                  hung.animate.set_opacity(0.35), run_time=0.3)
        pass_through(queue[4], qvals[4], SLOTS[3], rt_in=0.25, rt_out=0.35)

        # s2 · on "halt" a strip comes out out of order; on "answer." its misplaced cells flash red, with a cross
        self.at("w:halt#2")
        wrong = pass_through(queue[5], qvals[5], SLOTS[4], rt_in=0.3, rt_out=0.45, ok=False, shown=[26, 41, 31, 58])
        self.at("w:answer")
        x = cross(s=0.24).next_to(wrong, RIGHT, buff=0.15)
        self.play(*[wrong.cells[i][0].animate.set_stroke(RED).set_fill(RED, 0.3) for i in (1, 2)], Create(x),
                  run_time=0.45)

        # s3 · on "control" a teal dial on the gate's side; its needle eases down
        self.at("w:control")
        c0 = np.array([0, -2.15, 0])
        r = 0.72
        dial = VGroup(Arc(radius=r, start_angle=0, angle=PI, arc_center=c0).set_stroke(TEAL, 3))
        for k in range(7):
            a = PI * k / 6
            u = np.array([math.cos(a), math.sin(a), 0])
            dial.add(Line(c0 + u * (r - 0.12), c0 + u * r).set_stroke(TEAL, 2))
        needle = Line(c0, c0 + (r - 0.15) * np.array([math.cos(0.75), math.sin(0.75), 0])).set_stroke(TEAL, 4)
        hub = Dot(c0, radius=0.06, color=TEAL)
        dtext = mixed("wrong at most 1 time in ", "$2^{50}$", size=22, color=TEAL)
        dtext.next_to(c0, DOWN, buff=0.18)
        dill = note("illustration").next_to(dial, LEFT, buff=0.35).align_to(dial, DOWN)
        self.play(FadeIn(dial), FadeIn(needle), FadeIn(hub), FadeIn(dtext), FadeIn(dill), run_time=0.5)
        self.play(Rotate(needle, angle=PI - 0.75 - 0.08, about_point=c0, rate_func=smooth), run_time=1.2)

        # on "prime numbers" an amber number card passes through: probably prime
        self.at("w:methods")
        pc = card(N("…7919", size=22, color=INK), pad=0.14, color=AMBER, fill=AMBER, opacity=0.14).move_to([QX, SLOTS[5], 0])
        self.play(FadeIn(pc, shift=0.3 * RIGHT), run_time=0.4)
        self.at("w:prime")
        self.play(pc.animate.move_to([-2.0, GATE_Y, 0]), run_time=0.3)
        self.play(pc.animate.move_to([OX - 0.4, SLOTS[5], 0]), run_time=0.5)
        pck = check(s=0.24).next_to(pc, RIGHT, buff=0.15)
        ptag = note("probably prime", size=20, color=AMBER).next_to(VGroup(pc, pck), DOWN, buff=0.1)
        self.play(Create(pck), FadeIn(ptag), run_time=0.35)

        # s4 · the dial and the stray strips fade, and the gate passes three more strips cleanly
        self.at("s4")
        spin.clear_updaters()
        gone = VGroup(dial, needle, hub, dtext, dill, spin, running, hung, wrong, x, pc, pck, ptag,
                      outs[3])
        more_v = [[6, 1, 3], [2, 9, 4, 4], [5, 8, 1, 7, 2]]
        more = [mini(v).move_to([QX, y, 0]) for v, y in zip(more_v, SLOTS[3:])]
        self.play(FadeOut(gone), run_time=0.6)
        self.play(LaggedStart(*[FadeIn(m, shift=0.3 * RIGHT) for m in more], lag_ratio=0.2), run_time=0.7)
        self.at("w:want")
        news = [mini(sorted(v), color=AMBER).move_to([OX, y, 0]) for v, y in zip(more_v, SLOTS[3:])]
        self.play(LaggedStart(*[Succession(m.animate(run_time=0.3).move_to([-2.0, GATE_Y, 0]),
                                           ReplacementTransform(m, n, run_time=0.45))
                                for m, n in zip(more, news)], lag_ratio=0.35), run_time=1.5)
        self.at("w:correct#3")
        cks = [check(s=0.24).next_to(n, RIGHT, buff=0.15) for n in news]
        self.play(*[Create(c) for c in cks], run_time=self.fit(0.4, self.tm["duration"], margin=0.0))
        self.finish()
