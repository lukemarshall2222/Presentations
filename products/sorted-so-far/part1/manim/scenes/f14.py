"""F14 · The best case (S5.2). Device: each key glances left once; five glances, no moves."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from kit import *
import f13 as _f13                            # F13's layout constants: this scene opens on F13's last frame

SUM_Y, SUM_SIZE = 2.55, 30                    # the top of the frame, where F15 picks T(n) up
START_C, START_SIZE = np.array([0, _f13.SUM_Y, 0]), 30    # where F13 leaves T(n): under its table, T(n) boxed teal
STRIP_C = np.array([0, 0.45, 0])
GLANCE_DY = 0.3                               # the glance lines hang this far below the cells


def swap_tj(tsum, s, size=SUM_SIZE):
    """New parts to ReplacementTransform tsum.tj into: s set where each t_j was, on the sum's baseline."""
    parts = [r"T(n)", r"=", r"c_1 n", r"+", r"c_2(n-1)", r"+", r"c_4(n-1)", r"+", r"c_5 \sum", s,
             r"+", r"c_6 \sum (", s, r"- 1)", r"+", r"c_7 \sum (", s, r"- 1)", r"+", r"c_8(n-1)"]
    ref = X(*parts, size=size)
    ref.shift(tsum[0].get_center() - ref[0].get_center())
    out = []
    for k, old in zip((9, 12, 16), tsum.tj):
        m = ref[k].copy()
        m.set_x(old.get_x())
        out.append(m)
    return out


def rewrite(lhs, old_rhs, parts, size=SUM_SIZE):
    """Rewrite the right-hand side in place (the new formula centred at the top): T(n) = slides to its new place and
    only the right-hand side is replaced."""
    new = X(r"T(n)", r"=", *parts, size=size).move_to([0, SUM_Y, 0])
    return new, [lhs.animate.move_to(VGroup(new[0], new[1])), ReplacementTransform(old_rhs, VGroup(*new[2:]))]


def f13_end_state():
    """F13's last frame, rebuilt as F13 builds it: the cost and times table (its listing rows, row 3 dim, the cost
    and times cells emptied into T(n)), the t_j definition tag, and T(n) under the table with T(n) boxed teal."""
    lst = Listing()
    lst.shift([-6.62 - lst.box.get_left()[0], -0.2 - lst.box.get_center()[1], 0])
    rows = [VGroup(lst.nums[k], lst.code[k], lst.struts[k]).copy() for k in range(8)]
    ph_c = [X(s, color=TEAL, size=34).set_opacity(0) for s in _f13.COSTS]
    ph_t = [X(s, color=INK, size=34).set_opacity(0) for s in _f13.TIMES]
    heads = [lst.header.copy(), T("cost", size=26, color=DIM), T("times", size=26, color=DIM)]
    table = MobjectTable([[r, a, b] for r, a, b in zip(rows, ph_c, ph_t)], col_labels=heads, v_buff=0.1, h_buff=0.45,
                         arrange_in_grid_config={"col_alignments": "lcc"},
                         line_config={"stroke_color": SLATE, "stroke_width": 1.5})
    table.shift([_f13.TABLE_L - table.get_left()[0], _f13.TABLE_TOP - table.get_top()[1], 0])
    rows[2].set_color(DIM)
    dfn = mixed_parts(X(r"t_j", color=TEAL, size=36), " = how many times line 5 runs for this ", X(r"j", size=36), size=24)
    dbox = RoundedRectangle(corner_radius=0.08, width=dfn.width + 0.36, height=dfn.height + 0.24)
    dbox.set_stroke(TEAL, 1.6).set_fill(TEAL, 0.07)
    dtag = VGroup(dbox, dfn.move_to(dbox)).move_to([2.6, 2.72, 0])
    tsum = tn_sum(size=START_SIZE).move_to(START_C)
    return table, dtag, tsum, boxed(tsum.lhs, buff=0.1)


def stagger_groups(groups, lag=0.6):
    """stagger() for groups of animations that share one window each (a flat list, so no AnimationGroup wraps strip
    cells and redraws a box over its value)."""
    out = []
    n = len(groups)
    w = 1.0 / (1 + (n - 1) * lag)
    for k, g in enumerate(groups):
        s0 = k * lag * w
        for a in g:
            a = prepare_animation(a)
            a.rate_func = squish_rate_func(a.rate_func, s0, min(1.0, s0 + w))
            out.append(a)
    return out


class F14(Base):
    def construct(self):
        n = 6
        srt = list(range(1, n + 1))
        P = passes(srt)
        assert [P[j]["tests"] for j in range(2, n + 1)] == [1] * (n - 1)       # t_j = 1
        assert sum(len(P[j]["moved"]) for j in P) == 0
        # every line costing 1: line 1 n times, lines 2, 4, 8 n - 1, line 5 sum t_j = n - 1, lines 6-7 never
        assert n + 3 * (n - 1) + (n - 1) == 5 * n - 4 == 26

        # F13's end state: the table, the t_j tag, and the running time with T(n) boxed teal
        table, dtag, tsum, tbox = f13_end_state()
        self.add(table, dtag, tsum, tbox)

        # which input: the table clears and T(n) rises to the top of the frame
        top = tn_sum(size=SUM_SIZE).move_to([0, SUM_Y, 0])
        self.at("w:which")
        self.play(FadeOut(table), FadeOut(dtag), tsum.animate.become(top),
                  tbox.animate.scale(SUM_SIZE / START_SIZE).move_to(top[0]).set_stroke(opacity=0), run_time=0.8)
        self.remove(tbox)
        tsum.lhs, tsum.tj = tsum[0], [tsum[9], tsum[12], tsum[16]]

        # s1 · already sorted: the strip sets, 1 2 3 4 5 6, all amber
        strip = ArrayStrip(srt, cell=0.95, buff=0.1, size=38)
        strip.shift(STRIP_C - strip.boxes.get_center())
        for m in strip.vals:
            m.set_color(AMBER)
        # (the empty cells set on "best case", so the frame is not bare; the sorted keys drop in on "already sorted")
        self.at("w:best")
        self.play(FadeIn(strip.boxes), FadeIn(strip.idx), run_time=0.5)
        self.at("w:already")
        self.play(*stagger([FadeIn(m, shift=0.2 * DOWN) for m in strip.vals], lag=0.3),
                  *strip.tint_sorted(1, n, skip=tuple(range(1, n + 1))), run_time=0.6)

        # looks left once: keys 2..6 each cast a short teal dashed line to the left neighbour, which flashes <=
        y = strip.boxes.get_bottom()[1] - GLANCE_DY
        glances, les, flashes = [], VGroup(), []
        for k in range(2, n + 1):
            assert strip.values()[k - 2] <= strip.values()[k - 1]
            a = [strip.pos(k)[0] - 0.16, y, 0]
            b = [strip.pos(k - 1)[0] + 0.16, y, 0]
            g = DashedLine(a, b, dash_length=0.07).set_stroke(TEAL, 3)
            le = X(r"\le", color=TEAL, size=46).move_to([(a[0] + b[0]) / 2, y - 0.4, 0])
            glances.append(g)
            les.add(le)
            flashes.append([Create(g), FadeIn(le, scale=0.6),
                            strip.cell(k - 1).animate(rate_func=there_and_back).set_stroke(TEAL, 5)])
        self.at("w:looks")
        self.play(*stagger_groups(flashes, lag=0.6), run_time=1.3)

        # stays put: nothing moves; the tally pad sets, five marks in tests, none in moves
        tally = Tally()
        self.at("w:stays")
        self.play(FadeIn(tally), run_time=0.4)
        self.play(tally.mark("tests", n - 1), run_time=0.8)

        # one, for every j: every t_j in T(n) becomes 1
        ones = swap_tj(tsum, "1")
        self.at("w:one")
        self.play(*[ReplacementTransform(a, b) for a, b in zip(tsum.tj, ones)], run_time=0.5)
        for k, b in zip((9, 12, 16), ones):
            tsum.submobjects[k] = b

        # s2 · add it up: the sum collects, then a times n, plus b
        lhs = VGroup(tsum[0], tsum[1])
        self.at("w:add")
        new, an = rewrite(lhs, VGroup(*tsum[2:]), [r"(c_1+c_2+c_4+c_5+c_8)\,n - (c_2+c_4+c_5+c_8)"])
        self.play(*an, run_time=0.8)
        self.at("w:a times n")
        new2, an = rewrite(lhs, VGroup(*new[2:]), [r"an + b"])
        self.play(*an, run_time=0.6)

        # s3 · linear in n; every cost 1: 26 steps; five while-tests (the bundle pulses); not a single move: 0
        cap = T("linear in n", size=24, color=DIM, slant=ITALIC)
        cap.next_to(new2, RIGHT, buff=0.5).align_to(new2, DOWN).shift(0.02 * DOWN)
        self.at("w:linear")
        self.play(FadeIn(cap), run_time=0.5)
        nt = mixed("every cost 1:  ", r"$5n - 4 = 26$", "  steps for n = 6", size=22, color=DIM)
        nt.move_to([-6.35 + nt.width / 2, -2.72, 0])
        self.at("w:six")
        self.play(FadeIn(nt), run_time=0.5)
        self.at("w:five")
        self.play(tally.bundle("tests", 0).animate(rate_func=there_and_back).set_stroke(INK, 5).scale(1.15),
                  les.animate(rate_func=there_and_back).scale(1.2), run_time=0.6)
        zero = N("0", size=24, color=TEAL)
        zero.move_to(tally.slot("moves") + RIGHT * zero.width / 2)
        self.at("w:single")
        self.play(FadeIn(zero, scale=0.7), run_time=0.4)
        self.finish()
