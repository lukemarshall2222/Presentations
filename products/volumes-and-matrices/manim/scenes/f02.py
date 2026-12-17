import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

U4, V4 = np.array([1, 2, 0, 4]), np.array([2, -1, 3, 1])
S4 = U4 + V4
assert tuple(S4) == (3, 1, 3, 5) and tuple(2 * U4) == (2, 4, 0, 8)
assert tuple(3 * np.eye(4)[0] + np.eye(4)[1] + 3 * np.eye(4)[2] + 5 * np.eye(4)[3]) == (3, 1, 3, 5)


class F02(Base):
    """S1.1 Lists, combinations, independence: one-hot columns stacked like transparencies."""

    def construct(self):
        # s0: U, V, their sum, entry by entry
        Uc = Col(U4, size=28).move_to([-4.6, 0.2, 0])
        Vc = Col(V4, size=28).move_to([-2.9, 0.2, 0])
        Sc = Col(S4, size=28).move_to([-1.2, 0.2, 0])
        for i in range(4):
            Sc[i][1].set_opacity(0)
        plus = X("+", size=44, color=DIM).move_to([-3.75, 0.2, 0])
        eq = X("=", size=44, color=DIM).move_to([-2.05, 0.2, 0])
        Ul = X("U", size=40, color=BLUE).next_to(Uc, UP, buff=0.2)
        Vl = X("V", size=40, color=BLUE).next_to(Vc, UP, buff=0.2)
        fe = note("for example, n = 4").next_to(Ul, UP, buff=0.25).align_to(Uc, LEFT).shift(0.3 * LEFT)
        self.at("3.84s")
        self.play(FadeIn(Uc, shift=0.2 * UP), FadeIn(Ul), FadeIn(fe), run_time=0.6)
        br = Brace(Uc, LEFT, buff=0.12, color=SLATE)
        brl = VGroup(T("n", size=24, color=INK), T("numbers", size=24, color=INK)).arrange(DOWN, buff=0.06).next_to(br, LEFT, buff=0.12)
        self.at("5.60s")
        self.play(GrowFromCenter(br), FadeIn(brl), run_time=0.5)
        self.at("7.44s")
        self.play(FadeIn(Vc, shift=0.2 * UP), FadeIn(Vl), FadeIn(plus), run_time=0.45)
        sc = mixed("scale: ", r"$2U = (2, 4, 0, 8)$", size=24, color=DIM).next_to(VGroup(Uc, Sc), DOWN, buff=0.4)
        self.play(FadeIn(sc), run_time=self.fit(0.4, "9.28s"))
        self.at("9.28s")
        self.play(FadeIn(eq), FadeIn(VGroup(*[Sc[i][0] for i in range(4)])), run_time=0.25)
        self.play(LaggedStart(*[Sc[i][1].animate.set_opacity(1) for i in range(4)], lag_ratio=0.3), run_time=self.fit(0.8, "s1"))

        # s1: combinations and independence
        top = VGroup(Uc, Vc, Sc, plus, eq, Ul, Vl, br, brl, sc, fe)
        self.at("s1")
        self.play(top.animate.scale(0.8).move_to([-4.45, 1.25, 0]), run_time=0.45)
        comb = X("a", "U", "+", "b", "V", size=46, color=INK)
        comb[0].set_color(AMBER); comb[3].set_color(AMBER); comb[1].set_color(BLUE); comb[4].set_color(BLUE)
        comb.move_to([-4.6, -0.75, 0]).align_to([-6.4, 0, 0], LEFT)
        self.at("10.80s")
        self.play(Write(comb), run_time=0.7)
        ind = X("a", "U", "+", "b", "V", "= 0", r"\;\Rightarrow\;", "a = b = 0", size=40, color=INK)
        ind[0].set_color(AMBER); ind[3].set_color(AMBER); ind[1].set_color(BLUE); ind[4].set_color(BLUE)
        ind.next_to(comb, DOWN, buff=0.55).align_to(comb, LEFT)
        it = card(T("independent", size=22, color=INK), pad=0.1, color=BLUE, r=0.1).next_to(ind, UP, buff=0.1).align_to(ind, RIGHT)
        self.at("14.88s")
        self.play(FadeIn(ind), FadeIn(it), run_time=0.6)
        tb = SurroundingRectangle(ind[7], color=SLATE, buff=0.1, corner_radius=0.08, stroke_width=2.5)
        tl = T("the trivial combination", size=22, color=SLATE).next_to(tb, DOWN, buff=0.12).align_to(tb, LEFT)
        self.at("18.32s")
        self.play(Create(tb), FadeIn(tl), run_time=0.5)

        # s2: the two-facts card
        head = T("two facts", size=24, color=SLATE, weight=BOLD)
        l1 = mixed("any ", "$n + 1$", " vectors in ", r"$\mathbb{R}^n$", " are dependent", size=24, color=INK)
        l2a = T("n independent vectors reach every vector,", size=24, color=INK)
        l2b = T("in exactly one way", size=24, color=INK)
        lines = VGroup(head, l1, l2a, l2b).arrange(DOWN, buff=0.2, aligned_edge=LEFT)
        box = RoundedRectangle(corner_radius=0.16, width=lines.width + 0.9, height=lines.height + 0.6)
        box.set_stroke(SLATE, 1.8).set_fill(GRID, 1)
        lines.move_to(box).align_to(box, LEFT).shift(0.3 * RIGHT)
        # tiny icon: three arrows in a plane (n = 2)
        icon_o = np.array([0, 0, 0])
        icon = VGroup(*[vec(icon_o, icon_o + 0.42 * np.array([math.cos(a), math.sin(a), 0]), width=3, tip=0.1)
                        for a in (0.2, 1.3, 2.4)])
        icon.add(note("n = 2", size=18).next_to(icon, RIGHT, buff=0.1).align_to(icon, DOWN))
        facts = VGroup(box, lines)
        facts.move_to([3.0, 1.75, 0])
        icon.next_to(head, RIGHT, buff=0.35).align_to(head, DOWN)
        for m in (l1, l2a, l2b):
            m.set_opacity(0)
        self.at("s2")
        self.play(FadeIn(box), FadeIn(head), run_time=0.45)
        self.at("21.56s")
        self.play(l1.animate.set_opacity(1), FadeIn(icon), run_time=0.5)
        self.at("24.48s")
        self.play(l2a.animate.set_opacity(1), l2b.animate.set_opacity(1), run_time=0.5)
        ul = Line(l2b.get_corner(DL), l2b.get_corner(DR)).shift(0.08 * DOWN).set_stroke(AMBER, 3)
        self.at("27.04s")
        self.play(Create(ul), run_time=0.45)

        # s3: one-hot columns stacked like transparencies
        card_all = VGroup(facts, icon, ul)
        self.at("s3")
        self.play(card_all.animate.scale(0.88).to_corner(UR, buff=0.45).shift(0.42 * DOWN), FadeOut(VGroup(comb, ind, it, tb, tl)),
                  top.animate.set_opacity(0.35), run_time=0.5)
        xs = [-3.3, -2.0, -0.7, 0.6]
        E = []
        for j in range(4):
            c = Col([1 if i == j else 0 for i in range(4)], size=28).move_to([xs[j], -1.65, 0])
            for i in range(4):
                if i == j:
                    c[i][0].set_stroke(AMBER, 2.2)
                    c[i][1].set_color(INK)
                else:
                    c[i][1].set_color(DIM)
            E.append(c)
        El = [X(f"E_{j + 1}", size=36, color=BLUE).next_to(E[j], DOWN, buff=0.15) for j in range(4)]
        self.at("31.04s")
        self.play(LaggedStart(*[FadeIn(VGroup(E[j], El[j]), shift=0.2 * UP) for j in range(4)], lag_ratio=0.2), run_time=0.8)
        W = [N(v, size=30, color=AMBER).next_to(E[j], UP, buff=0.25) for j, v in enumerate(S4)]
        self.at("32.40s")
        self.play(LaggedStart(*[FadeIn(w, shift=0.3 * DOWN) for w in W], lag_ratio=0.2), run_time=0.7)
        self.play(*[E[j].set_to(j, str(S4[j]), color=AMBER) for j in range(4)], run_time=self.fit(0.5, "34.24s"))
        # slide onto one spot: the 0 cells go transparent so each lit cell shows through at its own height
        target_x = -2.2
        self.at("34.24s")
        anims = []
        for j in range(4):
            for i in range(4):
                if i != j:
                    anims.append(E[j][i].animate.set_opacity(0))
        self.play(*anims, *[FadeOut(w) for w in W], *[FadeOut(l) for l in El], run_time=0.5)
        self.play(*[E[j].animate.set_x(target_x) for j in range(4)], run_time=self.fit(1.6, "36.88s"))
        res = X(r"(3, 1, 3, 5) =", r"3", r"E_1", "+", r"E_2", "+", r"3", r"E_3", "+", r"5", r"E_4", size=40, color=INK)
        for i in (1, 6, 9):
            res[i].set_color(AMBER)
        for i in (2, 4, 7, 10):
            res[i].set_color(BLUE)
        res.move_to([0, -1.65, 0]).align_to([target_x + 0.75, 0, 0], LEFT)
        self.at("36.88s")
        self.play(FadeIn(res, shift=0.15 * LEFT), run_time=0.5)
        self.finish()
