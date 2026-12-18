"""F10 · Bottom up (S3.2), Figure 2.4. Device: runs that rise and weld into longer runs, level by level; the last weld
is the merge from F07 (callback)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from kit import *
from _s2a import key_after

KEYS = [5, 2, 4, 7, 1, 3, 2, 6]        # Figure 2.4
U, G = 0.76, 0.22                      # one key's width in a brick; the gap between single bricks
YS = [-2.35, -1.2, -0.05, 1.1]         # the four levels, bottom up
H = 0.66
WORD = {1: "one", 2: "two", 3: "three", 4: "four", 5: "five", 6: "six", 7: "seven"}


def brick(m, x, y, kind="plain"):
    r = RoundedRectangle(corner_radius=0.1, width=m * U, height=H).move_to([x, y, 0])
    if kind == "plain":
        return r.set_stroke(SLATE, 2).set_fill(BG, 1)
    return r.set_stroke(AMBER, 2.6).set_fill(SORTED_FILL, 1)


def slot_x(cx, m, t):
    return cx + (t - (m - 1) / 2) * U


class Run:
    def __init__(self, box, toks, vals, x, m):
        self.box, self.toks, self.vals, self.x, self.m = box, toks, vals, x, m


class F10(Base):
    def construct(self):
        levels = merge_sort_runs(KEYS)
        assert levels[1] == [[2, 5], [4, 7], [1, 3], [2, 6]]
        assert levels[2] == [[2, 4, 5, 7], [1, 2, 3, 6]] and levels[3] == [[1, 2, 2, 3, 4, 5, 6, 7]]
        assert "".join(s for s, _ in merge_trace(*levels[2])) == "RLRRLLRL"      # the merge of F07

        title = method_card("merge sort", w=2.8, h=0.66, size=26).move_to([0, 2.55, 0])
        sub = T("seen from the bottom up", size=22, color=DIM).next_to(title, DOWN, buff=0.16)
        self.at("w:whole")
        self.play(FadeIn(title, shift=0.15 * DOWN), run_time=0.5)

        # eight separate bricks along the bottom; their values write in as they are said
        xs = [(k - 3.5) * (U + G) for k in range(8)]
        runs = [Run(brick(1, x, YS[0]), [N(v, size=32, color=BLUE).move_to([x, YS[0], 0])], [v], x, 1)
                for v, x in zip(KEYS, xs)]
        self.at("w:bottom")
        self.play(LaggedStart(*[FadeIn(r.box, shift=0.12 * UP) for r in runs], lag_ratio=0.08), FadeIn(sub),
                  run_time=0.6)
        for r in runs:
            self.at("w:" + WORD[r.vals[0]])
            self.play(FadeIn(r.toks[0], scale=0.7), run_time=0.3)

        ghosts = VGroup()

        def weld(a, b, level, rt, final=False):
            """a and b rise one level and slide together; they fuse into one brick, sorted inside (the merge), with a
            lilac seam that flashes and fades. Faint ghosts stay where they were."""
            m, y = a.m + b.m, YS[level + 1]
            cx = (a.x + b.x) / 2
            left = cx - m * U / 2
            ax, bx = left + a.m * U / 2, left + a.m * U + b.m * U / 2
            g = VGroup(a.box.copy(), *[t.copy() for t in a.toks], b.box.copy(), *[t.copy() for t in b.toks])
            g.set_opacity(0.2).set_z_index(-1)
            ghosts.add(g)
            self.add(g)
            moves = []
            for run, x in ((a, ax), (b, bx)):
                for mob in [run.box] + run.toks:
                    d = np.array([x - run.x, y - mob.get_center()[1], 0])
                    p = mob.get_center()
                    moves.append(Slide(mob, p + UP * d[1], p + d))
            self.play(*moves, run_time=0.45 * rt)
            # fuse: one brick, the keys taken in merge order into their places
            trace = merge_trace(a.vals, b.vals)
            src = {"L": iter(a.toks), "R": iter(b.toks)}
            order = [next(src[s]) for s, _ in trace]
            vals = [v for _, v in trace]
            new = brick(m, cx, y, "sorted")
            seam = Line([left + a.m * U, y - H / 2 - 0.06, 0], [left + a.m * U, y + H / 2 + 0.06, 0])
            seam.set_stroke(LILAC, 7, opacity=0)
            color = DIM if final else AMBER
            self.add(seam)
            self.play(FadeOut(a.box), FadeOut(b.box), FadeIn(new),
                      seam.animate(rate_func=there_and_back).set_stroke(opacity=1),
                      *[Slide(t, [slot_x(cx, m, n), y, 0]) for n, t in enumerate(order)],
                      *[Restyle(t, lambda mm: mm.set_color(color)) for t in order], run_time=0.55 * rt)
            self.remove(seam)
            for t in order:
                t.set_z_index(1)
            return Run(new, order, vals, cx, m)

        # s1 · single keys merge in pairs into runs of two, each on its spoken pair
        pair_keys = ["w:two five", "w:four seven", "w:one three", "w:two six"]
        nxt = pair_keys[1:] + ["s2"]
        lvl1 = []
        for k in range(4):
            self.at(pair_keys[k])
            r = weld(runs[2 * k], runs[2 * k + 1], 0, self.fit(0.8, nxt[k]))
            assert r.vals == levels[1][k]
            lvl1.append(r)

        # s2 · runs of two merge into runs of four
        lvl2 = []
        for k, (key, nk) in enumerate((("w:two four five seven", "w:one two three six"), ("w:one two three six", "s3"))):
            self.at(key)
            r = weld(lvl1[2 * k], lvl1[2 * k + 1], 1, self.fit(0.8, nk))
            assert r.vals == levels[2][k]
            lvl2.append(r)

        # s3 · the last merge, the one just watched: one amber brick, its values lighting as they are said
        tag = note("the merge from before", size=22).move_to([0, (YS[2] + YS[3]) / 2 + 0.05, 0])
        self.at("w:one we")
        self.play(FadeIn(tag, shift=0.1 * LEFT), run_time=0.4)
        self.at("w:watched")
        self.play(FadeOut(tag), run_time=0.2)
        top = weld(lvl2[0], lvl2[1], 2, self.fit(0.8, "w:makes"), final=True)
        assert top.vals == levels[3][0]
        t = self.now
        for tok, v in zip(top.toks, top.vals):
            key = key_after(self, WORD[v], t)
            self.at(key)
            self.play(tok.animate(rate_func=there_and_back).scale(1.22), Restyle(tok, lambda m: m.set_color(AMBER)),
                      run_time=0.3)
            t = self.key_time(key) + 0.15

        # s4 · the runs double in length at each level, until one run holds everything
        lens = VGroup(*[N(str(2 ** l), size=30, color=TEAL).move_to([-4.75, y, 0]) for l, y in enumerate(YS)])
        head = T("run length", size=20, color=DIM).next_to(lens[-1], UP, buff=0.3)
        self.at("w:double")
        self.play(LaggedStart(*[FadeIn(x, shift=0.1 * UP) for x in lens], lag_ratio=0.35), FadeIn(head),
                  run_time=0.9)
        self.at("w:everything")
        self.play(Restyle(top.box, lambda b: b.set_stroke(width=7), rate_func=there_and_back), run_time=0.6)
        self.finish()
