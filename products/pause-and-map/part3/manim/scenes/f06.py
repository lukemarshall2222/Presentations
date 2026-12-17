import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

# x^2 + y^2 < 1 <=> r < 1; x > 0, y > 0 <=> r > 0 and 0 < theta < pi/2
for th in np.linspace(0.01, TAU - 0.01, 300):
    assert (math.cos(th) > 0 and math.sin(th) > 0) == (0 < th < PI / 2)


class F06(Base):
    """S3.2 W: two rectangles. Circles unbend into vertical bars; rays lie down as horizontal lines."""

    def construct(self):
        st = strip("Problem 2: the open unit disk and the open first quadrant, in polar")
        dock = polar_dock()
        cm = CoordMap(center=(3.35, -0.35, 0), r_max=1.3, r_len=2.0, th_len=2.9, xy_max=1.3, xy_unit=1.0, gap=1.35)
        self.add(st, dock, cm)
        O = cm.xy(0, 0)
        u = cm.xy_unit
        x0 = QX + 0.15

        # s1: the disk is every point closer than 1
        disk = Circle(radius=u).set_stroke(width=0).set_fill(BLUE, 0.2).move_to(O)
        edge = DashedVMobject(Circle(radius=u).move_to(O), num_dashes=30).set_stroke(BLUE, 3)
        self.at("0.24s")
        self.play(FadeIn(disk), Create(edge), glow(dock, 0), run_time=0.7)
        circles = VGroup(*[Circle(radius=r * u, arc_center=O).set_stroke(BLUE, 3) for r in (0.25, 0.5, 0.75)])
        self.at("1.52s")
        self.play(LaggedStart(*[Create(c) for c in circles], lag_ratio=0.25), run_time=0.9)
        cd = dot(O, color=INK, r=0.07)
        self.add(cd)
        left = Line(cm.rt(0, 0), cm.rt(0, TAU)).set_stroke(BLUE, 4)
        orig = mixed("the origin: ", "$r = 0$", " at every ", r"$\theta$", size=18, color=DIM, slant=ITALIC)
        orig.next_to(cm.xy_plane, DOWN, buff=0.12)
        self.at("3.60s")
        self.play(TransformFromCopy(cd, left), FadeIn(orig), run_time=self.fit(0.6, "4.00s", margin=0.0))
        bars = VGroup(*[Line(cm.rt(r, 0), cm.rt(r, TAU)).set_stroke(BLUE, 3) for r in (0.25, 0.5, 0.75)])
        self.at("4.00s")
        self.play(LaggedStart(*[TransformFromCopy(c, b) for c, b in zip(circles, bars)], lag_ratio=0.3),
                  run_time=self.fit(0.95, "4.96s"))
        ebar = DashedVMobject(Line(cm.rt(1, 0), cm.rt(1, TAU)), num_dashes=30).set_stroke(BLUE, 3)
        rectf = cm.rt_rect(0, 1, 0, TAU, fill=0.2, stroke=0)
        self.at("4.96s")
        self.play(TransformFromCopy(edge, ebar), FadeIn(rectf), run_time=0.9)
        br = Brace(Line(cm.rt(1, 0), cm.rt(1, TAU)), RIGHT, buff=0.08).set_color(TEAL)
        brl = X(r"0 \le \theta \le 2\pi", size=26, color=TEAL).rotate(PI / 2).next_to(br, RIGHT, buff=0.06)
        self.at("6.64s")
        self.play(GrowFromCenter(br), FadeIn(brl), run_time=0.3)
        ansa = X(r"(a)\quad 0 \le r < 1,\ \ 0 \le \theta \le 2\pi", size=36, color=INK).move_to([x0 + 0.12, 1.75, 0], aligned_edge=LEFT)
        boxa = answer_box(ansa)
        self.at("6.96s")
        self.play(FadeIn(ansa), Create(boxa), run_time=0.7)

        # s2: the disk and its rectangle shrink to a thumbnail at the left
        thumb = VGroup(disk, edge, circles, cd, left, bars, ebar, rectf, br, brl)
        self.at("s2")
        self.play(thumb.animate.scale(0.32).move_to([-4.9, 0.75, 0]).set_opacity(0.45), FadeOut(orig), glow(dock, 0, on=False),
                  run_time=self.fit(0.6, "8.40s", margin=0.0))
        L = cm.xy_max
        quad = Polygon(O, cm.xy(L, 0), cm.xy(L, L), cm.xy(0, L)).set_stroke(width=0).set_fill(BLUE, 0.2)
        qe = VGroup(DashedLine(O, cm.xy(L, 0), dash_length=0.1), DashedLine(O, cm.xy(0, L), dash_length=0.1)).set_stroke(BLUE, 3)
        qd = hollow_dot(O, r=0.07)
        self.at("8.40s")
        self.play(FadeIn(quad), Create(qe), FadeIn(qd), run_time=0.7)
        lc = X(r"\cos\theta > 0", size=36, color=INK).move_to([x0, -0.35, 0], aligned_edge=LEFT)
        ls = X(r"\sin\theta > 0", size=36, color=INK).next_to(lc, RIGHT, buff=0.5)
        self.at("9.28s")
        self.play(Write(lc), run_time=0.6)
        self.at("10.32s")
        self.play(Write(ls), run_time=0.6)
        uc_c = np.array([ls.get_right()[0] + 0.85, -0.35, 0])
        uc = Circle(radius=0.42, arc_center=uc_c).set_stroke(SLATE, 2)
        ux = VGroup(Line(uc_c + 0.55 * LEFT, uc_c + 0.55 * RIGHT), Line(uc_c + 0.55 * DOWN, uc_c + 0.55 * UP)).set_stroke(AXIS, 1.6)
        uarc = Arc(radius=0.42, start_angle=0, angle=PI / 2, arc_center=uc_c).set_stroke(TEAL, 6)
        self.at("11.20s")
        self.play(FadeIn(ux), FadeIn(uc), run_time=0.3)
        self.play(Create(uarc), run_time=0.5)

        # every positive r, theta strictly between 0 and pi/2: five rays lie down
        angs = [math.radians(d) for d in (15, 30, 45, 60, 75)]
        rays = VGroup(*[Line(O, O + L * u / max(math.cos(a), math.sin(a)) * np.array([math.cos(a), math.sin(a), 0]))
                        .set_stroke(AMBER, 3) for a in angs])
        hls = VGroup(*[Line(cm.rt(0, a), cm.rt(cm.r_max, a)).set_stroke(AMBER, 3) for a in angs])
        self.at("12.56s")
        self.play(LaggedStart(*[Create(r) for r in rays], lag_ratio=0.15), run_time=0.5)
        self.play(LaggedStart(*[TransformFromCopy(r, h) for r, h in zip(rays, hls)], lag_ratio=0.25),
                  run_time=self.fit(1.4, "14.64s"))
        se = VGroup(DashedLine(cm.rt(0, 0), cm.rt(cm.r_max, 0), dash_length=0.1),
                    DashedLine(cm.rt(0, PI / 2), cm.rt(cm.r_max, PI / 2), dash_length=0.1),
                    DashedLine(cm.rt(0, 0), cm.rt(0, PI / 2), dash_length=0.1)).set_stroke(BLUE, 3)
        sf = cm.rt_rect(0, cm.r_max, 0, PI / 2, fill=0.2, stroke=0)
        self.at("14.64s")
        self.play(Create(se), FadeIn(sf), run_time=0.7)
        ansb = X(r"(b)\quad r > 0,\ \ 0 < \theta < \tfrac{\pi}{2}", size=36, color=INK).move_to([x0 + 0.12, -1.45, 0], aligned_edge=LEFT)
        boxb = answer_box(ansb)
        self.at("16.80s")
        self.play(FadeIn(ansb), Create(boxb), run_time=self.fit(0.7, "s3"))

        # s3: the takeaway
        bn = banner("Polar coordinates turn round shapes into rectangles.")
        self.at("s3")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
