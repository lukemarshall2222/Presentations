"""Thumbnail still: render with  manim -s -r 1920,1080 --media_dir media/thumb scenes/thumb.py Thumb"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *  # noqa: E402,F403


class Thumb(Scene):
    def construct(self):
        self.camera.background_color = BG
        title = VGroup(T("Sorted", size=120, color=INK, weight=BOLD),
                       T("So Far", size=120, color=INK, weight=BOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        title.shift(np.array([-6.3, 3.35, 0]) - title.get_corner(UL))
        bar = Line(title.get_corner(UL) + 0.08 * UP, title.get_corner(DL) + 0.12 * DOWN, color=AMBER, stroke_width=10)
        bar.shift(0.3 * LEFT)
        sub = T("insertion sort: proved right, then counted", size=38, color=DIM, weight=BOLD)
        sub.next_to(title, DOWN, buff=0.4, aligned_edge=LEFT)

        # a hand of cards, sorted, top right
        hand = hand_fan((2, 4, 5, 7, 10), center=ORIGIN, lit=AMBER).group().scale(1.1)
        hand.move_to([4.0, 2.2, 0])

        # the strip mid-sort: the first four keys sorted so far, with the fence post after them
        strip = ArrayStrip([1, 2, 4, 5, 6, 3], cell=1.0, size=42).move_to([-1.0, -2.15, 0])
        for i in range(1, 6):          # cells 1..5 sorted so far: amber, as tint_sorted() would leave them
            strip.cell(i).set_fill(AMBER, 0.16).set_stroke(AMBER)
            strip.value(i).set_color(AMBER)
        post_x = (strip.cell(5).get_right()[0] + strip.cell(6).get_left()[0]) / 2
        post = Line([post_x, strip.get_top()[1] + 0.15, 0], [post_x, strip.get_bottom()[1] - 0.35, 0],
                    color=LILAC, stroke_width=7)
        tag = T("sorted so far", size=34, color=AMBER, weight=BOLD).next_to(post, LEFT, buff=0.25)
        tag.align_to(post, DOWN).shift(0.02 * UP)
        tag.next_to(strip, DOWN, buff=0.22).align_to(strip, LEFT)
        theta = X(r"\Theta(n^2)", color=TEAL, size=64).next_to(strip, RIGHT, buff=0.9)
        self.add(bar, title, sub, hand, strip, post, tag, theta)
