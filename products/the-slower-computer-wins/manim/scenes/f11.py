"""F11 · Commerce and secrets (S3.3). Device: open padlocks handed out; only one key opens them."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

LINE_Y = 1.0


def terminal(x, label):
    scr = RoundedRectangle(corner_radius=0.08, width=1.2, height=0.86).set_stroke(SLATE, 2.6).set_fill(GRID, 1)
    glass = RoundedRectangle(corner_radius=0.05, width=1.0, height=0.66).set_stroke(HAIR, 1.4).set_fill(BG, 1).move_to(scr)
    stand = Line(scr.get_bottom(), scr.get_bottom() + 0.2 * DOWN).set_stroke(SLATE, 2.6)
    foot = Line(LEFT * 0.3, RIGHT * 0.3).set_stroke(SLATE, 2.6).move_to(stand.get_end())
    g = VGroup(scr, glass, stand, foot).move_to([x, LINE_Y, 0]).shift(0.1 * DOWN)
    t = T(label, size=22, color=PAPER).next_to(g, DOWN, buff=0.14)
    return VGroup(g, t)


def padlock(opened=True, color=AMBER, s=1.0):
    body = RoundedRectangle(corner_radius=0.05, width=0.44, height=0.34).set_stroke(color, 2.4).set_fill(color, 0.25)
    hole = Dot(radius=0.035, color=color).move_to(body).shift(0.02 * UP)
    r = 0.13
    top = body.get_top()
    sh = VMobject().set_points_as_corners([top + np.array([-r, 0, 0]), top + np.array([-r, 0.1, 0])])
    arc = Arc(radius=r, start_angle=PI, angle=-PI, arc_center=top + np.array([0, 0.1, 0]))
    leg = Line(top + np.array([r, 0.1, 0]), top + np.array([r, 0, 0]))
    shackle = VGroup(sh, arc, leg).set_stroke(color, 2.6)
    if opened:
        shackle.shift(0.13 * UP)
    g = VGroup(shackle, body, hole).scale(s)
    g.opened = opened
    return g


def info_card(text, color=BLUE):
    t = T(text, size=20, color=INK)
    return card(t, pad=0.12, color=color, fill=BG, r=0.08)


class F11(Base):
    def construct(self):
        left = terminal(-5.2, "you")
        right = terminal(5.2, "shop")
        wire = Line([-4.5, LINE_Y, 0], [4.5, LINE_Y, 0]).set_stroke(SLATE, 2.6)

        self.at("w:commerce")
        self.play(FadeIn(left, shift=0.3 * RIGHT), run_time=0.5)
        self.at("w:sell")
        self.play(FadeIn(right, shift=0.3 * LEFT), run_time=0.5)
        self.at("w:online")
        self.play(Create(wire), run_time=0.6)

        # on "private:" three blue cards travel along the line
        cards = VGroup(info_card("card number"), info_card("password"), info_card("statement"))
        xs = [-2.6, -0.4, 1.8]
        for c, x in zip(cards, xs):
            c.move_to([x, LINE_Y, 0]).save_state()
            c.move_to([-4.3, LINE_Y, 0]).set_opacity(0)
        self.add(*cards)
        self.at("w:private")
        self.play(LaggedStart(*[Restore(c) for c in cards], lag_ratio=0.35), run_time=self.fit(1.6, "w:statements"))

        # on "statements." the eavesdropper's tap reads them; they flash red
        tx = 3.4
        clip = Square(0.16).set_stroke(RED, 2).set_fill(RED, 0.4).move_to([tx, LINE_Y, 0])
        lead = DashedLine([tx, LINE_Y - 0.08, 0], [tx, -0.55, 0], dash_length=0.08).set_stroke(RED, 2)
        eye = VGroup(Ellipse(width=0.62, height=0.34).set_stroke(RED, 2.4),
                     Dot(radius=0.08, color=RED)).move_to([tx, -0.75, 0])
        eye_lab = T("eavesdropper", size=20, color=RED).next_to(eye, DOWN, buff=0.12)
        tap = VGroup(clip, lead, eye, eye_lab)
        self.at("w:statements")
        self.play(FadeIn(clip, scale=0.5), Create(lead), FadeIn(eye), FadeIn(eye_lab), run_time=0.4)
        reads = VGroup(*[DashedLine(eye.get_center(), c.get_bottom(), dash_length=0.07).set_stroke(RED, 1.6, opacity=0.7)
                         for c in cards])
        self.play(LaggedStart(*[Create(r) for r in reads], lag_ratio=0.2),
                  *[c[0].animate.set_stroke(RED).set_fill(RED, 0.15) for c in cards], run_time=self.fit(0.6, "s1"))

        # ---- s1 · public-key: open padlocks handed out; one snaps shut round the card
        self.at("s1")
        keep = cards[0]
        keep.generate_target()
        keep.target.move_to([-3.2, LINE_Y, 0])
        keep.target[0].set_stroke(BLUE).set_fill(BG, 1)
        self.play(FadeOut(reads), FadeOut(cards[1:]), MoveToTarget(keep), run_time=0.6)
        locks = VGroup(padlock(), padlock(), padlock())
        spots = [np.array([-3.2, LINE_Y + 0.7, 0]), np.array([-0.4, LINE_Y + 0.45, 0]), np.array([tx + 0.85, -0.38, 0])]
        for l in locks:
            l.move_to(right[0].get_center())
        pk = T("public key: open padlocks, free to anyone", size=22, color=AMBER).move_to([0, 2.55, 0])
        self.at("w:public-key")
        self.play(LaggedStart(*[l.animate.move_to(p) for l, p in zip(locks, spots)], lag_ratio=0.2),
                  FadeIn(pk), run_time=0.7)
        self.at("w:cryptography")
        mine = locks[0]
        self.play(mine.animate.scale(1.25).move_to(keep.get_center() + 0.05 * UP), keep[1].animate.set_opacity(0.2), run_time=0.3)
        self.play(mine[0].animate.shift(0.16 * DOWN), run_time=0.2)
        box = VGroup(keep, mine)
        sees = T("sees only a locked box", size=20, color=DIM).next_to(eye_lab, DOWN, buff=0.1)
        self.play(box.animate.move_to([tx - 1.4, LINE_Y, 0]), FadeIn(sees), run_time=self.fit(0.6, "w:digital"))
        self.play(box.animate.move_to([5.0, LINE_Y, 0]).set_opacity(0.0), run_time=self.fit(0.45, "w:signatures"))
        self.remove(box)

        # on "signatures," the shop's reply gets a lilac seal ring and a check
        reply = info_card("receipt", color=SLATE).move_to(right[0].get_center())
        self.at("w:signatures")
        self.play(reply.animate.move_to([1.6, LINE_Y, 0]), run_time=0.5)
        seal = Circle(radius=0.2).set_stroke(LILAC, 3).move_to(reply.get_corner(UR) + np.array([-0.02, 0.02, 0]))
        ck = check(color=GREEN, s=0.22).move_to(seal)
        sig = T("digital signature", size=20, color=LILAC).next_to(seal, UP, buff=0.12)
        self.play(Create(seal), Create(ck), FadeIn(sig), run_time=0.7)

        # on "number theory." the padlock opens out into the numbers behind it
        mid = locks[1]
        nums = VGroup(
            X(r"61 \times 53 = 3233", color=AMBER, size=56),
            T("easy to multiply, hard to undo", size=24, color=PAPER),
        ).arrange(DOWN, buff=0.22).move_to([-0.6, -1.75, 0])
        illu = note("illustration: a toy public key").next_to(nums, DOWN, buff=0.2)
        self.at("w:number")
        self.play(mid.animate.move_to(nums[0]).scale(1.6), run_time=0.3)
        self.play(ReplacementTransform(mid, nums[0]), run_time=0.5)
        self.play(FadeIn(nums[1], shift=0.15 * UP), FadeIn(illu), run_time=self.fit(0.5, self.tm["duration"]))
        self.finish()
