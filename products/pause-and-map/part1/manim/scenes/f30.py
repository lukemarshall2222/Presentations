import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *

# the question picture (illustration): A = (1, 0), U = (1/4, 1/4), arrows to scale
A = np.array([1.0, 0.0])
U = np.array([0.25, 0.25])
Xp = A + U
GX = Xp / np.linalg.norm(Xp) ** 3
L1 = A / 1 ** 3 + U / 1 ** 3                       # G(A) + L1(U), with |A| = 1
L2 = A + U - 3 * (A @ U) * A                       # G(A) + L2(U)
assert np.allclose(GX, [0.603, 0.121], atol=5e-4) and np.allclose(L1, [1.25, 0.25]) and np.allclose(L2, [0.5, 0.25])
assert abs(np.linalg.norm(L1 - GX) - 0.66) < 0.01 and abs(np.linalg.norm(L2 - GX) - 0.17) < 0.01

PU = 1.9
PC = (1.75, -1.6)


def pp(v):
    return np.array([PC[0] + PU * v[0], PC[1] + PU * v[1], 0])


def darrow(a, b, color, width=4):
    """A dashed arrow from a to b."""
    a, b = np.array(a), np.array(b)
    d = (b - a) / np.linalg.norm(b - a)
    tl = 0.2
    shaft = DashedLine(a, b - tl * d, dash_length=0.09).set_stroke(color, width)
    tip = Polygon(b, b - tl * d + 0.09 * np.array([-d[1], d[0], 0]), b - tl * d - 0.09 * np.array([-d[1], d[0], 0]))
    tip.set_stroke(width=0).set_fill(color, 1)
    return VGroup(shaft, tip)


def tab(label, at):
    t = T(label, size=24, color=INK)
    return card(VGroup(t, T("▸", size=22, color=DIM)).arrange(RIGHT, buff=0.15), pad=0.08, color=SLATE, r=0.08).move_to(at, aligned_edge=LEFT)


class F30(Base):
    """S15.1 Q: where the gravity approximations come from. Two dashed guesses aimed at one true arrow."""

    def construct(self):
        c = card_p12()
        L = c.lines
        tabs = [tab("(a)", L[3].get_left()), tab("(b)", L[6].get_left()), tab("(c)", L[7].get_left())]
        groups = [VGroup(L[3], L[4], L[5]), VGroup(L[6]), VGroup(L[7], L[8])]
        self.play(FadeIn(c.box, shift=0.4 * RIGHT), *[FadeIn(L[i], shift=0.4 * RIGHT) for i in (0, 1, 2)],
                  *[FadeIn(t, shift=0.4 * RIGHT) for t in tabs], run_time=0.6)

        pl = plane((0, 2.55), (0, 1.4), unit=PU, center=[*PC, 0])
        mass = Circle(radius=0.16).set_stroke(SLATE, 2).set_fill("#0b0c0f", 1).move_to(pp((0, 0))).set_z_index(2)
        il = note("illustration, to scale").move_to(pp((2.55, -0.5)), aligned_edge=RIGHT)
        ml = note("mass").next_to(mass, DOWN, buff=0.1).shift(0.25 * RIGHT)
        self.at("3.04s")
        self.play(FadeIn(pl), FadeIn(mass, scale=0.5), FadeIn(il), FadeIn(ml), run_time=0.6)
        Ad = Dot(pp(A), radius=0.08, color=PAPER).set_z_index(3)
        Al = X("A", size=30, color=PAPER).next_to(Ad, DOWN, buff=0.12)
        gA = vec(pp(A), pp(A + A), BLUE, 5)
        gAl = X("G(A)", size=28, color=BLUE).next_to(pp((1.55, 0)), DOWN, buff=0.12)
        self.at("6.72s")
        self.play(FadeIn(Ad), FadeIn(Al), GrowArrow(gA), FadeIn(gAl), run_time=0.6)
        Xd = Dot(pp(Xp), radius=0.08, color=PAPER).set_z_index(3)
        Xl = X("X", size=30, color=PAPER).next_to(Xd, LEFT, buff=0.12)
        gX = vec(pp(Xp), pp(Xp + GX), BLUE, 5)
        gXl = X("G(X)", size=26, color=BLUE).next_to(pp(Xp + 0.7 * GX), DOWN, buff=0.12)
        self.at("8.20s")
        self.play(FadeIn(Xd), FadeIn(Xl), GrowArrow(gX), run_time=0.6)
        self.play(FadeIn(gXl), run_time=0.3)
        r1 = darrow(pp(Xp), pp(Xp + L1), RED)
        r1l = X("G(A) + L_1(U)", size=28, color=RED).move_to(pp((2.05, 0.95)))
        r1l.shift(min(0, SAFE_X - 0.15 - r1l.get_right()[0]) * RIGHT)
        self.at("11.36s")
        self.play(Create(r1), FadeIn(r1l), run_time=0.6)
        g2 = darrow(pp(Xp), pp(Xp + L2), GREEN)
        g2l = X("G(A) + L_2(U)", size=28, color=GREEN).move_to(pp((1.15, 1.25)))
        q = X("?", size=36, color=AMBER).move_to(pp((2.0, 0.63)))
        self.at("12.56s")
        self.play(Create(g2), FadeIn(g2l), run_time=0.6)
        self.play(FadeIn(q, scale=1.5), run_time=0.3)

        # the tabs open as the voice reaches them
        for key, tb, g in (("13.92s", tabs[0], groups[0]), ("19.68s", tabs[1], groups[1]), ("22.44s", tabs[2], groups[2])):
            self.at(key)
            self.play(FadeOut(tb), FadeIn(g, shift=0.1 * DOWN), run_time=0.5)
        self.at("24.84s")
        self.play(Indicate(g2, color=GREEN, scale_factor=1.08), run_time=0.7)
        ring = self.ring()
        self.at("25.92s")
        self.play(FadeIn(ring), run_time=0.35)
        self.countdown()
        self.finish()
