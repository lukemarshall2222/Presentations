"""F11 · The random-access machine (S4.1). Device: the sort instruction that won't fit the rack."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

PANEL_C = np.array([-4.5, 0.05, 0])     # the machine panel
PANEL_W, PANEL_H = 3.7, 2.9
PROC_C = PANEL_C + np.array([0, 0.75, 0])
RACK_L, RACK_R = -0.15, 6.5              # the rack's posts
SHELF_Y = [1.6, 0.7, -0.2]             # shelf lines (tiles stand on them)
REG_Y = -1.2                             # the word register
MEM_Y = -2.2                             # the long memory row

SHELVES = [["add", "sub", "mul", "div", "mod", "floor", "ceil"], ["load", "store", "copy"], ["branch", "call", "return"]]


def tile(name, color=SLATE, size=20):
    t = N(name, size=size, color=INK)
    box = RoundedRectangle(corner_radius=0.06, width=t.width + 0.26, height=0.42).set_stroke(color, 1.8)
    box.set_fill(color, 0.16)
    return VGroup(box, t.move_to(box))


def stopwatch(r=0.24, color=TEAL):
    face = Circle(radius=r).set_stroke(color, 3)
    crown = Rectangle(width=0.12, height=0.08).set_stroke(color, 2.5).next_to(face, UP, buff=0.02)
    hand = Line(face.get_center(), face.get_center() + r * 0.7 * np.array([0.5, 0.86, 0])).set_stroke(color, 3)
    return VGroup(face, crown, hand)


class F11(Base):
    def construct(self):
        n = 10 ** 6
        bits = bin(n)[2:]
        assert len(bits) == 20 and math.isclose(math.log2(n), 19.93, abs_tol=0.005)

        # Analysing an algorithm: the title; time: a teal stopwatch beside it
        title = T("analysis", size=36, color=INK).move_to([-6.3, 2.55, 0], aligned_edge=LEFT)
        sw = stopwatch().next_to(title, RIGHT, buff=0.3)
        self.at("w:analysing")
        self.play(FadeIn(title, shift=0.1 * DOWN), run_time=0.5)
        self.at("w:time")
        self.play(FadeIn(sw, scale=0.7), run_time=0.4)

        # the random-access machine: a slate panel with a memory grid and one processor lamp
        panel = RoundedRectangle(corner_radius=0.14, width=PANEL_W, height=PANEL_H).set_stroke(SLATE, 2).set_fill(GRID, 1)
        panel.move_to(PANEL_C)
        proc = RoundedRectangle(corner_radius=0.08, width=2.2, height=0.8).set_stroke(SLATE, 2).set_fill(BG, 1)
        proc.move_to(PROC_C)
        lamp = Circle(radius=0.16).set_stroke(SLATE, 2).set_fill(HAIR, 1).move_to(proc.get_left() + RIGHT * 0.36)
        proc_lab = T("processor", size=20, color=DIM).next_to(lamp, RIGHT, buff=0.2)
        mem = VGroup(*[Square(0.3).set_stroke(SLATE, 1.4).set_fill(BG, 1) for _ in range(24)])
        mem.arrange_in_grid(3, 8, buff=0.06).move_to(PANEL_C + DOWN * 0.55)
        ram_cap = mixed("random-access machine ", "(RAM)", size=22, color=INK).next_to(panel, DOWN, buff=0.16)
        machine = VGroup(panel, proc, lamp, proc_lab, mem)
        self.at("w:random-access")
        self.play(FadeIn(machine), FadeIn(ram_cap), run_time=0.7)

        # one instruction after another: a single file of tiles feeds the processor, the lamp blinking once each
        names = ["load", "add", "store", "branch"]
        q = [tile(nm) for nm in names]
        door = proc.get_right() + RIGHT * 0.05
        slots = [door + RIGHT * (0.8 + 1.2 * k) for k in range(len(q))]
        for t_, p in zip(q, slots):
            t_.move_to(p)
        self.at("w:running")
        self.play(LaggedStart(*[FadeIn(t_, shift=0.3 * LEFT) for t_ in q], lag_ratio=0.15), run_time=0.5)
        self.at("w:one instruction")
        stop = self.key_time("s1") - 0.1
        step = (stop - self.now) / len(q)
        for k, t_ in enumerate(q):
            rest = q[k + 1:]
            self.play(t_.animate.move_to(proc.get_center()).scale(0.6).set_opacity(0),
                      *[r.animate.move_to(slots[i]) for i, r in enumerate(rest)],
                      lamp.animate(rate_func=there_and_back).set_fill(TEAL, 1), run_time=min(0.55, step))
            self.remove(t_)

        # s1 · the rack: arithmetic, moving data, control
        posts = VGroup(Line([RACK_L, SHELF_Y[-1] - 0.05, 0], [RACK_L, SHELF_Y[0] + 0.78, 0]),
                       Line([RACK_R, SHELF_Y[-1] - 0.05, 0], [RACK_R, SHELF_Y[0] + 0.78, 0]))
        shelves = VGroup(*[Line([RACK_L, y, 0], [RACK_R, y, 0]) for y in SHELF_Y])
        rack = VGroup(posts, shelves).set_stroke(SLATE, 3)
        rack_lab = T("instructions", size=22, color=DIM).next_to(posts[0], UP, buff=0.1).align_to(posts[0], LEFT)
        self.at("s1")
        self.play(Create(rack), FadeIn(rack_lab), run_time=0.6)

        rows = []
        for y, names in zip(SHELF_Y, SHELVES):
            row = VGroup(*[tile(nm) for nm in names]).arrange(RIGHT, buff=0.1)
            row.move_to([RACK_L + 0.18 + row.width / 2, y + 0.21 + 0.03, 0])
            rows.append(row)
        assert rows[0].get_right()[0] < RACK_R - 0.1
        for word, row, nxt in (("arithmetic", rows[0], "w:moving"), ("moving", rows[1], "w:control"),
                               ("control", rows[2], "w:like")):
            self.at("w:" + word)
            self.play(LaggedStart(*[FadeIn(t_, shift=0.25 * DOWN) for t_ in row], lag_ratio=0.12),
                      run_time=self.fit(0.8, nxt))

        # constant time: every tile gets a small teal 1
        def one_tag(t_):
            return N("1", size=20, color=TEAL).next_to(t_, UP, buff=0.04).align_to(t_, RIGHT)

        tags = VGroup(*[one_tag(t_) for row in rows for t_ in row])
        self.at("w:constant")
        self.play(LaggedStart(*[FadeIn(g, scale=0.6) for g in tags], lag_ratio=0.05), run_time=0.7)

        # s2 · sorts: a red tile 'sort' slides toward the rack; one step: it sits in the gap, a teal 1 on it;
        # nothing: pushed back out with a red cross, and gone
        srt = tile("sort", color=RED)
        gap_c = np.array([rows[1].get_right()[0] + 0.25 + srt.width / 2, rows[1].get_center()[1], 0])
        srt.move_to([7.6, gap_c[1], 0])
        self.add(srt)
        self.at("w:sorts")
        self.play(srt.animate.move_to(gap_c + RIGHT * 1.6), run_time=0.6)
        st1 = one_tag(srt.copy().move_to(gap_c))
        self.at("w:one step")
        self.play(srt.animate.move_to(gap_c), run_time=0.4)
        self.play(FadeIn(st1, scale=0.6), run_time=0.3)
        x_mark = cross(s=0.32).next_to(srt.copy().move_to(gap_c + RIGHT * 1.6), RIGHT, buff=0.12)
        self.at("w:nothing")
        self.play(srt.animate.shift(RIGHT * 1.6), st1.animate.shift(RIGHT * 1.6), run_time=0.3)
        self.play(FadeIn(x_mark, scale=1.3), run_time=0.25)
        self.play(FadeOut(VGroup(srt, st1, x_mark), shift=0.4 * RIGHT), run_time=0.35)

        # s3 · log n bits: a word register of 20 bit cells (n = 10^6, c = 1), with the one-time caption for lg
        cells = VGroup(*[Square(0.26).set_stroke(SLATE, 1.6).set_fill(BG, 1) for _ in bits]).arrange(RIGHT, buff=0.03)
        cells.move_to([RACK_L + 0.25 + cells.width / 2, REG_Y, 0])
        digits = VGroup(*[N(b, size=20, color=PAPER).move_to(c) for b, c in zip(bits, cells)])
        reg_frame = SurroundingRectangle(cells, buff=0.06, corner_radius=0.05).set_stroke(SLATE, 2)
        word = VGroup(cells, digits, reg_frame)
        w_lab = mixed("a word: ", r"$c \lg n$", " bits", size=22, color=INK)
        w_lab.next_to(reg_frame, UP, buff=0.14).align_to(reg_frame, LEFT)
        w_num = mixed(r"$n = 10^6$", ": ", r"$\lg n \approx 19.93$", ", 20 cells (c = 1)", size=20, color=DIM)
        w_num.next_to(reg_frame, DOWN, buff=0.12).align_to(reg_frame, LEFT)
        lg_cap = note("lg = log base 2").next_to(w_lab, RIGHT, buff=0.4)
        self.at("w:log")
        self.play(FadeIn(word), FadeIn(w_lab), FadeIn(w_num), FadeIn(lg_cap), run_time=0.6)

        # index the input: a teal pointer from the register reaches the last cell of a long dim memory row
        mrow = VGroup(*[Square(0.2).set_stroke(SLATE, 1.2, opacity=0.5) for _ in range(26)]).arrange(RIGHT, buff=0.04)
        mrow.move_to([(RACK_L + RACK_R) / 2 - 0.9, MEM_Y, 0])
        dots = N("…", size=20, color=DIM).move_to(mrow[13])
        mrow[13].set_stroke(opacity=0)
        last = mrow[-1]
        m_lab = note("the input: 1,000,000 cells").next_to(mrow, DOWN, buff=0.1).align_to(mrow, LEFT)
        ptr = Arrow(reg_frame.get_right() + DOWN * 0.05, last.get_top() + UP * 0.02, buff=0.06, color=TEAL,
                    stroke_width=4, tip_length=0.18)
        self.at("w:index")
        self.play(FadeIn(mrow), FadeIn(dots), FadeIn(m_lab), run_time=0.35)
        self.play(GrowArrow(ptr), last.animate.set_stroke(TEAL, 2.4, opacity=1), run_time=0.5)

        # no more: the register tries to stretch, and snaps back with a red edge
        self.at("w:no more")
        self.play(word.animate(rate_func=there_and_back).stretch(1.14, 0, about_edge=LEFT), run_time=0.6)
        self.play(reg_frame.animate.set_stroke(RED, 3), run_time=self.fit(0.25, "s4"))

        # s4 · caches and virtual memory: two dim icons by the machine, struck through, not modelled
        def icon(text):
            t = T(text, size=20, color=DIM)
            b = RoundedRectangle(corner_radius=0.06, width=t.width + 0.3, height=0.44).set_stroke(SLATE, 1.4, opacity=0.6)
            return VGroup(b, t.move_to(b))

        icons = VGroup(icon("cache"), icon("virtual memory")).arrange(RIGHT, buff=0.25)
        icons.move_to([PANEL_C[0], -2.35, 0])
        strikes = VGroup(*[Line(i.get_left() + LEFT * 0.05, i.get_right() + RIGHT * 0.05).set_stroke(SLATE, 2) for i in icons])
        nm = note("not modelled").next_to(icons, DOWN, buff=0.1)
        self.at("w:caches")
        self.play(FadeIn(icons), run_time=0.4)
        self.play(Create(strikes), FadeIn(nm), run_time=0.45)

        # performance well: a green tick by the machine
        ok = check(s=0.42).next_to(panel, RIGHT, buff=0.15).align_to(panel, UP)
        self.at("w:performance")
        self.play(Create(ok), run_time=0.4)
        self.finish()
