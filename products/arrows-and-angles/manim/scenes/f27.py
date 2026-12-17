import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

Q = np.array([[1, 1, 1, 1], [1, 1, -1, -1], [1, -1, 1, -1], [-1, 1, 1, -1]])
assert (Q @ Q.T == 4 * np.eye(4)).all()            # Appendix A 18
P23 = list(Q[1] * Q[2])
assert P23 == [1, -1, -1, 1] and sum(P23) == 0


def half(v):
    return "1/2" if v > 0 else "-1/2"


class F27(Base):
    """S8.1 Orthonormal sets: four nodes and six handshakes."""

    def construct(self):
        head = T("orthonormal:", size=26, color=INK).move_to([-5.2, 2.5, 0]).align_to([-6.3, 0, 0], LEFT)
        d1 = mixed(r"$V_i\cdot V_j = 0$", " for ", r"$i \ne j$", size=24, color=INK).next_to(head, RIGHT, buff=0.35)
        d2 = X(r"\|V_j\| = 1", size=38, color=INK).next_to(d1, DOWN, buff=0.22).align_to(d1, LEFT)
        d1[0].set_color(TEAL)
        d2.set_color(TEAL)
        self.at("1.28s")
        self.play(FadeIn(head), run_time=0.5)
        self.at("3.28s")
        self.play(FadeIn(d1, shift=0.1 * UP), run_time=0.5)
        self.at("5.52s")
        self.play(FadeIn(d2, shift=0.1 * UP), run_time=0.5)

        # s1: the unit vectors as a 4 x 4 block
        rows = VGroup(*[Cells([1 if i == j else 0 for j in range(4)], size=22, w=0.82, h=0.5) for i in range(4)])
        rows.arrange(DOWN, buff=0.1).move_to([-2.0, 0.0, 0])
        labs = VGroup(*[X(f"E_{i + 1}", color=BLUE, size=36).next_to(rows[i], LEFT, buff=0.25) for i in range(4)])
        self.at("7.04s")
        self.play(LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.15), FadeIn(labs), run_time=0.9)
        k0 = check().next_to(rows, UP, buff=0.18).align_to(rows, RIGHT)
        self.at("8.56s")
        self.play(Create(k0), run_time=0.4)
        # s2: the digits turn over into the Q rows
        qlabs = VGroup(*[X(f"Q_{i + 1}", color=BLUE, size=36).move_to(labs[i]) for i in range(4)])
        anims = []
        for i in range(4):
            for j in range(4):
                old = rows[i][1]
                anims.append(rows[i].set_to(j, int(Q[i][j]), drop=False))
        self.at("10.88s")
        self.play(LaggedStart(*anims, lag_ratio=0.03), ReplacementTransform(labs, qlabs), FadeOut(k0), run_time=1.0)
        hl = VGroup(*[SurroundingRectangle(rows[i], color=AMBER, buff=0.06, corner_radius=0.08, stroke_width=2.5) for i in (1, 2)])
        prow = VGroup(*[N(v, size=22, color=TEAL).move_to([rows[0][j].get_center()[0], -1.75, 0]) for j, v in enumerate(P23)])
        plab = X(r"Q_2\cdot Q_3", "=", size=34, color=INK).next_to(prow, LEFT, buff=0.3)
        plab[0].set_color(TEAL)
        plus = VGroup(*[X("+", size=30, color=DIM).move_to((prow[j].get_center() + prow[j + 1].get_center()) / 2) for j in range(3)])
        self.at("11.96s")
        self.play(Create(hl), FadeIn(plab), run_time=0.6)
        for j, key in enumerate(["14.00s", "14.24s", "15.12s", "16.00s"]):
            self.at(key)
            extra = [FadeIn(plus[j - 1])] if j else []
            self.play(FadeIn(prow[j], shift=0.12 * DOWN), *extra, run_time=0.22)
        sm = VGroup(X("=", size=34, color=DIM), N("0", size=24, color=TEAL)).arrange(RIGHT, buff=0.18).next_to(prow, RIGHT, buff=0.3)
        self.at("17.24s")
        self.play(FadeIn(sm), run_time=0.4)
        # four nodes and six handshakes
        c = np.array([4.9, -1.25, 0])
        s = 0.85
        pos = [c + s * np.array(v) for v in ([-1, 1, 0], [1, 1, 0], [1, -1, 0], [-1, -1, 0])]
        nodes = VGroup(*[Dot(p, radius=0.11, color=BLUE) for p in pos])
        nl = VGroup(*[X(f"Q_{i + 1}", color=BLUE, size=32).next_to(pos[i], [UL, UR, DR, DL][i], buff=0.06) for i in range(4)])
        pairs = [(0, 1), (1, 2), (2, 3), (3, 0), (0, 2), (1, 3)]
        links, zeros = VGroup(), VGroup()
        for a, b in pairs:
            L = Line(pos[a], pos[b], buff=0.12).set_stroke(SLATE, 2.5)
            links.add(L)
            f = 0.5 if (a, b) in [(0, 1), (1, 2), (2, 3), (3, 0)] else 0.27
            pz = pos[a] + f * (pos[b] - pos[a])
            z = N("0", size=20, color=TEAL)
            z.add_background_rectangle(color=BG, opacity=1, buff=0.04)
            zeros.add(z.move_to(pz))
        self.at("18.16s")
        self.play(FadeIn(nodes), FadeIn(nl), run_time=0.35)
        self.play(LaggedStart(*[AnimationGroup(Create(L), FadeIn(z)) for L, z in zip(links, zeros)], lag_ratio=0.3),
                  run_time=self.fit(1.15, "19.68s", margin=0.0))

        # s3: lengths 2, halve them
        norms = VGroup(*[X(rf"\|Q_{i + 1}\| = \sqrt4 = 2", color=TEAL, size=32).next_to(rows[i], RIGHT, buff=0.4) for i in range(4)])
        self.at("21.12s")
        self.play(FadeOut(hl), LaggedStart(*[FadeIn(n) for n in norms], lag_ratio=0.15), run_time=0.8)
        vlabs = VGroup(*[X(f"V_{i + 1}", "=", r"\tfrac12", f"Q_{i + 1}", size=36, color=BLUE).next_to(rows[i], LEFT, buff=0.25) for i in range(4)])
        for v in vlabs:
            v[1].set_color(DIM)
            v[2].set_color(AMBER)
        anims = [rows[i].set_to(j, half(Q[i][j]), drop=False) for i in range(4) for j in range(4)]
        self.at("22.24s")
        self.play(LaggedStart(*anims, lag_ratio=0.02), ReplacementTransform(qlabs, vlabs),
                  *[n.animate.set_opacity(0.4) for n in norms], run_time=1.0)
        k1 = check().next_to(rows, UP, buff=0.18).align_to(rows, RIGHT)
        self.at("24.00s")
        self.play(Create(k1), run_time=0.4)
        hl2 = SurroundingRectangle(VGroup(vlabs[0], rows[0], vlabs[1], rows[1]), color=TEAL, buff=0.08, corner_radius=0.1, stroke_width=2.5)
        self.at("25.20s")
        self.play(Create(hl2), run_time=0.6)
        pair = Pair4(size=24)
        badge = VGroup(pair.badge, pair.make_deg(), pair.make_mark())
        badge.move_to([norms[0].get_right()[0] + 1.15, (rows[0].get_center()[1] + rows[1].get_center()[1]) / 2, 0])
        self.at("26.80s")
        self.play(FadeIn(badge, scale=0.85), run_time=0.5)
        self.finish()
