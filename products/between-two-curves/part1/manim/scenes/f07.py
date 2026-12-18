"""F07 · Throw away the small terms (S1.5). Device: a lilac machine that takes a, b, c and hands back c1, c2, n0;
a bead between two marks."""
import sys
from fractions import Fraction as Fr
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *


def recipe(a, b, c):
    """The source's constants for an^2 + bn + c (a > 0)."""
    return Fr(a, 4), Fr(7 * a, 4), 2 * max(Fr(abs(b), a), Fr(abs(c), a) ** 0.5)


# the numbers on screen, checked: 2n^2 + 3n + 1 gives 1/2, 7/2, 3; at n = 3, 4.5 <= 28 <= 31.5
C1, C2, NN0 = recipe(2, 3, 1)
assert (C1, C2, NN0) == (Fr(1, 2), Fr(7, 2), 3)
assert (C1 * 9, 2 * 9 + 3 * 3 + 1, C2 * 9) == (Fr(9, 2), 28, Fr(63, 2))
assert all(C1 * n * n <= 2 * n * n + 3 * n + 1 <= C2 * n * n for n in range(3, 5001))

MC = np.array([0.55, -0.15, 0])          # the machine body's centre
MW, MH = 7.4, 3.1
TRAY_Y = (0.62, -0.2, -1.02)
RULER_X = 5.55


def tray(y):
    box = RoundedRectangle(corner_radius=0.1, width=MW - 0.5, height=0.64).set_stroke(TEAL, 2).set_fill(TEAL, 0.07)
    box.move_to([MC[0], y, 0])
    win = RoundedRectangle(corner_radius=0.08, width=1.05, height=0.5).set_stroke(TEAL, 2).set_fill(BG, 1)
    win.move_to(box.get_right() + 0.62 * LEFT)
    return VGroup(box, win)


def rec_tex(*pieces):
    m = X(*pieces, size=32)
    m[0].set_color(TEAL)
    return m


class F07(Base):
    def construct(self):
        # lower-order terms: the leading term outweighs them
        poly = X("an^2", "+ bn + c", color=BLUE, size=80).move_to([0, 0.5, 0])
        self.at("w:lower-order")
        self.play(Write(poly), run_time=0.9)
        self.at("w:outweighs")
        self.play(poly[1].animate.set_color(SLATE).set_opacity(0.55), run_time=0.6)

        # s1 · the machine: sockets a, b, c on top, three trays on its face
        body = RoundedRectangle(corner_radius=0.22, width=MW, height=MH).set_stroke(LILAC, 3).set_fill(LILAC, 0.08)
        body.move_to(MC)
        sock_x = [MC[0] + dx for dx in (-2.3, 0.0, 2.3)]
        sockets, letters = VGroup(), VGroup()
        for x, l in zip(sock_x, "abc"):
            s = RoundedRectangle(corner_radius=0.08, width=0.7, height=0.6).set_stroke(LILAC, 2.6).set_fill(BG, 1)
            s.move_to([x, body.get_top()[1] + 0.12, 0])
            sockets.add(s)
            letters.add(X(l, color=BLUE, size=36).move_to(s).set_opacity(0.6))
        trays = VGroup(*[tray(y) for y in TRAY_Y])
        self.at("s1")
        self.play(poly.animate.scale(44 / 80).move_to([-4.75, 2.62, 0]), run_time=self.fit(0.6, "w:positive#1"))
        self.play(Create(body), FadeIn(sockets), FadeIn(letters), LaggedStart(*[FadeIn(t) for t in trays], lag_ratio=0.25),
                  run_time=self.fit(0.8, "w:positive#1"))
        apos = X("a > 0", color=BLUE, size=28).next_to(sockets[0], LEFT, buff=0.3)
        apos.shift((body.get_top()[1] + 0.1 - apos.get_bottom()[1]) * UP)
        self.at("w:positive#1")
        self.play(FadeIn(apos, shift=0.1 * RIGHT), Indicate(letters[0], color=BLUE, scale_factor=1.3), run_time=0.7)

        r1 = rec_tex("c_1", "= a/4")
        r2 = rec_tex("c_2", "= 7a/4")
        r3 = rec_tex("n_0", r"= 2\max\big(|b|/a,\ \sqrt{|c|/a}\big)")
        for r, t in zip((r1, r2, r3), trays):
            r.next_to(t[0].get_left(), RIGHT, buff=0.3)
        assert r3.get_right()[0] < trays[2][1].get_left()[0] - 0.15
        self.at("w:a over four")
        self.play(Write(r1), run_time=0.6)
        self.at("w:seven")
        self.play(Write(r2), run_time=0.7)

        # s2 · the third tray
        self.at("w:twice")
        self.play(Write(r3), run_time=1.1)

        # s3 · 2, 3, 1 drop in; the trays fill
        toks = VGroup()
        for x, v in zip(sock_x, (2, 3, 1)):
            box = RoundedRectangle(corner_radius=0.08, width=0.54, height=0.5).set_stroke(BLUE, 2.4).set_fill(BLUE, 0.35)
            t = VGroup(box, N(str(v), size=28, color=INK).move_to(box))
            t.move_to([x, 2.75, 0])
            toks.add(t)
        for key, tok, s in (("w:two", toks[0], sockets[0]), ("w:three", toks[1], sockets[1]), ("w:one", toks[2], sockets[2])):
            self.at(key)
            self.play(FadeIn(tok, shift=0.3 * DOWN, run_time=0.15), tok.animate(run_time=0.35, rate_func=rate_functions.ease_in_quad)
                      .move_to(s), run_time=0.4)
        vals = [X(r"\tfrac12", color=TEAL, size=46), X(r"\tfrac72", color=TEAL, size=46), X("3", color=TEAL, size=36)]
        for v, t in zip(vals, trays):
            v.move_to(t[1])
        for key, v in zip(("w:one half", "w:seven halves", "w:and three"), vals):
            self.at(key)
            self.play(FadeIn(v, scale=1.5), run_time=0.5)

        # at n = 3: 4.5 <= 28 <= 31.5, a bead between two marks
        lo_y, hi_y = -1.65, 1.15
        vmax = 35.0

        def ry(v):
            return lo_y + (hi_y - lo_y) * v / vmax
        rod = Line([RULER_X, lo_y, 0], [RULER_X, hi_y + 0.1, 0]).set_stroke(TEAL, 3)
        ends = VGroup(*[Line([RULER_X - 0.12, y, 0], [RULER_X + 0.12, y, 0]).set_stroke(TEAL, 2.4) for y in (lo_y, hi_y + 0.1)])
        marks = VGroup()
        for v, s in ((4.5, "4.5"), (31.5, "31.5")):
            marks.add(Line([RULER_X - 0.2, ry(v), 0], [RULER_X + 0.2, ry(v), 0]).set_stroke(TEAL, 3))
            marks.add(N(s, size=22, color=TEAL).next_to([RULER_X + 0.2, ry(v), 0], RIGHT, buff=0.1))
        bead = Dot([RULER_X, ry(28), 0], radius=0.11, color=BLUE).set_z_index(2)
        bead_lbl = N("28", size=24, color=BLUE).next_to(bead, LEFT, buff=0.16)
        head = X("n = 3", color=PAPER, size=32).move_to([RULER_X + 0.15, hi_y + 0.55, 0])
        assert bead_lbl.get_left()[0] > body.get_right()[0] + 0.1
        self.at("w:twenty-eight")
        self.play(Create(rod), Create(ends), FadeIn(head), FadeIn(marks), run_time=0.6)
        self.play(FadeIn(bead, scale=1.6), FadeIn(bead_lbl), run_time=0.4)
        ok = check().next_to(marks[3], RIGHT, buff=0.15).shift(0.05 * UP)
        ok.next_to(head, RIGHT, buff=0.2)
        self.at("w:thirty-one")
        self.play(Create(ok), Indicate(bead, color=GREEN, scale_factor=1.4), run_time=0.6)

        # s4 · any polynomial: only the degree survives; a constant is Theta(1)
        machine = VGroup(body, sockets, letters, toks, trays, r1, r2, r3, *vals, apos, rod, ends, marks, bead, bead_lbl, head, ok)
        veil = Rectangle(width=machine.width + 0.4, height=machine.height + 0.3).set_stroke(width=0)
        veil.set_fill(BG, 0.68).move_to(machine).set_z_index(4)
        p5 = X("a_5 n^5", "+ a_4 n^4", r"+ \dots", "+ a_1 n", "+ a_0", color=BLUE, size=44).move_to([-0.6, -2.62, 0])
        self.at("w:any")
        self.play(FadeIn(veil), Write(p5), run_time=0.9)
        th5 = X(r"\Theta(n^5)", color=AMBER, size=48).move_to(p5[0])
        self.at("w:degree")
        self.play(FadeOut(p5[1:], shift=1.4 * RIGHT, lag_ratio=0.1), rewrite(p5[0], th5, 0.7),
                  run_time=self.fit(0.8, "w:constant"))
        seven = X("7", color=BLUE, size=48).move_to([3.4, -2.62, 0])
        self.at("w:constant")
        self.play(FadeIn(seven, scale=0.8), run_time=0.4)
        th1 = X(r"\Theta(1)", color=AMBER, size=48).move_to(seven)
        self.at("w:theta of one")
        self.play(rewrite(seven, th1, 0.6))
        self.finish()
