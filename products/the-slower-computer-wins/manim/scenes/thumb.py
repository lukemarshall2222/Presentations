"""Thumbnail still: render with  manim -s -r 1920,1080 --media_dir media/thumb scenes/thumb.py Thumb"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *  # noqa: E402,F403


class Thumb(Scene):
    def construct(self):
        self.camera.background_color = BG
        title = VGroup(T("The Slower", size=112, color=INK, weight=BOLD),
                       T("Computer Wins", size=112, color=INK, weight=BOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        title.shift(np.array([-6.3, 3.35, 0]) - title.get_corner(UL))
        bar = Line(title.get_corner(UL) + 0.08 * UP, title.get_corner(DL) + 0.12 * DOWN, color=TEAL, stroke_width=10)
        bar.shift(0.3 * LEFT)
        sub = T("why the method beats the machine", size=40, color=DIM, weight=BOLD)
        sub.next_to(title, DOWN, buff=0.4, aligned_edge=LEFT)

        clock = RaceClock(r=1.85).move_to([4.55, -1.45, 0])
        for who, m in (("A", 5.56 * 60), ("B", 19.4)):
            c = clock.face.get_center()
            a = PI / 2 - clock._angle(m)
            hand = clock.hands[who]
            L = hand.get_length()
            hand.put_start_and_end_on(c, c + L * np.array([math.cos(a), math.sin(a), 0]))
            clock.wedges[who].become(VGroup(clock._wedge(who, m)))
        clock.hands["A"].set_stroke(RED, 9)
        clock.hands["B"].set_stroke(TEAL, 9)

        ra = VGroup(T("A", size=44, color=INK, weight=BOLD), N("5.56 h", size=44, color=RED)).arrange(RIGHT, buff=0.25)
        rb = VGroup(T("B", size=44, color=INK, weight=BOLD), N("19.4 min", size=44, color=TEAL),
                    check(s=0.42)).arrange(RIGHT, buff=0.25)
        rates = VGroup(
            mixed("on ", "$10^{10}$", " instructions/s", size=28, color=DIM),
            mixed("on ", "$10^{7}$", " instructions/s", size=28, color=DIM),
        )
        res = VGroup(ra, rb).arrange(DOWN, aligned_edge=LEFT, buff=0.35)
        for row, r in zip(res, rates):
            r.next_to(row, RIGHT, buff=0.5)
        rates[0].align_to(rates[1], LEFT)
        left = VGroup(res, rates)
        left.next_to(sub, DOWN, buff=0.75, aligned_edge=LEFT)
        self.add(bar, title, sub, clock, left)
