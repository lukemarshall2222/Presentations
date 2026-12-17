import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

Uv, Vv = np.array([1, -1]), np.array([1, 1])
assert tuple(-1 * Uv + 3 * Vv) == (2, 4)


def question():
    box = qbox()
    p = plane((-2, 3), (-2, 5), unit=0.5, center=[1.75, -1.25, 0])
    u = pvec(p, Uv, width=5, tip=0.18)
    v = pvec(p, Vv, width=5, tip=0.18)
    ul = X("U", size=30, color=BLUE).next_to(u.get_end(), DR, buff=0.04)
    vl = X("V", size=30, color=BLUE).next_to(v.get_end(), UR, buff=0.04)
    lu = X("U", "=", "(1, -1)", size=40, color=INK).move_to([QX0 + 0.4, 2.3, 0], aligned_edge=LEFT)
    lu[0].set_color(BLUE)
    lv = X("V", "=", "(1, 1)", size=40, color=INK).next_to(lu, RIGHT, buff=0.7)
    lv[0].set_color(BLUE)
    a1 = qline(r"(a) Find all $\A{a}$, $\A{b}$ with $\A{a}U + \A{b}V = 0$;", size=24, y=1.35)
    a2 = qline("conclude: independent?", size=24, y=0.85, x=QX0 + 0.8)
    b1 = qline(r"(b) Write $(2, 4)$ as a combination of $U$ and $V$.", size=24, y=0.0)
    c1 = qline(r"(c) Write any $(x, y)$ as one.", size=24, y=-0.85)
    p0 = pin(p.c2p(0, 0), color=AMBER, r=0.07)
    p24 = pin(p.c2p(2, 4), color=AMBER, r=0.08)
    l24 = X("(2, 4)", size=28, color=AMBER).next_to(p.c2p(2, 4), LEFT, buff=0.22)
    pxy = pin(p.c2p(-1, 3), color=AMBER, hollow=True, r=0.08)
    lxy = X("(x, y)", size=28, color=AMBER).next_to(p.c2p(-1, 3), UP, buff=0.2)
    return dict(box=box, p=p, u=u, v=v, ul=ul, vl=vl, lu=lu, lv=lv, a1=a1, a2=a2, b1=b1, c1=c1,
                p0=p0, p24=p24, l24=l24, pxy=pxy, lxy=lxy)


class F05(Base):
    """S3.1 Q: a tilted pair. Each part pins its target on the mini grid as it is read."""

    def construct(self):
        q = question()
        self.add(q["box"])
        self.play(slide_in(q["box"]), run_time=0.6)
        self.play(FadeIn(q["p"]), run_time=0.5)
        self.at("1.52s")
        self.play(Write(q["lu"]), GrowArrow(q["u"]), FadeIn(q["ul"]), run_time=0.7)
        self.at("4.00s")
        self.play(Write(q["lv"]), GrowArrow(q["v"]), FadeIn(q["vl"]), run_time=0.7)
        self.at("10.40s")
        self.play(FadeIn(q["a1"]), FadeIn(q["p0"], scale=2), run_time=0.5)
        self.at("12.16s")
        self.play(FadeIn(q["a2"]), run_time=0.4)
        self.at("14.08s")
        self.play(FadeIn(q["b1"]), FadeIn(q["p24"], scale=2), FadeIn(q["l24"]), run_time=0.5)
        self.at("18.00s")
        self.play(FadeIn(q["c1"]), FadeIn(q["pxy"], scale=2), FadeIn(q["lxy"]), run_time=0.5)
        self.pause_beat()
        self.finish()
