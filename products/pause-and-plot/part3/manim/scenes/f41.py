import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

V1, V2 = np.array([0, 1, 1]), np.array([-3, 0, 0])


def left_card(title, w=7.7):
    box = RoundedRectangle(corner_radius=0.2, width=w, height=CARD_TOP - CARD_BOT)
    box.set_stroke(SLATE, 1.8).set_fill(GRID, 1).move_to([-SAFE_X + 0.05 + w / 2, (CARD_TOP + CARD_BOT) / 2, 0])
    t = T(title, size=32, color=INK, weight=BOLD)
    t.move_to(box.get_corner(UL) + np.array([0.38 + t.width / 2, -0.42, 0]))
    g = VGroup(box, t)
    g.box, g.title = box, t
    return g


class F41(Base3D):
    """S21.1 Q: a plane from two directions. Two directions grow from the origin (fixed 3-D camera)."""

    def construct(self):
        self.set_camera_orientation(phi=65 * DEGREES, theta=-50 * DEGREES)
        card = left_card("A plane from two directions")
        x0 = card.box.get_left()[0] + 0.4
        giv = X(r"U = 0,\quad V_1 = (0, 1, 1),\quad V_2 = (-3, 0, 0)", size=32, color=PAPER)
        giv.move_to([x0 + giv.width / 2, 1.3, 0])
        self.fix(card, giv)
        self.play(FadeIn(card, shift=1.2 * RIGHT), FadeIn(giv), run_time=0.6)
        ax = self.axes3((-3.5, 1.5), (-1.5, 2), (-1.5, 2), u=0.85)
        ax.shift(self.screen_vec(4.0, -0.9))
        o = ax.c2p(0, 0, 0)
        od = Dot3D(o, radius=0.07, color=PAPER)
        self.at("2.72s")
        self.play(FadeIn(ax), FadeIn(od), run_time=0.5)
        a1 = self.arrow3(o, ax.c2p(*V1), BLUE)
        a2 = self.arrow3(o, ax.c2p(*V2), BLUE)
        l1 = self.flabel(X("V_1", size=32, color=BLUE).move_to(ax.c2p(*V1) + self.screen_vec(0.35, 0.2)))
        l2 = self.flabel(X("V_2", size=32, color=BLUE).move_to(ax.c2p(*V2) + self.screen_vec(0.0, 0.35)))
        self.at("4.32s")
        self.play(GrowFromPoint(a1, o), FadeIn(l1), run_time=0.25)
        self.play(GrowFromPoint(a2, o), FadeIn(l2), run_time=0.4)
        S = 32
        ta = X(r"\text{(a)}\ \ X(s) = U + sV_1", size=S, color=INK)
        tb = X(r"\text{(b)}\ \ X(t) = U + tV_2", size=S, color=INK)
        tc = X(r"\text{(c)}\ \ X(s,t) = U + sV_1 + tV_2", size=S, color=INK)
        for m, y in zip((ta, tb, tc), (0.2, -0.75, -1.7)):
            m.move_to([x0 + m.width / 2, y, 0])
        self.fix(ta, tb, tc)
        self.at("6.80s")
        self.play(Write(ta), Write(tb), run_time=0.8)
        self.at("7.68s")
        self.play(Write(tc), run_time=0.8)
        slots = VGroup(*[X(r"= (\quad,\ \quad,\ \quad)", size=S, color=DIM) for _ in range(3)])
        for sl, m in zip(slots, (ta, tb, tc)):
            sl.next_to(m, DOWN, buff=0.12).align_to(m, LEFT).shift(0.75 * RIGHT)
        self.fix(*slots)
        self.at("9.04s")
        self.play(FadeIn(slots), run_time=0.5)
        self.pause_beat("s1")
        self.finish()
