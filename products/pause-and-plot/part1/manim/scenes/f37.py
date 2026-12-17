import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

U16, V16 = np.array([1.0, 0.0, 0]), np.array([2.0, 2.0, 0])
E1, E2 = np.array([1, 1, 0]) / math.sqrt(2), np.array([-1, 1, 0]) / math.sqrt(2)
assert abs(U16 @ E1 - math.sqrt(2) / 2) < 1e-12 and abs(U16 @ E2 + math.sqrt(2) / 2) < 1e-12
assert abs(V16 @ E1 - 2 * math.sqrt(2)) < 1e-12 and abs(V16 @ E2) < 1e-12


def axes_pic(o, s, xr=(-0.9, 2.9), yr=(-0.5, 2.7), nxr=(-1.0, 3.3), nyr=(-1.0, 2.2), lab=30):
    """Old axes x, y; dashed teal new axes x', y' at 45 degrees; U and V. Returns geometry and labels separately
    (labels stay upright when the picture turns)."""
    o = np.array(o, dtype=float)
    ox = Line(o + s * xr[0] * RIGHT, o + s * xr[1] * RIGHT).set_stroke(AXIS, 2.4)
    oy = Line(o + s * yr[0] * UP, o + s * yr[1] * UP).set_stroke(AXIS, 2.4)
    nx = DashedLine(o + s * nxr[0] * E1, o + s * nxr[1] * E1, dash_length=0.1).set_stroke(TEAL, 3)
    ny = DashedLine(o + s * nyr[0] * E2, o + s * nyr[1] * E2, dash_length=0.1).set_stroke(TEAL, 3)
    U = vec(o, o + s * U16, width=5, tip=0.18)
    V = vec(o, o + s * V16, width=5, tip=0.18)
    geo = dict(ox=ox, oy=oy, nx=nx, ny=ny, U=U, V=V)
    anchors = dict(lx=(s * (xr[1] + 0.25) * RIGHT), ly=(s * (yr[1] + 0.2) * UP),
                   lnx=(s * (nxr[1] + 0.28) * E1), lny=(s * (nyr[1] + 0.28) * E2),
                   lU=(s * U16 + 0.32 * DOWN), lV=(s * V16 + 0.3 * RIGHT + 0.05 * DOWN))
    texts = dict(lx=("x", DIM), ly=("y", DIM), lnx=("x'", TEAL), lny=("y'", TEAL), lU=("U", BLUE), lV=("V", BLUE))
    labs = {k: X(texts[k][0], size=lab, color=texts[k][1]).move_to(o + anchors[k]) for k in texts}
    return geo, labs, anchors


def question():
    box = qbox()
    l1 = qline(r"Turn the coordinate axes $\tfrac{\pi}{4}$ (45°) counterclockwise.", y=2.3)
    l2 = qline(r"Write $U = (1, 0)$ and $V = (2, 2)$ in the new coordinates.", y=1.6)
    o, s = np.array([-2.4, -2.45, 0]), 1.05
    geo, labs, _ = axes_pic(o, s, nxr=(-0.6, 3.3), nyr=(-0.6, 2.2))
    arc = Arc(radius=1.0, start_angle=0, angle=PI / 4, arc_center=o).set_stroke(AMBER, 3).add_tip(tip_length=0.14, tip_width=0.14)
    pl = X(r"\tfrac{\pi}{4}", size=32, color=AMBER).move_to(o + 1.42 * np.array([math.cos(PI / 8), math.sin(PI / 8), 0]))
    return dict(box=box, l1=l1, l2=l2, o=o, s=s, geo=geo, labs=labs, arc=arc, pl=pl)


class F37(Base):
    """S18.1 Q: turn the axes. The new axes drawn over the old at 45 degrees, with a curved arrow for the turn."""

    def construct(self):
        Q = question(); g, L = Q["geo"], Q["labs"]
        self.add(Q["box"])
        self.play(slide_in(Q["box"]), run_time=0.6)
        self.at("2.80s")
        self.play(FadeIn(Q["l1"]), Create(g["ox"]), Create(g["oy"]), FadeIn(L["lx"]), FadeIn(L["ly"]), run_time=0.6)
        self.at("4.32s")
        self.play(Create(g["nx"]), Create(g["ny"]), FadeIn(L["lnx"]), FadeIn(L["lny"]), run_time=0.7)
        self.at("5.52s")
        self.play(Create(Q["arc"]), FadeIn(Q["pl"]), run_time=0.6)
        self.at("8.88s")
        self.play(GrowArrow(g["U"]), FadeIn(L["lU"]), run_time=0.5)
        self.at("10.40s")
        self.play(GrowArrow(g["V"]), FadeIn(L["lV"]), FadeIn(Q["l2"]), run_time=0.5)
        self.pause_beat()
        self.finish()
