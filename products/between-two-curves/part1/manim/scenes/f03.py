"""F03 · Notation describes functions (S1.1). Device: frosted glass that hides the details and carries the class."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

FC = np.array([0.7, 1.2, 0])     # the formula frame's centre
FW, FH = 5.2, 1.8


def stopwatch():
    face = Circle(radius=0.27).set_stroke(INK, 3)
    crown = RoundedRectangle(corner_radius=0.03, width=0.12, height=0.09).set_stroke(INK, 2.4).next_to(face, UP, buff=0.01)
    hand = Line(ORIGIN, 0.19 * (UP + 0.6 * RIGHT)).set_stroke(TEAL, 3)
    ticks = VGroup(*[Line(0.21 * np.array([math.cos(a), math.sin(a), 0]), 0.26 * np.array([math.cos(a), math.sin(a), 0]))
                     .set_stroke(DIM, 1.6) for a in np.linspace(0, TAU, 8, endpoint=False)])
    return VGroup(face, crown, ticks, hand)


def chip():
    body = RoundedRectangle(corner_radius=0.04, width=0.42, height=0.42).set_stroke(INK, 2.6)
    core = Square(0.16).set_stroke(TEAL, 2)
    pins = VGroup()
    for k in (-0.12, 0, 0.12):
        for d in (LEFT, RIGHT, UP, DOWN):
            p = (0.21 * d + k * (UP if d[0] else RIGHT))
            pins.add(Line(p, p + 0.08 * d).set_stroke(INK, 2))
    return VGroup(body, core, pins)


def bare_curve():
    return FunctionGraph(lambda x: 0.16 * math.sin(4.2 * x) + 0.12 * x, x_range=[-0.32, 0.32]).set_stroke(BLUE, 3.5)


class F03(Base):
    def construct(self):
        frame = RoundedRectangle(corner_radius=0.14, width=FW, height=FH).set_stroke(SLATE, 2.4).move_to(FC)
        q = X("?", color=DIM, size=60).move_to(FC)
        self.at("w:notation")
        self.play(Create(frame), FadeIn(q), run_time=0.6)
        fn = X("f(n)", color=BLUE, size=64).move_to(FC)
        self.at("w:functions")
        self.play(rewrite(q, fn, 0.6))

        # s1 · a tag on the frame; f(n) is an^2 + bn + c; a, b, c are details
        tag = method_card("insertion sort · worst case", w=4.1, h=0.5, size=22)
        tag.add_to_back(tag[0].copy().set_stroke(width=0).set_fill(BG, 1))
        tag.move_to(frame.get_top()).set_z_index(2)
        self.at("w:worst")
        self.play(FadeIn(tag, shift=0.2 * DOWN), run_time=0.5)
        poly = X("a", "n^2", "+", "b", "n", "+", "c", color=BLUE, size=60).move_to(FC)
        self.at("w:a n squared")
        self.play(rewrite(fn, poly, 0.7))
        self.at("w:plus c")
        self.play(LaggedStart(*[poly[i].animate.set_color(TEAL) for i in (0, 3, 6)], lag_ratio=0.5), run_time=0.8)

        # the device: frosted glass slides down over the frame and carries the class
        glass = RoundedRectangle(corner_radius=0.14, width=FW, height=FH).set_stroke(PAPER, 1.6, opacity=0.55)
        glass.set_fill(PAPER, 0.2).move_to(FC)
        frost = VGroup(*[Line([x, -FH / 2 + 0.12, 0], [x + 0.55, FH / 2 - 0.12, 0]).set_stroke(PAPER, 1.4, opacity=0.18)
                         for x in np.linspace(-FW / 2 + 0.2, FW / 2 - 0.85, 9)]).move_to(FC)
        pane = VGroup(glass, frost)
        pane.set_z_index(1)
        cls = X(r"\Theta(n^2)", color=AMBER, size=68).move_to(FC).set_z_index(2)
        self.at("w:thrown")
        self.play(FadeIn(pane, shift=1.2 * DOWN), poly.animate.set_opacity(0.2), run_time=0.5)
        self.play(Write(cls), run_time=0.5)

        # s2 · a socket on the frame's left: what the function counts
        sock = RoundedRectangle(corner_radius=0.12, width=0.95, height=0.95).set_stroke(SLATE, 2.4).set_fill(GRID, 1)
        sock.move_to(FC + (FW / 2 + 1.25) * LEFT)
        lead = Line(sock.get_right(), frame.get_left()).set_stroke(SLATE, 2.4)
        sw = stopwatch().move_to(sock)
        self.at("w:time")
        self.play(FadeIn(sock), Create(lead), FadeIn(sw, scale=0.7), run_time=0.45)
        ch = chip().move_to(sock)
        self.at("w:memory")
        self.play(FadeOut(sw, shift=0.3 * DOWN), FadeIn(ch, shift=0.3 * DOWN), run_time=0.45)
        cv = bare_curve().move_to(sock)
        anyf = note("any function", size=20).next_to(sock, DOWN, buff=0.15)
        self.at("w:nothing")
        self.play(FadeOut(ch, shift=0.3 * DOWN), FadeIn(cv, shift=0.3 * DOWN), FadeIn(anyf), run_time=0.5)

        # s3 · five inputs (illustration), each with its running time; the worst one, then all of them
        hs = [0.7, 1.1, 0.5, 1.5, 0.9]
        strips, bars = VGroup(), VGroup()
        x0 = FC[0] - 2 * 1.65
        for k, h in enumerate(hs):
            s = RoundedRectangle(corner_radius=0.05, width=1.3, height=0.3).set_stroke(BLUE, 2).set_fill(BLUE, 0.3)
            s.move_to([x0 + 1.65 * k, -2.85, 0])
            strips.add(s)
            b = Rectangle(width=0.5, height=h).set_stroke(width=0).set_fill(TEAL, 0.8)
            b.next_to(s, UP, buff=0.08)
            bars.add(b)
        ill = note("illustration", size=20).next_to(strips, RIGHT, buff=0.3).align_to(strips, DOWN)
        k = int(np.argmax(hs))
        edge = SurroundingRectangle(bars[k], buff=0.0, color=RED, stroke_width=4)
        worst = T("worst case", size=22, color=RED).next_to(bars[k], UP, buff=0.12)
        self.at("w:worst")
        self.play(LaggedStart(*[FadeIn(VGroup(s, b), shift=0.15 * UP) for s, b in zip(strips, bars)], lag_ratio=0.15),
                  FadeIn(ill), run_time=0.7)
        self.play(Create(edge), FadeIn(worst), run_time=0.4)
        top = worst.get_top()[1] + 0.12
        br = Brace(Line([strips.get_left()[0], top, 0], [strips.get_right()[0], top, 0]), UP, buff=0.0, color=TEAL)
        blanket = T("blanket statement", size=24, color=TEAL).next_to(br, UP, buff=0.1)
        self.at("w:every")
        self.play(GrowFromCenter(br), FadeIn(blanket, shift=0.1 * UP), run_time=0.6)
        self.finish()
