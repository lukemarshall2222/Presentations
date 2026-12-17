import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import f08


class F09(Base):
    """S5.2 W: one entry at a time. One column lifted out, settled as arithmetic, dealt back into every column."""

    def construct(self):
        L = f08.layout()
        tk, q = L["tk"], L["q"]
        self.add(tk, q, L["plus"], L["times"])
        st = strip(X(r"\text{In } \mathbb{R}^n:\ \ V + W = W + V,\ \ (V + U) + W = V + (U + W),\ \ c(U + V) = cU + cV,"
                     r"\ \ (c + d)U = cU + dU", size=28, color=PAPER))
        idx = ["1", "2", None, "k", None, "n"]
        rows = VGroup()
        names = VGroup()
        for nm in "UVW":
            vals = [f"${nm.lower()}_{i}$" if i else r"$\cdots$" for i in idx]
            c = Cells(vals, size=22, color=BLUE, w=0.72, h=0.54, gap=0.08, stroke=BLUE)
            rows.add(c)
        rows.arrange(DOWN, buff=0.16).move_to([-3.65, 1.0, 0])
        for nm, c in zip("UVW", rows):
            names.add(named(nm, c, size=38))
        self.play(to_strip(q, st), FadeOut(L["plus"]), FadeOut(L["times"]), tk.glow(0), run_time=0.9)
        self.play(LaggedStart(*[FadeIn(VGroup(n, c), shift=0.15 * UP) for n, c in zip(names, rows)], lag_ratio=0.2),
                  run_time=self.fit(1.0, "2.32s"))
        # the k-th column lifts out
        K = 3
        col = VGroup(*[r[K] for r in rows])
        gaps = VGroup(*[DashedVMobject(r[K][0].copy().set_fill(opacity=0).set_stroke(SLATE, 1.5), num_dashes=16) for r in rows])
        self.at("2.32s")
        self.add(gaps)
        self.play(col.animate.shift(2.75 * DOWN), run_time=0.9)
        kl = mixed("the ", "$k$", "-th entry", size=22, color=DIM).next_to(col, LEFT, buff=0.3)
        self.play(FadeIn(kl), run_time=0.3)

        # s1, s2: plain arithmetic beside it
        x0 = -0.75
        E = [X(r"v_k + w_k = w_k + v_k", size=38, color=INK),
             X(r"(v_k + u_k) + w_k = v_k + (u_k + w_k)", size=38, color=INK),
             X("c", r"(u_k + v_k) =", "c", r"u_k +", "c", r"v_k", size=38, color=INK),
             X("(", "c", "+", "d", r")u_k =", "c", r"u_k +", "d", r"u_k", size=38, color=INK)]
        for i in (0, 2, 4):
            E[2][i].set_color(AMBER)
        for i in (1, 3, 5, 7):
            E[3][i].set_color(AMBER)
        labs = [T(f"({c})", size=24, color=DIM) for c in "abcd"]
        ys = [1.65, 1.05, 0.05, -0.55]
        for e, l, y in zip(E, labs, ys):
            l.move_to([x0, y, 0], aligned_edge=LEFT)
            e.next_to(l, RIGHT, buff=0.25)
        for key, i in (("4.80s", 0), ("5.20s", 1)):
            self.at(key)
            self.play(FadeIn(labs[i]), Write(E[i]), run_time=0.4 if i == 0 else 0.9)
        n1 = VGroup(note("ordinary numbers", size=22), check(s=0.26)).arrange(RIGHT, buff=0.15)
        n1.next_to(E[1], DOWN, buff=0.12).align_to(E[1], LEFT)
        self.at("7.04s")
        self.play(FadeIn(n1), run_time=0.4)
        self.at("8.16s")
        self.play(FadeIn(labs[2]), Write(E[2]), run_time=0.4)
        self.at("8.56s")
        self.play(FadeIn(labs[3]), Write(E[3]), run_time=0.7)
        n2 = n1.copy().next_to(E[3], DOWN, buff=0.12).align_to(E[3], LEFT)
        self.at("9.84s")
        self.play(FadeIn(n2), run_time=0.4)

        # s3: dealt back into every column
        ok_col = check(s=0.24).next_to(col, UP, buff=0.08)
        self.add(ok_col)
        self.at("12.96s")
        self.play(VGroup(col, ok_col).animate.shift(2.75 * UP).shift(0 * UP), FadeOut(kl), run_time=0.6)
        self.remove(gaps)
        ok_col.next_to(rows[0][K], UP, buff=0.08)
        others = [j for j in range(6) if j != K]
        copies = []
        for j in others:
            tgt = VGroup(*[r[j] for r in rows])
            ck = check(s=0.24).next_to(rows[0][j], UP, buff=0.08)
            copies.append(TransformFromCopy(ok_col, ck))
            copies.append(Indicate(tgt, color=GREEN, scale_factor=1.04))
        self.play(LaggedStart(*copies, lag_ratio=0.12), run_time=self.fit(1.5, "14.84s"))
        brk = VGroup(*[r.brackets(color=SLATE) for r in rows])
        ab = T("(a)–(d) hold in ℝⁿ", size=30, color=INK).move_to([-3.4, -1.3, 0])
        box = answer_box(ab)
        self.at("14.84s")
        self.play(FadeIn(brk), FadeIn(ab), Create(box[0]), run_time=0.8)
        self.at("s4")
        self.play(rise(banner("Vector rules are number rules, applied in every entry.")))
        self.finish()
