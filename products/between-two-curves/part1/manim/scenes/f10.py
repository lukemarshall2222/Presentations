"""F10 · Big Omega, a floor (S2.3). Device: a ceiling panel and a floor panel that slide together into the guard
rails (callback to S1.2's rails)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

C_LO, C_HI = 0.5, 1.15          # the floor c and the ceiling c' (illustration)
N0_O, N0_W = 1.6, 3.9           # each bound's own n0: the ceiling holds from 1.6, the floor from 3.9


def g(x):
    return 0.9 + 0.22 * x + 0.018 * x * x


def f(x):
    """Pokes over the ceiling early, dips under the floor a little later, then stays between them."""
    return (0.82 * g(x) + 0.16 * g(x) * math.sin(1.9 * x + 0.3)
            + 0.95 * math.exp(-((x - 0.75) / 0.5) ** 2) - 0.95 * math.exp(-((x - 3.3) / 0.55) ** 2))


# the picture must be what it claims
_xs = np.linspace(0, 10, 4001)
assert all(f(x) <= C_HI * g(x) - 0.05 for x in _xs if x >= N0_O)
assert any(f(x) > C_HI * g(x) + 0.2 for x in _xs if x < N0_O)
assert all(f(x) >= C_LO * g(x) + 0.05 for x in _xs if x >= N0_W)
assert any(f(x) < C_LO * g(x) - 0.2 for x in _xs if x < N0_W)
assert min(f(x) for x in _xs) > 0 and C_HI * g(10) < 6
assert max(N0_O, N0_W) == N0_W                      # the merged milestone is the larger

AX_W, AX_H = 4.4, 2.5
AX_Y = -1.05
LEFT_X, RIGHT_X = -6.05, 0.95
MID_X = (LEFT_X + RIGHT_X) / 2


def panel(x0, ceiling):
    """One illustration panel: axes, f, a ceiling (or a floor) and its own milestone, inside a slate frame."""
    ax = fn_axes((0, 10), (0, 6), AX_W, AX_H, numbers=False)
    ax.shift(np.array([x0, AX_Y, 0]) - ax.c2p(0, 0))
    fc = fplot(ax, f, color=BLUE).set_z_index(3)
    if ceiling:
        rail = Rails(ax, upper=lambda x: C_HI * g(x), labels=(None, r"c'g(n)"), label_size=30)
        ms = Milestone(ax, N0_O)
    else:
        rail = Rails(ax, lower=lambda x: C_LO * g(x), labels=(r"c\,g(n)", None), label_size=30)
        ms = Milestone(ax, N0_W)
    ill = note("illustration").next_to(ax.c2p(10, 0), DOWN, buff=0.25).shift(0.15 * LEFT)
    frame = RoundedRectangle(corner_radius=0.16, width=AX_W + 1.55, height=AX_H + 1.15).set_stroke(SLATE, 2)
    frame.move_to(ax.c2p(0, 0) + np.array([(AX_W + 1.55) / 2 - 0.3, AX_H / 2 - 0.42, 0]))
    p = VGroup(frame, ax, fc, rail, ill)
    p.ax, p.f, p.rail, p.ms, p.frame, p.ill = ax, fc, rail, ms, frame, ill
    return p


class F10(Base):
    def construct(self):
        # the O card from before, small, top-left; its mirror, Omega, top-right
        o_def = SetDef("O", lead=False, size=30, cond_size=28)
        o_def.to_edge(LEFT, buff=0.7).align_to([0, 2.85, 0], UP)
        w_def = SetDef("Omega", lead=False, size=30, cond_size=28)
        w_def.move_to([RIGHT_X - 0.3, 0, 0], aligned_edge=LEFT).align_to([0, 2.85, 0], UP)
        self.at("w:mirror")
        self.play(FadeIn(o_def, shift=0.15 * DOWN), run_time=0.6)
        self.at("w:lower")
        self.play(Write(w_def.head), run_time=0.7)

        # s1 · at least c g(n) from n0 on: the right panel, a floor under f (after the source's figure)
        pr = panel(RIGHT_X, ceiling=False)
        pl = panel(LEFT_X, ceiling=True)
        assert pr.frame.get_top()[1] < w_def.cond.get_bottom()[1] - 0.1
        assert pr.rail.lower.label.get_right()[0] < SAFE_X and pl.frame.get_right()[0] < pr.frame.get_left()[0]
        self.at("w:at least")
        self.play(Write(w_def.cond), run_time=0.6)
        self.at("w:c")
        self.play(Create(pr.frame), FadeIn(pr.ax), FadeIn(pr.ill), Create(pr.f), pr.rail.draw(run_time=0.9),
                  run_time=0.9)
        self.at("w:nought")
        self.play(pr.ms.plant(run_time=0.6))

        # s2 · put the two together: the left panel, a ceiling over the same f from a different milestone
        self.at("w:together")
        self.play(Create(pl.frame), FadeIn(pl.ax), FadeIn(pl.ill), Create(pl.f), pl.rail.draw(run_time=0.9),
                  run_time=0.9)
        self.at("w:function")
        self.play(pl.ms.plant(run_time=0.6))

        # both: the panels slide together into one, ceiling and floor become the two rails; milestones merge at 3.9
        dl = (MID_X - LEFT_X) * RIGHT
        dr = (MID_X - RIGHT_X) * RIGHT
        hop = pl.ax.c2p(N0_W, 0) - pl.ax.c2p(N0_O, 0)
        self.at("w:both")
        self.play(pl.animate.shift(dl), pl.ms.animate.shift(dl + hop), pr.animate.shift(dr), pr.ms.animate.shift(dr),
                  run_time=self.fit(1.05, "w:omega"))
        self.remove(pl.frame, pl.ax, pl.f, pl.ill, pl.ms)
        rails = VGroup(pl.rail, pr.rail)

        stmt = X("f =", r"\Theta(g)", r"\qquad\iff\qquad", "f =", "O(g)", r"\qquad\text{and}\qquad", "f =", r"\Omega(g)",
                 size=38)
        for k in (0, 3, 6):
            stmt[k].set_color(BLUE)
        for k in (1, 4, 7):
            stmt[k].set_color(AMBER)
        stmt.move_to([MID_X + 0.7, -2.62, 0])
        assert stmt.get_bottom()[1] > SAFE_BOT and stmt.get_top()[1] < pr.ms.stone.get_bottom()[1] - 0.05
        self.at("w:omega")
        self.play(Write(stmt), run_time=0.9)

        # s3 · every quadratic with a > 0 is both
        tag = card(X(r"an^2 + bn + c,\ a > 0", color=BLUE, size=32), pad=0.18, color=BLUE, fill=BG)
        tag.move_to(pr.frame.get_right() + np.array([tag.width / 2 - 0.25, 0.55, 0])).set_z_index(5)
        assert tag.get_right()[0] < SAFE_X
        self.at("w:quadratic")
        self.play(FadeIn(tag, shift=0.3 * LEFT), run_time=0.6)
        ok_o = check(s=0.28).next_to(stmt[4], RIGHT, buff=0.14)
        ok_w = check(s=0.28).next_to(stmt[7], RIGHT, buff=0.14)
        self.at("w:both")
        self.play(Create(ok_o), Create(ok_w), run_time=0.5)

        # s4 · prove a ceiling, prove a floor, and the tight bound follows
        def flash(rail):
            return ShowPassingFlash(rail.beam.copy().set_stroke(INK, 7).set_z_index(6), time_width=0.6)
        self.at("w:ceiling")
        self.play(flash(pl.rail.upper), run_time=0.8)
        self.at("w:floor")
        self.play(flash(pr.rail.lower), run_time=0.8)
        ok_t = check(s=0.28).next_to(stmt[1], RIGHT, buff=0.14)
        self.at("w:follows")
        self.play(Create(ok_t), Indicate(stmt[1], color=AMBER, scale_factor=1.12), run_time=0.6)
        self.finish()
