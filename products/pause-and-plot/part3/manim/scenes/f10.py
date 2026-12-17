import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

q, p = [2, 1, 3], [1, 3, 2]
pq = [p[q[i] - 1] for i in range(3)]
assert pq == [3, 1, 2]
sgn = lambda s: (-1) ** sum(s[i] > s[j] for i in range(3) for j in range(i + 1, 3))
assert sgn(pq) == sgn(p) * sgn(q) == 1


class F10(Base):
    """S5.1 Q: signatures multiply. A wiring diagram that three tokens run through."""

    def construct(self):
        card = qcard("Signatures multiply")
        self.play(slide_in(card), run_time=0.6)
        Y = {1: 0.75, 2: 0.0, 3: -0.75}
        xa, xb, xc, xd = 0.9, 2.6, 3.4, 5.1

        def panel(perm, x0, x1, name):
            g = VGroup()
            for i in (1, 2, 3):
                a, b = np.array([x0, Y[i], 0]), np.array([x1, Y[perm[i - 1]], 0])
                w = CubicBezier(a, a + 0.8 * RIGHT, b + 0.8 * LEFT, b).set_stroke(SLATE, 3)
                g.add(w)
            stubs = VGroup(*[Dot([x, Y[i], 0], radius=0.05, color=SLATE) for i in (1, 2, 3) for x in (x0, x1)])
            lab = X(name, size=36, color=INK).move_to([(x0 + x1) / 2, 1.35, 0])
            return VGroup(g, stubs, lab)

        P1 = panel(q, xa, xb, "q = 213")
        P2 = panel(p, xc, xd, "p = 132")
        lanes = VGroup(*[N(str(i), size=24, color=DIM).move_to([xa - 0.75, Y[i], 0]) for i in (1, 2, 3)])
        fe = note("for example", size=24).move_to([(xa + xd) / 2, -1.45, 0])
        self.at("1.60s")
        self.play(FadeIn(P1), FadeIn(P2), FadeIn(lanes), FadeIn(fe), run_time=0.8)
        frame = SurroundingRectangle(VGroup(P1, P2), buff=0.25, corner_radius=0.12).set_stroke(LILAC, 2)
        fl = X("pq", size=36, color=LILAC).next_to(frame, UP, buff=0.08).align_to(frame, LEFT).shift(0.1 * RIGHT)
        rule = X(r"(pq)_i = p_{q_i}", size=34, color=DIM).next_to(frame, UP, buff=0.08).align_to(frame, RIGHT)
        self.at("4.56s")
        self.play(Create(frame), FadeIn(fl), FadeIn(rule), run_time=0.7)
        toks = VGroup(*[VGroup(Circle(radius=0.2).set_stroke(width=0).set_fill(AMBER, 1),
                               N(str(i), size=22, color=BG)).move_to([xa - 0.35, Y[i], 0]) for i in (1, 2, 3)])
        self.add(toks)
        self.remove(toks)
        self.play(FadeIn(toks), run_time=self.fit(0.4, "7.20s"))
        self.at("7.20s")
        self.play(*[MoveAlongPath(t, VMobject().set_points_as_corners([t.get_center(), [xa, Y[i + 1], 0]]).append_vectorized_mobject(P1[0][i].copy()))
                    for i, t in enumerate(toks)], run_time=0.8)
        mid = [Y[q[i]] for i in range(3)]
        self.at("8.24s")
        paths = []
        for i, t in enumerate(toks):
            w = P2[0][q[i] - 1].copy()
            path = VMobject().set_points_as_corners([t.get_center(), [xc, mid[i], 0]])
            path.append_vectorized_mobject(w)
            paths.append(MoveAlongPath(t, path))
        self.play(*paths, run_time=0.8)
        res = X("pq = 312", size=40, color=AMBER).move_to([xd + 0.05, -1.45, 0])
        self.play(FadeIn(res), run_time=0.4)
        # the claim
        x0 = -6.0
        conv = mixed(r"$pq$", " means first ", r"$q$", ", then ", r"$p$", size=28, color=PAPER)
        conv.move_to([x0 + conv.width / 2, 1.45, 0])
        self.add(conv)
        self.remove(conv)
        claim = X("s(pq) =", "s(p)", r"\,", "s(q)", size=50, color=INK)
        claim.move_to([x0 + 0.1 + claim.width / 2, 0.0, 0])
        show = T("Show:", size=28, color=SLATE).next_to(claim, UP, buff=0.3).align_to(claim, LEFT)
        self.at("9.60s")
        self.play(FadeIn(conv), FadeIn(show), Write(claim), run_time=0.9)
        self.at("11.04s")
        self.play(claim[1].animate.set_color(GOLD), claim[3].animate.set_color(GOLD), run_time=0.5)
        self.pause_beat("s1")
        self.finish()
