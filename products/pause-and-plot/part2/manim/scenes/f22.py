import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

# coefficient grids: G[f][(j, k)] = coefficient of u_j v_k
G = {
    "a": {(1, 1): 10},
    "b": {(1, 2): 1, (2, 1): -1},
    "c": {(1, 3): 1, (2, 2): 1, (3, 1): 10},
    "d": {(1, 3): 1, (2, 2): 10, (3, 1): 1},
}
SYM = {f: all(g.get((j, k), 0) == g.get((k, j), 0) for j in range(1, 4) for k in range(1, 4)) for f, g in G.items()}
ANTI = {f: all(g.get((j, k), 0) == -g.get((k, j), 0) for j in range(1, 4) for k in range(1, 4)) for f, g in G.items()}
assert SYM == {"a": True, "b": False, "c": False, "d": True}
assert ANTI == {"a": False, "b": True, "c": False, "d": False}

# the four functions, with every written coefficient its own part (amber)
FUNCS = {
    "a": (["10", "u_1v_1"], [0]),
    "b": (["u_1v_2 - u_2v_1"], []),
    "c": (["u_1v_3 + u_2v_2 +", "10", "u_3v_1"], [1]),
    "d": (["u_1v_3 +", "10", "u_2v_2 + u_3v_1"], [1]),
}


def func(f, size=38):
    parts, amb = FUNCS[f]
    m = X(*parts, size=size, color=INK)
    for i in amb:
        m[i].set_color(AMBER)
    return m


def layout():
    tk = toolkit2().dock()
    q = QCard(mixed("Which have ", "$b(U, V) = b(V, U)$", "?", size=26, color=INK))
    tag = mixed("$U, V$", " in ", r"$\mathbb{R}^3$", size=24, color=DIM)
    tag.move_to([-6.3, 1.45, 0], aligned_edge=LEFT)
    labs, funcs = VGroup(), VGroup()
    for i, f in enumerate("abcd"):
        l = T(f"({f})", size=24, color=DIM).move_to([-6.3, 0.75 - 0.68 * i, 0], aligned_edge=LEFT)
        m = func(f).next_to(l, RIGHT, buff=0.25)
        labs.add(l)
        funcs.add(m)
    test = X(r"b(U, V) = b(V, U)\ ?", size=38, color=LILAC).move_to([-6.3, -2.05, 0], aligned_edge=LEFT)
    return dict(tk=tk, q=q, tag=tag, labs=labs, funcs=funcs, test=test)


class F22(Base):
    """S12.1 Q: which are symmetric? Four bilinear functions of U, V in R^3."""

    def construct(self):
        L = layout()
        tk, q = L["tk"], L["q"]
        self.add(tk)
        self.play(FadeIn(q.box, shift=1.2 * RIGHT), Write(q.body), run_time=1.0)
        self.at("2.00s")
        self.play(LaggedStart(*[FadeIn(VGroup(l, f), shift=0.1 * DOWN) for l, f in zip(L["labs"], L["funcs"])],
                              lag_ratio=0.25), run_time=1.2)
        self.at("5.12s")
        self.play(FadeIn(L["tag"], shift=0.1 * DOWN), run_time=0.4)
        self.at("7.44s")
        self.play(Write(L["test"]), run_time=0.7)
        r = self.ring()
        self.at("s1")
        self.play(FadeIn(r), run_time=0.4)
        self.countdown()
        self.finish()
