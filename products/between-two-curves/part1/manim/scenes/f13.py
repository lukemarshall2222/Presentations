"""F13 · Unnamed functions (S3.1). Device: an amber envelope standing in for an unnamed function (first use; recalled
in S3.2)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# the numbers on screen, checked: 2n^2 + 3n + 1 = 2n^2 + f(n) with f(n) = 3n + 1, and 3n <= 3n + 1 <= 4n for n >= 1
assert all((2 * n * n + 3 * n + 1) - 2 * n * n == 3 * n + 1 for n in range(1, 1000))
assert all(3 * n <= 3 * n + 1 <= 4 * n for n in range(1, 1000))

EQ_Y, OUT_Y, T_Y, SUM_Y = 1.15, 0.1, -1.05, -2.45
LEFT_X = -4.2


class F13(Base):
    def construct(self):
        # alone on the right of =, the notation means "is in"
        top = X("n", "=", "O(n^2)", size=50)
        top[0].set_color(BLUE)
        top[2].set_color(AMBER)
        top.move_to([0, 2.3, 0]).align_to([LEFT_X - 1.2, 0, 0], LEFT)
        self.at("w:notation")
        self.play(Write(top[2]), run_time=0.6)
        self.at("w:n equals")
        self.play(Write(top[:2]), run_time=0.5)
        mem = member_in(top[1])
        assert mem.get_top()[1] < SAFE_TOP
        self.at("w:is in")
        self.play(FadeIn(mem, shift=0.25 * UP), run_time=0.5)

        # s1 · inside a formula: a function we don't bother to name, sealed in an envelope
        eq = X("2n^2", "+", "3n + 1", "=", "2n^2", r"+\;\;", r"\Theta(n)", size=50)
        for k in (0, 2, 4):
            eq[k].set_color(BLUE)
        eq[6].set_color(AMBER)
        eq.move_to([0.3, EQ_Y, 0])
        env = Envelope(eq[6])
        self.at("w:don't")
        self.play(Write(eq), FadeIn(env), run_time=1.0)

        # s2 · some function in Theta(n) makes it true: here, 3n + 1
        self.at("w:some")
        self.play(env.open(), run_time=0.5)
        out = X("3n + 1", color=BLUE, size=48).next_to(eq[2], DOWN, buff=0.5)
        out.align_to(eq[2], LEFT).set_y(OUT_Y)
        self.at("w:three n plus one")
        self.play(FadeIn(out, target_position=env.get_top() + 0.1 * DOWN, scale=0.5), run_time=0.7)
        mem2 = X(r"\in \Theta(n)", size=44).next_to(out, RIGHT, buff=0.2)
        mem2[0][0].set_color(LILAC)
        mem2[0][1:].set_color(AMBER)
        ok = check().next_to(mem2, RIGHT, buff=0.3)
        self.play(FadeIn(mem2, shift=0.1 * LEFT), Create(ok), run_time=0.5)

        # s3 · merge sort's recurrence: its Theta(n) on a second envelope; scraps of work go in and it seals
        rec = X("T(n)", "=", "2T(n/2)", r"+\;\;", r"\Theta(n)", size=48)
        rec[4].set_color(AMBER)
        rec.move_to([0, T_Y, 0]).align_to(eq, LEFT)
        env2 = Envelope(rec[4])
        self.at("w:merge")
        self.play(Write(rec), FadeIn(env2), run_time=0.9)
        scraps = VGroup()
        for tex, dy in (("cn", 0.22), (r"+\,7", -0.05), (r"+\,2", 0.12)):
            t = X(tex, color=SLATE, size=30)
            scraps.add(card(t, pad=0.08, color=SLATE, fill=GRID, r=0.06, stroke=1.2))
        scraps.arrange(RIGHT, buff=0.22).next_to(env2, RIGHT, buff=1.2).shift(0.2 * UP)
        ill = note("illustration").next_to(scraps, DOWN, buff=0.15)
        assert scraps.get_right()[0] < SAFE_X
        self.at("w:written")
        self.play(FadeIn(scraps, shift=0.1 * DOWN), FadeIn(ill), run_time=0.5)
        mouth = env2.get_top() + 0.15 * DOWN
        self.at("w:two t")
        self.play(Succession(env2.open(),
                             LaggedStart(*[s.animate.move_to(mouth).scale(0.3).set_opacity(0) for s in scraps],
                                         lag_ratio=0.25, run_time=0.75),
                             env2.seal()), FadeOut(ill, run_time=0.5), run_time=1.3)
        self.remove(scraps)

        # s4 · one unnamed function per appearance
        sm = X(r"\sum_{i=1}^{n}\;\,", "O(i)", size=46)
        sm[1].set_color(AMBER)
        sm.move_to([0, SUM_Y, 0]).align_to(eq, LEFT)
        env3 = Envelope(sm[1])
        self.at("w:sum")
        self.play(Write(sm), FadeIn(env3), run_time=0.8)
        ex = X("O(1)", r"\;\;+\;\;", "O(2)", r"\;\;+\;\;", r"\cdots", r"\;\;+\;\;", "O(n)", size=44)
        for k in (0, 2, 6):
            ex[k].set_color(AMBER)
        ex.next_to(sm, RIGHT, buff=0.9).align_to(sm[1], DOWN)
        envs = VGroup(*[Envelope(ex[k]) for k in (0, 2, 6)])
        strike = Line(ex.get_left() + 0.2 * LEFT, ex.get_right() + 0.2 * RIGHT).set_stroke(RED, 5).set_z_index(5)
        strike.move_to(ex).shift(0.08 * UP)
        assert envs.get_right()[0] < SAFE_X
        assert all(envs[k].get_right()[0] < envs[k + 1].get_left()[0] - 0.15 for k in range(2))
        assert env2.get_top()[1] < out.get_bottom()[1] - 0.12 and env3.get_top()[1] < env2.get_bottom()[1] - 0.12
        self.at("w:not")
        self.play(Write(ex), FadeIn(envs), run_time=0.6)
        self.play(Create(strike), run_time=0.4)
        self.finish()
