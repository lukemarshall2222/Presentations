import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *
from f06 import plane_world, U3

Cv = np.array([2, 3, -1])
assert Cv @ np.array([1, 0, 2]) == 0 and Cv @ np.array([0, 1, 3]) == 0
assert abs(np.linalg.norm(Cv) - 14 ** 0.5) < 1e-12


class F07(Base3D):
    """S3.2 W: bring z across. z hops the equals sign; the coefficients it leaves behind stand up as the normal."""

    def construct(self):
        ax, floor, stalks, tips, pl, tagpt = plane_world(self)
        c = card_p2()
        for l in c.lines:
            l.set_opacity(1)
        self.fix(c)
        self.add(ax, pl, floor, stalks, tips)
        self.add_fixed_in_frame_mobjects(c)
        tag = X(r"\ell = 0", size=36, color=LILAC).move_to(self.screen_of(tagpt) + 0.6 * LEFT)
        self.add_fixed_in_frame_mobjects(tag)
        c2 = c.strip_layout(keep=[0, 1, 3])
        top = c2.strip_bottom
        x0 = -6.3
        # z = 2x + 3y; z hops over the equals sign
        eq = X("z", "=", "2x + 3y", size=50, color=INK)
        eq.move_to([x0, top - 0.75, 0], aligned_edge=LEFT)
        self.fix(eq)
        self.play(c.to_strip(keep=[0, 1, 3]), FadeIn(eq), run_time=0.6)
        mz = X("-", "z", size=50, color=INK).next_to(eq[2], RIGHT, buff=0.15)
        zero = X("0", size=50, color=INK).move_to(eq[0])
        self.fix(mz, zero)
        self.at("0.76s")
        self.play(ReplacementTransform(eq[0], mz[1], path_arc=-PI / 2), FadeIn(mz[0]), run_time=0.8)
        self.play(FadeIn(zero, shift=0.4 * UP), run_time=0.4)
        fin = X("2x + 3y", "-", "z", "=", "0", size=50, color=INK).move_to([x0, top - 0.75, 0], aligned_edge=LEFT)
        self.fix(fin)
        self.at("4.88s")
        self.play(ReplacementTransform(eq[2], fin[0]), ReplacementTransform(mz[0], fin[1]), ReplacementTransform(mz[1], fin[2]),
                  ReplacementTransform(eq[1], fin[3]), ReplacementTransform(zero, fin[4], path_arc=PI / 2), run_time=0.6)

        # s2: ell and the dot product
        ell = X(r"\ell(x, y, z)", "=", "2x + 3y - z", size=46, color=INK).move_to([x0, top - 1.95, 0], aligned_edge=LEFT)
        ell[0].set_color(LILAC)
        bx = answer_box(ell)
        self.fix(ell, bx)
        self.at("6.24s")
        self.play(Write(ell), run_time=0.8)
        self.play(Create(bx), run_time=0.3)
        self.sfx("pop", -0.3, gain=-14)
        dt = X("=", "(", "2", ",", "3", ",", "-1", ")", r"\cdot(x, y, z)", size=46, color=INK)
        dt.next_to(ell[1], DOWN, buff=0.55, aligned_edge=LEFT)
        self.fix(dt)
        self.at("10.16s")
        self.play(Write(dt), run_time=0.7)
        for key, i in (("11.20s", 2), ("11.92s", 4), ("12.48s", 6)):
            self.at(key)
            self.play(dt[i].animate.set_color(AMBER), run_time=0.3)
        mult = mixed("or any nonzero multiple, e.g. ", r"$2\ell$", " or ", r"$-\ell$", size=24, color=DIM)
        mult.next_to(dt, DOWN, buff=0.35).align_to(ell, LEFT)
        self.fix(mult)
        self.at("14.32s")
        self.play(FadeIn(mult), run_time=0.5)

        # s3: the coefficients fly to the origin and become the normal C (drawn at 1/2 scale)
        o = ax.c2p(0, 0, 0)
        tipw = ax.c2p(*Cv)
        arr = Arrow3D(o, tipw, color=TEAL, thickness=0.025, height=0.28, base_radius=0.09)
        flyers = VGroup(dt[2].copy(), dt[4].copy(), dt[6].copy())
        self.fix(flyers)
        self.add(flyers)
        clab = X(r"C = (2, 3, -1)", size=36, color=TEAL)
        cl = clab.move_to(self.screen_of(tipw) + np.array([1.35, 0.15, 0]))
        self.fix(cl)
        self.at("16.32s")
        self.play(flyers.animate.move_to(self.screen_of(o)).scale(0.3).set_opacity(0), run_time=0.6)
        self.remove(flyers)
        self.play(Create(arr), FadeIn(cl), run_time=self.fit(0.6, "17.60s"))
        # right-angle mark at the foot: along C and along an in-plane direction
        n = Cv / np.linalg.norm(Cv)
        t = np.array([1, 0, 2.0])
        t = t / np.linalg.norm(t)
        k = 0.45
        pts = [o + U3 * k * n * 2, o + U3 * k * (n * 2 + t * 2), o + U3 * k * t * 2]
        mark = VMobject().set_points_as_corners(pts).set_stroke(TEAL, 3)
        self.at("17.60s")
        self.play(Create(mark), run_time=0.4)
        bn = banner("A plane through the origin is where some dot product is zero.")
        self.fix(bn)
        self.at("19.20s")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
