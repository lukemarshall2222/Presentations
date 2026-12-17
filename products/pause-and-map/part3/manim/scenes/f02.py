import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

R0, TH0 = 2.0, math.radians(50)
assert abs(R0 * math.cos(TH0) - 1.2856) < 1e-4 and abs(R0 * math.sin(TH0) - 1.5321) < 1e-4


class F02(Base):
    """S1.1 Toolkit: polar coordinates. The point that runs round when r is held, and runs out when theta is held;
    the Coordinate Map's debut."""

    def construct(self):
        row1 = VGroup(X(r"x = r\cos\theta,\quad y = r\sin\theta", size=36, color=INK),
                      X(r"r = \sqrt{x^2+y^2}", size=36, color=INK)).arrange(DOWN, buff=0.16, aligned_edge=LEFT)
        row2 = VGroup(mixed("Hold ", "$r$", " fixed: a ", "circle.", size=24, color=INK),
                      mixed("Hold ", r"$\theta$", " fixed: a ", "ray.", size=24, color=INK)).arrange(DOWN, buff=0.14, aligned_edge=LEFT)
        row3 = VGroup(mixed("The polar map sends rectangles in ", "$r, \\theta$", size=24, color=INK),
                      T("to pieces of rings.", size=24, color=INK)).arrange(DOWN, buff=0.12, aligned_edge=LEFT)
        card_ = toolkit_card("Polar coordinates", [row1, row2, row3], width=5.75, row_buff=0.45)
        p = plane((-2.8, 2.8), (-2.8, 2.8), unit=0.74, center=[3.55, -0.3, 0])
        O = p.c2p(0, 0)
        P = p.c2p(R0 * math.cos(TH0), R0 * math.sin(TH0))
        Pd = dot(P, color=INK, r=0.09)
        Pl = X("P", color=INK, size=32).next_to(Pd, UR, buff=0.05)
        fe = note("for example: r = 2, θ = 50°").next_to(p, DOWN, buff=0.12)
        self.at("0.40s")
        self.play(FadeIn(card_.box), FadeIn(card_.title), FadeIn(p), FadeIn(Pd), FadeIn(Pl), FadeIn(fe), run_time=0.8)

        # s1: row 1, the arm, the two drops, the distance
        self.at("s1")
        self.play(Write(row1[0]), run_time=self.fit(1.0, "3.04s"))
        arm = Line(O, P).set_stroke(TEAL, 4)
        th_arc = Arc(radius=0.55, start_angle=0, angle=TH0, arc_center=O).set_stroke(AMBER, 4)
        th_l = X(r"\theta", color=AMBER, size=30).move_to(O + 0.85 * np.array([math.cos(TH0 / 2), math.sin(TH0 / 2), 0]))
        self.play(Create(arm), Create(th_arc), FadeIn(th_l), run_time=self.fit(0.8, "3.04s"))
        fx = p.c2p(R0 * math.cos(TH0), 0)
        fy = p.c2p(0, R0 * math.sin(TH0))
        dx = DashedLine(P, fx, dash_length=0.08).set_stroke(PAPER, 2)
        dy = DashedLine(P, fy, dash_length=0.08).set_stroke(PAPER, 2)
        lx = X(r"r\cos\theta", color=PAPER, size=28).next_to(fx, DOWN, buff=0.12)
        ly = X(r"r\sin\theta", color=PAPER, size=28).next_to(fy, LEFT, buff=0.1)
        self.at("3.04s")
        self.play(Create(dx), FadeIn(lx), run_time=0.6)
        self.at("5.28s")
        self.play(Create(dy), FadeIn(ly), run_time=0.6)
        self.play(Write(row1[1]), run_time=self.fit(0.9, "8.76s"))
        rl = X(r"r = \sqrt{x^2+y^2}", color=TEAL, size=30)
        rl.move_to(p.c2p(-1.45, 2.35))
        self.at("8.76s")
        self.play(arm.animate.set_stroke(TEAL, 7), FadeIn(rl), run_time=0.6)

        # s2: held r -> a circle; held theta -> a ray
        self.at("s2")
        self.play(Write(row2), FadeOut(VGroup(dx, dy, lx, ly, rl, th_arc, th_l)), arm.animate.set_stroke(TEAL, 4),
                  run_time=self.fit(0.7, "11.12s"))
        circ = Circle(radius=R0 * 0.74, arc_center=O).set_stroke(BLUE, 3.5).rotate(TH0, about_point=O)
        arm_g = VGroup(arm, Pd, Pl)
        self.at("11.12s")
        self.play(Rotate(arm_g, TAU, about_point=O), Create(circ), run_time=1.0)
        Pl.rotate(-TAU, about_point=Pl.get_center())
        u = np.array([math.cos(TH0), math.sin(TH0), 0])
        r_edge = 2.8 / math.sin(TH0)
        self.at("13.20s")
        self.play(Pd.animate.move_to(O + 0.5 * 0.74 * u), FadeOut(Pl), FadeOut(arm), run_time=0.22)
        ray = Line(O, Pd.get_center()).set_stroke(AMBER, 4)
        ray.add_updater(lambda m: m.put_start_and_end_on(O, Pd.get_center()))
        self.add(ray, Pd)
        self.at("13.44s")
        self.play(Pd.animate.move_to(O + r_edge * 0.74 * u), run_time=self.fit(1.4, "14.96s", margin=0.0), rate_func=smooth)
        ray.clear_updaters()

        # s3: the polar map sends rectangles to pieces of rings
        cm = CoordMap(center=(3.35, -0.45, 0))
        self.at("s3")
        self.play(Write(row3), run_time=self.fit(0.6, "16.56s"))
        self.at("16.56s")
        self.play(FadeOut(VGroup(p, Pd, ray, circ, fe)), FadeIn(cm), run_time=0.6)
        t0, t1 = PI / 6, PI / 3
        rect = cm.rt_rect(1, 2, t0, t1, fill=0.0)
        fe2 = note("for example: 1 ≤ r ≤ 2, π/6 ≤ θ ≤ π/3").next_to(cm, DOWN, buff=0.15)
        self.at("17.20s")
        self.play(Create(rect), FadeIn(fe2), run_time=0.7)
        piece = cm.ring_piece(1, 2, t0, t1)
        self.at("19.44s")
        self.play(Succession(*[Create(e, rate_func=linear) for e in piece]), run_time=self.fit(0.4, "19.84s", margin=0.0))
        fill = cm.ring_fill(1, 2, t0, t1)
        self.play(rect.animate.set_fill(BLUE, 0.22), FadeIn(fill), run_time=0.5)

        # s4: into the corner
        dock = polar_dock()
        self.at("21.04s")
        self.play(FadeOut(VGroup(cm, rect, piece, fill, fe2)), to_dock(card_, dock), run_time=0.8)
        self.finish()
