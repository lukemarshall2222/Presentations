import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F29(Base):
    """S15.1 Q: why matrices multiply that way. Shape blocks in the crossing layout."""

    def construct(self):
        card = qcard("Why matrices multiply that way")
        dims = X(r"N:\ m\times k,\qquad M:\ k\times n,\qquad X \in \mathbb{R}^n", size=36, color=PAPER)
        dims.move_to([-6.0 + dims.width / 2, 1.45, 0])
        self.play(slide_in(card), FadeIn(dims), run_time=0.6)
        k, n, m = 1.3, 1.9, 1.6
        cx, cy = 3.9, -0.2      # the corner where N's width meets M's height
        def blk(w, h, label, dimlab):
            r = Rectangle(width=w, height=h).set_stroke(LILAC, 2.5).set_fill(LILAC, 0.14)
            t = VGroup(X(label, size=38, color=LILAC), X(dimlab, size=26, color=DIM)).arrange(DOWN, buff=0.08).move_to(r)
            return VGroup(r, t)
        Mb = blk(n, k, "M", r"k\times n").move_to([cx + n / 2 + 0.1, cy + k / 2 + 0.1, 0])
        Nb = blk(k, m, "N", r"m\times k").move_to([cx - k / 2 - 0.1, cy - m / 2 - 0.1, 0])
        NMb = blk(n, m, "NM", r"m\times n").move_to([cx + n / 2 + 0.1, cy - m / 2 - 0.1, 0])
        self.at("3.20s")
        self.play(FadeIn(Mb, shift=0.3 * DOWN), run_time=0.5)
        self.at("4.48s")
        self.play(FadeIn(Nb, shift=0.3 * RIGHT), run_time=0.5)
        self.at("7.28s")
        self.play(FadeIn(NMb, scale=0.8), run_time=0.6)
        claim = X(r"N(MX) = (NM)X", size=48, color=INK).move_to([-6.0, 0.35, 0], aligned_edge=LEFT)
        show = T("Show:", size=28, color=SLATE).next_to(claim, UP, buff=0.25).align_to(claim, LEFT)
        self.at("8.24s")
        self.play(FadeIn(show), Write(claim), run_time=0.8)
        rule = X(r"(NM)_{ij} = n_{i1}m_{1j} + \dots + n_{ik}m_{kj}", size=40, color=INK).move_to([-6.0, -0.85, 0], aligned_edge=LEFT)
        self.at("10.56s")
        self.play(Write(rule), run_time=0.4)
        yi = cy - 0.1 - m * 0.8
        xj = cx + 0.1 + n * 0.85
        rs = Rectangle(width=k, height=0.2).set_stroke(width=0).set_fill(AMBER, 0.6).move_to([Nb.get_center()[0], yi, 0])
        cs = Rectangle(width=0.2, height=k).set_stroke(width=0).set_fill(AMBER, 0.6).move_to([xj, Mb.get_center()[1], 0])
        meet = Square(0.2).set_stroke(AMBER, 2).set_fill(AMBER, 1).move_to([xj, yi, 0])
        rl = X(r"\text{row } i", size=26, color=AMBER).next_to(Nb, LEFT, buff=0.12).set_y(yi)
        cl_ = X(r"\text{col } j", size=26, color=AMBER).next_to(Mb, UP, buff=0.08).set_x(xj)
        self.at("10.96s")
        self.play(FadeIn(rs), FadeIn(cs), FadeIn(rl), FadeIn(cl_), run_time=0.5)
        self.play(FadeIn(meet, scale=2), run_time=self.fit(0.4, "s1"))
        self.pause_beat("s1")
        self.finish()
