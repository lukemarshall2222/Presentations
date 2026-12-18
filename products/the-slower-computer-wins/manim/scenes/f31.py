"""F31 · Your turn: when does insertion sort win? (S7.5). Device: a balance beam weighed at n = 43 and 44."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

PIVOT = np.array([0.0, 0.55, 0])
HALF = 2.7            # half the beam's length
DROP = 0.95           # string length from beam end to pan rim
TILT = 7 * DEGREES


class F31(Base):
    def construct(self):
        # the two running times, side by side at the top
        lhs = X(r"8n^2", color=BLUE, size=54).move_to([-3.0, 2.25, 0])
        rhs = X(r"64\, n \lg n", color=AMBER, size=54).move_to([3.0, 2.25, 0])
        self.at("w:eight")
        self.play(Write(lhs), run_time=0.7)
        self.at("w:sixty-four")
        self.play(Write(rhs), run_time=0.9)

        # the question card, bottom-left
        self.at("w:win")
        q = mixed("For which n is ", r"$8n^2 < 64\, n \lg n$", "?", size=30, color=INK)
        qc = card(q, pad=0.24, color=SLATE)
        qc.move_to([-SAFE_X + qc.width / 2 + 0.1, -2.55, 0])
        self.play(FadeIn(qc, shift=0.2 * UP), run_time=self.fit(0.6, "s1"))

        # s1 · the pause
        self.at("s1")
        ring = self.ring()
        self.play(FadeIn(ring), run_time=0.5)
        self.countdown()

        # s2 · divide both sides by 8n, then the inequality rewrites in place
        self.at("w:divide")
        tl = X(r"\div\, 8n", color=LILAC, size=36).next_to(lhs, DOWN, buff=0.22)
        tr = X(r"\div\, 8n", color=LILAC, size=36).next_to(rhs, DOWN, buff=0.22)
        self.play(FadeOut(ring), qc.animate.set_opacity(0.3),
                  FadeIn(tl, shift=0.3 * RIGHT), FadeIn(tr, shift=0.3 * LEFT), run_time=0.7)
        self.at("w:less")
        ineq = X(r"n", r"<", r"8 \lg n", size=58).move_to([0, 2.25, 0])
        ineq[0].set_color(BLUE)
        ineq[1].set_color(INK)
        ineq[2].set_color(AMBER)
        self.play(ReplacementTransform(VGroup(lhs, tl), ineq[0]),
                  ReplacementTransform(VGroup(rhs, tr), ineq[2]),
                  FadeIn(ineq[1]), run_time=self.fit(0.65, "w:eight#3"))

        # s3 · the balance beam (it sets just before the cue, so the weights can land on "forty-three")
        self.at("w:eight#3")
        beam = self.build_beam()
        self.play(FadeOut(qc), FadeIn(beam["all"], shift=0.2 * UP), run_time=self.fit(0.6, "w:forty-three#1"))

        self.at("w:forty-three#1")
        wl = self.weight("43", BLUE).move_to(beam["pans"][0].get_top() + 0.3 * UP)
        self.play(FadeIn(wl, shift=0.3 * DOWN), run_time=0.45)
        self.at("w:forty-three#2")
        wr = self.weight("≈43.4", AMBER).move_to(beam["pans"][1].get_top() + 0.3 * UP)
        self.play(FadeIn(wr, shift=0.3 * DOWN), run_time=0.4)
        self.play(self.tilt(beam, -TILT, wl, wr), run_time=0.6)          # the right pan (8 lg n) is heavier
        self.at("w:still")
        ok = check(s=0.4).move_to([-1.5, 1.35, 0])
        okt = T("insertion sort wins", size=26, color=GREEN).next_to(ok, RIGHT, buff=0.16)
        VGroup(ok, okt).move_to([0, 1.35, 0])
        self.play(Create(ok), FadeIn(okt), run_time=0.5)

        self.at("w:forty-four")
        wl2 = self.weight("44", BLUE).move_to(wl)
        self.play(FadeOut(ok), FadeOut(okt), Transform(wl, wl2), run_time=0.45)
        self.at("w:forty-three#3")
        wr2 = self.weight("≈43.7", AMBER).move_to(wr)
        self.play(Transform(wr, wr2), run_time=0.35)
        self.play(self.tilt(beam, 2 * TILT, wl, wr), run_time=0.7)        # now n is heavier: tips the other way
        self.at("w:loss")
        no = cross(s=0.34).move_to([-1.5, 1.35, 0])
        not_ = T("merge sort wins", size=26, color=RED).next_to(no, RIGHT, buff=0.16)
        VGroup(no, not_).move_to([0, 1.35, 0])
        self.play(Create(no), FadeIn(not_), run_time=0.4)

        # s4 · the number line, 1 to 50, with the winning stretch 2 … 43
        self.at("s4")
        nl = NumberLine(x_range=[1, 50, 1], length=11.4, color=AXIS, stroke_width=2.5,
                        tick_size=0.05, include_tip=False).move_to([0, -2.45, 0])
        for v in (10, 20, 30, 40, 50):
            nl.add(N(str(v), size=20, color=DIM).next_to(nl.n2p(v), DOWN, buff=0.14))
        one = N("1", size=20, color=DIM).next_to(nl.n2p(1), DOWN, buff=0.14)
        self.play(FadeOut(no), FadeOut(not_), Create(nl), FadeIn(one), run_time=0.8)
        self.at("w:two")
        bar = Rectangle(width=nl.n2p(43)[0] - nl.n2p(2)[0], height=0.2).set_stroke(GREEN, 2).set_fill(GREEN, 0.45)
        bar.move_to((nl.n2p(2) + nl.n2p(43)) / 2)
        l2 = N("2", size=22, color=GREEN).next_to(nl.n2p(2), UP, buff=0.22)
        l43 = N("43", size=22, color=GREEN).next_to(nl.n2p(43), UP, buff=0.22)
        self.play(GrowFromEdge(bar, LEFT), FadeIn(l2), run_time=0.7)
        nt = note("n = 1: merge sort takes 0 steps", size=20)
        nt.next_to(one, DOWN, buff=0.08).align_to(one, LEFT)
        self.play(FadeIn(l43), FadeIn(nt), run_time=self.fit(0.6, self.tm["duration"], margin=0.0))
        self.finish()

    # ---------------------------------------------------------------- the balance
    def build_beam(self):
        post = Line(PIVOT + 0.02 * UP, PIVOT + 1.75 * DOWN).set_stroke(SLATE, 5)
        foot = Polygon(PIVOT + 1.75 * DOWN + 0.55 * LEFT, PIVOT + 1.75 * DOWN + 0.55 * RIGHT,
                       PIVOT + 1.4 * DOWN).set_stroke(SLATE, 2).set_fill(GRID, 1)
        bar = Line(PIVOT + HALF * LEFT, PIVOT + HALF * RIGHT).set_stroke(SLATE, 7)
        hub = Circle(radius=0.1).set_stroke(INK, 2).set_fill(BG, 1).move_to(PIVOT)
        pans, strings = VGroup(), VGroup()
        for s in (-1, 1):
            end = PIVOT + s * HALF * RIGHT
            pan = self.pan().move_to(end + DROP * DOWN, aligned_edge=UP)
            st = VGroup(Line(end, pan.get_corner(UL) + 0.05 * RIGHT), Line(end, pan.get_corner(UR) + 0.05 * LEFT))
            st.set_stroke(HAIR, 2)
            pans.add(pan)
            strings.add(st)
        cl = X(r"n", color=BLUE, size=36).next_to(pans[0], DOWN, buff=0.16)
        cr = X(r"8 \lg n", color=AMBER, size=36).next_to(pans[1], DOWN, buff=0.16)
        swing = [VGroup(strings[0], pans[0], cl), VGroup(strings[1], pans[1], cr)]
        allg = VGroup(foot, post, strings, pans, bar, hub, cl, cr)
        return {"all": allg, "bar": bar, "pans": pans, "swing": swing}

    def pan(self):
        return Polygon([-0.85, 0, 0], [0.85, 0, 0], [0.55, -0.32, 0], [-0.55, -0.32, 0]).set_stroke(SLATE, 2.5).set_fill(GRID, 1)

    def weight(self, s, col):
        t = N(s, size=26, color=INK)
        box = RoundedRectangle(corner_radius=0.08, width=max(t.width + 0.36, 1.0), height=0.5)
        box.set_stroke(col, 2.2).set_fill(col, 0.16)
        t.move_to(box)
        return VGroup(box, t)

    def tilt(self, beam, dang, wl, wr):
        """Turn the beam by dang about the pivot; each pan (with its weight) hangs straight down from its end."""
        bar = beam["bar"]
        ang0 = bar.get_angle()
        ang1 = ang0 + dang
        anims = [Rotate(bar, dang, about_point=PIVOT)]
        for s, grp, w in ((-1, beam["swing"][0], wl), (1, beam["swing"][1], wr)):
            p0 = PIVOT + s * HALF * np.array([math.cos(ang0), math.sin(ang0), 0])
            p1 = PIVOT + s * HALF * np.array([math.cos(ang1), math.sin(ang1), 0])
            anims.append(VGroup(grp, w).animate.shift(p1 - p0))
        return AnimationGroup(*anims)
