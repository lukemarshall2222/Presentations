import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

Uv, Vv = np.array([3, 1]), np.array([1, 2])


def ticks(a, b, n, color=AMBER):
    a, b = np.array(a), np.array(b)
    d = normalize(b - a); nrm = np.array([-d[1], d[0], 0])
    mid = (a + b) / 2
    g = VGroup()
    for k in range(n):
        c = mid + (k - (n - 1) / 2) * 0.1 * d
        g.add(Line(c - 0.13 * nrm, c + 0.13 * nrm).set_stroke(color, 3))
    return g


def question():
    box = qbox()
    p = plane((0, 4), (0, 3), unit=0.78, center=[-0.75, -2.1, 0], lines=False)
    pts = {"0": p.c2p(0, 0), "U": p.c2p(*Uv), "UV": p.c2p(*(Uv + Vv)), "V": p.c2p(*Vv)}
    d = {k: dot(v, color=INK if k == "0" else BLUE, r=0.08) for k, v in pts.items()}
    lab = {"0": X("0", size=32, color=INK).next_to(pts["0"], DL, buff=0.08),
           "U": X("U", size=32, color=BLUE).next_to(pts["U"], DR, buff=0.08),
           "UV": X("U + V", size=32, color=BLUE).next_to(pts["UV"], UP, buff=0.12),
           "V": X("V", size=32, color=BLUE).next_to(pts["V"], UL, buff=0.08)}
    fe = note("for example").move_to([0.45, -2.62, 0])
    dl = DashedLine(p.c2p(-0.45, -0.15), p.c2p(4.2, 1.4), dash_length=0.1).set_stroke(SLATE, 2)
    dlt = note("not on one line", size=20).move_to([2.35, -1.98, 0])
    sides = VGroup(*[Line(pts[a], pts[b]).set_stroke(BLUE, 3) for a, b in (("0", "U"), ("U", "UV"), ("UV", "V"), ("V", "0"))])
    t1 = VGroup(ticks(pts["0"], pts["U"], 1), ticks(pts["V"], pts["UV"], 1))
    t2 = VGroup(ticks(pts["U"], pts["UV"], 2, TEAL), ticks(pts["0"], pts["V"], 2, TEAL))
    l1 = qline(r"$0$, $U$ and $V$ are not on one line.", size=24, y=2.3)
    l2 = qline(r"Show that $0$, $U$, $U + V$, $V$ make a parallelogram:", size=24, y=1.75)
    a1 = qline(r"(a) the line through $0$ and $U$ is parallel", size=22, y=0.85)
    a2 = qline(r"to the line through $V$ and $U + V$;", size=22, y=0.42, x=QX0 + 0.85)
    b1 = qline(r"(b) the line through $0$ and $V$ is parallel", size=22, y=-0.3)
    b2 = qline(r"to the line through $U$ and $U + V$.", size=22, y=-0.73, x=QX0 + 0.85)
    ta = VGroup(ticks([0, 0, 0], [0.5, 0, 0], 1), T("parallel?", size=20, color=AMBER)).arrange(RIGHT, buff=0.15)
    tb = VGroup(ticks([0, 0, 0], [0.5, 0, 0], 2, TEAL), T("parallel?", size=20, color=TEAL)).arrange(RIGHT, buff=0.15)
    ta.next_to(a1, LEFT, buff=0.1).shift(0.0 * UP)
    ta.move_to([QX0 + 0.75, -1.5, 0], aligned_edge=LEFT)
    tb.move_to([QX0 + 0.75, -2.05, 0], aligned_edge=LEFT)
    return dict(box=box, p=p, pts=pts, d=d, lab=lab, fe=fe, dl=dl, dlt=dlt, sides=sides, t1=t1, t2=t2,
                l1=l1, l2=l2, a1=a1, a2=a2, b1=b1, b2=b2, ta=ta, tb=tb)


def flat(Q):
    out = []
    for k, v in Q.items():
        if k in ("pts", "p"):
            continue
        out += list(v.values()) if isinstance(v, dict) else [v]
    return out


class F10(Base):
    """S5.1 Q: why it's a parallelogram. Corners plotted as named; opposite sides paired by tick marks."""

    def construct(self):
        Q = question()
        self.add(Q["box"])
        self.play(slide_in(Q["box"]), run_time=0.6)
        for k, key in (("0", "1.60s"), ("U", "2.56s"), ("V", "3.12s")):
            self.at(key)
            extra = [FadeIn(Q["fe"])] if k == "V" else []
            self.play(FadeIn(Q["d"][k], scale=2), FadeIn(Q["lab"][k]), *extra, run_time=0.35)
        self.at("4.64s")
        self.play(Create(Q["dl"]), FadeIn(Q["dlt"]), FadeIn(Q["l1"]), run_time=0.6)
        self.at("7.84s")
        self.play(FadeIn(Q["d"]["UV"], scale=2), FadeIn(Q["lab"]["UV"]), run_time=0.35)
        self.at("10.08s")
        self.play(Create(Q["sides"]), FadeIn(Q["l2"]), run_time=0.8)
        self.at("11.76s")
        self.play(Create(Q["t1"]), FadeIn(Q["a1"]), FadeIn(Q["a2"]), FadeIn(Q["ta"]), run_time=0.5)
        self.at("13.36s")
        self.play(Create(Q["t2"]), FadeIn(Q["b1"]), FadeIn(Q["b2"]), FadeIn(Q["tb"]), run_time=0.5)
        self.pause_beat()
        self.finish()
