import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from f12 import question, tri, U5, V5, W5


class F13(Base):
    """S6.2 W: the same trip backwards. Showpiece: TracedPath. A walker's trail closes the loop; its net trip shrinks to nothing."""

    def construct(self):
        Q = question()
        t0 = Q["t"]
        self.add(Q["box"], Q["corners"], Q["rd"], Q["h"], Q["h2"], Q["l1"], Q["l2"], *[t0[k] for k in ("u", "v", "w", "lu", "lv", "lw", "home")])
        t = tri(np.array([-6.0, -1.85, 0]), 1.15)
        rd = note("redrawn", size=20).next_to(t["B"], DOWN, buff=0.35)
        moves = [ReplacementTransform(t0[k], t[k]) for k in ("u", "v", "w", "lu", "lv", "lw", "home")]
        moves += [FadeOut(Q["corners"]), ReplacementTransform(Q["rd"], rd)]
        self.open_work("0.48s", Q["box"], [Q["h"], Q["h2"], Q["l1"], Q["l2"]],
                       r"$U$, $V$, $W$ round a triangle: find $W$ from $U$, $V$; show $U + V + W = 0$.",
                       "A", "picture", moves=moves)
        A, B, C = t["A"], t["B"], t["C"]
        walker = Dot(A, radius=0.11, color=AMBER).set_z_index(5)
        self.add(walker)
        # TracedPath, the video's only one
        trail = TracedPath(walker.get_center, stroke_color=TEAL, stroke_width=5)
        net = Arrow(A, A + 0.01 * RIGHT, buff=0, color=TEAL, stroke_width=4, tip_length=0.2)

        def upd(m):
            e = walker.get_center()
            if np.linalg.norm(e - A) < 0.05:
                m.set_opacity(0)
            else:
                m.put_start_and_end_on(A, e)
                m.set_opacity(1)
        net.add_updater(upd)
        self.add(trail, net)
        self.at("1.60s")
        self.play(MoveAlongPath(walker, Line(A, B)), run_time=1.0, rate_func=linear)
        self.at("3.04s")
        self.play(MoveAlongPath(walker, Line(B, C)), run_time=1.0, rate_func=linear)
        net.clear_updaters()
        uv = DashedLine(A, C, dash_length=0.12).set_stroke(TEAL, 4).add_tip(tip_length=0.2, tip_width=0.2)
        uvl = X("U + V", size=32, color=TEAL).next_to(uv.get_center(), DR, buff=0.1).shift(0.4 * RIGHT)
        self.at("6.72s")
        self.play(ReplacementTransform(net, uv), FadeIn(uvl), run_time=0.5)

        # s2: back home along W; a second net-trip arrow shrinks to nothing
        net2 = Arrow(A, C, buff=0, color=TEAL, stroke_width=4, tip_length=0.2)
        net2.add_updater(upd)
        self.add(net2)
        self.at("8.40s")
        self.play(MoveAlongPath(walker, Line(C, A)), run_time=1.8, rate_func=linear)
        net2.clear_updaters(); self.remove(net2)
        loop = Polygon(A, B, C).set_stroke(TEAL, 5)
        self.remove(trail); self.add(loop, walker)
        zl = T("net trip: 0", size=22, color=TEAL).next_to(A, DOWN, buff=0.28)
        self.at("10.32s")
        self.play(FadeIn(zl), Flash(walker, color=TEAL, line_length=0.15, flash_radius=0.25), run_time=0.6)
        self.at("11.68s")
        self.play(Rotate(VGroup(uv), PI, about_point=uv.get_center()), FadeOut(uvl), run_time=0.8)
        f = X("W = -(U + V)", size=44, color=INK)
        box1 = answer(f).move_to([3.6, 0.9, 0])
        self.at("13.92s")
        self.play(Write(f.copy().move_to(box1[1])), FadeIn(box1[0]), run_time=0.7)
        self.remove(*[m for m in self.mobjects if isinstance(m, MathTex) and m.get_center()[0] > 2 and False])
        box2 = answer(VGroup(X("W = -(U + V)", size=44, color=INK), X("U + V + W = 0", size=44, color=INK))
                      .arrange(DOWN, buff=0.2)).move_to([3.6, 0.6, 0])
        self.at("17.36s")
        self.play(*[FadeOut(m) for m in self.mobjects if m not in (self.chrome,) and m.get_center()[0] > 1.5
                    and m.get_center()[1] < 2.0 and m.get_center()[1] > -0.5], FadeIn(box2), run_time=0.5)
        bn = banner("Arrows that go around a closed loop add up to zero.")
        self.at("s4")
        self.play(rise(bn), run_time=0.6)
        self.finish()
