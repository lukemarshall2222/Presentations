import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from scenes.f45 import IJ, TINT

I, J, K = np.eye(3, dtype=int)
assert (np.cross(I, J) == K).all() and (np.cross(J, K) == I).all() and (np.cross(K, I) == J).all()
assert (np.cross(J, I + K) == np.array([1, 0, -1])).all()
for a, b, c in ((1, 2, 3), (-2, 5, 7), (4, -1, 0)):
    assert (np.cross(np.array([2, 0, 3]), np.array([a, b, c])) == np.array([-3 * b, 3 * a - 2 * c, 2 * b])).all()


class F46(Base):
    """S23.2 W: distribute, then use the table. The i -> j -> k wheel, read by walking it."""

    def construct(self):
        self.add(strip("Use ", r"$i\times j = k,\ j\times k = i,\ k\times i = j$", " and two rules"))
        tk = tk_geo().mini()
        self.add(tk)
        C, R = np.array([5.15, 0.35, 0]), 0.85
        ang = {"i": PI / 2, "j": PI / 2 - TAU / 3, "k": PI / 2 + TAU / 3}
        pos = {n: C + R * np.array([np.cos(a), np.sin(a), 0]) for n, a in ang.items()}
        nodes = {n: VGroup(Circle(radius=0.28).set_stroke(TINT[n], 2.5).set_fill(BG, 1), X(n, size=36, color=TINT[n])).move_to(pos[n])
                 for n in "ijk"}
        for n in nodes.values():
            n[1].move_to(n[0])

        def arc(a, b):
            a0, a1 = ang[a], ang[b]
            d = (a1 - a0) % TAU
            if d > PI:
                d -= TAU
            return Arc(radius=R, start_angle=a0 + np.sign(d) * 0.36, angle=d - np.sign(d) * 0.72, arc_center=C)

        arrows = VGroup(*[arc(a, b).set_stroke(TEAL, 3).add_tip(tip_length=0.16) for a, b in (("i", "j"), ("j", "k"), ("k", "i"))])
        for a in arrows:
            a.get_tip().set_color(TEAL)
        self.at("1.12s")
        self.play(FadeIn(arrows), *[FadeIn(n) for n in nodes.values()], tk.glow(TK_GEO["cross"]), run_time=0.6)
        mk = Dot(pos["i"], radius=0.1, color=AMBER).set_z_index(5)
        plus = X("+", size=40, color=GREEN).move_to(C + 1.45 * RIGHT + 0.5 * UP)
        minus = X("-", size=40, color=RED).move_to(C + 1.45 * RIGHT - 0.2 * UP)
        plus.move_to(C + 0.0 * RIGHT); minus.move_to(C)

        def walk(a, b, rt=0.5):
            self.play(MoveAlongPath(mk, arc(a, b)), run_time=rt)

        self.at("2.40s")
        self.add(mk)
        walk("i", "j")
        self.play(FadeIn(plus), run_time=0.25)
        self.at("4.56s")
        self.play(FadeOut(plus), run_time=0.15)
        walk("j", "i")
        self.play(FadeIn(minus), run_time=0.25)
        x0 = -6.4
        S = 32
        # (a)
        ra = IJ(r"\text{(a)}\ \ ", "i", r"\times", "j", " =", size=S)
        ra.move_to([x0 + ra.width / 2, 1.9, 0])
        self.at("7.76s")
        self.play(FadeOut(minus), FadeIn(ra), mk.animate.move_to(pos["i"]), run_time=0.3)
        walk("i", "j")
        self.play(Indicate(nodes["k"], color=LILAC, scale_factor=1.3), run_time=self.fit(0.5, "9.36s"))
        ka = X("k", size=S, color=GREEN).next_to(ra, RIGHT, buff=0.15)
        self.at("9.36s")
        self.play(FadeIn(ka), Create(answer(ka, buff=0.08)), run_time=0.4)
        # (b)
        rb = IJ(r"\text{(b)}\ \ ", "j", r"\times(", "i", " + ", "k", ") = ", "j", r"\times", "i", " + ", "j", r"\times", "k", size=S)
        rb.move_to([x0 + rb.width / 2, 1.2, 0])
        self.at("11.16s")
        self.play(FadeIn(rb), run_time=0.5)
        self.at("12.32s")
        self.play(mk.animate.move_to(pos["j"]), run_time=0.2)
        walk("j", "i", 0.5)
        bk = X("= -k", size=S, color=INK).next_to(rb, RIGHT, buff=0.15)
        self.at("13.60s")
        self.play(FadeIn(bk), run_time=0.35)
        self.at("14.96s")
        self.play(mk.animate.move_to(pos["j"]), run_time=0.2)
        walk("j", "k", 0.5)
        bi = X("+\\, i", size=S, color=INK).next_to(bk, RIGHT, buff=0.12)
        self.at("16.24s")
        self.play(FadeIn(bi), run_time=0.35)
        b3 = X("(1, 0, -1)", size=S, color=GREEN).next_to(bi, RIGHT, buff=0.3)
        beq = X("=", size=S, color=INK).next_to(bi, RIGHT, buff=0.1)
        b3.next_to(beq, RIGHT, buff=0.12)
        self.at("17.44s")
        self.play(FadeIn(beq), FadeIn(b3), Create(answer(b3, buff=0.08)), run_time=0.5)
        # (c)
        rc = X(r"\text{(c)}\ \ V\times V = -V\times V \ \Rightarrow\ V\times V = 0", size=S, color=INK)
        rc.move_to([x0 + rc.width / 2, 0.5, 0])
        self.at("22.80s")
        self.play(FadeIn(rc), run_time=0.6)
        L1 = IJ(r"(2", "i", " + 3", "k", r")\times(a", "i", " + b", "j", " + c", "k", ") =", size=S)
        L1.move_to([x0 + L1.width / 2, -0.2, 0])
        L2 = IJ(r"2a(", "i", r"\times", "i", ")", "+ 2b(", "i", r"\times", "j", ") + 2c(", "i", r"\times", "k", ")", size=S)
        L3 = IJ(r"+\,3a(", "k", r"\times", "i", ") + 3b(", "k", r"\times", "j", ") +", "3c(", "k", r"\times", "k", ")", size=S)
        L2.next_to(L1, RIGHT, buff=0.15)
        L3.move_to([x0 + 0.6 + L3.width / 2, -0.85, 0])
        self.at("26.96s")
        self.play(FadeIn(L1), FadeIn(L2), FadeIn(L3), run_time=0.7)
        dead = [VGroup(*L2[0:5]), VGroup(*L3[9:14])]
        self.at("27.84s")
        self.play(*[d.animate.set_opacity(0.2) for d in dead], run_time=0.5)
        # s5: walk the four
        steps = [("i", "j", "2b\\,k", False), ("i", "k", "- 2c\\,j", True), ("k", "i", "+ 3a\\,j", False), ("k", "j", "- 3b\\,i", True)]
        res = VGroup()
        anchor = X("=", size=S, color=INK).move_to([x0 + 0.25, -1.55, 0])
        self.at("29.44s")
        self.play(FadeIn(anchor), run_time=0.15)
        prev = anchor
        for a, b, tex, against in steps:
            t = X(tex, size=S, color=INK).next_to(prev, RIGHT, buff=0.15)
            self.play(mk.animate.move_to(pos[a]), run_time=0.1)
            self.play(MoveAlongPath(mk, arc(a, b)), FadeIn(t), run_time=0.4)
            res.add(t)
            prev = t
        self.at("31.92s")
        self.play(res[1].animate.set_color(RED), res[3].animate.set_color(RED), run_time=0.4)
        eq2 = X("=", size=S, color=INK).next_to(prev, RIGHT, buff=0.2)
        fin = X("(", "-3b", ",\\ ", "3a - 2c", ",\\ ", "2b", ")", size=S, color=GREEN).next_to(eq2, RIGHT, buff=0.15)
        box = answer(fin, buff=0.1)
        self.at("32.80s")
        self.play(FadeIn(eq2), FadeIn(VGroup(fin[0], fin[2], fin[4], fin[6])), Create(box), run_time=0.5)
        for i, w in ((1, "33.68s"), (3, "35.12s"), (5, "37.20s")):
            self.at(w)
            self.play(FadeIn(fin[i], shift=0.15 * DOWN), run_time=0.35)
        chk = X(r"(2, 0, 3)\times(a, b, c) = (0\cdot c - 3b,\ 3a - 2c,\ 2b - 0\cdot a)", size=30, color=TEAL)
        chk.move_to([x0 + chk.width / 2, -2.2, 0])
        self.at("38.56s")
        self.play(FadeIn(chk), run_time=0.5)
        ck = check(s=0.28).next_to(chk, RIGHT, buff=0.2)
        self.at("40.20s")
        self.play(Create(ck), run_time=0.4)
        bn = banner("Three products and two rules give the whole multiplication table.")
        self.at("s7")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
