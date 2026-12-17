import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import f35
from f35 import W1, W2


def vec(a, b):
    return (-a - b, a, b, -a - b)


def dot(u, v):
    return sum(x * y for x, y in zip(u, v))


for ab in ((2, 1), (-1, 2), (1, 0), (0, 1)):
    assert dot(vec(*ab), W1) == 0 and dot(vec(*ab), W2) == 0
assert vec(2, 1) == (-3, 2, 1, -3) and vec(-1, 2) == (-1, -1, 2, -1)
assert vec(1, 0) == (-1, 1, 0, -1) and vec(0, 1) == (-1, 0, 1, -1)

X0 = -6.3
SZ = 34


def fmt(x):
    x = 0.0 if abs(x) < 0.05 else x
    return f"{x:.1f}"


class F36(Base):
    """S19.2 W: two free choices. Two amber dials (ValueTrackers) drive V and two dot-product readouts."""

    def construct(self):
        L = f35.layout()
        tk, q = L["tk"], L["q"]
        rest = VGroup(*[L[k] for k in ("w1", "w2", "l1", "l2", "v1", "v2", "lv1", "lv2", "br", "ind", "t1", "t2")])
        for i in range(4):
            L["w1"][i][1].become(N(str(W1[i]), size=26, color=PAPER).move_to(L["w1"][i][0]))
            L["w2"][i][1].become(N(str(W2[i]), size=26, color=PAPER).move_to(L["w2"][i][0]))
        self.add(tk, q, rest)
        st = strip(mixed("Find two independent vectors orthogonal to ", "$W_1 = (1,1,1,0)$", " and ",
                         "$W_2 = (0,1,1,1)$", size=22, color=PAPER))
        self.play(to_strip(q, st), FadeOut(rest), tk.glow(1), run_time=0.8)

        e1 = X(r"V\cdot W_1 = v_1 + v_2 + v_3 = 0", size=SZ, color=INK).move_to([X0, 1.9, 0], aligned_edge=LEFT)
        e2 = X(r"V\cdot W_2 = v_2 + v_3 + v_4 = 0", size=SZ, color=INK).move_to([X0, 1.3, 0], aligned_edge=LEFT)
        self.at("2.00s")
        self.play(Write(e1), run_time=0.26)
        self.at("2.28s")
        self.play(Write(e2), run_time=0.6)
        a1 = X(r"v_1 = -(v_2 + v_3)", size=SZ, color=INK).move_to([X0, 0.65, 0], aligned_edge=LEFT)
        a4 = X(r"v_4 = -(v_2 + v_3)", size=SZ, color=INK).move_to([X0 + 3.6, 0.65, 0], aligned_edge=LEFT)
        self.at("3.84s")
        self.play(Write(a1), run_time=0.6)
        self.at("4.96s")
        self.play(Write(a4), run_time=0.6)
        ve = X("V = (", "-v_2 - v_3", ",\\ ", "v_2", ",\\ ", "v_3", ",\\ ", "-v_2 - v_3", ")", size=SZ, color=INK)
        for i in (3, 5):
            ve[i].set_color(AMBER)
        ve.move_to([X0, 0.0, 0], aligned_edge=LEFT)
        self.at("7.20s")
        self.play(Write(ve), run_time=0.7)

        # the dials: two ValueTrackers, and everything rebuilt from them every frame
        t2, t3 = ValueTracker(0.0), ValueTracker(0.0)
        dial_c = [np.array([1.45, 1.45, 0]), np.array([3.05, 1.45, 0])]
        R = 0.42

        def ang(v):
            return PI / 2 - v * PI / 5

        def dial(i, tr, name):
            c = dial_c[i]
            rim = Circle(radius=R).set_stroke(AMBER, 3).set_fill(GRID, 1).move_to(c)
            ticks = VGroup(*[Line(c + 0.8 * R * np.array([math.cos(ang(v)), math.sin(ang(v)), 0]),
                                  c + R * np.array([math.cos(ang(v)), math.sin(ang(v)), 0])).set_stroke(DIM, 1.5)
                             for v in range(-2, 3)])
            lab = X(name, size=32, color=AMBER).next_to(rim, LEFT, buff=0.14)
            needle = always_redraw(lambda: Line(c, c + 0.82 * R * np.array([math.cos(ang(tr.get_value())),
                                                                              math.sin(ang(tr.get_value())), 0]))
                                   .set_stroke(AMBER, 4))
            val = always_redraw(lambda: N(fmt(tr.get_value()), size=22, color=AMBER).next_to(rim, DOWN, buff=0.1))
            return VGroup(rim, ticks, lab, needle, val)
        d2, d3 = dial(0, t2, "v_2"), dial(1, t3, "v_3")

        def vals():
            a, b = t2.get_value(), t3.get_value()
            return [-a - b, a, b, -a - b]

        def live_row():
            r = Cells([fmt(x) for x in vals()], size=22, color=PAPER, w=0.82, h=0.5, gap=0.08, stroke=TEAL)
            r.move_to([3.0, 0.05, 0])
            for k in (1, 2):
                r[k][1].set_color(AMBER)
            return r
        live = always_redraw(live_row)
        vlab = X("V =", size=SZ, color=TEAL).next_to(live_row(), LEFT, buff=0.15)

        def readout(w, name, y):
            def f():
                d = sum(x * c for x, c in zip(vals(), w))
                g = VGroup(X(name, size=30, color=TEAL), N(fmt(d), size=24, color=TEAL)).arrange(RIGHT, buff=0.15)
                return g.move_to([4.55, y, 0], aligned_edge=LEFT)
            return always_redraw(f)
        r1 = readout(W1, r"V\cdot W_1 =", 1.75)
        r2 = readout(W2, r"V\cdot W_2 =", 1.15)
        fe = note("for example", size=22).move_to([4.55, 0.65, 0], aligned_edge=LEFT)
        self.at("8.24s")
        self.play(FadeIn(VGroup(d2, d3, live, vlab, r1, r2)), run_time=0.3)
        self.play(t2.animate.set_value(2), t3.animate.set_value(1), FadeIn(fe), run_time=0.3)
        self.play(t2.animate.set_value(-1), t3.animate.set_value(2), run_time=self.fit(0.4, "9.52s"))

        # s2: settle on (1, 0), then (0, 1); copies drop into the answer slots
        slots = [Cells([""] * 4, size=24, w=0.72, h=0.52, gap=0.08, stroke=HAIR).move_to([X0, -1.05, 0], aligned_edge=LEFT),
                 Cells([""] * 4, size=24, w=0.72, h=0.52, gap=0.08, stroke=HAIR).move_to([X0 + 3.55, -1.05, 0], aligned_edge=LEFT)]
        self.add(*slots)

        def drop(k, v):
            c = Cells([str(x) for x in v], size=24, color=PAPER, w=0.72, h=0.52, gap=0.08, stroke=TEAL)
            c.move_to(live_row())
            self.play(c.animate.move_to(slots[k]), run_time=0.55)
            return c
        self.at("9.52s")
        self.play(t2.animate.set_value(1), t3.animate.set_value(0), run_time=0.6)
        self.at("10.32s")
        ans1 = drop(0, vec(1, 0))
        self.at("11.52s")
        self.play(t2.animate.set_value(0), t3.animate.set_value(1), run_time=0.5)
        self.at("12.08s")
        ans2 = drop(1, vec(0, 1))
        self.remove(*slots)

        # s3: read the answers
        o1 = SurroundingRectangle(ans1, buff=0.1, corner_radius=0.1).set_stroke(TEAL, 2)
        o2 = SurroundingRectangle(ans2, buff=0.1, corner_radius=0.1).set_stroke(TEAL, 2)
        self.at("14.64s")
        self.play(Create(o1), run_time=0.6)
        self.at("18.00s")
        self.play(Create(o2), run_time=0.6)
        both = VGroup(ans1, ans2)
        box = answer_box(both, buff=0.22)[0]
        self.play(FadeOut(VGroup(o1, o2)), Create(box), run_time=self.fit(0.7, "s4"))

        # s4: independent, and the dot products check out
        self.at("21.24s")
        self.play(*[a[k][1].animate.set_color(AMBER) for a in (ans1, ans2) for k in (1, 2)],
                  *[a[k][0].animate.set_stroke(AMBER) for a in (ans1, ans2) for k in (1, 2)], run_time=0.5)
        nm = note("neither is a multiple of the other", size=22).next_to(box, RIGHT, buff=0.3)
        self.at("22.40s")
        self.play(FadeIn(nm), run_time=0.5)
        chk = VGroup()
        for a in (ans1, ans2):
            row = VGroup()
            for name in (r"\cdot W_1 = 0", r"\cdot W_2 = 0"):
                row.add(VGroup(X(name, size=28, color=TEAL), check(color=TEAL, s=0.24)).arrange(RIGHT, buff=0.12))
            row.arrange(RIGHT, buff=0.22).next_to(a, DOWN, buff=0.34)
            chk.add(row)
        self.at("23.60s")
        self.play(LaggedStart(*[FadeIn(c, shift=0.1 * UP) for row in chk for c in row], lag_ratio=0.3),
                  run_time=self.fit(1.4, "25.00s", margin=-0.3))
        self.at("s5")
        self.play(rise(banner("Two equations in four unknowns leave two free choices, and each gives an independent answer.")))
        self.finish()
