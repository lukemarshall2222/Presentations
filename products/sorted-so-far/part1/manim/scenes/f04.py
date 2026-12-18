"""F04 · Pseudocode (S1.2). Device: a real program's scaffolding falls away, leaving the idea; the listing debuts."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# An insertion sort in a C-like language (illustration): typed header, null and length checks, braces on their own
# lines, typed declarations. Each line is a list of (text, tag); tags: mod (header, braces, return), err (checks),
# type (declared types), eng (the line pseudocode says in English); untagged text is the algorithm itself.
C_LINES = [
    [("int insertion_sort(int *a, int n)", "mod")],
    [("{", "mod")],
    [("    if (a == NULL) return -1;", "err")],
    [("    if (n < 0) return -2;", "err")],
    [("    for (", None), ("int ", "type"), ("j = 1; j < n; j++)", None)],
    [("    {", "mod")],
    [("        ", None), ("int ", "type"), ("key = a[j];", None)],
    [("        // insert a[j] into a[0..j-1]", "eng")],
    [("        ", None), ("int ", "type"), ("i = j - 1;", None)],
    [("        while (i >= 0 && a[i] > key)", None)],
    [("        {", "mod")],
    [("            a[i + 1] = a[i];", None)],
    [("            i = i - 1;", None)],
    [("        }", "mod")],
    [("        a[i + 1] = key;", None)],
    [("    }", "mod")],
    [("    return 0;", "mod")],
    [("}", "mod")],
]
SIZE, PITCH = 21, 0.315
ADV = SIZE / 120          # JetBrains Mono advance (measured: 0.1667 at size 20)
CENTER = np.array([-1.2, -0.1, 0])
LIST_C = np.array([-0.9, -0.05, 0])


def mono_code(s, color=PAPER):
    """Code in JetBrains Mono with its programming ligatures (calt) off, so each character is one glyph."""
    esc = s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    return MarkupText(f'<span font_features="calt=0, liga=0">{esc}</span>', font=MONO, font_size=SIZE, color=color)


def code_block():
    """One Text for the whole program (exact columns), re-spaced to PITCH. Returns (text, rows), where rows[r] is a
    dict tag -> VGroup of glyphs, plus 'all' and 'segs' (list of (tag, VGroup, column))."""
    full = "\n".join("".join(t for t, _ in line) for line in C_LINES)
    txt = mono_code(full, color=PAPER)
    probe = mono_code("x\nx")
    p0 = probe[0].get_center()[1] - probe[1].get_center()[1]
    rows, k = [], 0
    for r, line in enumerate(C_LINES):
        segs, col = [], 0
        allg = VGroup()
        for text, tag in line:
            n = sum(1 for ch in text if not ch.isspace())
            g = VGroup(*txt[k:k + n])
            k += n
            segs.append((tag, g, col))
            allg.add(*g)
            col += len(text)
        allg.shift(UP * r * (p0 - PITCH))
        rows.append(dict(all=allg, segs=segs))
    assert k == len(txt)
    return txt, rows


class F04(Base):
    def construct(self):
        txt, rows = code_block()
        txt.move_to(CENTER)
        lst = Listing().move_to(LIST_C)          # built now: the kept lines close up onto its rows

        def group(tag_name):
            return VGroup(*[g for row in rows for t, g, _ in row["segs"] if t == tag_name])

        eng_old = group("eng")
        eng = T("insert A[j] into the sorted sequence A[1..j−1]", size=22, color=INK)
        eng.move_to(eng_old.get_left() + RIGHT * eng.width / 2)
        body = VGroup(txt, eng)
        box = RoundedRectangle(corner_radius=0.14, width=body.width + 0.6, height=txt.height + 0.4)
        box.set_stroke(SLATE, 1.6).set_fill(GRID, 1).move_to([body.get_center()[0], txt.get_center()[1], 0])
        tag = label_tag_slate("real code").next_to(box, RIGHT, buff=0.25).align_to(box, UP)
        ill = note("illustration").next_to(tag, DOWN, buff=0.14, aligned_edge=LEFT)
        ref_y = [row["all"].get_center()[1] for row in rows]           # measured before anything moves
        for_left = rows[4]["segs"][0][1].get_left()[0]                  # the "for" of row 4, at column 4

        # pseudocode: the real program's card sets
        self.at("w:algorithms")
        self.play(FadeIn(box), FadeIn(txt), FadeIn(tag), FadeIn(ill), run_time=0.8)

        # English: the comment line becomes a sentence in plain words
        self.at("w:english")
        self.play(FadeOut(eng_old, shift=0.15 * UP), FadeIn(eng, shift=0.15 * UP), run_time=0.6)

        # s1 · data abstraction, modularity, error handling: each group tints red and falls away
        def fall(name, key):
            g = group(name)
            self.at(key)
            self.play(g.animate.set_color(RED), run_time=0.25)
            self.play(g.animate.shift(1.1 * DOWN).set_opacity(0), run_time=self.fit(0.5, "s2"))
            self.remove(g)

        fall("type", "w:data")
        fall("mod", "w:modularity")
        fall("err", "w:error")

        # so the idea stands out: the remaining eight lines close up, one indent level left, onto the listing's rows
        keep_rows = [r for r, row in enumerate(rows) if any(t in (None, "eng") and len(g) for t, g, _ in row["segs"])]
        assert keep_rows == [4, 6, 7, 8, 9, 11, 12, 14]
        dx0 = lst.line(1).get_left()[0] - for_left
        anims, kept = [], []
        for new_r, r in enumerate(keep_rows):
            row = rows[r]
            dy = lst.struts[new_r].get_center()[1] + 0.02 - ref_y[r]
            col_shift = 0
            parts = VGroup()
            for t, g, col in row["segs"]:
                if t == "type":
                    col_shift += 4
                    continue
                if t == "eng":
                    anims.append(eng.animate.shift(UP * (lst.struts[new_r].get_center()[1] - eng.get_center()[1])
                                                   + RIGHT * dx0))
                    parts.add(eng)
                    continue
                if len(g):
                    anims.append(g.animate.shift(UP * dy + RIGHT * (dx0 - col_shift * ADV)))
                    parts.add(g)
            kept.append(parts)
        self.at("w:idea")
        self.play(*anims, Transform(box, lst.box.copy()), FadeOut(tag), FadeOut(ill), run_time=0.7)

        # s2 · Here's insertion sort: the eight lines re-set as the INSERTION-SORT listing
        self.at("w:insertion")
        self.play(*[FadeTransform(kept[k], lst.line(k + 1)) for k in range(8)], FadeIn(lst.header), FadeIn(lst.nums),
                  run_time=0.8)
        self.remove(box)
        self.add(lst)

        # s3 · for each position j: take the key (lines 1-2)
        b1 = lst.margin_bar(1, 2, "take the key")
        self.at("w:for")
        self.play(Create(b1[0]), FadeIn(b1[1], shift=0.1 * LEFT), run_time=0.5)

        # s4 · while the value to its left is bigger: make room (lines 4-7); one place right: line 6 underlined
        b2 = lst.margin_bar(4, 7, "make room")
        self.at("w:while")
        self.play(Create(b2[0]), FadeIn(b2[1], shift=0.1 * LEFT), run_time=0.5)
        u6 = lst.underline(6)
        self.at("w:one")
        self.play(Create(u6), run_time=0.45)

        # s5 · drop the key into the gap (line 8)
        b3 = lst.margin_bar(8, 8, "drop it in")
        self.at("w:drop")
        self.play(Create(b3[0]), FadeIn(b3[1], shift=0.1 * LEFT), run_time=0.5)
        self.finish()


def label_tag_slate(text):
    """A small slate tag (rounded, punched hole) naming what a card is."""
    t = T(text, size=20, color=INK)
    box = RoundedRectangle(corner_radius=0.06, width=t.width + 0.5, height=t.height + 0.26)
    box.set_stroke(SLATE, 1.6).set_fill(SLATE, 0.18)
    hole = Circle(radius=0.045).set_stroke(SLATE, 1.4).set_fill(BG, 1).move_to(box.get_left() + 0.13 * RIGHT)
    t.move_to(box).shift(0.08 * RIGHT)
    return VGroup(box, hole, t)
