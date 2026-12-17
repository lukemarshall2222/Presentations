import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def blob(c, w=3.4, h=2.5):
    e = Ellipse(width=w, height=h).set_stroke(SLATE, 2).set_fill(SLATE, 0.1).move_to(c)
    lab = X(r"\mathbb{R}^n", size=34, color=SLATE).next_to(e, DOWN, buff=0.1)
    return VGroup(e, lab)


class F20(Base):
    """S7.1 One-to-one exactly when onto: an arrow diagram between two blobs; the two-facts card (callback)."""

    def construct(self):
        L, R = np.array([-3.1, 0.1, 0]), np.array([3.1, 0.1, 0])
        bl, br = blob(L), blob(R)
        arc = ArcBetweenPoints(L + 1.7 * RIGHT + 1.0 * UP, R + 1.7 * LEFT + 1.0 * UP, angle=-0.7).set_stroke(LILAC, 4)
        arc.add_tip(tip_length=0.22)
        arc.get_tip().set_color(LILAC)
        ml = X("M", size=40, color=LILAC).next_to(arc, UP, buff=0.08)
        self.at("0.24s")
        self.play(FadeIn(bl), FadeIn(br), Create(arc), FadeIn(ml), run_time=0.7)
        z0 = VGroup(Dot(L, radius=0.08, color=INK), X("0", size=30, color=INK).next_to(L, DOWN, buff=0.1))
        z1 = VGroup(Dot(R, radius=0.08, color=INK), X("0", size=30, color=INK).next_to(R, DOWN, buff=0.1))
        self.at("3.20s")
        self.play(FadeIn(z0), FadeIn(z1), run_time=0.4)

        # s1: does only 0 go to 0?
        rng = np.random.default_rng(5)

        def pts(c, n, avoid):
            out = []
            while len(out) < n:
                q = c + np.array([rng.uniform(-1.4, 1.4), rng.uniform(-1.0, 1.0), 0])
                if ((q - c)[0] / 1.5) ** 2 + ((q - c)[1] / 1.1) ** 2 < 0.8 and np.linalg.norm(q - avoid) > 0.45 and \
                        all(np.linalg.norm(q - o) > 0.4 for o in out):
                    out.append(q)
            return out
        src = pts(L, 8, L)
        dst = pts(R, 8, R)
        sd = VGroup(*[Dot(q, radius=0.06, color=BLUE) for q in src])
        ill = note("illustration", size=20).next_to(bl, DOWN, buff=0.05).shift(0.35 * DOWN)
        arrows = VGroup(*[Arrow(a, b, buff=0.08, stroke_width=1.6, color=SLATE, tip_length=0.12, max_tip_length_to_length_ratio=0.05)
                          for a, b in zip(src, dst)])
        self.at("4.48s")
        self.play(FadeIn(sd), FadeIn(ill), LaggedStart(*[GrowArrow(a) for a in arrows], lag_ratio=0.05), run_time=0.45)
        za = Arrow(L, R, buff=0.1, stroke_width=3, color=AMBER, tip_length=0.18, max_tip_length_to_length_ratio=0.05)
        self.at("4.96s")
        self.play(GrowArrow(za), z1[0].animate.set_color(AMBER).scale(1.4), run_time=0.6)
        c1 = card(mixed("only ", "$0 \\mapsto 0$", "?", size=26, color=INK), pad=0.14, color=SLATE, r=0.1).move_to(L + 2.25 * UP)
        self.at("5.84s")
        self.play(FadeIn(c1, shift=0.2 * DOWN), run_time=0.45)

        # s2: does every vector come out of something?
        tg = pts(R, 8, R)
        td = VGroup(*[Dot(q, radius=0.06, color=GOLD) for q in tg])
        self.at("7.52s")
        self.play(FadeIn(td), arrows.animate.set_opacity(0.2), run_time=0.45)
        src2 = pts(L, 8, L)
        arrows2 = VGroup(*[Arrow(a, b, buff=0.08, stroke_width=1.6, color=GOLD, tip_length=0.12, max_tip_length_to_length_ratio=0.05)
                           for a, b in zip(src2, tg)])
        c2 = card(mixed("every ", "$W = MU$", "?", size=26, color=INK), pad=0.14, color=SLATE, r=0.1).move_to(R + 2.25 * UP)
        self.at("8.80s")
        self.play(LaggedStart(*[GrowArrow(a) for a in arrows2], lag_ratio=0.08), FadeIn(c2, shift=0.2 * DOWN), run_time=0.8)
        iff = X(r"\Leftrightarrow", size=52, color=GOLD).move_to((c1.get_center() + c2.get_center()) / 2)
        self.at("10.40s")
        self.play(Write(iff), run_time=0.45)

        # s3: why - the columns are independent
        top = VGroup(bl, br, arc, ml, z0, z1, sd, arrows, za, td, arrows2)
        tt = top.copy().scale(0.66).move_to([0, 1.2, 0])
        ill_to = ill.copy().next_to(tt[0], DOWN, buff=0.02).align_to(tt[0], LEFT)
        self.at("s3")
        self.play(top.animate.scale(0.66).move_to([0, 1.2, 0]), ill.animate.move_to(ill_to),
                  c1.animate.move_to([-2.3, 2.75, 0]), c2.animate.move_to([2.3, 2.75, 0]), iff.animate.move_to([0, 2.75, 0]), run_time=0.6)
        o = np.array([-5.2, -1.6, 0])
        cols = VGroup(vec(o, o + np.array([1.3, 0.3, 0])), vec(o, o + np.array([0.4, 1.2, 0])), vec(o, o + np.array([-0.6, 0.9, 0])))
        cl = X(r"ME_1, \dots, ME_n", size=34, color=BLUE).next_to(o, DOWN, buff=0.2).shift(0.4 * RIGHT)
        self.at("16.24s")
        self.play(LaggedStart(*[GrowArrow(a) for a in cols], lag_ratio=0.2), FadeIn(cl), run_time=0.6)
        tag = card(T("independent?", size=24, color=GOLD), pad=0.1, color=GOLD, r=0.1).next_to(cols, UP, buff=0.15)
        self.at("17.20s")
        self.play(FadeIn(tag), run_time=0.4)
        rel = X(r"c_1", r"ME_1", r"+ \dots +", r"c_n", r"ME_n", r"= 0", size=40, color=INK).move_to([-0.9, -0.55, 0])
        rel[0].set_color(AMBER); rel[3].set_color(AMBER)
        self.at("18.96s")
        self.play(Write(rel), run_time=0.8)
        rel2 = X(r"M(", r"c_1E_1 + \dots + c_nE_n", r") = 0", size=40, color=INK).next_to(rel, DOWN, buff=0.35)
        self.at("20.32s")
        self.play(TransformFromCopy(rel, rel2), run_time=0.6)
        note2 = T("only 0 goes to 0, so every c is 0", size=24, color=INK).next_to(rel2, DOWN, buff=0.25)
        tag2 = card(T("independent", size=24, color=GOLD), pad=0.1, color=GOLD, r=0.1).move_to(tag)
        self.at("21.04s")
        self.play(rel2[1].animate.set_color(RED), FadeIn(note2), ReplacementTransform(tag, tag2), run_time=0.6)
        # the two-facts card from the recap
        head = T("two facts", size=24, color=SLATE, weight=BOLD)
        f1 = VGroup(mixed("any ", "$n + 1$", " vectors in ", r"$\mathbb{R}^n$", size=24, color=DIM),
                    T("are dependent", size=24, color=DIM)).arrange(DOWN, buff=0.08, aligned_edge=LEFT)
        f2 = VGroup(T("n independent vectors", size=24, color=INK),
                    T("reach every vector", size=24, color=INK)).arrange(DOWN, buff=0.08, aligned_edge=LEFT)
        lines = VGroup(head, f1, f2).arrange(DOWN, buff=0.15, aligned_edge=LEFT)
        facts = card(lines, pad=0.22, color=SLATE)
        facts.move_to([4.55, -1.3, 0])
        self.at("25.12s")
        self.play(FadeIn(facts, shift=0.4 * LEFT), run_time=0.5)
        self.play(f2.animate.set_color(GOLD), run_time=self.fit(0.4, "28.00s"))
        self.at("28.00s")
        self.play(Indicate(iff, color=GOLD, scale_factor=1.5), run_time=0.7)
        self.finish()
