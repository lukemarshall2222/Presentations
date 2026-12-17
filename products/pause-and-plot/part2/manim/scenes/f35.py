import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

W1, W2 = (1, 1, 1, 0), (0, 1, 1, 1)
CW = 0.75
RX = -3.2


def layout():
    tk = toolkit3().dock()
    q = QCard(T("Find two independent vectors orthogonal to both:", size=26, color=INK))
    w1 = Cells([""] * 4, size=26, color=PAPER, w=CW, h=0.56, stroke=BLUE).move_to([RX, 1.0, 0])
    w2 = Cells([""] * 4, size=26, color=PAPER, w=CW, h=0.56, stroke=BLUE).move_to([RX, 0.25, 0])
    l1, l2 = named("W_1", w1, color=BLUE, size=38), named("W_2", w2, color=BLUE, size=38)
    v1 = Cells([""] * 4, size=26, color=PAPER, w=CW, h=0.56, stroke=TEAL).move_to([RX, -0.9, 0])
    v2 = Cells([""] * 4, size=26, color=PAPER, w=CW, h=0.56, stroke=TEAL).move_to([RX, -1.65, 0])
    lv1, lv2 = named("V", v1, color=TEAL, size=38), named("V'", v2, color=TEAL, size=38)
    br = Brace(VGroup(v1, v2, lv1, lv2), LEFT, buff=0.12, color=SLATE)
    ind = note("independent", size=22).next_to(br, DOWN, buff=0.08).align_to(br, LEFT)
    t1 = X(r"\cdot\,W_1 = 0", size=34, color=TEAL).next_to(VGroup(v1, v2), RIGHT, buff=0.5).shift(0.38 * UP)
    t2 = X(r"\cdot\,W_2 = 0", size=34, color=TEAL).next_to(t1, DOWN, buff=0.3, aligned_edge=LEFT)
    return dict(tk=tk, q=q, w1=w1, w2=w2, l1=l1, l2=l2, v1=v1, v2=v2, lv1=lv1, lv2=lv2, br=br, ind=ind, t1=t1, t2=t2)


class F35(Base):
    """S19.1 Q: two perpendicular directions."""

    def construct(self):
        L = layout()
        tk, q = L["tk"], L["q"]
        self.add(tk)
        self.play(FadeIn(q.box, shift=1.2 * RIGHT), Write(q.body), run_time=1.0)
        self.at("2.08s")
        self.play(FadeIn(VGroup(L["w1"], L["l1"]), shift=0.15 * DOWN), run_time=0.45)
        for i, key in enumerate(("3.52s", "4.16s", "4.56s", "4.80s")):
            self.at(key)
            self.play(L["w1"].set_to(i, W1[i]), run_time=0.2)
        self.at("6.00s")
        self.play(FadeIn(VGroup(L["w2"], L["l2"]), shift=0.15 * DOWN), run_time=0.45)
        for i, key in enumerate(("7.36s", "8.00s", "8.32s", "8.48s")):
            self.at(key)
            self.play(L["w2"].set_to(i, W2[i]), run_time=0.15)
        self.at("10.08s")
        self.play(FadeIn(VGroup(L["v1"], L["v2"], L["lv1"], L["lv2"])), GrowFromCenter(L["br"]), FadeIn(L["ind"]),
                  run_time=0.6)
        self.at("11.96s")
        self.play(FadeIn(L["t1"]), FadeIn(L["t2"]), run_time=0.5)
        r = self.ring()
        self.at("s1")
        self.play(FadeIn(r), run_time=0.4)
        self.countdown()
        self.finish()
