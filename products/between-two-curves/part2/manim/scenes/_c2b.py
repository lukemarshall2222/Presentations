"""Shared by F19 and F20 (scenes F14-F21 builder): the five disguised functions, their masks, true faces and checks at
n = 256, laid out exactly as F19 ends, so F20 can open on the same picture."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# disguise -> true face, in the order F19 unmasks them
DISGUISES = [(r"2^{\lg n}", "n"), (r"4^{\lg n}", "n^2"), (r"(\sqrt2)^{\lg n}", r"\sqrt n"), (r"n^{1/\lg n}", "2"),
             (r"(\lg n)^{\lg n}", r"n^{\lg\lg n}")]
assert all(d in THIRTY for d, _ in DISGUISES)

# the checks at n = 256, lg n = 8 (the outline's numbers)
LG = 8
assert 2 ** LG == 256                        # 2^{lg n} = n
assert 4 ** LG == 65_536 == 256 ** 2                             # 4^{lg n} = n^2
assert round(math.sqrt(2) ** LG) == 16 == math.isqrt(256)        # (sqrt 2)^{lg n} = sqrt n
assert abs(256 ** (1 / LG) - 2) < 1e-12                          # n^{1/lg n} = 2
assert LG ** LG == 16_777_216 == 256 ** 3 and math.log2(math.log2(256)) == 3     # (lg n)^{lg n} = n^{lg lg n}

COLS = [-5.2, -2.75, -0.3, 2.15, 4.75]    # the five columns
MASK_Y = 0.7                              # the mask (and, under it, the true face)
LIFT_Y = 1.65                             # where a lifted mask's disguise rests
CHECK_Y = -0.3                            # the first line of each check
DIM_OTHERS = 0.08                        # the other 25 functions, while the five are forward


def forward(i):
    """The disguise, moved forward and enlarged onto its mask."""
    return X(DISGUISES[i][0], color=INK, size=40).move_to([COLS[i], MASK_Y, 0])


def mask(i):
    m = RoundedRectangle(corner_radius=0.12, width=2.2, height=0.95).move_to([COLS[i], MASK_Y, 0])
    return m.set_stroke(SLATE, 2.4).set_fill(GRID, 1)


def lifted(i):
    """A lifted mask's disguise, dimmed, above its true face."""
    return X(DISGUISES[i][0], color=SLATE, size=34).move_to([COLS[i], LIFT_Y, 0])


def face(i):
    return X(DISGUISES[i][1], color=AMBER, size=48).move_to([COLS[i], MASK_Y, 0])


def checks():
    """The check under each pair (none under 2^{lg n} = n: the blue tag n = 256, lg n = 8 sits there)."""
    def two(a, b, i, y0=CHECK_Y):
        g = VGroup(X(a, color=PAPER, size=30), X(b, color=PAPER, size=30)).arrange(DOWN, buff=0.16)
        return g.move_to([COLS[i], y0 - g.height / 2 + 0.18, 0])

    tag_t = VGroup(X("n = 256", color=BLUE, size=32), X(r"\lg n = 8", color=BLUE, size=32)).arrange(DOWN, buff=0.14)
    tag = VGroup(RoundedRectangle(corner_radius=0.1, width=tag_t.width + 0.4, height=tag_t.height + 0.3)
                 .set_stroke(BLUE, 2).set_fill(interpolate_color(ManimColor(BG), ManimColor(BLUE), 0.12), 1), tag_t)
    tag_t.move_to(tag[0])
    tag.move_to([COLS[0], CHECK_Y - tag.height / 2 + 0.18, 0])
    c4 = X(r"256^{1/8} = 2", color=PAPER, size=30)
    c4.move_to([COLS[3], CHECK_Y, 0])
    c3 = two(r"(\sqrt2)^8 = 16", r"= \sqrt{256}", 2)
    c2 = two(r"4^8 = 65{,}536", r"= 256^2", 1)
    c5 = two(r"8^8 = 16{,}777{,}216", r"= 256^3", 4)
    c5b = X(r"\lg\lg 256 = 3", color=TEAL, size=30).next_to(c5, DOWN, buff=0.22)
    for m in (c3, c2, c5, c5b):
        assert m.get_right()[0] < 6.6
    return {"tag": tag, "c4": c4, "c3": c3, "c2": c2, "c5": c5, "c5b": c5b}


def f19_end():
    """F19's last picture: the thirty functions (the 25 others dimmed, the five lifted above their faces), the faces and
    the checks. Returns (scatter, faces, checks dict)."""
    fs = thirty_scatter()
    idx = [THIRTY.index(d) for d, _ in DISGUISES]
    for k, m in enumerate(fs):
        if k not in idx:
            m.set_opacity(DIM_OTHERS)
    for i, k in enumerate(idx):
        fs[k].become(lifted(i))
        fs[k].tex = THIRTY[k]
    return fs, VGroup(*[face(i) for i in range(5)]), checks()
