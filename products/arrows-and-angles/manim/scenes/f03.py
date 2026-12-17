import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F03(Base):
    """S1.1 A pair of numbers: list, point, arrow. Each form is born from the last."""

    def construct(self):
        cx = -3.7
        eq = X("U", "=", "(", "u_1", ",", "u_2", ")", size=60)
        eq[0].set_color(BLUE)
        eq.move_to([cx, 1.9, 0])
        self.at("0.96s")
        self.play(Write(eq), run_time=0.9)
        order = mixed("order matters: ", r"$(3, 5) \ne (5, 3)$", size=24, color=DIM).move_to([cx, 0.95, 0])
        self.at("2.24s")
        self.play(FadeIn(order), run_time=0.6)
        br = Brace(VGroup(eq[3], eq[5]), DOWN, buff=0.1, color=SLATE)
        brl = T("components", size=22, color=SLATE).next_to(br, DOWN, buff=0.08)
        self.at("10.40s")
        self.play(GrowFromCenter(br), FadeIn(brl), order.animate.shift(0.55 * DOWN), run_time=0.7)

        # s1: the cell row (3, 5)
        row = Cells([3, 5], size=32, w=0.9, h=0.72).move_to([cx, -1.45, 0])
        rb = row.brackets()
        self.at("12.16s")
        self.play(FadeIn(row, shift=0.2 * UP), FadeIn(rb), run_time=0.6)

        # s2: the plane; the digits fly out as dashed runs
        p = plane((-1, 7), (-1, 6), unit=0.76, center=[0.95, -2.2, 0])
        self.at("s2")
        self.play(FadeIn(p), run_time=0.8)
        run_x = DashedLine(p.c2p(0, 0), p.c2p(3, 0), dash_length=0.12).set_stroke(AMBER, 5)
        run_y = DashedLine(p.c2p(3, 0), p.c2p(3, 5), dash_length=0.12).set_stroke(AMBER, 5)
        self.at("15.36s")
        self.play(TransformFromCopy(row.val(0), run_x), run_time=0.8)
        pt = dot(p.c2p(3, 5), r=0.1)
        self.at("16.32s")
        self.play(TransformFromCopy(row.val(1), run_y), run_time=0.7)
        self.play(FadeIn(pt, scale=2.5), run_time=0.25)
        self.sfx("pop", -0.25, gain=-14)

        # s3: an arrow from the origin to the point
        arr = pvec(p, (3, 5), width=7)
        self.at("18.12s")
        self.play(GrowArrow(arr), run_time=0.8)

        # s4: every pair is a point
        dots = VGroup(*[Dot(p.c2p(x, y), radius=0.045, color=SLATE).set_opacity(0.55)
                        for x in range(-1, 8) for y in range(-1, 7) if (x, y) != (3, 5)])
        dots.submobjects.sort(key=lambda d: np.linalg.norm(d.get_center() - p.c2p(0, 0)))
        self.at("21.60s")
        self.play(LaggedStart(*[FadeIn(d, scale=0.3) for d in dots], lag_ratio=0.04), run_time=1.05)
        r2 = X(r"\mathbb{R}^2", color=INK, size=60).move_to(p.c2p(5.9, 4.95))
        self.at("22.72s")
        r2bg = bg_rect(r2, buff=0.1)
        self.play(FadeIn(r2bg), Write(r2), run_time=0.6)
        sp = T("two-dimensional space", size=22, color=DIM).next_to(r2, DOWN, buff=0.12)
        self.at("24.72s")
        self.play(FadeIn(bg_rect(sp, buff=0.08)), FadeIn(sp), run_time=0.5)
        self.finish()
