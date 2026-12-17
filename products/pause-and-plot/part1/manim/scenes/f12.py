import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

U5, V5, W5 = np.array([4, 0, 0]), np.array([0.8, 2.4, 0]), np.array([-4.8, -2.4, 0])
assert np.allclose(U5 + V5 + W5, 0) and abs(np.linalg.norm(W5) - math.sqrt(28.8)) < 1e-12


def tri(O, S):
    P = lambda v: O + S * v
    A, B, C = P(0 * U5), P(U5), P(U5 + V5)
    u = vec(A, B); v = vec(B, C); w = vec(C, A)
    lu = X("U", size=34, color=BLUE).next_to(u, DOWN, buff=0.1)
    lv = X("V", size=34, color=BLUE).next_to(v.get_center(), RIGHT, buff=0.12)
    lw = X("W", size=34, color=BLUE).next_to(w.get_center(), UL, buff=0.06)
    home = VGroup(Circle(radius=0.17).set_stroke(SLATE, 2.5).move_to(A), T("home", size=20, color=SLATE).next_to(A, LEFT, buff=0.25))
    return dict(A=A, B=B, C=C, u=u, v=v, w=w, lu=lu, lv=lv, lw=lw, home=home)


def question():
    box = qbox()
    t = tri(np.array([-1.2, -2.0, 0]), 0.82)
    corners = VGroup(*[Dot(p, radius=0.06, color=SLATE) for p in (t["A"], t["B"], t["C"])])
    rd = note("redrawn", size=20).next_to(t["B"], DOWN, buff=0.35)
    h = qline("Three arrows go round a triangle:", size=26, y=2.3)
    h2 = qline(r"$U$, then $V$, then $W$, back to the start.", size=26, y=1.75)
    l1 = qline(r"Write $W$ in terms of $U$ and $V$,", size=26, y=0.6)
    l2 = qline(r"and show $U + V + W = 0$.", size=26, y=0.05)
    return dict(box=box, t=t, corners=corners, rd=rd, h=h, h2=h2, l1=l1, l2=l2)


class F12(Base):
    """S6.1 Q: a triangle of arrows. Three arrows drawn tip to tail as named; the start marked home."""

    def construct(self):
        Q = question()
        t = Q["t"]
        self.add(Q["box"])
        self.play(slide_in(Q["box"]), run_time=0.6)
        self.at("1.68s")
        self.play(FadeIn(Q["h"]), run_time=0.4)
        self.at("3.12s")
        self.play(FadeIn(Q["corners"]), FadeIn(Q["rd"]), FadeIn(Q["h2"]), run_time=0.5)
        for k, key in (("u", "4.32s"), ("v", "5.20s"), ("w", "6.08s")):
            self.at(key)
            self.play(GrowArrow(t[k]), FadeIn(t["l" + k]), run_time=0.5)
        self.at("7.36s")
        self.play(FadeIn(t["home"]), run_time=0.4)
        self.at("8.40s")
        self.play(FadeIn(Q["l1"]), run_time=0.4)
        self.at("12.80s")
        self.play(FadeIn(Q["l2"]), run_time=0.4)
        self.pause_beat()
        self.finish()
