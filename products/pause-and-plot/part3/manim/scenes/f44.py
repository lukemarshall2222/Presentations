import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from scenes.f43 import G, col_box

rng = np.random.default_rng(44)
for _ in range(30):
    V, W = rng.integers(-6, 7, (2, 3))
    a, b, c = V[1] * W[2] - V[2] * W[1], V[2] * W[0] - V[0] * W[2], V[0] * W[1] - V[1] * W[0]
    for k, e in enumerate(np.eye(3, dtype=int)):
        assert round(np.linalg.det(np.array([e, V, W]).T)) == (a, b, c)[k]
    assert (np.array([a, b, c]) == np.cross(V, W)).all()


class F44(Base):
    """S22.2 W: expand along U. Cover-up minors lifting out of the grid."""

    def construct(self):
        self.add(strip("Find ", "$a, b, c$", " with ", r"$\det[U\ V\ W] = au_1 + bu_2 + cu_3$"))
        tk = tk_geo().mini()
        self.add(tk)
        m = mat(G, size=34, color=INK).move_to([-4.9, 0.95, 0])
        E = m.get_entries()
        self.at("0.72s")
        self.play(FadeIn(m), run_time=0.5)
        ub = col_box(m, 0, AMBER, 0.25)
        self.at("2.16s")
        self.play(FadeIn(ub), *[E[3 * i].animate.set_color(AMBER) for i in range(3)], tk.glow(TK_GEO["expand"]), run_time=0.4)
        S = 34
        eq = X(r"\det[U\ V\ W] =", "u_1", "(", "v_2w_3 - v_3w_2", ")", "-", "u_2", "(", "v_1w_3 - v_3w_1", ")", "+", "u_3", "(",
               "v_1w_2 - v_2w_1", ")", size=S, color=INK)
        for i in (1, 6, 11):
            eq[i].set_color(AMBER)
        eq.move_to([-6.4 + eq.width / 2, -0.4, 0])
        inner = [eq[3], eq[8], eq[13]]
        shell = VGroup(*[eq[i] for i in range(len(eq)) if i not in (3, 8, 13)])
        self.at("2.64s")
        self.play(Write(shell), run_time=0.9)
        rows_left = {0: (1, 2), 1: (0, 2), 2: (0, 1)}
        for k, w in enumerate(("6.40s", "7.76s", "9.60s")):
            self.at(w)
            dim = [3 * k + j for j in range(3)] + [3 * i for i in range(3) if i != k]
            minor = VGroup(*[E[3 * i + j] for i in rows_left[k] for j in (1, 2)])
            self.play(*[E[d].animate.set_opacity(0.25) for d in dim], minor.animate.set_color(LILAC), run_time=0.3)
            self.play(TransformFromCopy(minor, inner[k]), run_time=0.6)
            self.play(*[E[d].animate.set_opacity(1) for d in dim], minor.animate.set_color(INK), run_time=0.25)
        self.at("13.04s")
        self.play(eq[5].animate.set_color(RED).scale(1.3), run_time=0.3)
        self.play(eq[5].animate.scale(1 / 1.3), run_time=0.2)
        e2 = mixed(r"$= U\cdot(V\times W)$", "  for every U", size=28, color=INK)
        e2.next_to(eq, DOWN, buff=0.3).align_to(eq[1], LEFT)
        self.at("14.64s")
        self.play(FadeIn(e2), run_time=0.5)
        # U = E1, E2, E3
        units = [("1", "0", "0"), ("0", "1", "0"), ("0", "0", "1")]
        cur = [E[0], E[3], E[6]]
        terms = [VGroup(eq[1], eq[2], eq[3], eq[4]), VGroup(eq[5], eq[6], eq[7], eq[8], eq[9]), VGroup(eq[10], eq[11], eq[12], eq[13], eq[14])]
        ro = None
        for k, w in enumerate(("19.04s", "20.08s", "21.04s")):
            self.at(w)
            new = [X(units[k][i], size=34, color=AMBER).move_to(E[3 * i]) for i in range(3)]
            r = X(f"U = E_{k + 1}:", r"\ \det = ", f"(V\\times W)_{k + 1}", size=32, color=INK)
            r[0].set_color(AMBER)
            r.move_to([-2.4 + r.width / 2, 1.0, 0])
            anims = [Transform(cur[i], new[i]) for i in range(3)]
            anims += [terms[j].animate.set_opacity(1.0 if j == k else 0.3) for j in range(3)]
            anims.append(FadeIn(r) if ro is None else Transform(ro, r))
            self.play(*anims, run_time=0.4)
            if ro is None:
                ro = r
        ans = X(r"V\times W = (v_2w_3 - v_3w_2,\ v_3w_1 - v_1w_3,\ v_1w_2 - v_2w_1)", size=36, color=INK)
        ans.move_to([-6.25 + ans.width / 2, -1.95, 0])
        self.at("24.40s")
        self.play(*[t.animate.set_opacity(1) for t in terms], FadeIn(ans), Create(answer(ans)), run_time=0.6)
        bn = banner("The cross product is the vector you dot with U to get ", r"$\det[U\ V\ W]$", ".")
        self.at("s5")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
