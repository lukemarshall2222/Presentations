import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import f12

# entry i of the combination is c_1 + ... + c_(i+1)
for i in range(4):
    assert [f12.VECS[j][i] for j in range(4)] == [1 if j <= i else 0 for j in range(4)]


class F13(Base):
    """S7.2 W: solve from the top. Each zero falls through every row below it."""

    def construct(self):
        L = f12.layout()
        tk, q = L["tk"], L["q"]
        rest = VGroup(L["cols"], L["names"], L["nb"])
        self.add(tk, q, rest)
        st = strip(mixed("Show that ", "$(1, 1, 1, 1),\\ (0, 1, 1, 1),\\ (0, 0, 1, 1),\\ (0, 0, 0, 1)$",
                         " are independent", size=22, color=PAPER))
        self.play(to_strip(q, st), FadeOut(rest), tk.glow(1), run_time=0.4)
        comb = X("c_1", "(1,1,1,1)", "+", "c_2", "(0,1,1,1)", "+", "c_3", "(0,0,1,1)", "+", "c_4", "(0,0,0,1)",
                 size=36, color=INK)
        for i in (0, 3, 6, 9):
            comb[i].set_color(AMBER)
        comb.move_to([-6.3, 1.75, 0], aligned_edge=LEFT)
        self.play(Write(comb), run_time=self.fit(1.2, "2.08s"))
        X0 = -5.6
        ys = [0.9, 0.25, -0.4, -1.05]
        rows = []   # rows[i] = list of [term, plus] pieces + the '= 0'
        for i in range(4):
            parts = []
            for j in range(i + 1):
                parts.append(f"c_{j+1}")
                if j < i:
                    parts.append("+")
            parts.append("= 0")
            m = X(*parts, size=42, color=INK)
            for k in range(0, 2 * i + 1, 2):
                m[k].set_color(AMBER)
            m.move_to([X0, ys[i], 0], aligned_edge=LEFT)
            m[-1].set_opacity(0)
            rows.append(m)
        self.at("2.08s")
        self.play(LaggedStart(*[FadeIn(VGroup(*r[:-1]), shift=0.15 * DOWN) for r in rows], lag_ratio=0.2), run_time=1.0)
        cells = VGroup(*[Cells([f"$c_{i+1}$"], size=24, color=AMBER, w=0.9, h=0.56, stroke=AMBER) for i in range(4)])
        for c, y in zip(cells, ys):
            c.move_to([1.6, y, 0])
        self.at("4.16s")
        self.play(*[r[-1].animate.set_opacity(1) for r in rows], FadeIn(cells), run_time=0.5)

        live = [list(range(i + 1)) for i in range(4)]
        pieces = [{j: (r[2 * j], r[2 * j + 1]) for j in range(i)} for i, r in enumerate(rows)]

        def purge():
            for r, t, p in self._gone:
                r.remove(t, p)   # which c's are still in each row

        def drop(j):
            """c_j cleared: its cell turns to a green 0; c_j falls out of every row below, rows close up."""
            anims = [cells[j].set_to(0, 0, color=GREEN)]
            waves = []
            self._gone = []
            for i in range(j + 1, 4):
                r = rows[i]
                term, plus = pieces[i][j]
                gone = VGroup(term, plus)
                stay = VGroup(*[m for m in r if m.get_center()[0] > plus.get_center()[0]])
                w = stay.get_left()[0] - term.get_left()[0]
                self._gone.append((r, term, plus))
                waves.append(AnimationGroup(FadeOut(gone, shift=2.2 * DOWN), stay.animate.shift(w * LEFT)))
                live[i].remove(j)
            if waves:
                anims.append(LaggedStart(*waves, lag_ratio=0.1))
            return anims

        def light(i):
            return Indicate(rows[i], color=AMBER, scale_factor=1.06)
        self.at("5.28s")
        self.play(light(0), run_time=0.8)
        self.at("8.96s")
        self.play(*drop(0), run_time=0.9)
        purge()
        for i, (k1, k2) in enumerate((("10.32s", "12.40s"), ("13.36s", "14.80s"), ("15.76s", "16.56s")), start=1):
            self.at(k1)
            self.play(light(i), run_time=self.fit(0.7, k2))
            self.at(k2)
            self.play(*drop(i), run_time=self.fit(0.8, "17.68s") if i == 3 else 0.8)
            purge()

        # s3: only the trivial combination
        z = X("(c_1, c_2, c_3, c_4)", "=", "(0, 0, 0, 0)", size=40, color=INK)
        z[2].set_color(GREEN)
        z.move_to([-6.0, -1.78, 0], aligned_edge=LEFT)
        self.at("17.68s")
        self.play(TransformFromCopy(VGroup(*[c[0][1] for c in cells]), z[2]), FadeIn(z[0:2]), run_time=0.8)
        tag = note("the trivial combination", size=22).next_to(z, RIGHT, buff=0.35)
        self.at("19.76s")
        self.play(FadeIn(tag), run_time=0.4)
        ans = T("independent", size=32, color=INK).move_to([4.6, 0.5, 0])
        self.at("21.40s")
        self.play(FadeIn(ans), Create(answer_box(ans)[0]), run_time=0.6)
        self.at("s4")
        self.play(rise(banner("The same staircase, read from the top: each equation fixes one more coefficient.")))
        self.finish()
