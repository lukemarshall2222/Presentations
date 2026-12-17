import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

# for example: the box on U, V, W with its base on V and W
V = np.array([2.0, 0.0, 0.0]); W = np.array([0.6, 1.6, 0.0]); Uv = np.array([0.8, 0.5, 1.3])
NV = np.cross(V, W)
NH = NV / np.linalg.norm(NV)
assert np.allclose(NH, [0, 0, 1]) and abs(Uv @ NV) > 0


def box_parts(c, h):
    """Faces and edges of the box with base 0, V, V+W, W and top offset h (axis coords)."""
    b = [np.zeros(3), V, V + W, W]
    t = [p + h for p in b]
    B, Tp = [c(p) for p in b], [c(p) for p in t]
    faces = VGroup(Polygon(*B), Polygon(*Tp), *[Polygon(B[k], B[(k + 1) % 4], Tp[(k + 1) % 4], Tp[k]) for k in range(4)])
    faces.set_stroke(width=0).set_fill(SLATE, 0.13)
    faces[0].set_fill(SLATE, 0.2)
    edges = VGroup(*[Line(B[k], B[(k + 1) % 4]) for k in range(4)], *[Line(Tp[k], Tp[(k + 1) % 4]) for k in range(4)],
                   *[Line(B[k], Tp[k]) for k in range(1, 4)]).set_stroke(SLATE, 2)
    up = Line(B[0], Tp[0]).set_stroke(BLUE, 5)
    return faces, edges, up


class F27(Base3D):
    """S9.3 One volume, two areas: the box's slanted edge stood upright to height 1."""

    def construct(self):
        self.set_camera_orientation(phi=66 * DEGREES, theta=-62 * DEGREES)
        u = 1.25
        ax = ThreeDAxes(x_range=[-0.3, 3.2, 1], y_range=[-0.3, 2.4, 1], z_range=[-0.3, 2.2, 1], x_length=3.5 * u, y_length=2.7 * u,
                        z_length=2.5 * u, axis_config={"stroke_color": AXIS, "stroke_width": 1.6, "include_ticks": False, "include_tip": False})
        ax.shift(-ax.c2p(0, 0, 0))
        self.ax_to(ax, (2.9, -0.9), at=tuple((V + W) / 2 + 0.4 * Uv))
        ax.set_stroke(opacity=0.45)
        self.add(ax)
        c = lambda v: ax.c2p(*v)
        o = c((0, 0, 0))

        x0 = -6.4
        top = self.fix(X(r"U \cdot (V \times W)", size=42, color=TEAL).move_to([0, 2.7, 0]).align_to([x0, 0, 0], LEFT))
        self.at("0.64s")
        self.play(FadeIn(top), run_time=0.45)
        slots = VGroup(*[RoundedRectangle(corner_radius=0.12, width=4.7, height=0.78).set_stroke(HAIR, 2).set_fill(GRID, 1)
                         for _ in range(4)]).arrange(DOWN, buff=0.16)
        slots.next_to(top, DOWN, buff=0.35).align_to([x0, 0, 0], LEFT)
        self.fix(slots)
        self.at("1.68s")
        self.play(LaggedStart(*[FadeIn(s, shift=0.15 * RIGHT) for s in slots], lag_ratio=0.15), run_time=0.6)

        def fill(k, word, tex, color):
            g = VGroup(T(word, size=24, color=DIM), X(tex, size=36, color=color)).arrange(RIGHT, buff=0.3)
            g.move_to(slots[k]).align_to(slots[k], LEFT).shift(0.25 * RIGHT)
            return self.fix(g)

        # s1: the box on U, V, W
        faces, edges, up = box_parts(c, Uv)
        ex = self.fix(note("for example").move_to([5.0, -2.75, 0]))
        lab = [self.fix(X(s, size=34, color=BLUE).move_to(self.proj(c(p)) + d)) for s, p, d in
               (("U", Uv, np.array([-0.3, 0.1, 0])), ("V", V, np.array([0.15, -0.3, 0])), ("W", W, np.array([0.3, -0.15, 0])))]
        self.at("3.36s")
        self.play(Create(up), Create(edges), FadeIn(ex), *[FadeIn(l) for l in lab], run_time=0.8)
        self.play(FadeIn(faces), run_time=self.fit(0.45, "6.24s"))
        s1 = fill(0, "volume", r"|U \cdot (V \times W)|", INK)
        self.at("6.24s")
        self.play(FadeIn(s1), slots[0].animate.set_stroke(SLATE), run_time=0.45)

        # s2: the base, its area, and the edge stood upright
        self.at("10.56s")
        self.play(faces[0].animate.set_fill(GOLD, 0.45), run_time=0.45)
        s2 = fill(1, "area", r"\|V \times W\|", INK)
        self.at("13.20s")
        self.play(FadeIn(s2), slots[1].animate.set_stroke(SLATE), run_time=0.45)
        f2, e2, up2 = box_parts(c, NH)
        f2[0].set_fill(GOLD, 0.45)
        up2.set_stroke(TEAL, 5)
        ul2 = self.proj(c(NH)) + np.array([-0.3, 0.12, 0])
        self.at("15.20s")
        self.play(Transform(faces, f2), Transform(edges, e2), Transform(up, up2), lab[0].animate.move_to(ul2).set_opacity(0),
                  run_time=0.8)
        one = self.fix(X("1", size=36, color=TEAL).move_to(self.proj(c(NH / 2)) + np.array([-0.3, 0, 0])))
        self.at("16.00s")
        self.play(FadeIn(one), run_time=0.35)
        va = self.fix(X(r"\text{volume} = \text{area} \times 1", size=36, color=INK).move_to([2.6, 2.45, 0]))
        self.at("17.44s")
        self.play(FadeIn(va), run_time=0.45)
        self.at("18.32s")
        self.play(Indicate(faces[1], color=GOLD, scale_factor=1.04), run_time=0.7)

        # s3: half of that is the triangle
        P = [c(p) for p in (np.zeros(3), V, V + W, W)]
        tri = Polygon(P[0], P[1], P[3]).set_stroke(GOLD, 2).set_fill(GOLD, 0.45)
        other = Polygon(P[1], P[2], P[3]).set_stroke(width=0).set_fill(GOLD, 0.45)
        cut = Line(P[1], P[3]).set_stroke(GOLD, 3)
        self.add(tri, other)
        faces[0].set_fill(opacity=0)
        self.at("19.32s")
        self.play(Create(cut), FadeOut(other), faces.animate.set_fill(opacity=0.04), edges.animate.set_stroke(opacity=0.3),
                  up.animate.set_stroke(opacity=0.3), FadeOut(one), FadeOut(va), run_time=0.6)
        s3 = fill(2, "triangle", r"\tfrac12\,\|V \times W\|", INK)
        self.at("20.96s")
        self.play(FadeIn(s3), slots[2].animate.set_stroke(SLATE), run_time=0.45)

        # s4: and one more
        self.at("22.56s")
        self.play(slots[3].animate.set_stroke(BLUE, 2.5), run_time=0.4)
        s4 = self.fix(T("flux", size=24, color=BLUE).move_to(slots[3]).align_to(slots[3], LEFT).shift(0.25 * RIGHT))
        rng = np.random.default_rng(3)
        flow = np.array([0.35, 0.3, -1.0]); flow = flow / np.linalg.norm(flow)
        parts = VGroup()
        for k in range(9):
            a, b = rng.uniform(0.05, 0.9, 2)
            if a + b > 1:
                a, b = 1 - a, 1 - b
            p = a * V + b * W + np.array([0, 0, rng.uniform(0.35, 1.3)])
            tail = Line(c(p - 0.35 * flow), c(p)).set_stroke(BLUE, 2, opacity=0.6)
            parts.add(VGroup(tail, Dot(c(p), radius=0.045, color=BLUE)))
        for g in parts:
            self.add_fixed_orientation_mobjects(g[1])
        self.remove(*[g[1] for g in parts])
        self.at("23.52s")
        self.play(FadeIn(s4), FadeIn(parts), run_time=0.5)
        self.finish()
