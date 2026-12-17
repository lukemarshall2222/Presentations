import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

F = lambda x, y: (-y, x)
assert F(1, 0) == (0, 1) and F(0, 1) == (-1, 0) and F(2, 1) == (-1, 2)
assert 2 * -1 + 1 * 2 == 0 and math.hypot(2, 1) == math.hypot(-1, 2) == math.sqrt(5)
K = 0.3     # arrows drawn at 0.3 of their length so they don't overlap


class F14(Base):
    """S4.2 Arrow fields: outputs uprooted from a table and replanted at their inputs; a leaf riding the swirl."""

    def construct(self):
        p = plane((-3, 3), (-3, 3), unit=0.92, center=[3.35, -0.2, 0])
        O = p.c2p(0, 0)
        self.at("3.04s")
        self.play(FadeIn(p), run_time=0.6)
        ill_a = vec(p.c2p(-2, 2), p.c2p(-1.2, 2.5), color=SLATE, width=5)
        ill_n = note("illustration").next_to(p.c2p(-2, 2.5), UP, buff=0.05)
        self.at("5.84s")
        self.play(GrowArrow(ill_a), FadeIn(ill_n), FadeIn(Dot(p.c2p(-2, 2), radius=0.05, color=SLATE)), run_time=0.5)
        fx = X(r"F(x, y) = (-y,\ x)", color=INK, size=44).move_to([-3.6, 2.3, 0])
        fx[0][0].set_color(LILAC)
        # the table
        tx = -3.6
        hdr = VGroup(T("input", size=26, color=BLUE), T("output", size=26, color=AMBER)).arrange(RIGHT, buff=1.2)
        hdr.move_to([tx, 1.35, 0])
        hl = Line([tx - 2.0, 1.05, 0], [tx + 2.0, 1.05, 0]).set_stroke(SLATE, 1.6)
        vl = Line([tx, 1.55, 0], [tx, -0.6, 0]).set_stroke(SLATE, 1.6)
        self.at("7.76s")
        self.play(Write(fx), FadeIn(hdr), Create(hl), Create(vl), FadeOut(ill_a), FadeOut(ill_n),
                  *[FadeOut(m) for m in self.mobjects if isinstance(m, Dot)], run_time=0.8)

        rows = [((1, 0), (0, 1), "11.92s", "13.20s", "13.68s"), ((0, 1), (-1, 0), "14.64s", "15.92s", "16.84s")]
        planted = []
        for k, ((a, b), (c, d), t_in, t_out, t_plant) in enumerate(rows):
            y = 0.55 - 0.85 * k
            iv = X(f"({a}, {b})", color=BLUE, size=38).move_to([tx - 1.05, y, 0])
            ov = X(f"({c}, {d})".replace("-", "-"), color=AMBER, size=38).move_to([tx + 1.05, y, 0])
            self.at(t_in)
            self.play(FadeIn(iv), FadeIn(Dot(p.c2p(a, b), radius=0.07, color=BLUE)), run_time=0.4)
            self.at(t_out)
            self.play(FadeIn(ov), run_time=0.35)
            arr = vec(p.c2p(a, b), p.c2p(a + c, b + d), color=AMBER, width=6)
            self.at(t_plant)
            self.play(ReplacementTransform(ov.copy(), arr), run_time=0.7)
            planted.append((arr, (a, b), (c, d)))

        # s2: arrows everywhere, sorted by radius
        field = []
        for i in range(-3, 4):
            for j in range(-3, 4):
                r = math.hypot(i, j)
                if r == 0 or r > 3.01:
                    continue
                fx_, fy_ = F(i, j)
                a = vec(p.c2p(i, j), p.c2p(i + K * fx_, j + K * fy_), color=AMBER, width=4, tip=0.14)
                field.append((r, a))
        field.sort(key=lambda t: t[0])
        fg = VGroup(*[a for _, a in field])
        self.at("18.64s")
        self.play(*[Transform(pa, vec(p.c2p(*st), p.c2p(st[0] + K * o[0], st[1] + K * o[1]), color=AMBER, width=4, tip=0.14))
                    for pa, st, o in planted],
                  LaggedStart(*[GrowArrow(a) for a in fg], lag_ratio=0.03), run_time=1.5)
        leaf = Ellipse(width=0.28, height=0.13).set_stroke(BLUE, 2).set_fill(BLUE, 0.8)
        circ = Circle(radius=2 * 0.92).move_to(O).rotate(0)
        leaf.move_to(circ.point_from_proportion(0))
        self.at("20.24s")
        self.add(leaf)
        self.play(MoveAlongPath(leaf, circ), run_time=1.5, rate_func=linear)
        self.play(FadeOut(leaf), run_time=self.fit(0.3, "23.84s"))

        # s3: perpendicular, and as long as the radius
        self.play(fg.animate.set_opacity(0.3), *[pa.animate.set_opacity(0.3) for pa, _, _ in planted], run_time=self.fit(0.4, "23.84s"))
        pos = vec(O, p.c2p(2, 1), color=BLUE, width=5)
        out = vec(p.c2p(2, 1), p.c2p(2 + K * -1, 1 + K * 2), color=AMBER, width=6, tip=0.16)
        u = np.array([2, 1, 0]) / math.sqrt(5)
        w = np.array([-1, 2, 0]) / math.sqrt(5)
        c0 = p.c2p(2, 1)
        s = 0.22
        ra = VMobject().set_points_as_corners([c0 - s * u, c0 - s * u + s * w, c0 + s * w]).set_stroke(TEAL, 3)
        fe = mixed("for example: ", "$F(2, 1) = (-1,\\ 2)$", size=22, color=DIM, slant=ITALIC, tex_size=32)
        fe.move_to([-3.6, -1.25, 0])
        self.at("23.84s")
        self.play(GrowArrow(pos), GrowArrow(out), Create(ra), FadeIn(fe), run_time=0.7)
        dp = X(r"(x, y)\cdot(-y, x) = -xy + yx = 0", color=INK, size=38).move_to([-3.4, -2.0, 0])
        self.at("26.88s")
        self.play(Write(dp), run_time=0.8)
        dc = DashedVMobject(Circle(radius=math.sqrt(5) * 0.92).move_to(O), num_dashes=48).set_stroke(TEAL, 2.5)
        ghost = DashedLine(p.c2p(2, 1), p.c2p(1, 3), dash_length=0.08).set_stroke(AMBER, 3)
        gl = X(r"\sqrt5", color=TEAL, size=30).next_to(p.c2p(1.5, 2), RIGHT, buff=0.12)
        self.at("29.48s")
        self.play(Create(dc), Create(ghost), FadeIn(gl), run_time=0.8)
        cap = T("flows, forces, gravity: all arrow fields", size=26, color=DIM).move_to([-3.4, -2.75, 0])
        self.at("30.40s")
        self.play(FadeIn(cap), run_time=0.6)
        self.finish()
