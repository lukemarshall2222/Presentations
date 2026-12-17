import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *
from f13 import floors_and_slots, XS, FS

RU = (FS / 2) / 2.2          # floor units per unit of r (r up to 2.2 fits)
PROF = [lambda r: r * r, lambda r: r, lambda r: 1 / (r * r)]
RAD = [[0, 1, 2 ** 0.5], [0, 1, 2], [None, 1, 2 ** -0.5]]
assert all(abs(PROF[k](RAD[k][j]) - j) < 1e-12 for k in range(3) for j in range(3) if RAD[k][j] not in (None, 0))
TAGS = [["0", "1", r"\sqrt2"], ["0", "1", "2"], [None, "1", r"1/\sqrt2"]]


class F14(Base):
    """S7.2 W: circles, and one empty set. Each ring found where a level meets a profile f(r), then swept."""

    def construct(self):
        c = card_p5()
        fl, heads, slots = floors_and_slots()
        self.add(c, fl, heads, slots)
        fl2, heads2, slots2 = floors_and_slots(ys=0.05)
        sh = 0.95
        for g in (fl2, heads2, slots2):
            for k in range(3):
                g[k].shift(sh * RIGHT)
        self.play(c.to_strip(keep=[0, 1]), Transform(fl, fl2), Transform(heads, heads2), Transform(slots, slots2), run_time=0.3)
        # profiles: f against r, at the left of each floor
        profs, curves = [], []
        for k in range(3):
            ax = Axes(x_range=[0, 2.2, 1], y_range=[0, 2.4, 1], x_length=1.75, y_length=1.65, tips=False,
                      axis_config={"stroke_color": AXIS, "stroke_width": 1.8, "include_ticks": False})
            ax.move_to([XS[k] + sh - 2.05, 0.05, 0])
            rl = X("r", size=26, color=PAPER).next_to(ax.c2p(2.2, 0), DOWN, buff=0.08)
            fl_ = X("f", size=26, color=AMBER).next_to(ax.c2p(0, 2.4), LEFT, buff=0.08)
            lo = 0.64 if k == 2 else 0
            hi = min(2.2, 2.4 ** 0.5) if k == 0 else (2.2 if k == 1 else 2.2)
            cv = ax.plot(PROF[k], x_range=[lo, hi], color=PAPER, stroke_width=3)
            profs.append((ax, VGroup(ax, rl, fl_)))
            curves.append(cv)

        def ring_at(k, j, key):
            ax, grp = profs[k]
            r = RAD[k][j]
            F = fl[k]
            cen = F[0].get_center()
            lv = DashedLine(ax.c2p(0, j), ax.c2p(2.2, j), dash_length=0.06).set_stroke(AMBER, 2)
            slot = slots[k][j][1]
            tag = X(TAGS[k][j], size=24, color=AMBER).move_to(slot)
            self.at(key)
            if r == 0:
                d = Dot(cen, radius=0.07, color=AMBER)
                self.play(Create(lv), FadeIn(Dot(ax.c2p(0, 0), radius=0.05, color=TEAL)), run_time=0.3)
                self.play(FadeIn(d, scale=2), FadeIn(tag), run_time=0.3)
                return d
            seg = Line(ax.c2p(0, 0), ax.c2p(r, 0)).set_stroke(TEAL, 4)
            mk = Dot(ax.c2p(r, j), radius=0.05, color=TEAL)
            self.play(Create(lv), FadeIn(mk), Create(seg), run_time=0.25)
            rad = Line(cen, cen + r * RU * RIGHT).set_stroke(TEAL, 4)
            self.play(TransformFromCopy(seg, rad), run_time=0.2)
            circ = Circle(radius=r * RU, arc_center=cen).set_stroke(AMBER, 3)
            self.play(Rotate(rad, TAU, about_point=cen), Create(circ), FadeIn(tag), run_time=0.42)
            self.remove(rad)
            return circ

        # (a)
        self.at("0.32s")
        self.play(FadeIn(profs[0][1]), Create(curves[0]), run_time=0.6)
        got = [[], [], []]
        for j, key in enumerate(("3.36s", "4.24s", "6.48s")):
            got[0].append(ring_at(0, j, key))
        # (b)
        self.at("8.00s")
        self.play(FadeIn(profs[1][1]), Create(curves[1]), run_time=0.6)
        rc = X("r = c", size=26, color=PAPER).next_to(profs[1][0].c2p(2.2, 2.2), LEFT, buff=0.1).shift(0.15 * DOWN)
        self.at("10.16s")
        self.play(FadeIn(rc), run_time=0.3)
        for j, key in enumerate(("11.12s", "12.16s", "13.12s")):
            got[1].append(ring_at(1, j, key))
        # (c)
        self.at("14.32s")
        self.play(FadeIn(profs[2][1]), Create(curves[2]), run_time=0.6)
        ax = profs[2][0]
        lv0 = DashedLine(ax.c2p(0, 0), ax.c2p(2.2, 0), dash_length=0.06).set_stroke(AMBER, 2.5)
        self.at("17.36s")
        self.play(Create(lv0), run_time=0.5)
        xm = cross(s=0.24).move_to(slots[2][0][1])
        self.at("18.08s")
        self.play(Create(xm), slots[2][0][1].animate.set_stroke(RED), run_time=0.35)
        ne = X(r"\frac{1}{x^2+y^2} \neq 0", size=28, color=RED).next_to(slots[2], DOWN, buff=0.15)
        self.at("20.72s")
        self.play(FadeIn(ne), run_time=0.4)
        for j, key in ((1, "22.40s"), (2, "25.04s")):
            got[2].append(ring_at(2, j, key))
        # s4: all rings light; each floor's rule
        allr = VGroup(*got[0], *got[1], *got[2])
        self.at("26.32s")
        self.play(Indicate(allr, color=AMBER, scale_factor=1.05), run_time=0.7)
        rules = [r"r = \sqrt c", r"r = c", r"r = 1/\sqrt c"]
        rr = VGroup(*[X(rules[k], size=32, color=TEAL).next_to(heads[k], RIGHT, buff=0.3) for k in range(3)])
        for k in range(3):
            rr[k].next_to(profs[k][1], UP, buff=0.12).align_to(profs[k][1], LEFT)
        bn = banner("All circles about the origin; the formula decides which radius goes with which c.")
        self.at("29.04s")
        self.play(FadeIn(rr), FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
