import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *
from f11 import switch_graph

assert f"{0.15 ** 0.5:.2f}" == "0.39" and f"{0.90 ** 0.5:.2f}" == "0.95"


class F12(Base):
    """S6.2 W: zero, a sphere, or nothing. Showpiece: a ValueTracker driving an always_redraw family."""

    def construct(self):
        c = card_p4()
        frame, cup, holes, rays, fills, drops = switch_graph()
        gr = VGroup(frame, cup, holes, rays, fills, drops)
        self.add(c, gr)
        frame2, cup2, holes2, rays2, fills2, drops2 = switch_graph(centre=(-3.2, -0.35))
        gr2 = VGroup(frame2, cup2, holes2, rays2, fills2, drops2)
        self.play(c.to_strip(), Transform(gr, gr2), run_time=0.6)
        self.remove(gr)
        self.add(gr2)
        ax = frame2[0]
        # s1: the range inside the ball, [0, 1)
        br = Line(ax.c2p(0, 0), ax.c2p(0, 1)).set_stroke(AMBER, 7)
        brl = X("[0, 1)", size=34, color=AMBER).next_to(ax.c2p(0, 0.55), LEFT, buff=0.25)
        opn = Circle(radius=0.07).set_stroke(AMBER, 3).set_fill(BG, 1).move_to(ax.c2p(0, 1))
        self.at("2.08s")
        self.play(Create(br), run_time=self.fit(1.2, "3.36s"))
        self.at("3.36s")
        self.play(FadeIn(opn, scale=1.5), FadeIn(brl), run_time=0.4)

        # s2: the zero level set; an R^3 inset (illustration)
        lvl0 = Line(ax.c2p(-2, 0), ax.c2p(2, 0)).set_stroke(AMBER, 3, opacity=0.6)
        self.at("4.80s")
        self.play(Create(lvl0), FadeOut(brl), FadeOut(br), FadeOut(opn), run_time=0.5)
        o_dot = Dot(ax.c2p(0, 0), radius=0.09, color=BLUE)
        self.at("6.08s")
        self.play(FadeIn(o_dot, scale=2), run_time=0.35)
        brays = VGroup(Line(ax.c2p(-1, 0), ax.c2p(-2, 0)), Line(ax.c2p(1, 0), ax.c2p(2, 0))).set_stroke(BLUE, 7)
        ic = np.array([2.55, -0.2, 0])
        R1 = 0.95
        isq = Square(2.7).set_stroke(SLATE, 1.5).set_fill(BLUE, 0.22).move_to(ic)
        ihole = Circle(radius=R1, arc_center=ic).set_stroke(BLUE, 2.5).set_fill(BG, 1)
        ieq = DashedVMobject(Ellipse(width=2 * R1, height=0.5 * R1, arc_center=ic), num_dashes=24).set_stroke(BLUE, 1.5, opacity=0.7)
        icd = Dot(ic, radius=0.08, color=BLUE)
        ilab = mixed(r"$\mathbb{R}^3$", ", ", "illustration", size=22, color=DIM, slant=ITALIC).next_to(isq, UP, buff=0.12)
        inset = VGroup(isq, ihole, ieq, icd)
        self.at("7.12s")
        self.play(Create(brays), FadeIn(inset), FadeIn(ilab), run_time=0.6)

        # s3: c becomes a tracker; everything is rebuilt from it every frame
        cv = ValueTracker(0.15)
        vis = ValueTracker(1.0)

        def live(c):
            return 0 < c < 1 or (abs(c - 1) < 1e-9)

        def lvl():
            cc = cv.get_value()
            col = AMBER if -1e-9 <= cc <= 1 + 1e-9 else RED
            return Line(ax.c2p(-2, cc), ax.c2p(2, cc)).set_stroke(col, 3)

        def pts():
            cc = cv.get_value()
            g = VGroup()
            if 0 < cc <= 1:
                r = math.sqrt(cc)
                for s in (-1, 1):
                    g.add(Dot(ax.c2p(s * r, cc), radius=0.09, color=BLUE).set_opacity(vis.get_value()))
            return g

        def sph():
            cc = cv.get_value()
            g = VGroup()
            if 0 < cc <= 1:
                r = math.sqrt(cc) * R1
                g.add(Circle(radius=r, arc_center=ic).set_stroke(TEAL, 3, opacity=vis.get_value()).set_fill(TEAL, 0.12 * vis.get_value()))
                g.add(DashedVMobject(Ellipse(width=2 * r, height=0.5 * r, arc_center=ic), num_dashes=20)
                      .set_stroke(TEAL, 1.6, opacity=0.8 * vis.get_value()))
            return g

        rx = 5.65

        def readouts():
            cc = cv.get_value()
            a = VGroup(X("c =", size=34, color=AMBER), DecimalNumber(cc, num_decimal_places=2, font_size=34, color=AMBER)
                       ).arrange(RIGHT, buff=0.15)
            rows = [a]
            if 0 <= cc <= 1:
                b = VGroup(X(r"\sqrt c \approx", size=34, color=TEAL), DecimalNumber(math.sqrt(cc), num_decimal_places=2, font_size=34,
                                                                                         color=TEAL)).arrange(RIGHT, buff=0.15)
                rows.append(b)
            g = VGroup(*rows).arrange(DOWN, buff=0.25, aligned_edge=LEFT)
            g.move_to([rx - 0.85, 1.05, 0], aligned_edge=UL)
            return g

        L_ = always_redraw(lvl)
        P_ = always_redraw(pts)
        S_ = always_redraw(sph)
        R_ = always_redraw(readouts)
        self.at("10.32s")
        self.play(VGroup(lvl0, o_dot, brays).animate.set_opacity(0.3), isq.animate.set_fill(BLUE, 0.07), icd.animate.set_opacity(0.3),
                  FadeIn(L_), FadeIn(P_), FadeIn(S_), FadeIn(R_), run_time=0.5)
        self.at("14.00s")
        self.play(cv.animate.set_value(0.90), run_time=1.2)
        la = X(r"\text{(a)}\ \pm\sqrt c", size=32, color=BLUE).next_to(ax.c2p(1.0, 0.9), RIGHT, buff=0.3)
        self.at("15.44s")
        self.play(Indicate(P_, color=BLUE, scale_factor=1.6), FadeIn(la), run_time=0.6)
        lb = X(r"\text{(b)}", size=32, color=TEAL).next_to(isq, DOWN, buff=0.15).align_to(isq, LEFT)
        self.at("17.08s")
        self.play(Indicate(S_, color=TEAL, scale_factor=1.08), FadeIn(lb), run_time=0.6)
        lc = VGroup(X(r"\text{(c)}\ \{X \in \mathbb{R}^5 : \|X\| = \sqrt c\}", size=30, color=TEAL), note("no picture", size=22))
        lc.arrange(RIGHT, buff=0.2).next_to(lb, RIGHT, buff=0.3)
        if lc.get_right()[0] > SAFE_X:
            lc.arrange(DOWN, buff=0.06, aligned_edge=LEFT).next_to(lb, RIGHT, buff=0.3).align_to(lb, UP)
        self.at("19.76s")
        self.play(FadeIn(lc, shift=0.1 * UP), run_time=0.5)

        # s4: c = 1 finds only the hollow ends; past it, nothing
        self.at("20.56s")
        self.play(cv.animate.set_value(1.0), FadeOut(la), run_time=1.0)
        xm = cross(s=0.4).move_to(ax.c2p(0.5, 1.15))   # clear of the f label and the 1 tick
        self.at("21.84s")
        self.play(vis.animate.set_value(0.0), Create(xm), run_time=0.45)
        self.at("23.76s")
        self.play(cv.animate.set_value(1.25), run_time=0.4)
        self.play(cv.animate.set_value(-0.22), run_time=0.5)
        emp = X(r"\varnothing", size=44, color=RED).next_to(R_, DOWN, buff=0.3).align_to(R_, LEFT)
        self.play(FadeIn(emp, scale=1.4), run_time=self.fit(0.3, "s5"))
        bn = banner("The same formula gives points or spheres; only the dimension changes.")
        self.at("s5")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
