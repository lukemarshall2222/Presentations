import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import f22
from f22 import G

COLX = [-4.95, -1.65, 1.65, 4.95]
GY = 0.42


def grid(f):
    g = G[f]
    rows = [[str(g.get((j, k), 0)).replace("-", "−") for k in range(1, 4)] for j in range(1, 4)]
    m = Matrix(rows, element_to_mobject=lambda s: N(s, size=26, color=INK), h_buff=0.82, v_buff=0.6,
               bracket_h_buff=0.18)
    m.get_brackets().set_color(SLATE)
    for (j, k), e in cells(m).items():
        v = g.get((j, k), 0)
        e.set_color(DIM if v == 0 else (AMBER if v == 10 else INK))
        if v == 0:
            e.set_opacity(0.55)
    return m


def cells(m):
    es = m.get_entries()
    return {(j, k): es[(j - 1) * 3 + (k - 1)] for j in range(1, 4) for k in range(1, 4)}


class F23(Base):
    """S12.2 W: the coefficient grid. Matrix entries trade places across the diagonal; ghosts are the reference."""

    def construct(self):
        L = f22.layout()
        tk, q = L["tk"], L["q"]
        rest = VGroup(L["tag"], L["test"])
        self.add(tk, q, rest, L["labs"], L["funcs"])
        st = strip(mixed("Which have ", "$b(U, V) = b(V, U)$", "?  ", "$U, V$", " in ", r"$\mathbb{R}^3$",
                         size=22, color=PAPER))
        heads = VGroup()
        for i, f in enumerate("abcd"):
            l = T(f"({f})", size=24, color=DIM).move_to([COLX[i], 2.08, 0])
            m = f22.func(f, size=30).move_to([COLX[i], 1.66, 0])
            heads.add(VGroup(l, m))
        self.play(to_strip(q, st), FadeOut(rest), tk.glow(5),
                  *[ReplacementTransform(L["labs"][i], heads[i][0]) for i in range(4)],
                  *[ReplacementTransform(L["funcs"][i], heads[i][1]) for i in range(4)], run_time=1.0)

        grids = {f: grid(f).move_to([COLX[i], GY, 0]) for i, f in enumerate("abcd")}
        self.at("2.24s")
        self.play(LaggedStart(*[FadeIn(grids[f], shift=0.15 * DOWN) for f in "abcd"], lag_ratio=0.2), run_time=1.0)

        # the coefficient of u_3 v_1 in (c): row 3, column 1
        gc = cells(grids["c"])
        ring10 = Circle(radius=0.3).set_stroke(AMBER, 3).move_to(gc[(3, 1)])
        self.at("4.08s")
        self.play(Create(ring10), Indicate(heads[2][1][1:], color=AMBER, scale_factor=1.15), run_time=0.8)

        def band(es, wide):
            r = SurroundingRectangle(VGroup(*es), buff=0.1, corner_radius=0.08)
            return r.set_stroke(width=0).set_fill(TEAL if wide else LILAC, 0.18)
        rowband = band([gc[(3, k)] for k in (1, 2, 3)], True)
        colband = band([gc[(j, 1)] for j in (1, 2, 3)], False)
        rl = T("row 3: u₃", size=22, color=TEAL).next_to(rowband, DOWN, buff=0.12)
        cl = T("column 1: v₁", size=22, color=LILAC).next_to(grids["c"], LEFT, buff=0.1).shift(0.0 * UP)
        cl.rotate(PI / 2).next_to(grids["c"], LEFT, buff=0.08)
        self.at("5.84s")
        self.play(FadeIn(rowband), FadeIn(rl), run_time=0.5)
        self.at("6.80s")
        self.play(FadeIn(colband), FadeIn(cl), run_time=0.5)
        self.at("8.00s")
        self.play(FadeOut(VGroup(rowband, colband, rl, cl, ring10)), run_time=0.5)

        # the diagonals and the ghosts
        diags = VGroup()
        for f in "abcd":
            c = cells(grids[f])
            a, b = c[(1, 1)].get_center(), c[(3, 3)].get_center()
            d = (b - a) / np.linalg.norm(b - a)
            diags.add(DashedLine(a - 0.32 * d, b + 0.32 * d, dash_length=0.08).set_stroke(LILAC, 2.5))
        self.at("9.36s")
        self.play(LaggedStart(*[Create(d) for d in diags], lag_ratio=0.15), run_time=0.8)
        ghosts = VGroup(*[grids[f].get_entries().copy().set_opacity(0.0) for f in "abcd"])
        for gh in ghosts:
            for e in gh:
                e.set_fill(SLATE, 0.0)
        self.add(ghosts)
        for g in grids.values():
            self.bring_to_front(g)
        self.at("10.56s")
        self.play(*[e.animate.set_fill(SLATE, 0.5) for gh in ghosts for e in gh], run_time=0.6)
        cap = T("symmetric: the grid is its own mirror image", size=24, color=LILAC).move_to([-6.3, -1.15, 0],
                                                                                             aligned_edge=LEFT)
        self.at("13.84s")
        self.play(FadeIn(cap, shift=0.1 * UP), run_time=0.5)

        live = {f: dict(cells(grids[f])) for f in "abcd"}
        PAIRS = [(1, 2), (1, 3), (2, 3)]

        ghost = {f: {(j, k): ghosts[i][(j - 1) * 3 + (k - 1)] for j in range(1, 4) for k in range(1, 4)}
                 for i, f in enumerate("abcd")}

        def mirror(f, rt):
            c = live[f]
            anims = [Swap(c[(j, k)], c[(k, j)], path_arc=PI * 0.75) for j, k in PAIRS]
            self.play(*anims, run_time=rt)
            for j, k in PAIRS:
                c[(j, k)], c[(k, j)] = c[(k, j)], c[(j, k)]

        def disagree(f, spots, rt=0.45, extra=()):
            # the ghost under each landed entry flashes red and goes; the entry turns red
            self.play(*[ghost[f][s].animate.set_fill(RED, 0.9).scale(1.5).set_opacity(0) for s in spots],
                      *[live[f][s].animate.set_color(RED) for s in spots], *extra, run_time=rt)
            for s in spots:
                self.remove(ghost[f][s])

        def mark(i, ok):
            m = (check(color=GREEN, s=0.26) if ok else cross(color=RED, s=0.22))
            m.next_to(heads[i][0], RIGHT, buff=0.2)
            return m

        # (a)
        ga = live["a"]
        self.at("16.40s")
        self.play(Indicate(ga[(1, 1)], color=AMBER, scale_factor=1.35), run_time=0.6)
        mirror("a", self.fit(0.9, "18.08s"))
        ma = mark(0, True)
        self.at("18.08s")
        self.play(Create(ma), run_time=0.4)

        # (b)
        gb = live["b"]
        self.at("19.84s")
        self.play(gb[(1, 2)].animate.set_color(INK).scale(1.3), run_time=0.35)
        self.play(gb[(1, 2)].animate.scale(1 / 1.3), run_time=0.3)
        self.at("20.72s")
        self.play(gb[(2, 1)].animate.scale(1.3), run_time=0.35)
        self.play(gb[(2, 1)].animate.scale(1 / 1.3), run_time=0.3)
        self.at("21.60s")
        mirror("b", 0.9)
        disagree("b", [(1, 2), (2, 1)])
        tagb = T("(b): the mirror is the negative: antisymmetric", size=22, color=RED).move_to([-6.3, -1.62, 0],
                                                                                               aligned_edge=LEFT)
        mb = mark(1, False)
        self.at("23.16s")
        self.play(FadeIn(tagb, shift=0.1 * UP), Create(mb), run_time=0.6)

        # (c)
        gcl = live["c"]
        self.at("26.40s")
        self.play(Indicate(gcl[(1, 3)], color=AMBER, scale_factor=1.4), run_time=0.55)
        self.at("26.96s")
        self.play(Indicate(gcl[(3, 1)], color=AMBER, scale_factor=1.3), run_time=0.5)
        mirror("c", self.fit(0.7, "27.68s", margin=0.0) if self.room("27.68s") > 0.3 else 0.3)
        mc = mark(2, False)
        disagree("c", [(1, 3), (3, 1)], extra=[Create(mc)])

        # (d)
        gd = live["d"]
        self.at("29.60s")
        self.play(Indicate(VGroup(gd[(1, 3)], gd[(3, 1)]), color=AMBER, scale_factor=1.4), run_time=0.6)
        self.at("30.24s")
        mirror("d", 0.8)
        self.play(gd[(1, 3)].animate.set_color(GREEN), gd[(3, 1)].animate.set_color(GREEN), run_time=0.3)
        self.at("31.44s")
        self.play(Indicate(gd[(2, 2)], color=AMBER, scale_factor=1.35), run_time=0.7)
        md = mark(3, True)
        self.at("32.32s")
        self.play(Create(md), run_time=0.4)

        # s4
        outs = VGroup(*[SurroundingRectangle(grids[f], buff=0.07, corner_radius=0.12).set_stroke(GREEN, 2.5)
                        for f in "ad"])
        ans = T("(a) and (d)", size=28, color=INK).move_to([1.6, -1.4, 0])
        self.at("s4")
        self.play(*[Create(o) for o in outs], FadeIn(ans), Create(answer_box(ans)[0]), run_time=0.8)
        self.at("s5")
        self.play(rise(banner("Symmetric means the coefficient of uⱼvₖ equals the coefficient of uₖvⱼ.")))
        self.finish()
