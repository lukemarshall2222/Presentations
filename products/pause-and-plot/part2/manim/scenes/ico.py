"""Shared geometry for S20 (F37-F39): the icosahedron in the cube 0 <= x, y, z <= 2."""
import itertools
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

H = (math.sqrt(5) - 1) / 2
S = 1.0                          # world units per cube unit
PHI, THETA = 62 * DEGREES, 15 * DEGREES

VERTS = {}
for sy, sz in itertools.product((-1, 1), repeat=2):
    VERTS[("y", sy, sz)] = (1, 1 + sy, 1 + sz * H)
for sx, sz in itertools.product((-1, 1), repeat=2):
    VERTS[("z", sx, sz)] = (1 + sx * H, 1, 1 + sz)
for sx, sy in itertools.product((-1, 1), repeat=2):
    VERTS[("x", sx, sy)] = (1 + sx, 1 + sy * H, 1)
PTS = {k: np.array(v, dtype=float) for k, v in VERTS.items()}
A = np.array([2, 1 - H, 1.0]); B = np.array([2, 1 + H, 1.0])
C = np.array([1 - H, 1, 2.0]); D = np.array([1 + H, 1, 2.0])
for p in (A, B, C, D):
    assert any(np.allclose(p, q) for q in PTS.values())
EDGE = 2 * H
EDGES = [(a, b) for a, b in itertools.combinations(PTS, 2) if abs(np.linalg.norm(PTS[a] - PTS[b]) - EDGE) < 1e-9]
FACES = [t for t in itertools.combinations(PTS, 3)
         if all(abs(np.linalg.norm(PTS[u] - PTS[v]) - EDGE) < 1e-9 for u, v in itertools.combinations(t, 2))]
assert len(PTS) == 12 and len(EDGES) == 30 and len(FACES) == 20
# AD^2 = AB^2 holds at this h, and h solves h^2 + h - 1 = 0
assert abs(np.sum((D - A) ** 2) - (2 * H * H - 2 * H + 2)) < 1e-12
assert abs(2 * H * H - 2 * H + 2 - 4 * H * H) < 1e-12 and abs(H * H + H - 1) < 1e-12
assert f"{H:.3f}" == "0.618" and f"{2 * H:.3f}" == "1.236" and f"{1 / H:.3f}" == "1.618"
assert f"{(-1 - math.sqrt(5)) / 2:.3f}" == "-1.618"


def W(p):
    """cube coordinates -> world."""
    return S * (np.asarray(p, dtype=float) - np.array([1.0, 1.0, 1.0]))


def key_of(p):
    return next(k for k, q in PTS.items() if np.allclose(p, q))


def ico_edges(color=LILAC, width=2.5, opacity=0.55):
    return VGroup(*[Line(W(PTS[a]), W(PTS[b])).set_stroke(color, width, opacity=opacity) for a, b in EDGES])


def ico_faces():
    return VGroup(*[Polygon(*[W(PTS[k]) for k in f]).set_stroke(width=0).set_fill(LILAC, 0.0) for f in FACES])


def cube_edges(color=SLATE, width=2.5):
    cs = [np.array(c, dtype=float) for c in itertools.product((0, 2), repeat=3)]
    es = [(a, b) for a, b in itertools.combinations(cs, 2) if np.sum(np.abs(a - b)) == 2]
    return VGroup(*[Line(W(a), W(b)).set_stroke(color, width) for a, b in es])


def cube_face(axis, val, color, opacity=0.14):
    """The cube face {coord axis = val} as a filled square."""
    i = "xyz".index(axis)
    corners = []
    for u, v in ((0, 0), (2, 0), (2, 2), (0, 2)):
        p = [0, 0, 0]
        others = [j for j in range(3) if j != i]
        p[i] = val; p[others[0]] = u; p[others[1]] = v
        corners.append(W(p))
    return Polygon(*corners).set_stroke(width=0).set_fill(color, opacity)


FACES6 = [("x", 2), ("y", 2), ("z", 2), ("x", 0), ("y", 0), ("z", 0)]


def edge_on_face(axis, val):
    """The icosahedron edge lying in the cube face {axis = val}."""
    i = "xyz".index(axis)
    ks = [k for k, p in PTS.items() if abs(p[i] - val) < 1e-9]
    assert len(ks) == 2
    return ks


class Pic3D(Base3D):
    """Base for the S20 scenes: an oblique fixed camera, plus a screen-space shift of the 3-D picture
    (applied after projection, so fixed-in-frame chrome is untouched)."""
    SHIFT = np.array([3.2, 0.45, 0.0])

    def setup(self):
        super().setup()
        self.set_camera_orientation(phi=PHI, theta=THETA)
        self.pic_shift = ValueTracker(0.0)
        self._shift0 = np.array(self.SHIFT, dtype=float)
        self._shift1 = np.array(self.SHIFT, dtype=float)
        cam = self.camera
        orig = cam.project_points

        def proj(points):
            out = orig(points)
            t = self.pic_shift.get_value()
            return out + (1 - t) * self._shift0 + t * self._shift1
        cam.project_points = proj
        orig_t = cam.transform_points_pre_display

        def tp(mobject, points):
            # anything flagged _fixed (copies inherit the flag) is drawn flat in the frame
            if getattr(mobject, "_fixed", False):
                return points
            return orig_t(mobject, points)
        cam.transform_points_pre_display = tp

    def add_chrome(self, m):
        self.fixed(m)
        self.add(m)

    def fixed(self, *mobs):
        """Flag mobjects (and their families) as drawn in the frame; does not add them to the scene."""
        for m in mobs:
            for f in m.get_family():
                f._fixed = True
        return mobs[0] if len(mobs) == 1 else mobs

    def keep_fixed(self, m):
        """For always_redraw mobjects in the frame: re-flag the rebuilt family every frame."""
        self.fixed(m)
        m.add_updater(lambda mm: self.fixed(mm))
        return m

    def ring(self):
        g = super().ring()
        for sub in g:
            self.keep_fixed(sub)
        return g

    def label3d(self, mob, p, offset=ORIGIN):
        """A flat label that always faces the camera, at the world point W(p) + offset."""
        mob.move_to(W(p) + offset)
        self.camera.add_fixed_orientation_mobjects(mob)
        return mob
