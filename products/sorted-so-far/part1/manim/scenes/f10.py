"""F10 · The shape of the code (S3.1). Device: begin and end evaporate and leave rails in the indentation. (The loop
counters, the two tags on one object and the short-circuit gates are plain diagrams.)"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

LIST_L, LIST_Y = -6.55, 0.45       # the listing: left edge, centre y (F05's size, left of centre)
ROW_L, TAPE_L = 1.35, 4.3          # the loop rows: header left edge, first counter value
ROW_Y = [2.3, 1.45, 0.6]
OBJ_C = np.array([4.95, 1.7, 0])   # the object box
TAG_X = 2.55                       # the x and y tags


def run_for(a, b, down=False):
    """The values a for loop's counter takes, and the value it keeps when the loop ends."""
    j, seen = a, []
    while (j >= b) if down else (j <= b):
        seen.append(j)
        j = j - 1 if down else j + 1
    return seen, j


def code_tex(s, size=28, color=INK):
    return Tex(s, font_size=size).set_color(color)


def var_tag(name):
    """A small slate tag holding a variable's name (italic), for a pointer."""
    t = X(name, color=INK, size=34)
    box = RoundedRectangle(corner_radius=0.08, width=0.62, height=0.56).set_stroke(SLATE, 2).set_fill(GRID, 1)
    return VGroup(box, t.move_to(box))


class F10(Base):
    def construct(self):
        up, end_up = run_for(2, 5)
        down, end_down = run_for(5, 2, down=True)
        assert (up, end_up, down, end_down) == ([2, 3, 4, 5], 6, [5, 4, 3, 2], 1)

        lst = Listing()
        lst.shift([LIST_L - lst.box.get_left()[0], LIST_Y - lst.box.get_center()[1], 0])

        # begin and end, written in (illustration): begin after lines 1 and 5, end after lines 7 and 8
        def word(k, w):
            m = code_tex(r"\textbf{" + w + "}", size=26, color=DIM)
            base = lst.struts[k - 1].get_bottom()[1] + lst.struts[k - 1].height * 4.2 / 14.5
            m.next_to(lst.line(k), RIGHT, buff=0.16)
            return m.shift(UP * (base - m[0][0].get_bottom()[1]))     # 'b' / 'e' sit on the baseline

        words = VGroup(word(1, "begin"), word(5, "begin"), word(7, "end"), word(8, "end"))
        ill = note("illustration").next_to(lst.box, DOWN, buff=0.12).align_to(lst.box, RIGHT)
        self.at("w:conventions")
        self.play(FadeIn(lst), FadeIn(words), FadeIn(ill), run_time=0.6)

        # Indentation: the words drift up and fade; two lilac rails stay in the indentation
        x1 = lst.line(1).get_left()[0]
        x_for = (x1 + lst.line(2).get_left()[0]) / 2
        x_while = (lst.line(5).get_left()[0] + lst.line(6).get_left()[0]) / 2
        rail_for = Line([x_for, lst.struts[1].get_top()[1], 0], [x_for, lst.struts[7].get_bottom()[1], 0])
        rail_while = Line([x_while, lst.struts[5].get_top()[1], 0], [x_while, lst.struts[6].get_bottom()[1], 0])
        rail_for.set_stroke(LILAC, 4, opacity=0.75)
        rail_while.set_stroke(LILAC, 4, opacity=0.5)
        self.at("w:indentation")
        self.play(*[FadeOut(w, shift=0.35 * UP) for w in words], FadeOut(ill),
                  GrowFromEdge(rail_for, UP), GrowFromEdge(rail_while, UP), run_time=0.8)

        # six and seven: the short rail brightens, lines 6-7 tint; line 8 is outside it
        tag8 = VGroup(T("not in the while loop", size=20, color=SLATE, slant=ITALIC))
        frame8 = RoundedRectangle(corner_radius=0.08, width=tag8.width + 0.26, height=tag8.height + 0.2)
        tag8 = VGroup(frame8.set_stroke(SLATE, 1.4), tag8[0].move_to(frame8))
        tag8.next_to(lst.line(8), RIGHT, buff=0.35)
        self.at("w:six")
        self.play(rail_while.animate.set_stroke(LILAC, 6, opacity=1), lst.lines(6, 7).animate.set_color(LILAC),
                  FadeIn(tag8, shift=0.1 * LEFT), run_time=0.6)

        # s1 · to: for j = 2 to 5, its counter ticking 2 3 4 5; downto: 5 4 3 2
        def loop_row(y, header, vals, size=26):
            h = code_tex(header).move_to([ROW_L, y, 0], aligned_edge=LEFT)
            tape = VGroup(*[N(v, size=size, color=TEAL) for v in vals])
            for k, m in enumerate(tape):
                m.move_to([TAPE_L + 0.46 * k, y, 0])
            return h, tape

        def last(row_tape, v, k, y, size=26):
            m = N(v, size=size, color=AMBER)
            m.move_to([TAPE_L + 0.46 * k, y, 0])
            if len(str(v)) > 1:
                m.align_to(row_tape[-1], LEFT).shift(RIGHT * 0.46)
            box = SurroundingRectangle(m, color=AMBER, buff=0.09, corner_radius=0.06, stroke_width=2.2)
            return VGroup(box, m)

        h1, t1 = loop_row(ROW_Y[0], r"\textbf{for} $j = 2$ \textbf{to} $5$", up)
        h2, t2 = loop_row(ROW_Y[1], r"\textbf{for} $j = 5$ \textbf{downto} $2$", down)
        self.at("w:to")
        self.play(FadeIn(h1), *stagger([FadeIn(m, shift=0.1 * RIGHT) for m in t1], lag=0.6),
                  run_time=self.fit(1.2, "w:downto"))
        self.at("w:downto")
        self.play(FadeIn(h2), *stagger([FadeIn(m, shift=0.1 * RIGHT) for m in t2], lag=0.6),
                  run_time=self.fit(1.2, "w:past"))

        # past the bound: each counter steps once more and stays, in amber: 6 and 1
        e1 = last(t1, end_up, 4, ROW_Y[0])
        e2 = last(t2, end_down, 4, ROW_Y[1])
        self.at("w:past")
        self.play(FadeIn(e1, shift=0.1 * RIGHT), FadeIn(e2, shift=0.1 * RIGHT), run_time=0.6)

        # n plus one: a third row, for j = 2 to n, ends at n + 1
        h3, t3 = loop_row(ROW_Y[2], r"\textbf{for} $j = 2$ \textbf{to} $n$", ["2", "3", "…", "n"])
        e3 = last(t3, "n+1", 4, ROW_Y[2])
        self.at("w:n plus one")
        self.play(FadeIn(h3), *stagger([FadeIn(m, shift=0.1 * RIGHT) for m in [*t3, e3]], lag=0.5),
                  run_time=self.fit(1.0, "s2"))

        # s2 · comment: line 3 greys, its // lit lilac
        self.at("w:comment")
        self.play(lst.line(3)[1].animate.set_color(DIM), lst.line(3)[0].animate.set_color(LILAC), run_time=0.5)

        # s3 · the rows go; objects: a slate box with two attribute slots (illustration)
        rows = VGroup(h1, t1, e1, h2, t2, e2, h3, t3, e3)
        self.at("s3")
        self.play(FadeOut(rows), run_time=0.4)

        s_len = N("length: 6", size=26, color=PAPER)
        s_f = VGroup(N("f:", size=26, color=PAPER), N("1", size=26, color=PAPER)).arrange(RIGHT, buff=0.2)
        slots = VGroup(s_len, s_f).arrange(DOWN, aligned_edge=LEFT, buff=0.34)
        obj_box = RoundedRectangle(corner_radius=0.12, width=2.5, height=1.35).set_stroke(SLATE, 2).set_fill(GRID, 1)
        obj_box.move_to(OBJ_C)
        slots.move_to(obj_box).align_to(obj_box, LEFT).shift(0.3 * RIGHT)
        divider = Line(obj_box.get_left(), obj_box.get_right()).set_stroke(HAIR, 1.6)
        obj_ill = note("illustration").next_to(obj_box, DOWN, buff=0.1).align_to(obj_box, RIGHT)
        obj = VGroup(obj_box, divider, slots)
        self.at("w:objects")
        self.play(FadeIn(obj, shift=0.15 * DOWN), FadeIn(obj_ill), run_time=0.6)

        # like A dot length: the length slot flashes
        self.at("w:length")
        self.play(s_len.animate(rate_func=there_and_back).set_color(TEAL).scale(1.12), run_time=0.6)

        # pointer to it: a tag x joined to the box by a straight line
        tx = var_tag("x").move_to([TAG_X, OBJ_C[1] + 0.5, 0])
        ty = var_tag("y").move_to([TAG_X, OBJ_C[1] - 0.6, 0])
        lx = Line(tx.get_right(), obj_box.get_left() + UP * 0.3).set_stroke(SLATE, 2.5)
        ly = Line(ty.get_right(), obj_box.get_left() + DOWN * 0.3).set_stroke(SLATE, 2.5)
        self.at("w:pointer")
        self.play(FadeIn(tx), Create(lx), run_time=0.6)

        # y equals x: a second tag, its line to the same box
        self.at("w:y")
        self.play(FadeIn(ty), Create(ly), run_time=0.6)

        # setting x dot f to three: the slot changes through x; three as well: y's line pulses, y.f = 3
        f3 = N("3", size=26, color=TEAL).move_to(s_f[1])
        xf = N("x.f = 3", size=22, color=TEAL).next_to(tx, UP, buff=0.16)
        self.at("w:three")
        self.play(ReplacementTransform(s_f[1], f3), lx.animate(rate_func=there_and_back).set_stroke(TEAL, 5),
                  FadeIn(xf), run_time=0.6)
        yf = N("y.f = 3", size=22, color=TEAL).next_to(ty, DOWN, buff=0.16)
        self.at("w:three#2")
        self.play(ly.animate(rate_func=there_and_back).set_stroke(TEAL, 6), FadeIn(yf), run_time=0.7)

        # s4 · the footer (on screen only); by value: a called procedure's frame gets a copy of x, aimed at the same box
        foot = VGroup(T("variables are local · i = j = e assigns both · by sets a step", size=20, color=DIM),
                      T("return can hand back several values · error: the caller handles it", size=20, color=DIM))
        foot.arrange(DOWN, buff=0.12).move_to([0, -2.78, 0])
        self.at("s4")
        self.play(FadeIn(foot), run_time=0.5)

        frame = RoundedRectangle(corner_radius=0.1, width=1.2, height=0.86).set_stroke(LILAC, 2).set_fill(LILAC, 0.06)
        frame.move_to([OBJ_C[0] - 0.1, -0.15, 0])                  # below the object, its copy of x aimed straight up
        f_lab = T("called procedure", size=20, color=LILAC, slant=ITALIC).next_to(frame, LEFT, buff=0.2)
        tx2 = var_tag("x").move_to(frame)
        lx2 = Line(tx2.get_top(), [tx2.get_x(), obj_box.get_bottom()[1], 0]).set_stroke(SLATE, 2.5)
        self.at("w:by")
        self.play(FadeIn(frame), FadeIn(f_lab), TransformFromCopy(tx, tx2), run_time=0.5)
        self.play(Create(lx2), run_time=self.fit(0.4, "w:short-circuit"))

        # short-circuit: two gates; with x = NIL the first swings shut in red, the second is never evaluated
        g1 = VGroup(X(r"x \ne \textsc{nil}", color=INK, size=32))
        g2 = VGroup(X(r"x.f = y", color=INK, size=32))
        for g in (g1, g2):
            b = RoundedRectangle(corner_radius=0.08, width=g[0].width + 0.4, height=0.66).set_stroke(SLATE, 2)
            g.add_to_back(b.move_to(g[0]))
        g1.move_to([2.35, -1.4, 0])
        g2.move_to([5.35, -1.4, 0])
        path = Arrow(g1.get_right(), g2.get_left(), buff=0.08, color=SLATE, stroke_width=3, tip_length=0.18)
        given = mixed("with ", r"$x = \textsc{nil}$", size=22, color=DIM).next_to(g1, UP, buff=0.18).align_to(g1, LEFT)
        pivot = path.get_start() + RIGHT * 0.45
        arm0 = Line(pivot + LEFT * 0.3, pivot + RIGHT * 0.3).set_stroke(SLATE, 3)   # lies along the path: the gate is open
        arm = arm0.copy()
        never = note("never evaluated").next_to(g2, DOWN, buff=0.14)

        def swing(m, a):                    # the gate swings across the path and turns red
            m.become(arm0.copy().rotate(smooth(a) * PI / 2, about_point=pivot)
                     .set_stroke(interpolate_color(ManimColor(SLATE), ManimColor(RED), a), 3 + 3 * a))

        self.at("w:short-circuit")
        self.play(FadeIn(g1), FadeIn(g2), GrowArrow(path), FadeIn(given), FadeIn(arm), run_time=0.45)
        self.play(g1[0].animate.set_stroke(RED, 3), UpdateFromAlphaFunc(arm, swing),
                  g2.animate.set_opacity(0.35), FadeIn(never), run_time=0.6)
        self.finish()
