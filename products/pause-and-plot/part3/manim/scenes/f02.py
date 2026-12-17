import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F02(Base):
    """S1.1 Toolkit: the determinant. Two column chips act out each rule as it is read."""

    def construct(self):
        tk = tk_det()
        tk.move_to([-SAFE_X + tk.width / 2, -0.25, 0])
        R = TK_DET
        self.at("1.48s")
        self.play(FadeIn(tk.box), FadeIn(tk.ttl), run_time=0.6)
        # the demo: det( chip chip ) = readout
        cx, cy = 3.4, 0.9

        def chip(tex, color=BLUE):
            m = X(tex, color=color, size=40)
            b = RoundedRectangle(corner_radius=0.12, width=max(1.0, m.width + 0.36), height=1.3).set_stroke(color, 2).set_fill(color, 0.12)
            m.move_to(b)
            return VGroup(b, m)

        c1, c2 = chip("V_1"), chip("V_2")
        VGroup(c1, c2).arrange(RIGHT, buff=0.2).move_to([cx, cy, 0])
        lp = X(r"\det\Big(", size=44, color=INK).next_to(c1, LEFT, buff=0.1)
        rp = X(r"\Big)", size=44, color=INK).next_to(c2, RIGHT, buff=0.1)
        eq = X("=", size=44, color=INK).next_to(rp, RIGHT, buff=0.15)
        ro = X(r"\det(V_1, V_2)", size=36, color=GOLD).next_to(eq, RIGHT, buff=0.15)
        demo = VGroup(lp, c1, c2, rp, eq, ro)
        demo.shift((cx - demo.get_center()[0]) * RIGHT)
        self.play(FadeIn(demo), run_time=self.fit(0.6, "s1"))

        def readout(tex, color=GOLD):
            return X(tex, size=40, color=color).next_to(eq, RIGHT, buff=0.15)

        # s1: three rules
        self.at("4.00s")
        self.play(tk.build_row(R["rules"], 0.5))
        self.at("5.20s")
        cc = X("c", color=AMBER, size=44).move_to(c1[1].get_left() + 0.05 * LEFT)
        self.play(tk.build_row(R["i"], 0.5), FadeIn(cc, shift=0.2 * DOWN), run_time=0.5)
        law = X(r"\det(", "c", r"V_1, V_2) = ", "c", r"\,\det(V_1, V_2)", size=36, color=INK).move_to([cx, cy - 1.35, 0])
        law[1].set_color(AMBER); law[3].set_color(AMBER)
        self.play(cc.animate.next_to(lp, LEFT, buff=0.08), FadeIn(law), run_time=self.fit(0.9, "7.12s"))
        self.at("7.12s")
        self.play(FadeOut(cc), FadeOut(law), tk.build_row(R["ii"], 0.5), run_time=0.5)
        nc2 = c1.copy().move_to(c2)
        self.play(TransformFromCopy(c1, nc2), FadeOut(c2), run_time=self.fit(0.4, "8.08s"))
        c2 = nc2
        r0 = readout("0")
        self.at("8.08s")
        self.play(ReplacementTransform(ro, r0), run_time=0.4)
        ro = r0
        self.at("9.20s")
        e1, e2 = chip("E_1"), chip("E_2")
        e1.move_to(c1); e2.move_to(c2)
        self.play(tk.build_row(R["iii"], 0.5), ReplacementTransform(c1, e1), ReplacementTransform(c2, e2), run_time=0.6)
        c1, c2 = e1, e2
        r1 = readout("1")
        self.at("10.32s")
        self.play(ReplacementTransform(ro, r1), run_time=0.4)
        ro = r1
        # s2: swap, dependent
        self.at("12.16s")
        self.play(Swap(c1, c2, path_arc=PI * 0.8), run_time=0.7)
        c1, c2 = c2, c1
        rm = readout("-1", RED)
        self.at("13.04s")
        self.play(ReplacementTransform(ro, rm), tk.build_row(R["swap"], 0.5), run_time=0.5)
        ro = rm
        self.at("13.68s")
        d2 = chip("2E_2", RED).move_to(c2)
        self.play(ReplacementTransform(c2, d2), run_time=0.6)
        c2 = d2
        r0 = readout("0")
        self.at("14.88s")
        self.play(ReplacementTransform(ro, r0), tk.build_row(R["dep"], 0.5), run_time=0.5)
        ro = r0
        # s3: the plane formula
        self.at("16.00s")
        u = chip(r"u_1\\u_2"); v = chip(r"v_1\\v_2")
        u.move_to(c1.get_center()); v.move_to(c2.get_center())
        if c1.get_center()[0] > c2.get_center()[0]:
            u.move_to(c2.get_center()); v.move_to(c1.get_center())
        rf = readout(r"u_1v_2 - u_2v_1", INK).scale(0.85).next_to(eq, RIGHT, buff=0.15)
        self.play(ReplacementTransform(VGroup(c1, c2), VGroup(u, v)), ReplacementTransform(ro, rf), tk.build_row(R["two"], 0.6), run_time=0.6)
        ro = rf
        ue, ve = u[1], v[1]
        s1 = Line(ue.get_corner(UL) + 0.08 * UL, ve.get_corner(DR) + 0.08 * DR).set_stroke(GOLD, 5)
        self.at("16.96s")
        self.play(Create(s1), run_time=0.6)
        s2 = Line(ue.get_corner(DL) + 0.08 * DL, ve.get_corner(UR) + 0.08 * UR).set_stroke(RED, 5)
        self.at("18.32s")
        self.play(Create(s2), run_time=0.6)
        # s4: signature
        self.at("21.56s")
        self.play(tk.build_row(R["sig"], 0.7), FadeOut(s1), FadeOut(s2), run_time=0.7)
        f1, f2 = chip("E_2"), chip("E_1")
        f1.move_to(u); f2.move_to(v)
        rr = readout("-1", RED)
        fe = note("for example, p = 21", size=24).move_to([cx, cy - 1.3, 0])
        self.at("25.60s")
        self.play(tk.build_row(R["perm"], 0.6), ReplacementTransform(u, f1), ReplacementTransform(v, f2),
                  ReplacementTransform(ro, rr), FadeIn(fe), run_time=0.7)
        ro = rr
        # s5: orientation
        o1 = np.array([3.0, -1.95, 0]); o2 = np.array([4.9, -1.95, 0])
        b1 = signed_box(o1, [0.9, 0.15, 0], [0.3, 0.75, 0], 1)
        b2 = signed_box(o2, [0.3, 0.75, 0], [0.9, 0.15, 0], -1)
        p1 = X("+", color=GOLD, size=40).next_to(b1, RIGHT, buff=0.12)
        p2 = X("-", color=RED, size=40).next_to(b2, RIGHT, buff=0.12)
        self.at("29.12s")
        self.play(tk.build_row(R["orient"], 0.6), FadeIn(VGroup(b1, b2, p1, p2)), run_time=0.7)
        # s6: shrink into the corner
        self.at("s6")
        self.play(FadeOut(VGroup(demo[0], demo[3], demo[4], ro, f1, f2, fe, b1, b2, p1, p2)), run_time=0.6)
        self.at("31.60s")
        self.play(tk.to_corner(1.0))
        self.finish()
