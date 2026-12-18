"""F13 · Applying a function again and again (S5.1). Device: a function box with a feedback loop (and, beside it, a
straight pipe with no loop)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

lg = math.log2


def iterate(f, i, n):
    for _ in range(i):
        n = f(n)
    return n


# the outline's numbers: doubling 5 three times gives 10, 20, 40 = 2^3 * 5; lg applied twice to 16 gives 4, 2;
# lg 16 squared is 4 * 4 = 16
DOUBLE = [iterate(lambda n: 2 * n, i, 5) for i in range(1, 4)]
assert DOUBLE == [10, 20, 40] and all(iterate(lambda n: 2 * n, i, 5) == 2 ** i * 5 for i in range(8))
LOGS = [iterate(lg, i, 16) for i in range(1, 3)]
assert LOGS == [4, 2] and lg(16) ** 2 == 16
LOGS = [int(v) for v in LOGS]

BC = np.array([-3.3, 0.35, 0])          # the loop box's centre
BW, BH = 1.8, 0.8
J = np.array([-1.95, 0.35, 0])          # where the output splits: round the loop, or on out
LOOP_Y, LOOP_X = -0.7, -4.7
IN = np.array([BC[0] - BW / 2, 0.35, 0])
OUT = np.array([-1.2, 0.35, 0])        # where a finished token rests
START = np.array([-6.2, 0.35, 0])


def poly(*pts):
    return VMobject().set_points_as_corners([np.array(p, dtype=float) for p in pts])


def token(s):
    c = Circle(radius=0.3).set_stroke(BLUE, 2.6).set_fill(interpolate_color(ManimColor(BG), ManimColor(BLUE), 0.3), 1)
    t = VGroup(c, N(s, size=24, color=INK).move_to(c))
    t.set_z_index(1)
    return t


def fbox(tex, color, center, w=BW, h=BH):
    b = RoundedRectangle(corner_radius=0.12, width=w, height=h).set_stroke(color, 2.8)
    b.set_fill(interpolate_color(ManimColor(BG), ManimColor(color), 0.2), 1).move_to(center)
    g = VGroup(b, X(tex, color=color, size=34).move_to(center))
    g.set_z_index(2)                    # tokens pass behind the box
    return g


class F13(Base):
    def laps(self, tok, values, keys, tallies, exit_rt=0.6):
        """One motion: the token (hidden in the box) comes out as values[0] on keys[0], goes round the loop and back in,
        comes out as values[1] on keys[1], ... and leaves to OUT after the last. Each emergence adds a tally."""
        ts = [self.key_time(k) for k in keys]
        t0 = self.now
        assert abs(ts[0] - t0) < 0.35
        segs = []                        # (t_start, t_end, path, value, tally index)
        lap = poly(BC, J, [J[0], LOOP_Y, 0], [LOOP_X, LOOP_Y, 0], [LOOP_X, 0.35, 0], BC)
        for i, v in enumerate(values):
            if i < len(values) - 1:
                segs.append((ts[i], ts[i + 1] - 0.04, lap, v, i))
            else:
                segs.append((ts[i], ts[i] + exit_rt, poly(BC, OUT), v, i))
        T = segs[-1][1] - t0
        state = {"v": None}

        def upd(m, a):
            t = t0 + a * T
            for s0, s1, path, v, k in segs:
                if t <= s1 + 1e-9 or (s0, s1) == segs[-1][:2]:
                    u = min(1.0, max(0.0, (t - s0) / (s1 - s0)))
                    m.move_to(path.point_from_proportion(smooth(u)))
                    if state["v"] != v and t >= s0:
                        m[1].become(N(str(v), size=24, color=INK).move_to(m[0]))
                        m[1].set_z_index(1)
                        state["v"] = v
                        tallies[k].set_opacity(1)
                    m[1].move_to(m[0])
                    break
        # the tallies change during the motion, so they must be animated too (Cairo caches still mobjects)
        return AnimationGroup(UpdateFromAlphaFunc(tok, upd, rate_func=linear),
                              UpdateFromAlphaFunc(tallies, lambda m, a: None), run_time=T)

    def construct(self):
        # ---- f applied i times: the notation and its definition
        big = X("f^{(i)}(n)", size=60).move_to([-6.3, 2.45, 0], aligned_edge=LEFT)
        big_i = big[0][1:4]                 # the bracketed (i)
        dfn = X(r"f^{(0)}(n) = n,\quad f^{(i)}(n) = f\big(f^{(i-1)}(n)\big)", size=36)
        dfn.next_to(big, RIGHT, buff=0.7)
        self.at("w:write")
        self.play(Write(big), run_time=self.fit(1.2, "w:i times"))
        self.at("w:i times")
        self.play(Write(dfn), run_time=1.0)

        # ---- s1 · the box doubles; 5 goes in, comes round as 10 and 20, leaves as 40
        lane = Arrow(START + 0.2 * LEFT, IN, buff=0, color=SLATE, stroke_width=3, max_tip_length_to_length_ratio=0.06)
        loop = poly(BC + BW / 2 * RIGHT, J, [J[0], LOOP_Y, 0], [LOOP_X, LOOP_Y, 0], [LOOP_X, 0.35, 0], IN)
        loop.set_stroke(LILAC, 3.5)
        out = Arrow(J, OUT + 0.62 * RIGHT, buff=0, color=SLATE, stroke_width=3, max_tip_length_to_length_ratio=0.2)
        box = fbox("f(n) = 2n", LILAC, BC)
        tallies = VGroup(*[Line([0, 0, 0], [0, 0.3, 0]).set_stroke(LILAC, 4).move_to([BC[0] - 0.22 + 0.22 * i, LOOP_Y - 0.36, 0])
                           for i in range(3)])
        tallies.set_opacity(0)
        self.at("w:doubles")
        self.play(FadeIn(box), Create(lane), Create(loop), Create(out), run_time=0.8)
        self.add(tallies)

        t5 = token("5").move_to(START)
        self.at("w:five")
        self.play(FadeIn(t5, scale=0.6), run_time=0.25)
        self.play(t5.animate.move_to(BC), run_time=self.fit(0.5, "w:ten"))
        self.at("w:ten")
        self.play(self.laps(t5, DOUBLE, ["w:ten", "w:twenty", "w:forty"], tallies))
        gen = X(r"f^{(i)}(n) = 2^i n", size=40).move_to([-6.3, -1.75, 0], aligned_edge=LEFT)
        f35 = X(r"f^{(3)}(5) = 40", color=AMBER, size=40).move_to([-6.3, -2.55, 0], aligned_edge=LEFT)
        self.at("w:two to the i")
        self.play(Write(gen), Write(f35), run_time=0.9)

        # ---- s2 · the box becomes lg: 16 comes round as 4, leaves as 2
        self.at("s2")
        self.play(FadeOut(t5), FadeOut(gen), FadeOut(f35), tallies.animate.set_opacity(0), run_time=0.5)
        lgbox = fbox(r"\lg", LILAC, BC)
        self.at("w:logs")
        self.play(ReplacementTransform(box, lgbox), run_time=0.5)
        t16 = token("16").move_to(START)
        self.at("w:sixteen")
        self.play(FadeIn(t16, scale=0.6), run_time=0.25)
        self.play(t16.animate.move_to(BC), run_time=self.fit(0.6, "w:four"))
        lres = X(r"\lg^{(2)} 16 = 2", color=AMBER, size=44).move_to([-6.3, -1.95, 0], aligned_edge=LEFT)
        self.at("w:four")
        self.play(self.laps(t16, LOGS, ["w:four", "w:two"], tallies))
        self.play(FadeIn(lres, shift=0.1 * UP), run_time=self.fit(0.5, "w:log of"))

        # ---- s3 · beside it, a straight pipe: lg then a square, no loop; 16 -> 4 -> 16
        P1, P2 = np.array([1.75, 0.35, 0]), np.array([3.85, 0.35, 0])
        pin = Arrow([0.45, 0.35, 0], P1 + 0.55 * LEFT, buff=0, color=SLATE, stroke_width=3,
                    max_tip_length_to_length_ratio=0.15)
        pmid = Arrow(P1 + 0.55 * RIGHT, P2 + 0.55 * LEFT, buff=0, color=SLATE, stroke_width=3,
                     max_tip_length_to_length_ratio=0.15)
        pout = Arrow(P2 + 0.55 * RIGHT, [6.3, 0.35, 0], buff=0, color=SLATE, stroke_width=3,
                     max_tip_length_to_length_ratio=0.12)
        b1, b2 = fbox(r"\lg", LILAC, P1, w=1.1), fbox(r"(\cdot)^2", TEAL, P2, w=1.1)
        self.at("w:log of")
        self.play(FadeIn(b1), FadeIn(b2), Create(pin), Create(pmid), Create(pout), FadeOut(t16),
                  run_time=self.fit(0.6, "w:sixteen"))
        p16 = token("16").move_to([0.45, 0.35, 0])
        self.at("w:sixteen")
        self.play(FadeIn(p16, scale=0.6), run_time=0.2)
        self.play(p16.animate.move_to(P1), run_time=self.fit(0.5, "w:squared"))

        def hop(tok, a, b, val):
            st = {"done": False}

            def upd(m, u):
                m.move_to(a + (b - a) * smooth(u))
                if not st["done"]:
                    m[1].become(N(val, size=24, color=INK).move_to(m[0]))
                    m[1].set_z_index(1)
                    st["done"] = True
                m[1].move_to(m[0])
            return UpdateFromAlphaFunc(tok, upd)

        self.at("w:squared")
        self.play(hop(p16, P1, P2, "4"), run_time=0.7)
        self.at("w:four times")
        self.play(hop(p16, P2, np.array([5.6, 0.35, 0]), "16"), run_time=0.6)
        sres = X(r"\lg^2 16 = 4 \cdot 4 = 16", color=AMBER, size=44).move_to([0.6, -1.95, 0],
                                                                                      aligned_edge=LEFT)
        self.at("w:sixteen")
        self.play(Write(sres), run_time=0.8)

        # ---- a bracketed i means applied (lilac); a plain power means raised to (teal)
        l_i, s_2 = lres[0][2:5], sres[0][2]        # lg^{(2)}: the bracketed 2; lg^2: the plain 2
        self.at("w:means applied")
        self.play(big_i.animate.set_color(LILAC).scale(1.3), l_i.animate.set_color(LILAC).scale(1.3), run_time=0.4)
        self.play(big_i.animate.scale(1 / 1.3), l_i.animate.scale(1 / 1.3), run_time=0.4)
        self.at("w:raised to")
        self.play(s_2.animate.set_color(TEAL).scale(1.4), run_time=0.4)
        self.play(s_2.animate.scale(1 / 1.4), run_time=self.fit(0.4, self.tm["duration"] + 0.25))
        self.finish()
