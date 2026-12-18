"""F06 · A function that won't fit (S1.4). Device: a height-limit gantry over a road, and trucks that keep getting
taller (illustration)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# the numbers behind the picture: 6n^3 <= c2 n^2  <=>  n <= c2/6; with c2 = 600 it holds to 100 and fails at 101
C2 = 600
assert C2 // 6 == 100 and C2 % 6 == 0
assert all(6 * n ** 3 <= C2 * n * n for n in range(1, 101))
assert 6 * 100 ** 3 == C2 * 100 ** 2 == 6_000_000
assert 6 * 101 ** 3 == 6_181_806 > C2 * 101 ** 2 == 6_120_600

GROUND = -2.45            # where the wheels roll
CARGO0 = GROUND + 0.22    # the cargo box's floor
XG = 1.6                  # the gantry's centre
BEAM_HALF = 1.15
CLEAR = -0.9              # the beam's underside (s3)
RISE = 1.0                # how far the gantry rises in s4
TRUCK_W = 1.1             # cargo box width


def truck(top, label=None):
    """A blue truck (illustration) facing right, its cargo box's top at y = top; label: its n."""
    h = top - CARGO0
    cargo = Rectangle(width=TRUCK_W, height=h).set_stroke(BLUE, 2.4).set_fill(BLUE, 0.2)
    cargo.move_to([0, CARGO0 + h / 2, 0])
    cab = RoundedRectangle(corner_radius=0.07, width=0.38, height=0.52).set_stroke(BLUE, 2.4).set_fill(BLUE, 0.4)
    cab.move_to([TRUCK_W / 2 + 0.05 + 0.19, CARGO0 + 0.26, 0])
    win = Rectangle(width=0.15, height=0.16).set_stroke(width=0).set_fill(BG, 0.9).move_to(cab).shift(0.09 * UP + 0.06 * RIGHT)
    wheels = VGroup(*[Circle(radius=0.11).set_stroke(SLATE, 2.4).set_fill(BG, 1).move_to([x, GROUND + 0.11, 0])
                      for x in (-TRUCK_W / 2 + 0.25, TRUCK_W / 2 - 0.1, TRUCK_W / 2 + 0.24)])
    g = VGroup(cargo, cab, win, wheels)
    if label is not None:
        g.add(N(str(label), size=22, color=INK).move_to(cargo).align_to(cargo, UP).shift(0.14 * DOWN))
    g.cargo = cargo
    return g


def stop_x():
    """Where a truck that is too tall stops: its cargo box's front against the beam's left end."""
    return XG - BEAM_HALF - 0.02 - TRUCK_W / 2


def gantry(clear):
    beam = Rectangle(width=2 * BEAM_HALF, height=0.18).set_stroke(TEAL, 2.4).set_fill(TEAL, 0.55)
    beam.move_to([XG, clear + 0.09, 0]).set_z_index(3)
    posts = VGroup(*[Line([XG + s * (BEAM_HALF - 0.12), GROUND + 0.02, 0], [XG + s * (BEAM_HALF - 0.12), clear, 0])
                     .set_stroke(TEAL, 3, opacity=0.55) for s in (-1, 1)]).set_z_index(-1)
    return beam, posts


def sign(tex, beam):
    t = X(tex, color=TEAL, size=30)
    board = RoundedRectangle(corner_radius=0.08, width=t.width + 0.36, height=t.height + 0.26)
    board.set_stroke(SLATE, 2).set_fill(BG, 1)
    hang = VGroup(*[Line(beam.get_top() + s * 0.6 * RIGHT, beam.get_top() + s * 0.6 * RIGHT + 0.14 * UP)
                    .set_stroke(SLATE, 2) for s in (-1, 1)])
    board.next_to(beam, UP, buff=0.14)
    t.move_to(board)
    return VGroup(hang, board, t).set_z_index(3)


class F06(Base):
    def construct(self):
        cap = T("a function that won't fit", size=26, color=DIM).move_to([-3.6, 2.62, 0])
        self.at("w:function")
        self.play(FadeIn(cap, shift=0.15 * DOWN), run_time=0.6)

        f = X("6n^3", color=BLUE, size=58).move_to([-5.3, 1.6, 0])
        self.at("w:six")
        self.play(Write(f), run_time=0.6)
        ask = X(r"\Theta(n^2)", r"\,?", color=AMBER, size=50).next_to(f, RIGHT, buff=0.45)
        self.at("w:n squared")
        self.play(Write(ask), run_time=0.6)

        # s1 · the bound we'd need; s2 · divided by n^2
        ineq = X("6n^3", r"\le", "c_2", "n^2", size=44)
        ineq[0].set_color(BLUE)
        ineq[2].set_color(TEAL)
        ineq.move_to([-4.6, 0.45, 0]).align_to(f, LEFT)
        self.at("w:at most")
        self.play(Write(ineq), run_time=0.8)
        div = X("n", r"\le", "c_2", "/ 6", size=44)
        div[2].set_color(TEAL)
        div.move_to(ineq).align_to(ineq, LEFT)
        self.at("w:divide")
        self.play(rewrite(ineq, div, 0.8))

        # s3 · c2 = 600: a road, a gantry with max n = 100, trucks that each carry a bigger n (illustration)
        road = VGroup(
            Rectangle(width=2 * SAFE_X, height=0.5).set_stroke(width=0).set_fill(SLATE, 0.12).move_to([0, GROUND - 0.25, 0]),
            Line([-SAFE_X, GROUND, 0], [SAFE_X, GROUND, 0]).set_stroke(SLATE, 3),
            DashedLine([-SAFE_X, GROUND - 0.27, 0], [SAFE_X, GROUND - 0.27, 0], dash_length=0.3, dashed_ratio=0.5)
            .set_stroke(SLATE, 2, opacity=0.6))
        ill = note("illustration").move_to([5.55, GROUND - 0.72, 0])
        beam, posts = gantry(CLEAR)
        board = sign(r"\text{max } n = c_2/6 = 100", beam)
        c2 = X("c_2 = 600", color=TEAL, size=40).next_to(div, RIGHT, buff=0.7)
        self.at("w:six hundred")
        self.play(FadeIn(road), FadeIn(ill), Write(c2), run_time=0.5)
        self.play(Create(posts), FadeIn(beam, shift=0.2 * DOWN), FadeIn(board, shift=0.2 * DOWN), run_time=0.5)

        # the convoy: 98 and 99 pass and drive on, 100 just clears and stops past the gantry
        tops = {n: CLEAR - 0.04 - (100 - n) * 0.13 for n in (98, 99, 100, 101)}
        assert tops[100] < CLEAR < tops[101]
        conv = {n: truck(tops[n], n) for n in (98, 99, 100)}
        start, gap, park = -7.6, 2.3, 4.0                 # 98 leads, 100 brings up the rear
        ends = {98: 10.6, 99: 8.2, 100: park}              # 98 and 99 drive on off screen; 100 parks past the gantry
        for k, n in enumerate((98, 99, 100)):
            conv[n].move_to([start - k * gap, 0, 0], coor_mask=[1, 0, 0])
        self.add(*conv.values())
        self.at("w:that")
        self.play(*[conv[n].animate.shift((ends[n] - conv[n].get_center()[0]) * RIGHT) for n in conv],
                  run_time=self.fit(1.9, "w:hundred"), rate_func=smooth)
        self.remove(conv[98], conv[99])
        ok = check().next_to(conv[100].cargo, UP, buff=0.18)
        self.at("w:hundred")
        self.play(Create(ok), run_time=0.4)

        # truck 101 clips the gantry: a red flash, it stops, a red cross
        t101 = truck(tops[101], 101)
        t101.move_to([-7.6, 0, 0], coor_mask=[1, 0, 0])
        self.add(t101)
        hit = beam.get_corner(DL) + 0.04 * UP
        self.at("w:fails")
        self.play(t101.animate.shift((stop_x() - t101.cargo.get_center()[0]) * RIGHT), run_time=0.7,
                  rate_func=rate_functions.ease_out_quad)
        no = cross().next_to(t101.cargo, LEFT, buff=0.25).align_to(t101.cargo, UP)
        self.at("w:hundred")
        self.play(Flash(hit, color=RED, line_length=0.22, flash_radius=0.18, num_lines=10),
                  beam.animate(rate_func=there_and_back).set_fill(RED, 0.8).set_stroke(RED),
                  t101.animate(rate_func=there_and_back).shift(0.08 * LEFT), Create(no), run_time=0.6)

        # s4 · any constant: the gantry rises, the sign loses its number, and a quicker stream still clips it
        clear2 = CLEAR + RISE
        beam2, posts2 = gantry(clear2)
        board2 = sign(r"\text{max } n = c_2/6", beam2)
        self.at("w:any")
        self.play(FadeOut(VGroup(conv[100], ok, t101, no)), FadeOut(c2),
                  beam.animate.move_to(beam2), Transform(posts, posts2),
                  FadeOut(board, shift=RISE * UP), FadeIn(board2, shift=RISE * UP), run_time=0.85)

        offs = (-0.8, -0.5, -0.26, -0.08, 0.1)               # each truck taller; only the last is too tall
        assert all(clear2 + o < clear2 for o in offs[:-1]) and clear2 + offs[-1] > clear2
        stream = [truck(clear2 + o) for o in offs]
        for tr in stream:
            tr.move_to([-7.6, 0, 0], coor_mask=[1, 0, 0])
            self.add(tr)
        self.at("w:fails")
        rt = self.fit(1.5, "w:no ceiling") - 0.3
        lag, pass_t = 0.15, 0.7
        last_t = rt - lag * (len(stream) - 1)
        anims = []
        for k, tr in enumerate(stream[:-1]):
            anims.append(Succession(Wait(lag * k), tr.animate(run_time=pass_t, rate_func=linear).shift(16.2 * RIGHT)))
        last = stream[-1]
        anims.append(Succession(Wait(lag * (len(stream) - 1)),
                                last.animate(run_time=last_t, rate_func=rate_functions.ease_out_quad)
                                .shift((stop_x() - last.cargo.get_center()[0]) * RIGHT)))
        self.play(AnimationGroup(*anims), run_time=rt)
        hit2 = beam.get_corner(DL) + 0.04 * UP          # the beam has already risen
        self.play(Flash(hit2, color=RED, line_length=0.22, flash_radius=0.18, num_lines=10), run_time=0.3)
        for tr in stream[:-1]:
            self.remove(tr)

        # the class it doesn't belong to
        verdict = X("6n^3", r"\ne", r"\Theta(n^2)", size=50)
        verdict[0].set_color(BLUE)
        verdict[2].set_color(AMBER)
        verdict.move_to(VGroup(f, ask)).align_to(f, LEFT)
        mark = cross().next_to(verdict, RIGHT, buff=0.3)
        self.at("w:no ceiling")
        self.play(FadeOut(VGroup(f, ask), run_time=0.35), Write(verdict, run_time=0.7), run_time=0.7)
        self.play(Create(mark), run_time=0.4)
        self.finish()
