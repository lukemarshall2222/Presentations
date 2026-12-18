"""F20 · Thirty functions, ranked (S7.2). Device: the ranked ladder of 24 rungs (callback to F19's thirty). Showpiece: a
SurroundingRectangle sweep down the ranked list, one teal frame stepping rung by rung as the voice names them.
Opens on F19's last picture (_c2b.f19_end)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from kit import *
from _c2b import f19_end

# ---- the outline's numbers: 30 functions in 24 classes; spot checks of the order at a large n
assert len(THIRTY) == 30 and len(RUNGS) == 24 and sum(len(r) for r in RUNGS) == 30


def ln_of(tex, L):
    """ln f(n) at n = 2^L (lazily, so huge n never becomes a float)."""
    ln2 = math.log(2)
    lnn = L * ln2 if L < 10 ** 6 else None                    # ln n, while it is still a float

    def lg_star(v):
        i = 0
        while v > 1:
            v, i = math.log2(v), i + 1
        return i
    ls = 1 + lg_star(L)                                       # lg* n for n = 2^L
    f = {
        r"(n+1)!": lambda: math.lgamma(2 ** L + 2), r"n!": lambda: math.lgamma(2 ** L + 1), r"e^n": lambda: 2 ** L,
        r"n\cdot 2^n": lambda: lnn + 2 ** L * ln2, r"2^n": lambda: 2 ** L * ln2, r"(3/2)^n": lambda: 2 ** L * math.log(1.5),
        r"(\lg n)^{\lg n}": lambda: L * math.log(L), r"n^{\lg\lg n}": lambda: math.log2(L) * lnn,
        r"(\lg n)!": lambda: math.lgamma(L + 1), r"n^3": lambda: 3 * lnn, r"n^2": lambda: 2 * lnn,
        r"4^{\lg n}": lambda: L * math.log(4), r"n\lg n": lambda: lnn + math.log(L),
        r"\lg(n!)": lambda: math.log(math.lgamma(2 ** L + 1) / ln2), r"n": lambda: lnn, r"2^{\lg n}": lambda: L * ln2,
        r"(\sqrt2)^{\lg n}": lambda: L * math.log(math.sqrt(2)), r"2^{\sqrt{2\lg n}}": lambda: math.sqrt(2 * L) * ln2,
        r"\lg^2 n": lambda: 2 * math.log(L), r"\ln n": lambda: math.log(L) + math.log(ln2), r"\sqrt{\lg n}": lambda: 0.5 * math.log(L),
        r"\ln\ln n": lambda: math.log(math.log(L) + math.log(ln2)), r"2^{\lg^* n}": lambda: ls * ln2, r"\lg^* n": lambda: math.log(ls),
        r"\lg^*(\lg n)": lambda: math.log(ls - 1), r"\lg(\lg^* n)": lambda: math.log(math.log2(ls)),
        r"n^{1/\lg n}": lambda: ln2, r"1": lambda: 0.0,
    }
    return f[tex]()


def lglg_top(tex, L):
    """lg lg f(n) at n = 2^L, for the top three rungs."""
    return {r"2^{2^{n+1}}": 2 ** L + 1, r"2^{2^n}": 2 ** L,
            r"(n+1)!": math.log2(math.lgamma(2 ** L + 2) / math.log(2))}[tex]


# each rung beats the next at a sample n = 2^L large enough for that pair: 2^{sqrt(2 lg n)} passes lg^2 n only between
# L = 64 and 256 (sampled at L = 1024), and ln ln n passes 2^{lg* n} only past n = 2^65,536 (sampled at the tower
# n = 2^(2^65,536)); members of one rung are compared by their extremes
for p, (a, b) in enumerate(zip(RUNGS, RUNGS[1:])):
    if p < 2:
        assert min(lglg_top(t, 16) for t in a) > max(lglg_top(t, 16) for t in b), (a, b)
        continue
    L = 16 if p < 9 else 1024 if p == 15 else 2 ** 65536 if p == 19 else 64
    assert min(ln_of(t, L) for t in a) > max(ln_of(t, L) for t in b), (a, b)
# the six classes of two really are one class: equal, or within a bounded factor, at every sample
for r in RUNGS:
    if len(r) == 2:
        for L in (16, 64):
            assert abs(ln_of(r[0], L) - ln_of(r[1], L)) < 1.0, r

LEFT_X, RIGHT_X, COL_W = -5.75, 1.55, 3.75     # left edges and width of the two columns
TOP_Y, ROW_DY, ROW_H = 2.62, 0.455, 0.42


def row_box(k):
    col, r = divmod(k, 12)
    x0 = LEFT_X if col == 0 else RIGHT_X
    return Rectangle(width=COL_W, height=ROW_H).set_stroke(width=0).move_to([x0 + COL_W / 2, TOP_Y - r * ROW_DY, 0])


def rung_layout(k):
    """Targets for rung k (0-based): its number, its members (in RUNGS order) and the = between them."""
    box = row_box(k)
    num = N(str(k + 1), size=20, color=DIM).move_to(box.get_left() + 0.26 * RIGHT)
    mems = [X(t, color=PAPER, size=32) for t in RUNGS[k]]
    eqs = []
    x = box.get_left()[0] + 0.6
    for i, m in enumerate(mems):
        if i:
            e = X("=", color=AMBER, size=32).move_to([x + 0.26, box.get_center()[1], 0])
            eqs.append(e)
            x += 0.52
        m.move_to([x, box.get_center()[1], 0], aligned_edge=LEFT)
        x = m.get_right()[0]
    assert x < box.get_right()[0] - 0.1
    return box, num, mems, eqs


class F20(Base):
    def construct(self):
        # ---- F19's last picture
        fs, faces, ck = f19_end()
        self.add(fs, faces, *ck.values())

        # ---- the thirty fly into a ladder of 24 rungs, two columns, fastest at the top left
        boxes, nums, members, eqs = [], VGroup(), [], VGroup()
        flies = []
        for k in range(24):
            box, num, mems, es = rung_layout(k)
            boxes.append(box)
            nums.add(num)
            eqs.add(*es)
            row = []
            for tex, tgt in zip(RUNGS[k], mems):
                m = fs[THIRTY.index(tex)]
                flies.append(Transform(m, tgt))
                row.append(m)
            members.append(VGroup(*row))
        self.at("w:ranking")
        self.play(FadeOut(faces), *[FadeOut(v) for v in ck.values()], run_time=0.4)
        self.play(LaggedStart(*flies, lag_ratio=0.02), FadeIn(nums), FadeIn(eqs), run_time=self.fit(1.3, "s1"))

        # ---- the sweep: one teal frame steps down the rungs; each rung it leaves turns amber
        def span(a, b=None):
            b = a if b is None else b
            return SurroundingRectangle(VGroup(*boxes[a - 1:b]), buff=0.05, corner_radius=0.08, color=TEAL,
                                        stroke_width=3.2)

        lit = set()

        def leave(a):
            ks = [k for k in range(1, a) if k not in lit]
            lit.update(ks)
            return [members[k - 1].animate.set_color(AMBER) for k in ks]

        frame = span(1)
        self.at("w:plus one")
        self.play(Create(frame), run_time=0.4)

        def step(key, a, b=None, rt=0.4, arc=0):
            self.at(key)
            kw = {"path_arc": arc} if arc else {}
            self.play(Transform(frame, span(a, b), **kw), *leave(a), run_time=rt)

        # s1 · the top: double exponentials, factorials, exponentials
        step("w:n then", 2)
        step("w:factorials", 3, 4)
        step("w:exponentials", 5, 8)
        step("w:e to the n", 5)
        step("w:times two to the n", 6)
        step("w:two to the n and", 7)
        step("w:three halves", 8)
        # s2 · two that beat every polynomial without being exponential
        step("w:beat", 9, 10)
        step("w:log log n", 9)
        step("w:log n factorial", 10)
        tag = VGroup(T("not polynomially", size=22, color=RED), T("bounded", size=22, color=RED)).arrange(DOWN, buff=0.06)
        clip = VGroup(Line(boxes[8].get_right() + [0.12, 0.17, 0], boxes[9].get_right() + [0.12, -0.17, 0]))
        clip.add(Line(clip[0].get_start(), clip[0].get_start() + 0.1 * LEFT), Line(clip[0].get_end(), clip[0].get_end() + 0.1 * LEFT))
        clip.set_stroke(RED, 2.4)
        tag.next_to(clip, RIGHT, buff=0.14)
        assert tag.get_right()[0] < RIGHT_X - 0.1
        self.play(Create(clip), FadeIn(tag, shift=0.1 * LEFT), run_time=self.fit(0.5, "s3"))
        # s3 · polynomials, crossing to the right column at n lg n
        step("w:n cubed", 11)
        step("w:n squared", 12)
        step("w:n log n", 13, arc=-PI / 4, rt=0.5)
        step("w:n and", 14)
        step("w:root n", 15)
        # s4 · then the logs
        step("w:two to the root", 16)
        step("w:logs", 17, 20)
        step("w:log squared n", 17)
        step("w:natural log", 18)
        step("w:root log n", 19)
        step("w:log log n", 20)
        # s5 · at the bottom
        step("w:bottom", 21, 24)
        step("w:two to the log star n", 21)
        step("w:log star n#2", 22)
        step("w:log of log star n", 23)
        step("w:constant one", 24)

        # ---- the whole ladder: 30 functions, 24 classes
        whole = SurroundingRectangle(VGroup(*boxes), buff=0.1, corner_radius=0.1, color=TEAL, stroke_width=3.2)
        sumline = X(r"30 \text{ functions},\ \ 24 \text{ classes}", color=TEAL, size=32).move_to([0, -3.0, 0])
        assert sumline.get_bottom()[1] > SAFE_BOT and whole.get_bottom()[1] > sumline.get_top()[1] + 0.05
        self.at("w:twenty-four classes")
        self.play(Transform(frame, whole), *leave(25), Write(sumline),
                  run_time=self.fit(1.0, self.tm["duration"] + 0.25))
        self.finish()
