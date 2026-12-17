import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

A = np.array([[2, 1], [2, 1]]); B = np.array([[1, 1], [0, 1]])
AB = A @ B
assert (AB == np.array([[2, 3], [2, 3]])).all() and (AB @ np.array([3, -2]) == 0).all() and round(np.linalg.det(AB)) == 0
assert round(np.linalg.det(B)) == 1


class F33(Base):
    """S16.3 W: (c), so det(AB) = 0. The square-matrix fact run backwards; a filmstrip of grids."""

    def construct(self):
        self.add(strip("(c) Show: ", r"$\det(AB) = 0$"))
        tk = tk_mat().mini()
        tk.light(TK_MAT["fact"])
        self.add(tk)
        x0 = -6.4
        m = mixed("$AB$", " misses ", "$W$", size=28, color=INK).move_to([x0, 1.8, 0], aligned_edge=LEFT)
        ck = check(s=0.28).next_to(m, RIGHT, buff=0.2)
        ex = VGroup(X(r"B = \begin{bmatrix}1&1\\0&1\end{bmatrix}", size=32, color=INK),
                    X(r"AB = \begin{bmatrix}2&3\\2&3\end{bmatrix}", size=32, color=INK)).arrange(RIGHT, buff=0.5).move_to([0.9, 1.65, 0])
        fe = note("for example", size=22).next_to(ex, DOWN, buff=0.05)
        self.at("1.04s")
        self.play(FadeIn(m), Create(ck), FadeIn(ex), FadeIn(fe), run_time=0.6)

        def plate(*parts):
            t = mixed(*parts, size=26, color=INK)
            b = RoundedRectangle(corner_radius=0.14, width=t.width + 0.4, height=0.72).set_stroke(AMBER, 2).set_fill(GRID, 1)
            return VGroup(b, t.move_to(b))

        p1 = plate("only ", "$0$", " goes to ", "$0$").move_to([x0 + 1.7, 0.45, 0])
        p2 = plate("reaches every ", "$W$").move_to([x0 + 7.0, 0.45, 0])
        lk = DoubleArrow(p1.get_right(), p2.get_left(), buff=0.12, color=AMBER, stroke_width=3, tip_length=0.18)
        self.at("3.64s")
        self.play(FadeIn(p1), FadeIn(p2), GrowFromCenter(lk), run_time=0.3)
        x2 = cross(s=0.3).move_to(p2.get_corner(UR) + 0.12 * UR)
        self.at("3.96s")
        self.play(FadeIn(x2, scale=1.6), run_time=0.3)
        run = dot(lk.get_end(), color=AMBER, r=0.09)
        x1 = cross(s=0.3).move_to(p1.get_corner(UR) + 0.12 * UR)
        self.play(MoveAlongPath(run, Line(lk.get_end(), lk.get_start())), TransformFromCopy(x2, x1), run_time=self.fit(0.9, "5.76s"))
        self.remove(run)
        l1 = mixed(r"$ABV = 0$", " with ", r"$V \ne 0$", ";  for example ", r"$AB\begin{bmatrix}3\\-2\end{bmatrix} = 0$", size=26, color=INK)
        l1.move_to([x0, -0.55, 0], aligned_edge=LEFT)
        self.at("5.76s")
        self.play(FadeIn(l1), run_time=0.6)
        l2 = X(r"3\cdot\begin{bmatrix}2\\2\end{bmatrix} - 2\cdot\begin{bmatrix}3\\3\end{bmatrix} = 0", size=32, color=INK)
        l2.move_to([x0, -1.45, 0], aligned_edge=LEFT)
        dl = T("columns dependent", size=24, color=DIM).next_to(l2, RIGHT, buff=0.3)
        self.at("8.80s")
        self.play(FadeIn(l2), FadeIn(dl), run_time=0.6)
        ans = X(r"\det(AB) = 0", size=40, color=INK).move_to([x0 + 0.15, -2.25, 0], aligned_edge=LEFT)
        box = answer(ans)
        self.at("10.00s")
        self.play(FadeIn(ans), Create(box), run_time=0.6)
        ans2 = X(r"\det(AB) = 0 = 0\cdot\det B = \det A\,\det B", size=40, color=INK).move_to(ans, aligned_edge=LEFT)
        box2 = answer(ans2)
        self.at("12.00s")
        self.play(Transform(ans, ans2), Transform(box, box2), run_time=0.6)
        bn = banner("A matrix that flattens space can't be unflattened by anything done before it.")
        self.at("s4")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        # filmstrip
        fx = [3.0, 4.4, 5.8]
        fy = -1.55
        frames = VGroup(*[RoundedRectangle(corner_radius=0.08, width=1.2, height=1.2).set_stroke(SLATE, 2).set_fill(GRID, 1).move_to([x, fy, 0]) for x in fx])
        def lattice(M, c, s=0.2, color=SLATE):
            g = VGroup()
            for t in range(-2, 3):
                for a, b in (((t, -2), (t, 2)), ((-2, t), (2, t))):
                    p, q = M @ np.array(a), M @ np.array(b)
                    g.add(Line(c + s * np.r_[p, 0] / 1.0, c + s * np.r_[q, 0] / 1.0).set_stroke(color, 1.5))
            return g
        I2 = np.eye(2)
        g1 = lattice(I2, frames[0].get_center())
        g2 = lattice(B, frames[1].get_center(), s=0.13)
        g3 = Line(frames[2].get_center() + 0.45 * DL, frames[2].get_center() + 0.45 * UR).set_stroke(RED, 4)
        caps = VGroup(T("start", size=22, color=DIM), T("after B", size=22, color=DIM), T("after A", size=22, color=RED))
        for c, f in zip(caps, frames):
            c.next_to(f, DOWN, buff=0.08)
        arr = VGroup(*[Arrow(frames[i].get_right(), frames[i + 1].get_left(), buff=0.02, stroke_width=2.5, color=SLATE, tip_length=0.12) for i in range(2)])
        clip = lambda g, f: g
        g2 = VGroup(*[l for l in g2])
        self.at("14.88s")
        self.play(FadeIn(frames), FadeIn(g1), FadeIn(g2), FadeIn(g3), FadeIn(caps), FadeIn(arr), run_time=0.7)
        back = DashedLine(frames[2].get_left() + 0.3 * UP, frames[1].get_right() + 0.3 * UP, dash_length=0.06).set_stroke(AMBER, 2.5)
        back.add_tip(tip_length=0.12)
        bx = cross(s=0.26).move_to(back.get_center() + 0.25 * UP)
        self.at("16.56s")
        self.play(Create(back), run_time=0.5)
        self.play(FadeIn(bx, scale=1.5), run_time=0.3)
        wb = T("whatever B does first", size=22, color=AMBER).next_to(frames[1], UP, buff=0.4)
        self.at("18.24s")
        self.play(frames[1].animate.set_stroke(AMBER, 3), FadeIn(wb), run_time=0.5)
        self.finish()
