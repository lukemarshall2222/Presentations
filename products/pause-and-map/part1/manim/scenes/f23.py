import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *

# the (t, theta) rectangle at the left and the unit circle at the right
YC = -0.85
RX0, UT, UTH = -4.6, 1.5, 1.15          # t = 0 at x = RX0; screen units per t and per theta
C = np.array([2.4, YC, 0])
R = 1.4
TH0 = 0.6                                # the example ray (for example)
TS = [0, 0.25, 0.5, 0.75, 1.0]           # 5 lines of fixed t
THS = [k / 4 for k in range(-4, 5)]      # 9 lines of fixed theta
assert len(TS) == 5 and len(THS) == 9 and THS[0] == -1 and THS[-1] == 1


def tp(t, th):
    return np.array([RX0 + UT * t, YC + UTH * th, 0])


def polar(t, th):
    return C + R * np.array([t * math.cos(th), t * math.sin(th), 0])


def rect_grid(width=2.0, opacity=0.55):
    tl = VGroup(*[Line(tp(t, -1), tp(t, 1)) for t in TS]).set_stroke(BLUE, width, opacity)
    hl = VGroup(*[Line(tp(0, th), tp(1, th)) for th in THS]).set_stroke(BLUE, width, opacity)
    edge = Rectangle(width=UT, height=2 * UTH).move_to(tp(0.5, 0)).set_stroke(BLUE, 3.5)
    return VGroup(tl, hl), edge


def rect_axes():
    ta = Line(tp(-0.2, 0), tp(1.45, 0)).set_stroke(AXIS, 2)
    ha = Line(np.array([RX0, -2.15, 0]), np.array([RX0, 0.75, 0])).set_stroke(AXIS, 2)
    tl = X("t", size=32, color=PAPER).next_to(ta, RIGHT, buff=0.1)
    hl = X(r"\theta", size=32, color=PAPER).next_to(ha.get_end(), LEFT, buff=0.12)
    return VGroup(ta, ha), VGroup(tl, hl)


def circle_fig():
    axs = VGroup(Line(C + 1.75 * LEFT, C + 1.75 * RIGHT), Line(C + 1.6 * DOWN, C + 1.6 * UP)).set_stroke(AXIS, 2)
    circ = Circle(radius=R, arc_center=C).set_stroke(SLATE, 2.5)
    return axs, circ


class F23(Base):
    """S12.1 Q: running out along radii. One radius run end to end, as the question describes it."""

    def construct(self):
        c = card_p9()
        self.play(FadeIn(c, shift=0.3 * DOWN), run_time=0.5)
        axs, circ = circle_fig()
        end = polar(1, TH0)
        ray = Line(C, end).set_stroke(TEAL, 3.5)
        ct = X(r"(\cos\theta, \sin\theta)", size=30, color=TEAL).next_to(end, RIGHT, buff=0.2).shift(0.12 * DOWN)
        fe = note("for example, θ = 0.6").next_to(ct, UP, buff=0.12).align_to(ct, LEFT)
        self.at("2.48s")
        self.play(Create(axs), Create(circ), Create(ray), FadeIn(fe), run_time=0.7)
        t0 = X("t = 0", size=28, color=PAPER).next_to(C, DL, buff=0.1)
        o = Dot(C, radius=0.07, color=PAPER)
        self.at("4.48s")
        self.play(FadeIn(o), FadeIn(t0), run_time=0.4)
        t1 = X("t = 1", size=28, color=PAPER).next_to(end, UR, buff=0.08)
        e = Dot(end, radius=0.07, color=TEAL)
        self.at("5.04s")
        self.play(FadeIn(e), FadeIn(t1), run_time=0.4)
        d = Dot(C, radius=0.1, color=BLUE).set_z_index(3)
        self.add(d)
        self.at("7.52s")
        self.play(MoveAlongPath(d, Line(C, end)), run_time=1.2, rate_func=smooth)
        self.at("12.40s")
        self.play(FadeOut(t1), FadeIn(ct, shift=0.1 * RIGHT), run_time=0.5)

        grid, edge = rect_grid()
        rax, rlab = rect_axes()
        self.at("16.32s")
        self.play(Create(rax), FadeIn(rlab), Create(edge), Create(grid), run_time=0.8)
        lab = VGroup(N("1", size=24, color=PAPER).next_to(tp(0, 1), LEFT, buff=0.12),
                     N("-1", size=24, color=PAPER).next_to(tp(0, -1), LEFT, buff=0.12),
                     N("1", size=24, color=PAPER).next_to(tp(1, 0), DR, buff=0.08))
        fa = Arrow(tp(1.35, 0) + 0.95 * RIGHT, C + 1.95 * LEFT, buff=0, color=LILAC, stroke_width=5, tip_length=0.24)
        fl = X("F", size=32, color=LILAC).next_to(fa, UP, buff=0.08)
        q = X("?", size=38, color=AMBER).next_to(fa.get_end(), UP, buff=0.12)
        self.at("19.76s")
        self.play(FadeIn(lab), GrowArrow(fa), FadeIn(fl), run_time=0.6)
        self.play(FadeIn(q, scale=1.5), run_time=0.3)

        ring = self.ring()
        self.at("s1")
        self.play(FadeIn(ring), run_time=0.35)
        self.countdown()
        self.finish()
