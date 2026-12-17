import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
from f01 import mini_ring


class F42(Base):
    """S22.1 Eighteen answers. The tiles return, each with its tick; tile 17 turns over to a ring."""

    def construct(self):
        tk = toolkit3().dock()
        b = banner("Two sides of a triangle can't differ by more than the third side.")
        self.add(tk, b)
        self.at("s1")
        self.play(FadeOut(tk), FadeOut(b), run_time=0.3)
        tiles = tiles18(s=0.78, gap=0.16).move_to([0, 0.55, 0])
        self.at("0.48s")
        self.play(LaggedStart(*[FadeIn(t, shift=0.1 * UP) for t in tiles], lag_ratio=0.02), run_time=0.28)
        tint = [LILAC] * 2 + [BLUE] * 8 + [TEAL] * 8
        ticks = VGroup(*[check(color=c, s=0.2).move_to(t[0].get_corner(DR) + np.array([-0.17, 0.17, 0]))
                         for t, c in zip(tiles, tint)])
        self.at("0.76s")
        self.play(LaggedStart(*[AnimationGroup(Create(k), t[0].animate.set_stroke(c, 2).set_fill(c, 0.12))
                                for k, t, c in zip(ticks, tiles, tint)], lag_ratio=0.04), run_time=1.2)
        # tile 17, for example, turns over to show a small countdown ring
        t17 = VGroup(tiles[16], ticks[16])
        fe = note("for example", size=22).next_to(tiles, DOWN, buff=0.3).align_to(tiles[16], LEFT).shift(0.3 * LEFT)
        self.at("2.16s")
        self.play(t17.animate.shift(0.18 * UP), FadeIn(fe), run_time=0.4)
        back = RoundedRectangle(corner_radius=0.08, width=0.78, height=0.78).set_stroke(AMBER, 2).set_fill(GRID, 1)
        back.move_to(tiles[16][0])
        ring, rv = mini_ring(r=0.25, c=back.get_center())
        rv.set_value(1.0)
        face = VGroup(back, ring)
        self.at("3.28s")
        self.play(t17.animate.stretch(0.02, 0), run_time=0.2)
        self.remove(t17)
        face.stretch(0.02, 0)
        self.add(face)
        self.play(face.animate.stretch(50, 0), run_time=0.2)
        face.stretch_to_fit_width(0.78)
        # s2: the tiles dim; the title with its ring
        self.at("5.04s")
        self.play(VGroup(tiles, ticks, face, fe).animate.set_opacity(0.25), run_time=0.5)
        title = T("Pause and Plot", size=46, color=INK, weight=BOLD)
        sub = T("Any Number of Dimensions", size=34, color=BLUE)
        logo, lv = mini_ring(r=0.4, c=ORIGIN)
        for m in logo:
            if hasattr(m, "set_stroke"):
                pass
        head = VGroup(title, sub).arrange(DOWN, buff=0.2)
        grp = VGroup(logo.copy(), head).arrange(RIGHT, buff=0.45)
        logo2, lv2 = mini_ring(r=0.4, c=grp[0].get_center())
        lv2.set_value(1.0)
        head.move_to(grp[1])
        panel = RoundedRectangle(corner_radius=0.2, width=grp.width + 0.9, height=grp.height + 0.6)
        panel.set_stroke(SLATE, 1.5).set_fill(BG, 0.94).move_to(grp)
        self.at("5.88s")
        self.play(FadeIn(panel), FadeIn(logo2, scale=0.6), Write(title), FadeIn(sub, shift=0.1 * UP), run_time=self.fit(0.95, "6.84s",
                                                                                                     margin=-0.1))
        self.finish()
