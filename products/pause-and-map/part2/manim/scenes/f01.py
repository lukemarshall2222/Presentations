import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F01(Base):
    """S0.1 How this works: each word of the subtitle gets its own picture; the strip
    Question -> 4 s -> Answer -> In plain words, and the ring's one quick demo."""

    def construct(self):
        title = T("Pause and Map", size=68, color=INK, weight=BOLD).move_to([0, 1.15, 0])
        sub = T("Tolerance and Precision", size=46, color=INK).move_to([0, 0.05, 0])
        tol, prec = sub[0:9], sub[12:21]
        self.at("0.08s")
        self.play(Write(title), FadeIn(sub, shift=0.1 * UP), run_time=1.1)

        # tolerance: an amber band drawn round the word, left to right
        x0, x1 = tol.get_left()[0] - 0.12, tol.get_right()[0] + 0.12
        y0, y1 = tol.get_bottom()[1] - 0.14, tol.get_top()[1] + 0.12
        bd = band(x0, x1, y0, y1, color=AMBER, op=0.15, stroke=2.2)
        self.at("2.48s")
        self.play(Create(bd[1]), GrowFromEdge(bd[0], LEFT), run_time=0.7)

        # precision: a blue disk grows behind the word
        disk = Circle(radius=prec.width / 2 + 0.12).set_stroke(BLUE, 2).set_fill(BLUE, 0.2).move_to(prec)
        disk.stretch(0.42, 1)
        disk.set_z_index(-1)
        self.at("3.48s")
        self.play(GrowFromCenter(disk), run_time=0.6)

        # sets: a dashed slate region round both words
        reg = RoundedRectangle(corner_radius=0.5, width=sub.width + 1.2, height=sub.height + 1.0).move_to(sub)
        reg = DashedVMobject(reg.set_stroke(SLATE, 2), num_dashes=60)
        self.at("4.64s")
        self.play(Create(reg), run_time=0.7)

        # s1: the title rises; the strip builds chip by chip
        top = VGroup(title, sub, bd, disk, reg)
        self.at("s1")
        self.play(top.animate.shift(1.1 * UP), run_time=0.6)

        def chipbox(content, w=None):
            w = w or content.width + 0.5
            b = RoundedRectangle(corner_radius=0.14, width=w, height=0.86).set_stroke(SLATE, 1.8).set_fill(GRID, 1)
            content.move_to(b)
            return VGroup(b, content)

        q = chipbox(T("Question", size=28, color=INK))
        four_t = T("4 s", size=28, color=AMBER)
        four_c = Circle(radius=0.26).set_opacity(0)
        pslot = Rectangle(width=0.3, height=0.3).set_opacity(0)
        inner = VGroup(four_c, four_t, pslot).arrange(RIGHT, buff=0.2)
        four = chipbox(inner)
        ans = chipbox(T("Answer", size=28, color=INK))
        plain = chipbox(T("In plain words", size=28, color=INK))
        row = VGroup(q, four, ans, plain).arrange(RIGHT, buff=0.85).move_to([0, -1.55, 0])
        arrows = VGroup(*[Arrow(a.get_right(), b.get_left(), buff=0.12, color=SLATE, stroke_width=3,
                                max_tip_length_to_length_ratio=0.3) for a, b in zip(row[:-1], row[1:])])
        self.at("7.36s")
        self.play(FadeIn(q, shift=0.15 * UP), run_time=0.5)
        rv = ValueTracker(1.0)
        rg = self.ring(center=four_c.get_center(), r=0.26, width=4, size=20, tracker=rv)
        self.at("9.00s")
        self.play(FadeIn(four, shift=0.15 * UP), FadeIn(rg), run_time=0.5)

        # the ring's one quick demo: 4-3-2-1 over 0.9 s
        self.at("9.84s")
        for k in range(4):
            self.sfx("tick", k * 0.225, gain=-14)
        self.play(rv.animate.set_value(0), run_time=0.9, rate_func=linear)

        # s2: pause glyph, then Answer, then In plain words and the arrows
        bars = VGroup(Rectangle(width=0.08, height=0.28), Rectangle(width=0.08, height=0.28)).arrange(RIGHT, buff=0.08)
        bars.set_stroke(width=0).set_fill(INK, 1).move_to(pslot)
        self.at("11.68s")
        self.play(FadeIn(bars, scale=1.6), run_time=0.4)
        self.at("12.80s")
        self.play(FadeIn(ans, shift=0.15 * UP), run_time=0.5)
        self.at("14.96s")
        self.play(FadeIn(plain, shift=0.15 * UP), LaggedStart(*[Create(a) for a in arrows], lag_ratio=0.25),
                  run_time=self.fit(0.55, 15.52))
        self.finish()
