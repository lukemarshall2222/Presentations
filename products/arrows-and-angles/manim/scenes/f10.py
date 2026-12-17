import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from fractions import Fraction as Fr

LINK = "#8fc0ff"


def clip(p0, d, box=(-2, 6, -1, 6)):
    """Segment of the line p0 + t d inside the box (plane coordinates)."""
    x0, x1, y0, y1 = box
    ts = []
    for i, (lo, hi) in enumerate([(x0, x1), (y0, y1)]):
        if abs(d[i]) > 1e-9:
            ts += [(lo - p0[i]) / d[i], (hi - p0[i]) / d[i]]
    pts = []
    for t in ts:
        q = p0 + t * d
        if x0 - 1e-9 <= q[0] <= x1 + 1e-9 and y0 - 1e-9 <= q[1] <= y1 + 1e-9:
            pts.append(q)
    if len(pts) < 2:
        return None
    pts.sort(key=lambda q: q @ d)
    return pts[0], pts[-1]


class F10(Base):
    """S2.4 Two independent vectors reach everything, once: a grid laid line by line and an
    address walked out on it; Clear a Component."""

    def construct(self):
        C, D = np.array([2, 1]), np.array([1, 2])
        assert tuple(1 * C + 2 * D) == (4, 5)
        assert (Fr(1) - Fr(1, 2) * 2, Fr(2) - Fr(1, 2) * 1) == (0, Fr(3, 2))
        assert (2 - Fr(2, 3) * 0, 1 - Fr(2, 3) * Fr(3, 2)) == (2, 0)
        p = plane((-2, 6), (-1, 6), unit=0.72, center=[-4.6, -2.35, 0])
        self.add(p)
        c = pvec(p, C, width=6)
        d = pvec(p, D, width=6)
        cl = X("C", color=BLUE, size=36).next_to(c.get_end(), DOWN, buff=0.1)
        dl = X("D", color=BLUE, size=36).next_to(d.get_end(), LEFT, buff=0.1)
        cl.add_updater(lambda m: m.next_to(c.get_end(), DOWN, buff=0.1))
        dl.add_updater(lambda m: m.next_to(d.get_end(), LEFT, buff=0.1))
        fe = note("for example").move_to(p.c2p(4.6, 6.35))
        self.at("1.92s")
        self.play(GrowArrow(c), GrowArrow(d), FadeIn(cl), FadeIn(dl), FadeIn(fe), run_time=0.5)

        grid = VGroup()
        for D_dir, C_dir in [(D, C), (C, D)]:
            for k in range(-6, 8):
                seg = clip(k * C_dir.astype(float), D_dir.astype(float))
                if seg:
                    grid.add(Line(p.c2p(*seg[0]), p.c2p(*seg[1])).set_stroke(SLATE, 1.6, opacity=0.6))
        grid.set_z_index(-1)
        self.at("2.48s")
        self.play(LaggedStart(*[Create(g) for g in grid], lag_ratio=0.08), run_time=1.6)
        ab = X("(a, b)", color=INK, size=30).next_to(p.c2p(3, 3), RIGHT, buff=0.12)
        abd = Dot(p.c2p(3, 3), radius=0.07, color=INK)
        self.at("5.28s")
        self.play(FadeIn(abd), FadeIn(ab), run_time=0.5)

        # s1: (4, 5) = 1C + 2D, walked out
        cx = 3.3
        target = Dot(p.c2p(4, 5), radius=0.09, color=INK)
        walker = Dot(p.c2p(0, 0), radius=0.1, color=AMBER).set_z_index(4)
        self.at("7.20s")
        self.play(FadeIn(target, scale=2), FadeIn(walker), FadeOut(ab), FadeOut(abd), run_time=0.5)
        self.at("8.32s")
        self.play(MoveAlongPath(walker, Line(p.c2p(0, 0), p.c2p(*C))), run_time=0.8)
        self.at("9.44s")
        self.play(MoveAlongPath(walker, Line(p.c2p(*C), p.c2p(*(C + 2 * D)))), run_time=0.95)
        eq = X("(4, 5)", "=", "1", "C", "+", "2", "D", size=44, color=PAPER)
        eq[2].set_color(AMBER); eq[5].set_color(AMBER); eq[3].set_color(BLUE); eq[6].set_color(BLUE)
        eq.move_to([cx, 2.5, 0])
        tag = X("(1, 2)", color=AMBER, size=30).next_to(p.c2p(4, 5), RIGHT, buff=0.14)
        self.play(Write(eq), FadeIn(tag), run_time=0.6)
        why = T("why?", size=22, color=DIM).next_to(eq, RIGHT, buff=0.35)
        self.at("11.60s")
        self.play(FadeIn(why), run_time=0.4)

        # s2: the cell rows, and D's first component cleared
        rc = Cells([2, 1], size=28, w=0.9)
        rd = Cells([1, 2], size=28, w=0.9)
        rc.move_to([cx + 0.4, 1.4, 0])
        rd.move_to([cx + 0.4, 0.6, 0])
        rcl, rdl = named("C", rc), named("D", rd)
        self.at("s2")
        self.play(FadeIn(VGroup(rc, rd, rcl, rdl), shift=0.15 * LEFT), grid.animate.set_stroke(opacity=0.25),
                  run_time=0.6)
        s1 = X("D", "-", r"\tfrac12", "C", size=42, color=PAPER)
        s1[0].set_color(BLUE); s1[3].set_color(BLUE); s1[2].set_color(AMBER)
        s1.move_to([cx, -0.35, 0])
        self.at("13.28s")
        self.play(Write(s1), run_time=0.7)
        self.at("16.48s")
        self.sfx("blip", 0.0, gain=-8)
        self.play(rd.set_to(0, 0), rd.set_to(1, "3/2"), Transform(d, pvec(p, (0, 1.5), width=6)), run_time=0.8)

        # s3: C's second component cleared
        s2 = X("C", "-", r"\tfrac23", r"(0, \tfrac32)", size=42, color=PAPER)
        s2[0].set_color(BLUE); s2[2].set_color(AMBER); s2[3].set_color(BLUE)
        s2.move_to([cx, -1.25, 0])
        self.at("18.24s")
        self.play(Write(s2), run_time=0.8)
        self.at("21.28s")
        self.sfx("blip", 0.0, gain=-8)
        self.play(rc.set_to(1, 0), Transform(c, pvec(p, (2, 0), width=6)), run_time=0.8)
        self.at("23.44s")
        self.play(Indicate(c, color=TEAL, scale_factor=1.1), Indicate(d, color=TEAL, scale_factor=1.1), run_time=0.7)
        axes = VGroup(Line(p.c2p(-2, 0), p.c2p(6, 0)), Line(p.c2p(0, -1), p.c2p(0, 6))).set_stroke(BLUE, 4, opacity=0.8)
        self.at("25.28s")
        self.play(GrowFromCenter(axes[0]), GrowFromCenter(axes[1]), run_time=0.7)

        # s4: only one address
        tag2 = X("(a', b')", color=AMBER, size=30)
        box2 = DashedVMobject(SurroundingRectangle(tag2, buff=0.08, corner_radius=0.06), num_dashes=24).set_stroke(AMBER, 2)
        t2 = VGroup(tag2, box2).next_to(tag, DOWN, buff=0.12).align_to(tag, LEFT)
        self.at("27.36s")
        self.play(FadeIn(t2, shift=0.3 * LEFT), run_time=0.6)
        m = X("(1 - a')", "C", "+", "(2 - b')", "D", "= 0", size=40, color=PAPER)
        m[0].set_color(AMBER); m[3].set_color(AMBER); m[1].set_color(BLUE); m[4].set_color(BLUE)
        m.move_to([cx, -2.3, 0])
        self.at("29.68s")
        self.play(TransformFromCopy(VGroup(tag, t2), m), run_time=0.9)
        z = X("a' = 1,\\ b' = 2", size=36, color=AMBER)
        one = T("one address", size=24, color=GREEN)
        VGroup(z, one).arrange(RIGHT, buff=0.5).move_to([cx, -3.0, 0])
        self.at("32.24s")
        self.play(Indicate(m[0], color=GREEN), Indicate(m[3], color=GREEN), FadeIn(z),
                  t2.animate.move_to(tag).set_opacity(0), FadeIn(one), run_time=1.0)
        self.finish()
