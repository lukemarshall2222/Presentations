import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

K = np.array([[1, 2], [3, 4]]); L = np.array([[1, -1], [-3, 4]])
KL, LK = K @ L, L @ K
assert KL.tolist() == [[-5, 7], [-9, 13]] and LK.tolist() == [[-2, -2], [9, 10]]
assert not (KL == LK).any()


def mat(rows, size=30, color=PAPER, h=0.85, **kw):
    m = Matrix(rows, element_to_mobject=lambda v: N(v, size=size, color=color), v_buff=0.75, h_buff=h, **kw)
    m.get_brackets().set_color(SLATE)
    return m


class F19(Base):
    """S6.4 Order matters: the two products laid over each other, cell by cell, and none agrees."""

    def construct(self):
        Km = VGroup(X("K =", size=40, color=INK), mat(K.tolist())).arrange(RIGHT, buff=0.2).move_to([-2.4, 2.2, 0])
        Lm = VGroup(X("L =", size=40, color=INK), mat(L.tolist())).arrange(RIGHT, buff=0.2).move_to([2.4, 2.2, 0])
        self.at("1.52s")
        self.play(FadeIn(Km), FadeIn(Lm), run_time=0.5)
        # KL in a wide grid (room for a partner in each cell)
        KLm = mat(KL.tolist(), color=GOLD, h=2.0)
        kll = X("KL =", size=40, color=GOLD)
        gK = VGroup(kll, KLm).arrange(RIGHT, buff=0.2).move_to([-3.2, -0.55, 0])
        self.at("3.36s")
        self.play(FadeIn(kll), FadeIn(KLm.get_brackets()), run_time=0.4)
        self.at("4.72s")
        self.play(FadeIn(KLm.get_entries()), run_time=0.45)
        LKm = mat(LK.tolist(), color=LBLUE, h=0.95)
        lkl = X("LK =", size=40, color=LBLUE)
        gL = VGroup(lkl, LKm).arrange(RIGHT, buff=0.2).move_to([3.5, -0.55, 0])
        self.at("5.76s")
        self.play(FadeIn(gL), run_time=0.5)

        # else: slide LK onto KL, each cell a pair
        ke, le = KLm.get_entries(), LKm.get_entries()
        seps = VGroup()
        self.at("7.36s")
        anims = []
        for a, b in zip(ke, le):
            c = a.get_center()
            anims.append(a.animate.move_to(c + 0.42 * LEFT))
            anims.append(b.animate.move_to(c + 0.42 * RIGHT))
            seps.add(X("|", size=34, color=DIM).move_to(c))
        self.play(*anims, FadeOut(VGroup(lkl, LKm.get_brackets())), run_time=0.7)
        self.add(seps)
        self.at("8.24s")
        nes = [X(r"\ne", size=34, color=RED).move_to(s) for s in seps]
        self.play(LaggedStart(*[ReplacementTransform(s, n) for s, n in zip(seps, nes)], lag_ratio=0.6), run_time=1.6)
        # round: the grids part again
        LK2 = mat(LK.tolist(), color=LBLUE, h=0.95)
        gL2 = VGroup(X("LK", size=40, color=LBLUE), X("=", size=40, color=LBLUE), LK2).arrange(RIGHT, buff=0.2).move_to([3.6, -0.55, 0])
        KL2 = mat(KL.tolist(), color=GOLD)
        gK2 = VGroup(X("KL =", size=40, color=GOLD), KL2).arrange(RIGHT, buff=0.2).move_to([-3.6, -0.55, 0])
        neq = X(r"KL \ne LK", size=46, color=RED).move_to([0, -0.55, 0])
        self.at("12.48s")
        self.play(FadeOut(VGroup(*nes)), ReplacementTransform(VGroup(kll, KLm.get_brackets(), ke), gK2),
                  ReplacementTransform(le, LK2.get_entries()), FadeIn(VGroup(gL2[0], gL2[1], LK2.get_brackets())), FadeIn(neq),
                  run_time=0.7)

        # s3: the identity does nothing
        self.at("s3")
        self.play(FadeOut(VGroup(gK2, gL2, LK2, neq)), run_time=0.24)
        I3 = mat([[0, 0, 0], [0, 0, 0], [0, 0, 0]], color=DIM, h=0.8).move_to([-0.6, -0.7, 0])
        il = X("I_3 =", size=40, color=INK).next_to(I3, LEFT, buff=0.2)
        self.at("13.68s")
        self.play(FadeIn(I3), FadeIn(il), run_time=0.5)
        es = I3.get_entries()
        ones = [N(1, size=30, color=GOLD).move_to(es[k]) for k in (0, 4, 8)]
        self.at("15.20s")
        self.play(LaggedStart(*[ReplacementTransform(es[k], o) for k, o in zip((0, 4, 8), ones)], lag_ratio=0.4), run_time=0.9)
        Vc = Col(["$v_1$", "$v_2$", "$v_3$"], size=26, color=BLUE)
        Vc.next_to(I3, LEFT, buff=2.0).match_y(I3)
        self.add(Vc)
        Vc.set_opacity(0)
        self.at("17.12s")
        self.play(Vc.animate.set_opacity(1).next_to(I3, LEFT, buff=1.4), FadeOut(il), run_time=0.3)
        self.play(Vc.animate.next_to(I3, RIGHT, buff=0.9), run_time=self.fit(0.7, "18.16s"))
        ivv = X(r"I_n V = V", size=46, color=GOLD).next_to(Vc, RIGHT, buff=0.5)
        self.at("18.16s")
        self.play(FadeIn(ivv), run_time=0.45)
        self.finish()
