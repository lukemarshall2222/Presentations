"""F12 · Input size and running time (S4.2). Device: a different ruler for each kind of input."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

TN_POS = np.array([-5.65, 2.45, 0])      # T(n), top left, for the whole scene
COL_X = (-4.3, 0.15, 4.55)               # the three kinds of input: items, bits, a graph
TOP_Y = 2.45                             # the rulers' row at the end


def ruler(length, units, color=TEAL, tick=0.16):
    """A straight teal ruler: a line with end ticks and a small tick at each unit."""
    g = VGroup(Line(ORIGIN, RIGHT * length))
    for k in range(units + 1):
        h = tick if k in (0, units) else tick * 0.6
        x = length * k / units
        g.add(Line([x, 0, 0], [x, h, 0]))
    return g.set_stroke(color, 3)


def moves(values):
    return sum(len(p["moved"]) for p in passes(values).values())


class F12(Base):
    def construct(self):
        A, B = [1, 2, 3, 5, 4, 6], [6, 5, 4, 3, 2, 1]
        assert (moves(A), moves(B)) == (1, 15)
        b1, b2 = bin(1234)[2:], bin(5678)[2:]
        assert (b1, b2) == ("10011010010", "1011000101110") and len(b1) + len(b2) == 24

        # Bigger inputs take longer: a tall stack of keys and a short one
        def stack(k):
            return VGroup(*[Square(0.38).set_stroke(BLUE, 2).set_fill(BLUE, 0.12) for _ in range(k)]).arrange(UP, buff=0.05)

        tall, short = stack(7), stack(3)
        tall.move_to([-5.85, -1.6, 0], aligned_edge=DOWN)
        short.move_to([-5.2, -1.6, 0], aligned_edge=DOWN)
        self.at("w:bigger")
        self.play(GrowFromEdge(tall, DOWN), GrowFromEdge(short, DOWN), run_time=0.7)

        # one size: two six-key arrays; how sorted: each gets a tally of its moves (1, and 15)
        sa = ArrayStrip(A, index=False)
        sb = ArrayStrip(B, index=False)
        sa.shift([-1.0 - sa.boxes.get_center()[0], 0.75 - sa.boxes.get_center()[1], 0])
        sb.shift([-1.0 - sb.boxes.get_center()[0], -0.75 - sb.boxes.get_center()[1], 0])
        self.at("w:one")
        self.play(FadeIn(sa, shift=0.1 * DOWN), FadeIn(sb, shift=0.1 * DOWN), run_time=0.6)
        ta = Tally(rows=("moves",), corner=False)
        tb = Tally(rows=("moves",), corner=False)
        ta.next_to(sa.boxes, RIGHT, buff=0.45)
        tb.next_to(sb.boxes, RIGHT, buff=0.45)
        self.at("w:how")
        self.play(FadeIn(ta), FadeIn(tb), run_time=0.35)
        self.play(ta.mark("moves", 1), tb.mark("moves", 15, lag=0.25), run_time=self.fit(1.3, "w:so"))

        # input's size: T(n), the n lit teal
        tn = X(r"T(", r"n", r")", color=INK, size=46).move_to(TN_POS)
        tn[1].set_color(TEAL)
        self.at("w:input's")
        self.play(Write(tn), run_time=0.6)

        # s1 · the strips go; number of items: six cards in a row, a teal ruler under them: n = 6
        self.at("s1")
        self.play(FadeOut(VGroup(tall, short, sa, sb, ta, tb)), run_time=0.5)
        cards = VGroup(*[PlayingCard(v).scale(0.52) for v in FIG22]).arrange(RIGHT, buff=0.07)
        cards.move_to([COL_X[0], 0.65, 0])
        r_items = ruler(cards.width, 6).next_to(cards, DOWN, buff=0.18)
        l_items = X(r"n = 6", color=TEAL, size=36).next_to(r_items, DOWN, buff=0.14)
        self.at("w:number")
        self.play(LaggedStart(*[FadeIn(c, shift=0.2 * DOWN) for c in cards], lag_ratio=0.12), run_time=0.6)
        self.play(Create(r_items), FadeIn(l_items), run_time=self.fit(0.5, "s2"))

        # s2 · multiplying: 1234 x 5678 (for example); the number of bits: each factor unrolls into binary;
        # bits: a ruler under each, 11 and 13, summed to n = 24 bits
        prod = X(r"1234", r"\times", r"5678", color=BLUE, size=42).move_to([COL_X[1], 1.45, 0])
        prod[1].set_color(INK)
        ex = note("for example").next_to(prod, UP, buff=0.12)
        self.at("w:multiplying")
        self.play(FadeIn(prod), FadeIn(ex), run_time=0.5)
        rows = []
        for k, (b, y) in enumerate(((b1, 0.55), (b2, -0.55))):
            d = VGroup(*[N(ch, size=24, color=BLUE) for ch in b]).arrange(RIGHT, buff=0.06)
            d.move_to([COL_X[1], y, 0])
            rows.append(d)
        self.at("w:number#2")
        unroll = [TransformFromCopy(prod[2 * k], ch) for k in (0, 1) for ch in rows[k]]
        self.play(*stagger(unroll, lag=0.08), run_time=self.fit(0.65, "w:bits"))
        rr = [ruler(d.width, len(d)).next_to(d, DOWN, buff=0.1) for d in rows]
        rl = [N(len(d), size=24, color=TEAL).next_to(r, RIGHT, buff=0.15) for d, r in zip(rows, rr)]
        total = mixed_parts(X(r"n = 11 + 13 = 24", color=TEAL, size=34), " bits", size=24)
        total[1].set_color(TEAL)
        total.move_to([COL_X[1], -1.55, 0])
        self.at("w:bits")
        self.play(*[Create(r) for r in rr], *[FadeIn(l) for l in rl], FadeIn(total), run_time=self.fit(0.7, "w:graph"))

        # s3 · a graph: five dots and six plain lines (for example); vertices and edges: V = 5, E = 6
        pts = [np.array([COL_X[2], 0.75, 0]) + 0.95 * np.array([math.cos(a), math.sin(a), 0])
               for a in (PI / 2 + k * TAU / 5 for k in range(5))]
        edges = [(0, 1), (1, 2), (2, 3), (3, 4), (4, 0), (0, 2)]
        lines = VGroup(*[Line(pts[a], pts[b]).set_stroke(SLATE, 2.5) for a, b in edges])
        dots = VGroup(*[Dot(p, radius=0.1, color=PAPER) for p in pts])
        gnote = note("for example").next_to(VGroup(lines, dots), UP, buff=0.12)
        self.at("w:graph")
        self.play(Create(lines), FadeIn(dots), FadeIn(gnote), run_time=0.6)
        unit = 0.34
        rv = ruler(5 * unit, 5).move_to([COL_X[2] - 1.0, -0.55, 0], aligned_edge=LEFT)
        re_ = ruler(6 * unit, 6).move_to([COL_X[2] - 1.0, -1.15, 0], aligned_edge=LEFT)
        lv = X(r"V = 5", color=TEAL, size=34).next_to(rv, RIGHT, buff=0.2)
        le = X(r"E = 6", color=TEAL, size=34).next_to(re_, RIGHT, buff=0.2)
        assert len(dots) == 5 and len(lines) == 6
        self.at("w:vertices")
        self.play(Create(rv), FadeIn(lv), Create(re_), FadeIn(le), run_time=0.7)

        # s4 · primitive steps: the rulers shrink to a row at the top; the listing sets
        def top_tag(tex, units):
            r = ruler(units * 0.12, units, tick=0.12)
            lab = X(tex, color=TEAL, size=30)
            return VGroup(r, lab).arrange(RIGHT, buff=0.16)

        t1 = top_tag(r"n = 6", 6)
        t2 = VGroup(top_tag(r"n = 24", 12), T("bits", size=22, color=TEAL)).arrange(RIGHT, buff=0.1)
        t3 = top_tag(r"V = 5,\ E = 6", 6)
        tops = VGroup(t1, t2, t3).arrange(RIGHT, buff=0.75).move_to([0.9, TOP_Y, 0])
        lst = Listing(size=28)
        lst.shift([-0.75 - lst.box.get_center()[0], -0.45 - lst.box.get_center()[1], 0])
        self.at("w:primitive")
        self.play(ReplacementTransform(VGroup(r_items, l_items), t1), ReplacementTransform(VGroup(*rr, *rl, total), t2),
                  ReplacementTransform(VGroup(rv, lv, re_, le), t3),
                  FadeOut(VGroup(cards, prod, ex, *rows, lines, dots, gnote)), run_time=0.8)
        self.play(FadeIn(lst, shift=0.15 * UP), run_time=0.6)

        # line i: teal price tags hang on the lines, line 3 tagged 0; c sub i: line 5's tag pulses twice
        tags = lst.price_tags(["c_1", "c_2", "0", "c_4", "c_5", "c_6", "c_7", "c_8"], size=28)
        self.at("w:line")
        self.play(LaggedStart(*[FadeIn(t, shift=0.15 * LEFT) for t in tags], lag_ratio=0.12), run_time=0.9)
        self.at("w:c sub i")
        for _ in range(2):
            self.play(tags[4].animate(rate_func=there_and_back).scale(1.3), run_time=0.4)
        self.finish()
