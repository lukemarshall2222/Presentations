import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from scenes.f37 import tray
from scenes.f39 import P16

n = np.array([20, 10, -50])
for p in ((0, 0, 0), (0, 5, 1), (-1, 2, 0)):
    assert n @ np.array(p) == 0
assert 10 * 5 == 50 and -50 * 1 == -50 and 20 * -1 == -20 and 10 * 2 == 20


class F40(Base):
    """S20.2 W: check three, reason two. A balance beam that settles level at zero."""

    def construct(self):
        self.add(strip("Which are on the plane ", r"$20x_1 + 10x_2 - 50x_3 = 0$", "?"))
        tk = tk_geo().mini()
        self.add(tk)
        tr = tray(P16, h=0.5)
        tr.arrange(DOWN, buff=0.12).move_to([-6.4 + tr.width / 2, -0.4, 0])
        self.add(tr)
        eq = X(r"(20, 10, -50)\cdot X = 0", size=40, color=BLUE).move_to([-6.4, 1.6, 0], aligned_edge=LEFT)
        self.at("1.20s")
        self.play(Write(eq), tk.glow(TK_GEO["plane"]), run_time=0.8)
        # the beam
        pv = np.array([3.0, -0.75, 0])
        stand = Polygon(pv, pv + np.array([-0.45, -1.3, 0]), pv + np.array([0.45, -1.3, 0])).set_stroke(SLATE, 2).set_fill(SLATE, 0.3)
        L = 2.2
        bar = Line(pv + L * LEFT, pv + L * RIGHT).set_stroke(PAPER, 5)

        def pan(x):
            p = pv + x * RIGHT
            post = Line(p, p + 0.18 * UP).set_stroke(PAPER, 3)
            plate = Line(p + 0.18 * UP + 0.65 * LEFT, p + 0.18 * UP + 0.65 * RIGHT).set_stroke(PAPER, 5)
            return VGroup(post, plate)

        beam = VGroup(bar, pan(-L), pan(L))
        lt = T("+ terms", size=22, color=GOLD).next_to(pv + L * LEFT, DOWN, buff=0.15)
        rt_ = T("− terms", size=22, color=RED).next_to(pv + L * RIGHT, DOWN, buff=0.15)
        pr = note("presentation", size=22).next_to(stand, DOWN, buff=0.1)
        self.at("5.04s")
        self.play(FadeIn(stand), FadeIn(beam), FadeIn(lt), FadeIn(rt_), FadeIn(pr), run_time=0.6)
        th = 7 * DEGREES

        def ck(k):
            return check(s=0.26).next_to(tr[k], RIGHT, buff=0.12)

        def weight(tex, side, color):
            t = X(tex, size=28, color=color)
            bx = RoundedRectangle(corner_radius=0.08, width=t.width + 0.22, height=0.5).set_stroke(color, 2).set_fill(BG, 1)
            g = VGroup(bx, t.move_to(bx))
            return g.next_to(beam[1 if side < 0 else 2][1], UP, buff=0.02)

        cks = []
        self.at("7.28s")
        c = ck(0); cks.append(c)
        self.play(Indicate(beam, color=GREEN, scale_factor=1.0), Create(c), run_time=0.5)
        w1 = weight(r"10\cdot5", -1, GOLD)
        self.at("8.04s")
        self.play(FadeIn(w1, shift=0.3 * DOWN), run_time=0.12)
        beam.add(w1)
        self.play(Rotate(beam, th, about_point=pv), run_time=self.fit(0.22, "8.40s"))
        w2 = weight(r"-50\cdot1", 1, RED)
        self.at("8.40s")
        self.play(FadeIn(w2, shift=0.3 * DOWN), run_time=0.15)
        beam.add(w2)
        c = ck(1); cks.append(c)
        self.play(Rotate(beam, -th, about_point=pv), Create(c), run_time=0.4)
        self.play(FadeOut(w1), FadeOut(w2), run_time=self.fit(0.3, "9.60s"))
        beam.remove(w1, w2)
        w3 = weight(r"20\cdot(-1)", 1, RED)
        self.at("9.60s")
        self.play(FadeIn(w3, shift=0.3 * DOWN), run_time=0.15)
        beam.add(w3)
        self.play(Rotate(beam, -th, about_point=pv), run_time=self.fit(0.5, "10.40s"))
        w4 = weight(r"10\cdot2", -1, GOLD)
        self.at("10.40s")
        self.play(FadeIn(w4, shift=0.3 * DOWN), run_time=0.15)
        beam.add(w4)
        c = ck(2); cks.append(c)
        self.play(Rotate(beam, th, about_point=pv), Create(c), run_time=0.45)
        self.at("11.60s")
        self.play(*[Indicate(c, color=GREEN, scale_factor=1.3) for c in cks], run_time=0.6)
        # s2: linear
        nt = note("the left side is linear: as in problem 15", size=24).next_to(tr, DOWN, buff=0.2).align_to(tr, LEFT)
        self.at("13.84s")
        self.play(Create(ck(3)), Create(ck(4)), FadeIn(nt), run_time=0.5)
        af = T("all five", size=30, color=INK).next_to(eq, RIGHT, buff=0.7)
        self.at("19.36s")
        self.play(FadeIn(af), Create(answer(af)), run_time=0.5)
        bn = banner("A plane through the origin is closed under scaling and adding.")
        self.at("s4")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
