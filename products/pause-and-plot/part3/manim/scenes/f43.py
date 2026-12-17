import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

G = [["u_1", "v_1", "w_1"], ["u_2", "v_2", "w_2"], ["u_3", "v_3", "w_3"]]


def col_box(m, j, color, op=0.22):
    ents = m.get_entries()
    col = VGroup(*[ents[3 * i + j] for i in range(3)])
    return SurroundingRectangle(col, buff=0.1, corner_radius=0.08).set_stroke(color, 2).set_fill(color, op)


class F43(Base):
    """S22.1 Q: where the cross product comes from. Three empty coefficient cups under U's entries."""

    def construct(self):
        card = qcard("Where the cross product comes from")
        self.play(slide_in(card), run_time=0.6)
        m = mat(G, size=38, color=INK).move_to([-4.3, 0.55, 0])
        self.at("2.16s")
        self.play(FadeIn(m), run_time=0.5)
        hl = col_box(m, 0, SLATE)
        self.at("2.72s")
        self.play(FadeIn(hl), run_time=0.25)
        self.at("3.20s")
        self.play(hl.animate.become(col_box(m, 1, SLATE)), run_time=0.3)
        self.at("3.76s")
        self.play(hl.animate.become(col_box(m, 2, SLATE)), run_time=0.3)
        def cup(ch):
            t = X(ch, size=38, color=AMBER)
            b = DashedVMobject(RoundedRectangle(corner_radius=0.08, width=0.6, height=0.6), num_dashes=14).set_stroke(AMBER, 2)
            return VGroup(b, t.move_to(b))
        eq = VGroup(X(r"\det[U\ V\ W] =", size=38, color=INK), cup("a"), X("u_1 +", size=38, color=INK), cup("b"),
                    X("u_2 +", size=38, color=INK), cup("c"), X("u_3", size=38, color=INK)).arrange(RIGHT, buff=0.12)
        eq.move_to([-1.9 + eq.width / 2, 0.85, 0])
        self.at("4.56s")
        self.play(FadeOut(hl), FadeIn(eq), run_time=0.6)
        ub = col_box(m, 0, AMBER, 0.25)
        self.at("5.68s")
        self.play(FadeIn(ub), *[eq[i].animate.set_color(AMBER) for i in (2, 4, 6)], run_time=0.4)
        e2 = mixed(r"$= U\cdot(V\times W)$", "  for every U", size=28, color=INK)
        e2.next_to(eq, DOWN, buff=0.35).align_to(eq[1], LEFT)
        self.at("8.48s")
        self.play(FadeIn(e2), run_time=0.5)
        tg = X(r"V\times W = (\ ?,\ \ ?,\ \ ?\ )", size=40, color=TEAL).move_to([-6.0, -1.9, 0], aligned_edge=LEFT)
        tl = T("Find:", size=28, color=SLATE).next_to(tg, UP, buff=0.15).align_to(tg, LEFT)
        self.at("12.16s")
        self.play(FadeIn(tl), Write(tg), run_time=0.6)
        self.pause_beat("s1")
        self.finish()
