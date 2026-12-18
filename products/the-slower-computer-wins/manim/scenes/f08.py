"""F08 · Any language, if precise (S2.2). Device: one procedure in three scripts, each leaving the same trace;
the vague script leaves none."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

COLS = [-4.4, 0.0, 4.4]
CARD_Y = 0.95
STRIP_Y = -0.82
TRACE_Y = -1.5
CELL = 0.42
SWAPS = [2, 3, 4, 1, 0]          # neighbour swaps (p, p+1) that swapping neighbours makes on 31 41 59 26 41 58


def bubble_swaps(vals):
    v = list(vals)
    out = []
    changed = True
    while changed:
        changed = False
        for i in range(len(v) - 1):
            if v[i] > v[i + 1]:
                v[i], v[i + 1] = v[i + 1], v[i]
                out.append(i)
                changed = True
    return out


assert bubble_swaps(INSTANCE) == SWAPS


def code_card():
    lines = ["for p in range(n):", "  for i in range(n-1):", "    if a[i] > a[i+1]:", "      swap(a, i, i+1)"]
    g = VGroup(*[Text(l, font=MONO, font_size=20, color=INK) for l in lines]).arrange(DOWN, aligned_edge=LEFT, buff=0.1)
    # keep the indentation: Text trims leading spaces, so shift by the count of spaces
    cw = Text("m", font=MONO, font_size=20).width * 1.0
    for t, l in zip(g, lines):
        t.shift(RIGHT * (len(l) - len(l.lstrip())) * cw * 1.05)
    return card(g, pad=0.22, color=SLATE)


def circuit():
    """A sketch of compare-and-swap boxes wired in a ladder (the neighbour-swapping network on six wires)."""
    n, dy, dx = 6, 0.2, 0.2
    comps = [(i) for p in range(n - 1) for i in range(n - 1 - p)]
    width = dx * (len(comps) + 1)
    wires = VGroup(*[Line([0, -k * dy, 0], [width, -k * dy, 0]).set_stroke(SLATE, 1.6) for k in range(n)])
    boxes = VGroup()
    for j, i in enumerate(comps):
        x = dx * (j + 1)
        b = Rectangle(width=0.1, height=dy + 0.08).set_stroke(SLATE, 1.6).set_fill(GRID, 1)
        b.move_to([x, -(i + 0.5) * dy, 0])
        boxes.add(b)
    g = VGroup(wires, boxes).move_to(ORIGIN)
    return card(g, pad=0.25, color=SLATE)


class F08(Base):
    def construct(self):
        eng = card(T("repeatedly swap any two\nneighbours that are\nout of order", size=24, color=INK), pad=0.22)
        prog = code_card()
        hw = circuit()
        cards = [eng, prog, hw]
        tags = ["plain English", "computer program", "hardware design"]
        for c, x in zip(cards, COLS):
            if c.width > 3.9:
                c.scale_to_fit_width(3.9)
            c.move_to([x, CARD_Y, 0]).align_to([0, 0.02, 0], DOWN)
        ill = note("illustration").next_to(prog, UP, buff=0.08).align_to(prog, RIGHT)
        tg = [note(t, size=20).next_to(c, DOWN, buff=0.12) for t, c in zip(tags, cards)]
        strips = [InstanceStrip(INSTANCE, cell=CELL, size=20).move_to([x, STRIP_Y, 0]) for x in COLS]

        for key, k, extra in (("w:English", 0, []), ("w:program", 1, [ill]), ("w:hardware", 2, [])):
            self.at(key)
            self.play(FadeIn(cards[k], shift=0.2 * UP), FadeIn(tg[k]), FadeIn(strips[k]),
                      *[FadeIn(e) for e in extra], run_time=0.6)

        # s1 · the three strips run their procedures at once; each swap is drawn on a lilac trace under its strip
        self.at("s1")
        order = [list(st.cells) for st in strips]
        step = (CELL + 0.08)
        traces = []
        for st in strips:
            traces.append(VGroup())
        prev_pts = [None, None, None]
        swap_rt = min(0.55, self.room("w:precise") / len(SWAPS) - 1 / 15)   # all five swaps end before "precise"
        for k, p in enumerate(SWAPS):
            anims = []
            for s_i, st in enumerate(strips):
                cells = order[s_i]
                a, b = cells[p], cells[p + 1]
                anims += [a.animate(path_arc=-PI * 0.8).move_to(b.get_center()),
                          b.animate(path_arc=-PI * 0.8).move_to(a.get_center())]
                cells[p], cells[p + 1] = b, a
                x0 = st.get_left()[0] + CELL + 0.04 + p * step          # the boundary between cells p and p+1
                pt = np.array([x0, TRACE_Y - 0.28 * k - st.get_bottom()[1] + strips[0].get_bottom()[1], 0])
                pt[1] = TRACE_Y - 0.28 * k
                d = Dot(pt, radius=0.06, color=LILAC)
                piece = VGroup(d)
                if prev_pts[s_i] is not None:
                    piece.add(Line(prev_pts[s_i], pt).set_stroke(LILAC, 3))
                prev_pts[s_i] = pt
                traces[s_i].add(piece)
                anims.append(FadeIn(piece))
            self.play(*anims, run_time=swap_rt)
            self.wait(1 / 15)
    
        # on "precise:" the three traces slide together and overlap exactly
        self.at("w:precise")
        same = note("the same swaps, in the same order", size=22, color=LILAC)
        tr_g = [VGroup(*t) for t in traces]
        same.next_to(tr_g[1], DOWN, buff=0.15)
        self.play(tr_g[0].animate.move_to(tr_g[1]), tr_g[2].animate.move_to(tr_g[1]), run_time=0.7)
        self.play(FadeIn(same), run_time=0.4)

        # on "exactly" a fourth card above: its strip shudders, leaves no trace, and is tagged not precise
        self.at("w:exactly")
        vague = card(T("sort them somehow", size=24, color=INK), pad=0.2, color=SLATE)
        vstrip = InstanceStrip(INSTANCE, cell=0.4, size=19)
        row = VGroup(vague, vstrip).arrange(RIGHT, buff=0.4).move_to([0, 2.55, 0])
        self.play(FadeIn(row, shift=0.2 * DOWN), run_time=0.5)
        self.play(Wiggle(vstrip, scale_value=1.04, rotation_angle=0.03 * TAU), run_time=0.8)
        bad = T("not precise", size=22, color=RED).next_to(vstrip, RIGHT, buff=0.3)
        self.play(FadeIn(bad, shift=0.15 * LEFT), run_time=self.fit(0.4, self.tm["duration"], margin=0.0))
        self.finish()
