import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

MATS = [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[1, 0, 0], [0, 1, 0], [0, 0, -1]], [[1, 0, 0], [0, -1, 0], [0, 0, -1]],
        [[1, 0, 0], [0, 0, 2], [0, 3, 0]], [[0, 0, 3], [0, 2, 0], [1, 0, 0]]]
DETS = [1, -1, 1, -6, -6]
assert [round(np.linalg.det(np.array(m))) for m in MATS] == DETS
cols = lambda m: [[m[r][c] for r in range(3)] for c in range(3)]


class F06(Base):
    """S3.2 W: pull out, then count swaps. Column cards; scale factors drop into a tray; swaps counted."""

    def construct(self):
        self.add(strip("Evaluate the five 3 × 3 determinants"))
        tk = tk_det().mini()
        self.add(tk)
        minis = VGroup(*[mat(r, size=24, color=PAPER, bracket_color=SLATE, h_buff=0.62) for r in MATS]).arrange(RIGHT, buff=0.62)
        minis.move_to([-6.4 + minis.width / 2 + 0.45, 1.6, 0])
        mlabs = VGroup(*[T(f"({c})", size=24, color=SLATE).next_to(m, LEFT, buff=0.08) for c, m in zip("abcde", minis)])
        self.add(minis, mlabs)
        # the full formula, struck out
        ff = X(r"a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32}", r"- a_{13}a_{22}a_{31} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33}",
               size=32, color=DIM).arrange(DOWN, aligned_edge=LEFT, buff=0.15).move_to([1.2, -0.3, 0])
        strike = Line(ff.get_corner(DL) + 0.1 * DL, ff.get_corner(UR) + 0.1 * UR).set_stroke(RED, 5)
        nn = T("not needed", size=26, color=RED).next_to(ff, DOWN, buff=0.25)
        self.at("1.04s")
        self.play(FadeIn(ff), run_time=0.4)
        self.play(Create(strike), FadeIn(nn), run_time=0.5)
        self.play(FadeOut(VGroup(ff, strike, nn)), run_time=self.fit(0.5, "3.68s"))
        # column cards
        CX = [-3.55, -2.35, -1.15]
        CY = -0.05

        def ccard(vals, x, color=SLATE):
            ents = VGroup(*[N(str(v), size=30, color=INK) for v in vals]).arrange(DOWN, buff=0.28)
            box = RoundedRectangle(corner_radius=0.12, width=0.95, height=2.1).set_stroke(color, 2).set_fill(GRID, 1)
            box.z_index = -1
            box.move_to([x, CY, 0])
            ents.move_to(box)
            return VGroup(box, ents)

        big = mat(MATS[0], size=40).move_to([(CX[0] + CX[2]) / 2, CY, 0])
        self.add(big)
        self.remove(big)
        self.play(FadeIn(big), minis[0].animate.set_color(AMBER), run_time=self.fit(0.6, "3.68s"))
        cards = VGroup(*[ccard(c, x) for c, x in zip(cols(MATS[0]), CX)])
        self.at("3.68s")
        self.play(ReplacementTransform(VGroup(*big.get_columns()), VGroup(*[c[1] for c in cards])),
                  FadeOut(big.get_brackets()), FadeIn(VGroup(*[c[0] for c in cards])), tk.glow(TK_DET["rules"]), run_time=0.8)
        # tray, readout, counter
        tray = RoundedRectangle(corner_radius=0.12, width=1.35, height=1.1).set_stroke(AMBER, 2).set_fill(GRID, 1).move_to([-5.45, CY, 0])
        trl = T("factors", size=24, color=AMBER).next_to(tray, DOWN, buff=0.12)
        self.add(tray, trl)
        self.remove(tray, trl)

        def lab_row(names):
            return VGroup(*[X(n, size=36, color=BLUE).next_to(c, DOWN, buff=0.18) for n, c in zip(names, cards)])

        def readout(v, color=GOLD):
            return X("=", v, size=48, color=color).move_to([0.55, CY, 0])

        o = np.array([2.6, -1.2, 0])
        cube = oblique_box(o, (1.3, 0, 0), (0, 1.3, 0), (0, 0, 1.3), 1)
        flipped = oblique_box(o, (1.3, 0, 0), (0, 1.3, 0), (0, 0, -1.3), -1)
        labs = lab_row(["E_1", "E_2", "E_3"])
        self.at("6.00s")
        self.play(FadeIn(labs), run_time=0.5)
        ro = readout("1")
        self.at("7.68s")
        self.play(FadeIn(ro), Create(cube), FadeIn(tray), FadeIn(trl), run_time=0.7)

        def set_cards(k, names=None):
            new = VGroup(*[ccard(c, x) for c, x in zip(cols(MATS[k]), CX)])
            anims = [Transform(cards[i][1], new[i][1]) for i in range(3)]
            anims += [minis[k - 1].animate.set_color(PAPER), minis[k].animate.set_color(AMBER)]
            return anims

        def drop(ci, ri, newval, dest):
            """Card ci's entry ri falls into the tray; the card keeps newval."""
            e = cards[ci][1][ri]
            fly = e.copy()
            nv = N(str(newval), size=30, color=INK).move_to(e)
            return fly, [fly.animate.move_to(dest), Transform(e, nv)]

        # s2: (b)
        self.at("s2")
        self.play(*set_cards(1), FadeOut(ro), FadeOut(labs), run_time=0.6)
        self.at("10.48s")
        self.play(cards[2][1][2].animate.set_color(RED), run_time=0.4)
        f1, an = drop(2, 2, 1, tray.get_center())
        self.at("11.36s")
        self.play(*an, run_time=0.7)
        labs = lab_row(["E_1", "E_2", "E_3"])
        ro = readout("-1", RED)
        self.at("13.12s")
        self.play(FadeIn(labs), FadeIn(ro), run_time=0.5)
        self.at("14.80s")
        self.play(ReplacementTransform(cube, flipped), run_time=0.8)
        cube = flipped
        # s3: (c)
        self.at("s3")
        self.play(*set_cards(2), FadeOut(ro), FadeOut(labs), FadeOut(f1), run_time=0.6)
        fa, an1 = drop(1, 1, 1, tray.get_center() + 0.32 * LEFT)
        fb, an2 = drop(2, 2, 1, tray.get_center() + 0.32 * RIGHT)
        self.at("16.96s")
        self.play(*an1, *an2, run_time=0.7)
        plus = N("+1", size=30, color=AMBER).move_to(tray)
        self.at("18.88s")
        self.play(ReplacementTransform(VGroup(fa, fb), plus), run_time=0.6)
        up = oblique_box(o, (1.3, 0, 0), (0, 1.3, 0), (0, 0, 1.3), 1)
        labs = lab_row(["E_1", "E_2", "E_3"])
        ro = readout("1")
        self.at("19.84s")
        self.play(FadeIn(ro), FadeIn(labs), ReplacementTransform(cube, up), run_time=0.6)
        cube = up
        # s4: (d)
        self.at("s4")
        self.play(*set_cards(3), FadeOut(ro), FadeOut(labs), FadeOut(plus), run_time=0.6)
        f3, an = drop(1, 2, 1, tray.get_center() + 0.3 * LEFT)
        self.at("22.16s")
        self.play(*an, run_time=0.5)
        f2, an = drop(2, 1, 1, tray.get_center() + 0.3 * RIGHT)
        self.at("22.88s")
        self.play(*an, run_time=0.5)
        six = N("6", size=34, color=AMBER).move_to(tray)
        self.play(ReplacementTransform(VGroup(f3, f2), six), run_time=self.fit(0.5, "24.48s"))
        labs = lab_row(["E_1", "E_3", "E_2"])
        self.at("24.48s")
        self.play(FadeIn(labs), run_time=0.5)
        cnt = VGroup(T("swaps:", size=26, color=AMBER), N("0", size=28, color=AMBER)).arrange(RIGHT, buff=0.15)
        cnt.move_to([0.9, CY - 0.85, 0])
        self.play(FadeIn(cnt), run_time=0.4)
        self.at("27.36s")
        self.play(Swap(cards[1], cards[2], path_arc=PI * 0.7), Swap(labs[1], labs[2], path_arc=PI * 0.7), run_time=0.8)
        cards = VGroup(cards[0], cards[2], cards[1]); labs = VGroup(labs[0], labs[2], labs[1])
        c1 = N("1", size=28, color=AMBER).move_to(cnt[1])
        self.play(Transform(cnt[1], c1), run_time=0.3)
        ro = X(r"=", r"6\cdot(-1) = -6", size=44, color=RED).move_to([1.35, CY, 0])
        self.at("29.60s")
        self.play(FadeIn(ro), run_time=0.5)
        # s5: (e)
        self.at("s5")
        new = VGroup(*[ccard(c, x) for c, x in zip(cols(MATS[4]), CX)])
        self.play(*[Transform(cards[i][1], new[i][1]) for i in range(3)], minis[3].animate.set_color(PAPER),
                  minis[4].animate.set_color(AMBER), FadeOut(ro), FadeOut(labs), FadeOut(six),
                  Transform(cnt[1], N("0", size=28, color=AMBER).move_to(cnt[1])), run_time=0.6)
        fx, an1 = drop(2, 0, 1, tray.get_center() + 0.3 * LEFT)
        fy, an2 = drop(1, 1, 1, tray.get_center() + 0.3 * RIGHT)
        self.at("31.84s")
        self.play(*an1, *an2, run_time=0.6)
        six = N("6", size=34, color=AMBER).move_to(tray)
        labs = lab_row(["E_3", "E_2", "E_1"])
        self.play(ReplacementTransform(VGroup(fx, fy), six), FadeIn(labs), run_time=self.fit(0.6, "33.76s"))
        self.at("33.76s")
        self.play(Swap(cards[0], cards[2], path_arc=PI * 0.95), Swap(labs[0], labs[2], path_arc=PI * 0.95),
                  Transform(cnt[1], N("1", size=28, color=AMBER).move_to(cnt[1])), run_time=0.75)
        ro = X(r"=", r"-6", size=48, color=RED).move_to([0.75, CY, 0])
        self.at("34.56s")
        self.play(FadeIn(ro), run_time=0.4)
        # s6: the answers
        cells = VGroup()
        for c, v in zip("abcde", DETS):
            cells.add(VGroup(T(f"({c})", size=26, color=SLATE), N(str(v), size=30, color=INK)).arrange(RIGHT, buff=0.15))
        cells.arrange(RIGHT, buff=0.55).move_to([-2.0, -2.2, 0])
        abox = answer(cells, buff=0.18)
        self.at("36.16s")
        self.play(Create(abox), FadeIn(cells[0]), run_time=0.4)
        for w, c in zip(("36.80s", "37.76s", "38.48s", "39.36s"), cells[1:]):
            self.at(w)
            self.play(FadeIn(c), run_time=0.35)
        bn = banner("Pull out the scale factors, then count the swaps back to ", "$E_1, E_2, E_3$", ".")
        self.at("40.64s")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
