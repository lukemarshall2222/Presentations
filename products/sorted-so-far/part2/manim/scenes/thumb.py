"""Thumbnail still: render with  manim -s -r 1920,1080 --media_dir media/thumb scenes/thumb.py Thumb"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *  # noqa: E402,F403


class Thumb(Scene):
    def construct(self):
        self.camera.background_color = BG
        title = VGroup(T("Cut the", size=120, color=INK, weight=BOLD),
                       T("Deck", size=120, color=INK, weight=BOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        title.shift(np.array([-6.3, 3.35, 0]) - title.get_corner(UL))
        bar = Line(title.get_corner(UL) + 0.08 * UP, title.get_corner(DL) + 0.12 * DOWN, color=LILAC, stroke_width=10)
        bar.shift(0.3 * LEFT)
        sub = T("merge sort: divide, conquer, combine", size=38, color=DIM, weight=BOLD)
        sub.next_to(title, DOWN, buff=0.4, aligned_edge=LEFT)

        # two sorted halves (Figure 2.4's), split by a lilac cut card, top right
        w, h = 0.95, 1.33
        left = VGroup(*[PlayingCard(v, w=w, h=h) for v in (2, 4, 5, 7)]).arrange(RIGHT, buff=-0.35)
        right = VGroup(*[PlayingCard(v, w=w, h=h) for v in (1, 2, 3, 6)]).arrange(RIGHT, buff=-0.35)
        cut = RoundedRectangle(corner_radius=0.08, width=0.5, height=h + 0.5).set_fill(LILAC, 0.85).set_stroke(LILAC, 2)
        deck = VGroup(left, cut, right).arrange(RIGHT, buff=0.3).scale(0.92).move_to([3.5, 2.05, 0])
        for c in (*left, *right):
            c.tone_now(AMBER) if hasattr(c, "tone_now") else None

        # the square of work beside the strip it becomes (n = 8): 64 against 32
        sq = FeltSquare(8, 0.27, edge_label="n", area_label="n^2", grid=True, label_size=34).move_to([-3.3, -1.95, 0])
        th2 = X(r"\Theta(n^2)", color=DIM, size=50).next_to(sq, RIGHT, buff=0.35).align_to(sq, DOWN)
        st = BandStrip(8, 4, unit=0.27, band_h=0.27).next_to(th2, RIGHT, buff=0.9).align_to(sq, DOWN)
        thn = X(r"\Theta(n \lg n)", color=TEAL, size=60).next_to(st, RIGHT, buff=0.35).align_to(sq, DOWN)
        self.add(bar, title, sub, deck, sq, th2, st, thn)
