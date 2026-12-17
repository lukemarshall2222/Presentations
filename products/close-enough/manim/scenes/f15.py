import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

PHI, THETA = 70, -40
# inverse square: length 1/r^2 -> at r = 1 length 1, at r = 2 length 1/4, ratio 4
assert (1 / 1 ** 2) / (1 / 2 ** 2) == 4

DIRS1 = [(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)]
DIRS2 = [tuple(np.array(v) / math.sqrt(3)) for v in
         [(1, 1, 1), (1, -1, 1), (-1, 1, 1), (-1, -1, 1), (1, 1, -1), (1, -1, -1), (-1, 1, -1), (-1, -1, -1)]]


def a3(a, b, color):
    n = float(np.linalg.norm(np.array(b) - np.array(a)))
    h = min(0.13, 0.5 * n)
    return Arrow3D(a, b, color=color, thickness=0.012, height=h, base_radius=0.045 * h / 0.13 + 0.012, resolution=8)


class F15(Base3D):
    """S4.3 Out, in, and the same everywhere: three fields as three temperaments, an urchin, a drain and rain."""

    def construct(self):
        self.set_camera_orientation(phi=PHI * DEGREES, theta=THETA * DEGREES)
        xs = [-4.35, 0.0, 4.35]
        panels = VGroup(*[RoundedRectangle(corner_radius=0.16, width=4.1, height=5.4).set_stroke(SLATE, 1.6)
                          .move_to([x, -0.35, 0]) for x in xs])
        self.add_fixed_in_frame_mobjects(panels)
        self.remove(panels)
        self.at("1.84s")
        self.play(Create(panels), run_time=0.8)
        S = 0.62   # scene units per world unit

        def centre(k):
            return world_offset(PHI, THETA, xs[k], -0.55)

        def pt(k, v):
            return centre(k) + S * np.array(v, dtype=float)

        def tag(k, tex, y=1.85, color=INK, size=40):
            t = X(tex, color=color, size=size).move_to([xs[k], y, 0])
            self.add_fixed_in_frame_mobjects(t)
            self.remove(t)
            return t

        def cap(k, s, y=-2.6):
            t = mixed(*s, size=22, color=DIM, tex_size=30) if isinstance(s, tuple) else T(s, size=22, color=DIM)
            t.move_to([xs[k], y, 0])
            if t.width > 3.8:
                t.scale_to_fit_width(3.8)
            self.add_fixed_in_frame_mobjects(t)
            self.remove(t)
            return t

        def sample(k, r, color=SLATE):
            dirs = DIRS1 if r == 1 else DIRS2
            return VGroup(*[Dot3D(pt(k, r * np.array(d)), radius=0.035, color=color, resolution=(4, 4)) for d in dirs])

        # s1: X/||X||, the urchin
        t1 = tag(0, r"X/\|X\|")
        self.at("3.04s")
        self.play(FadeIn(t1), FadeIn(sample(0, 1)), FadeIn(sample(0, 2)), run_time=0.5)
        L = 0.7
        urchin = VGroup(*[a3(pt(0, r * np.array(d)), pt(0, (r + L) * np.array(d)), TEAL)
                          for r, ds in ((1, DIRS1), (2, DIRS2)) for d in ds])
        self.at("4.80s")
        self.play(LaggedStart(*[Create(a) for a in urchin], lag_ratio=0.05), run_time=1.2)
        c1 = cap(0, "length 1, pointing out")
        self.at("7.36s")
        self.play(FadeIn(c1), run_time=0.5)

        # s2: -X/||X||^3, the drain
        t2 = tag(1, r"-X/\|X\|^3")
        self.at("8.16s")
        self.play(FadeIn(t2), FadeIn(sample(1, 1)), FadeIn(sample(1, 2)), run_time=0.5)
        Lin = 0.8
        drain = VGroup(*[a3(pt(1, r * np.array(d)), pt(1, (r - Lin / r ** 2) * np.array(d)), AMBER)
                         for r, ds in ((1, DIRS1), (2, DIRS2)) for d in ds])
        sc = note("lengths scaled for the sketch", size=20).move_to([xs[1], 0.75, 0])
        self.add_fixed_in_frame_mobjects(sc)
        self.remove(sc)
        self.at("10.80s")
        self.play(LaggedStart(*[Create(a) for a in drain], lag_ratio=0.05), FadeIn(sc), run_time=1.2)
        l2 = mixed("length ", r"$= 1/\|X\|^2$", size=22, color=INK, tex_size=32).move_to([xs[1], 1.2, 0])
        self.add_fixed_in_frame_mobjects(l2)
        self.remove(l2)
        self.at("13.44s")
        self.play(FadeIn(l2), run_time=0.5)
        c2 = cap(1, "inverse square: the shape of gravity")
        self.at("17.04s")
        self.play(FadeIn(c2), run_time=0.5)

        # s3: the constant field, rain
        lat = [(i, j, k) for i in (-1, 0, 1) for j in (-1, 0, 1) for k in (-1, 0, 1)]
        dots = VGroup(*[Dot3D(pt(2, np.array(v) * 1.5), radius=0.035, color=SLATE, resolution=(4, 4)) for v in lat])
        self.at("18.40s")
        self.play(FadeIn(dots), run_time=0.6)
        t3 = tag(2, r"2\mathbf{i} + 3\mathbf{j} + 4\mathbf{k}")
        self.at("19.44s")
        self.play(FadeIn(t3), run_time=0.5)
        corner = pt(2, (-2.2, -2.2, -2.2))
        ijk = VGroup(a3(corner, corner + S * 0.6 * RIGHT, BLUE), a3(corner, corner + S * 0.6 * UP, BLUE),
                     a3(corner, corner + S * 0.6 * OUT, BLUE))
        ijl = VGroup(*[X(s, color=BLUE, size=26).move_to(corner + S * 0.95 * d) for s, d in
                       ((r"\mathbf{i}", RIGHT), (r"\mathbf{j}", UP), (r"\mathbf{k}", OUT))])
        self.add_fixed_orientation_mobjects(*ijl)
        self.remove(*ijl)
        self.at("24.48s")
        self.play(*[Create(a) for a in ijk], FadeIn(ijl), run_time=0.6)
        w = 0.25 * np.array([2, 3, 4])
        rain = VGroup(*[a3(pt(2, np.array(v) * 1.5 - w / 2), pt(2, np.array(v) * 1.5 + w / 2), AMBER) for v in lat])
        c3 = cap(2, "the same arrow everywhere")
        self.at("26.72s")
        self.play(FadeIn(rain), FadeIn(c3), run_time=0.6)
        self.finish()
