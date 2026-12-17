import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import f25

X0 = -6.3
SZ = 36


class F26(Base):
    """S14.2 W: write it as a sum. The tick crosses from the V slot to the U slot through the symmetry."""

    def construct(self):
        L = f25.layout()
        tk, q, m = L["tk"], L["q"], L["m"]
        self.add(tk, q, m)
        st = strip(mixed("Show that ", r"$b(U, V) = U\cdot V$", " on ", r"$\mathbb{R}^n$",
                         " is (a) bilinear, (b) symmetric", size=22, color=PAPER))
        self.play(to_strip(q, st), tk.glow(0), run_time=0.8)

        l1 = X(r"U\cdot V", "=", r"\sum_{k=1}^{n} u_kv_k", size=SZ, color=INK).move_to([X0, 1.65, 0], aligned_edge=LEFT)
        self.at("1.60s")
        self.play(Write(l1), run_time=0.8)

        # s1: the sum splits over an added vector
        a1 = X(r"U\cdot(V + W)", "=", r"\sum", r"u_k(v_k + w_k)", size=SZ, color=INK)
        a1.move_to([X0, 0.85, 0], aligned_edge=LEFT)
        a2 = X("=", r"\sum", "u_kv_k", "+", r"\sum", "u_kw_k", "=", r"U\cdot V + U\cdot W", size=SZ, color=INK)
        a2.move_to([0, 0.2, 0]).align_to(a1[1], LEFT)
        self.at("4.16s")
        self.play(Write(a1), run_time=0.6)
        self.play(TransformFromCopy(a1[2], a2[1]), TransformFromCopy(a1[2], a2[4]),
                  TransformFromCopy(a1[3], VGroup(a2[2], a2[3], a2[5])), FadeIn(a2[0]), run_time=0.7)
        ok1 = check(color=GREEN, s=0.28).next_to(a2, RIGHT, buff=0.25)
        self.at("5.60s")
        self.play(FadeIn(a2[6:]), Create(ok1), run_time=0.35)

        # s2: a scale factor comes out
        b1 = X(r"U\cdot(", "c", "V)", "=", r"\sum u_k(", "c", r"\,v_k)", size=SZ, color=INK)
        b1[1].set_color(AMBER); b1[5].set_color(AMBER)
        b1.move_to([X0, -0.5, 0], aligned_edge=LEFT)
        b2 = X("=", "c", r"\sum u_kv_k", "=", "c", r"\,U\cdot V", size=SZ, color=INK)
        b2[1].set_color(AMBER); b2[4].set_color(AMBER)
        b2.next_to(b1, RIGHT, buff=0.15)
        self.at("6.32s")
        self.play(Write(b1), run_time=0.7)
        self.at("7.12s")
        self.play(TransformFromCopy(b1[5], b2[1]), FadeIn(b2[0]), FadeIn(b2[2:4]), run_time=0.6)
        ok2 = check(color=GREEN, s=0.28).next_to(b2, RIGHT, buff=0.25)
        self.play(TransformFromCopy(b2[1], b2[4]), FadeIn(b2[5]), Create(ok2), run_time=0.5)
        tv = check(color=GREEN, s=0.26).move_to(m.boxes[1])
        nv = T("linear in V", size=20, color=GREEN).next_to(m.boxes[1], RIGHT, buff=0.15)
        self.at("9.76s")
        self.play(Create(tv), FadeIn(nv), run_time=0.6)

        # s3: numbers commute
        c1 = X("u_kv_k", "=", "v_ku_k", size=30, color=INK).move_to([X0, -1.07, 0], aligned_edge=LEFT)
        cn = note("numbers commute", size=22).next_to(c1, RIGHT, buff=0.35)
        self.at("10.96s")
        self.play(FadeIn(c1[:2]), FadeIn(cn), run_time=0.5)
        cp = c1[0].copy()
        self.add(cp)
        self.play(cp[0:2].animate(path_arc=-0.8 * PI).move_to(c1[2][2:4]),
                  cp[2:4].animate(path_arc=-0.8 * PI).move_to(c1[2][0:2]), run_time=0.8)
        self.remove(*cp.get_family())
        self.add(c1[2])
        d1 = X(r"\sum u_kv_k", "=", r"\sum v_ku_k", "=", r"V\cdot U", size=SZ, color=INK)
        d1.move_to([X0, -1.7, 0], aligned_edge=LEFT)
        self.at("14.84s")
        self.play(Write(d1), run_time=0.7)
        sym = X("b(U, V)", "=", "b(V, U)", size=24, color=INK).move_to(m.body.get_center() + 0.3 * RIGHT)
        oks = check(color=GREEN, s=0.22).next_to(sym, LEFT, buff=0.1)
        self.at("15.60s")
        self.play(FadeIn(sym), Create(oks), run_time=0.6)

        # s4: the tick crosses through the symmetry to the U slot
        tu = tv.copy()
        path = VMobject().set_points_smoothly([tv.get_center(), sym[1].get_center() + 0.05 * DOWN,
                                               m.boxes[0].get_center()])
        self.at("17.04s")
        self.add(tu)
        self.play(MoveAlongPath(tu, path), run_time=self.fit(1.1, "18.24s"))
        nu = T("linear in U", size=20, color=GREEN).next_to(m.boxes[0], RIGHT, buff=0.15)
        ans = T("bilinear and symmetric", size=24, color=INK).next_to(d1, RIGHT, buff=0.3)
        self.at("18.24s")
        self.play(FadeIn(nu), FadeIn(ans), Create(answer_box(ans)[0]), run_time=0.7)
        self.at("s5")
        self.play(rise(banner("The dot product is the standard symmetric bilinear function.")))
        self.finish()
