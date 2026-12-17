import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

# the source picture's exact proportions (Appendix A, 2)
UX, UY, CX, CY = 41.10, 7.09, 143.85, 24.80
C_EST = CX / UX
ANG = math.atan2(UY, UX)
assert f"{C_EST:.2f}" == "3.50" and f"{math.degrees(ANG):.1f}" == "9.8"
DIR = np.array([math.cos(ANG), math.sin(ANG), 0])
NRM = np.array([-math.sin(ANG), math.cos(ANG), 0])


def line_pic(O, L, lo=-1.7, hi=C_EST + 0.75):
    """The tilted line with -U, 0, U, cU at distances -1, 0, 1, 3.5 (in units of |U| = L)."""
    pt = lambda k: O + k * L * DIR
    ln = Line(pt(lo), pt(hi)).set_stroke(PAPER, 2.5)
    d0 = dot(pt(0), color=INK, r=0.085)
    dU = dot(pt(1), r=0.085)
    dmU = dot(pt(-1), r=0.085)
    dC = dot(pt(C_EST), r=0.085)
    s = 38
    l0 = X("0", color=INK, size=s).next_to(pt(0), NRM, buff=0.18)
    lU = X("U", color=BLUE, size=s).next_to(pt(1), NRM, buff=0.18)
    lmU = X("-U", color=BLUE, size=s).next_to(pt(-1), NRM, buff=0.18)
    lC = X("c", "U", size=s).next_to(pt(C_EST), NRM, buff=0.18)
    lC[0].set_color(AMBER); lC[1].set_color(BLUE)
    return dict(line=ln, d0=d0, dU=dU, dmU=dmU, dC=dC, l0=l0, lU=lU, lmU=lmU, lC=lC, pt=pt)


def question():
    box = qbox()
    pic = line_pic(np.array([-3.2, -0.2, 0]), 1.45)
    tag = M("$\\A{c} > 0$", size=26, color=INK)

    tag.next_to(pic["dC"], DOWN + RIGHT, buff=0.25).shift(0.1 * DOWN)
    head = qline("The points $-U$, $0$, $U$ and $cU$ lie on one line.", y=2.35)
    prompt = qline("Use a ruler on the picture to estimate c.", y=-2.25)
    return box, pic, tag, head, prompt


class F03(Base):
    """S2.1 Q: measure c. Four points dropped onto one tilted line, at the source picture's proportions."""

    def construct(self):
        box, pic, tag, head, prompt = question()
        self.add(box)
        self.play(slide_in(box), run_time=0.6)
        self.at("1.92s")
        self.play(Create(pic["line"]), FadeIn(head), run_time=0.8)
        self.at("2.88s")
        self.play(FadeIn(VGroup(pic["d0"], pic["l0"]), shift=0.4 * DOWN), run_time=0.4)
        self.at("3.68s")
        self.play(FadeIn(VGroup(pic["dU"], pic["lU"], pic["dmU"], pic["lmU"]), shift=0.4 * DOWN), run_time=0.5)
        self.at("4.56s")
        self.play(FadeIn(VGroup(pic["dC"], pic["lC"]), shift=0.4 * DOWN), run_time=0.5)
        self.at("7.44s")
        self.play(FadeIn(tag), run_time=0.4)
        self.at("9.04s")
        self.play(FadeIn(prompt, shift=0.15 * UP), run_time=0.5)
        ring = self.ring()
        self.at("s1")
        self.play(FadeIn(ring), run_time=0.4)
        self.countdown()
        self.finish()
