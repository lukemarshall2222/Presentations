import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F05(Base):
    """S2.2 A swap flips the sign: four pairing arcs, two of which snap."""

    def construct(self):
        card_ = RulesCard().mini()
        self.add(card_)
        top = X(r"\det(", "U", "+", "V", r",\;\;", "U", "+", "V", ")", size=60, color=INK)
        for i in (1, 3, 5, 7):
            top[i].set_color(BLUE)
        top.move_to([-2.2, 0.3, 0])
        self.at("1.68s")
        self.play(Write(top), run_time=0.8)
        s1b = SurroundingRectangle(VGroup(top[1], top[3]), color=AMBER, buff=0.08, corner_radius=0.06)
        s2b = SurroundingRectangle(VGroup(top[5], top[7]), color=AMBER, buff=0.08, corner_radius=0.06)
        self.at("4.96s")
        self.play(Create(s1b), Create(s2b), run_time=0.35)
        self.play(FadeOut(s1b), FadeOut(s2b), run_time=0.35)
        z0 = X("= 0", size=60, color=INK).next_to(top, RIGHT, buff=0.25)
        self.at("7.28s")
        self.play(FadeIn(z0), card_.light(1), run_time=0.7)

        # s1: four pairing arcs, first slot's letter to second slot's
        pairs = [(1, 5), (1, 7), (3, 5), (3, 7)]
        heights = [0.95, 1.45, 0.6, 1.1]
        arcs = []
        for (a, b), h in zip(pairs, heights):
            p0 = top[a].get_top() + 0.08 * UP
            p1 = top[b].get_top() + 0.08 * UP
            ang = -2 * math.atan(2 * h / np.linalg.norm(p1 - p0))
            arcs.append(ArcBetweenPoints(p0, p1, angle=ang).set_stroke(TEAL, 3))
        self.at("8.64s")
        self.play(LaggedStart(*[Create(a) for a in arcs], lag_ratio=0.3), card_.light(0), run_time=1.3)
        row = X(r"\det(U, U)", "+", r"\det(U, V)", "+", r"\det(V, U)", "+", r"\det(V, V)", "= 0", size=44, color=INK)
        row.move_to([-1.2, -1.3, 0])
        terms = [row[0], row[2], row[4], row[6]]
        self.at("10.72s")
        self.play(LaggedStart(*[FadeIn(t, target_position=a.point_from_proportion(0.5), scale=0.6) for t, a in zip(terms, arcs)],
                             lag_ratio=0.15), FadeIn(VGroup(row[1], row[3], row[5], row[7])), run_time=0.9)

        # s2: the self-pairings snap
        self.at("12.80s")
        self.play(arcs[0].animate.set_stroke(RED), arcs[3].animate.set_stroke(RED),
                  row[0].animate.set_color(RED), row[6].animate.set_color(RED), run_time=0.4)
        halves = []
        for a in (arcs[0], arcs[3]):
            h1, h2 = snap_arc(a)
            halves += [h1, h2]
        self.at("14.56s")
        self.remove(arcs[0], arcs[3])
        self.add(*halves)
        zs = [X("0", size=44, color=RED).move_to(row[0]), X("0", size=44, color=RED).move_to(row[6])]
        self.play(*[h.animate.rotate(-0.6 if k % 2 == 0 else 0.6).shift(0.7 * DOWN).set_stroke(opacity=0) for k, h in enumerate(halves)],
                  ReplacementTransform(row[0], zs[0]), ReplacementTransform(row[6], zs[1]), run_time=0.5)
        self.play(FadeOut(zs[0]), FadeOut(zs[1]), run_time=self.fit(0.35, "15.76s"))

        # s3: what's left; the second term hops over the = sign
        r2 = X(r"\det(U, V)", "+", r"\det(V, U)", "=", "0", size=48, color=INK).move_to([-1.2, -1.3, 0])
        self.at("15.76s")
        self.play(ReplacementTransform(row[2], r2[0]), ReplacementTransform(row[3], r2[1]), ReplacementTransform(row[4], r2[2]),
                  ReplacementTransform(row[7], VGroup(r2[3], r2[4])), FadeOut(row[1]), FadeOut(row[5]),
                  FadeOut(VGroup(arcs[1], arcs[2])), run_time=0.6)
        r3 = X(r"\det(U, V)", "=", r"-", r"\det(V, U)", size=48, color=INK).move_to([-1.2, -1.3, 0])
        r3[2].set_color(RED)
        self.at("18.72s")
        self.play(ReplacementTransform(r2[0], r3[0]), ReplacementTransform(r2[3], r3[1]), FadeOut(r2[1]), FadeOut(r2[4]),
                  ReplacementTransform(r2[2], r3[3], path_arc=-1.6), FadeIn(r3[2]), run_time=0.8)
        tag = card(T("a swap flips the sign", size=22, color=INK), pad=0.12, color=GOLD, r=0.1)
        tag.next_to(card_, DOWN, buff=0.15).align_to(card_, LEFT)
        self.at("21.44s")
        self.play(FadeIn(tag, shift=0.3 * DOWN), run_time=0.5)
        self.at("23.20s")
        self.play(Indicate(tag, color=GOLD, scale_factor=1.05), run_time=0.5)
        self.finish()
