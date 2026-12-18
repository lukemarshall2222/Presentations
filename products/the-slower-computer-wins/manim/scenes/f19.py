"""F19 · Data structures (S5.1). Device: two shelves (an array and a chain) given the same two jobs."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

VALUES = [14, 3, 27, 9, 41, 8, 22]      # illustration


def parcel(v, s=0.6, color=KRAFT):
    box = RoundedRectangle(corner_radius=0.06, width=s, height=s).set_stroke(color, 2.2).set_fill(color, 0.3)
    return VGroup(box, N(v, size=24, color=INK).move_to(box))


def counter_anim(mob, n, run_time, word="steps", color=TEAL):
    """Roll a small readout 1..n (`mob` is replaced in place each frame)."""
    anchor = mob.get_left().copy()

    def upd(m, a):
        k = max(1, min(n, 1 + int(a * n * 0.999)))
        m.become(T(f"{k} {word if k > 1 else word[:-1]}", size=22, color=color).move_to(anchor, aligned_edge=LEFT))
    return UpdateFromAlphaFunc(mob, upd, run_time=run_time, rate_func=linear)


class F19(Base):
    def construct(self):
        # ---- the heap
        rng = np.random.default_rng(19)
        heap = VGroup()
        for i, v in enumerate(VALUES):
            p = parcel(v)
            p.move_to([-1.4 + 0.55 * (i % 4) + rng.uniform(-0.15, 0.15), 0.1 + 0.55 * (i // 4) + rng.uniform(-0.1, 0.1), 0])
            p.rotate(rng.uniform(-0.35, 0.35))
            heap.add(p)
        self.at("w:data")
        self.play(LaggedStart(*[FadeIn(p, shift=0.5 * DOWN) for p in heap], lag_ratio=0.12), run_time=0.9)

        # ---- s1: the shelf (array) and the chain (linked list)
        bw, x0, ys, yc = 0.76, -6.2, 1.3, -1.25
        bays = VGroup(*[Square(bw).set_stroke(SLATE, 2).set_fill(GRID, 1).move_to([x0 + bw * (i + 0.5), ys, 0]) for i in range(8)])
        bays[7].set_stroke(opacity=0).set_fill(opacity=0)
        board = Line([x0 - 0.1, ys - bw / 2 - 0.05, 0], [x0 + 7 * bw + 0.1, ys - bw / 2 - 0.05, 0]).set_stroke(SLATE, 5)
        bnums = VGroup(*[N(str(i + 1), size=20, color=DIM).next_to(bays[i], DOWN, buff=0.16) for i in range(7)])
        cap_a = T("an array", size=26, color=INK).move_to([x0, ys + 0.8, 0], aligned_edge=LEFT)

        step = 0.62 + 0.36
        cpos = [np.array([x0 + 0.31 + step * i, yc, 0]) for i in range(7)]
        arrows = VGroup(*[Arrow(cpos[i] + 0.31 * RIGHT, cpos[i + 1] + 0.31 * LEFT, buff=0.02, stroke_width=3,
                                max_tip_length_to_length_ratio=0.45, color=LILAC) for i in range(6)])
        cap_l = T("a linked list", size=26, color=INK).move_to([x0, yc + 0.8, 0], aligned_edge=LEFT)

        self.at("w:store")
        self.play(FadeIn(bays[:7]), Create(board), FadeIn(bnums), FadeIn(cap_a), run_time=0.3)
        shelf = VGroup()
        anims = []
        for i, p in enumerate(heap):
            q = parcel(VALUES[i]).move_to(bays[i])
            anims.append(Transform(p, q))
            shelf.add(p)
        self.play(LaggedStart(*anims, lag_ratio=0.08), run_time=self.fit(0.8, "w:organize"))

        shelf.set_z_index(2)
        self.at("w:organize")
        chain = VGroup(*[parcel(v).move_to(cpos[i]) for i, v in enumerate(VALUES)])
        self.play(FadeIn(cap_l), LaggedStart(*[TransformFromCopy(shelf[i], chain[i]) for i in range(7)], lag_ratio=0.08),
                  run_time=0.9)
        self.play(LaggedStart(*[GrowArrow(a) for a in arrows], lag_ratio=0.12), run_time=0.8)

        # ---- s2: two jobs
        cx = [2.45, 5.25]
        jobs = VGroup()
        for txt, x in zip(["fetch the 5th", "insert in the middle"], cx):
            box = RoundedRectangle(corner_radius=0.1, width=2.6, height=0.62).set_stroke(SLATE, 1.6).set_fill(GRID, 1)
            jobs.add(VGroup(box, T(txt, size=20, color=INK).move_to(box)).move_to([x, 2.45, 0]))
        div = VGroup(Line([0.95, 1.95, 0], [0.95, -2.3, 0]), Line([0.95, 0.05, 0], [6.6, 0.05, 0])).set_stroke(HAIR, 2)
        self.at("w:works")
        self.play(LaggedStart(*[FadeIn(j, shift=0.4 * DOWN) for j in jobs], lag_ratio=0.3), Create(div), run_time=0.7)

        def cell(col, row):
            return np.array([cx[col] - 0.75, ys if row == 0 else yc, 0])

        # fetch: the shelf jumps straight to bay 5; the chain walks
        self.at("w:every")
        hi = SurroundingRectangle(bays[4], color=TEAL, buff=0.05, stroke_width=4)
        r_a1 = T("1 step", size=22, color=TEAL).move_to(cell(0, 0), aligned_edge=LEFT)
        ok_a1 = check(s=0.3).next_to(r_a1, RIGHT, buff=0.2)
        self.play(Create(hi), FadeIn(r_a1), Create(ok_a1), run_time=0.45)
        walker = SurroundingRectangle(chain[0], color=TEAL, buff=0.06, stroke_width=4)
        r_l1 = T("1 step", size=22, color=TEAL).move_to(cell(0, 1), aligned_edge=LEFT)
        self.add(walker, r_l1)

        def walk(m, a):
            k = min(4, int(a * 5 * 0.999))
            m.move_to(chain[k])
        self.play(UpdateFromAlphaFunc(walker, walk, rate_func=linear), counter_anim(r_l1, 5, 1.1), run_time=1.1)
        r_l1.become(T("5 steps", size=22, color=TEAL).move_to(cell(0, 1), aligned_edge=LEFT))
        no_l1 = cross(s=0.26).next_to(r_l1, RIGHT, buff=0.22)
        self.play(Create(no_l1), FadeOut(hi), FadeOut(walker), run_time=0.3)

        # insert: the chain re-points two arrows; the shelf slides four parcels
        new_c = parcel(50, color=BLUE).move_to([(cpos[2][0] + cpos[3][0]) / 2, yc - 1.0, 0])
        a1 = Arrow(chain[2].get_bottom(), new_c.get_left(), buff=0.05, stroke_width=3, max_tip_length_to_length_ratio=0.3, color=LILAC)
        a2 = Arrow(new_c.get_right(), chain[3].get_bottom(), buff=0.05, stroke_width=3, max_tip_length_to_length_ratio=0.3, color=LILAC)
        r_l2 = T("2 arrows", size=22, color=TEAL).move_to(cell(1, 1), aligned_edge=LEFT)
        ok_l2 = check(s=0.3).next_to(r_l2, RIGHT, buff=0.2)
        self.play(FadeIn(new_c, shift=0.3 * UP), FadeOut(arrows[2]), GrowArrow(a1), GrowArrow(a2),
                  FadeIn(r_l2), Create(ok_l2), run_time=0.6)

        r_a2 = T("1 move", size=22, color=TEAL).move_to(cell(1, 0), aligned_edge=LEFT)
        self.add(r_a2)
        bays[7].set_stroke(SLATE, 2, opacity=1).set_fill(GRID, 1)
        n8 = N("8", size=20, color=DIM).next_to(bays[7], DOWN, buff=0.16).align_to(bnums[0], DOWN)
        self.play(FadeIn(bays[7]), FadeIn(n8), board.animate.put_start_and_end_on(board.get_start(), board.get_end() + bw * RIGHT),
                  LaggedStart(*[shelf[i].animate.shift(bw * RIGHT) for i in (6, 5, 4, 3)], lag_ratio=0.25),
                  counter_anim(r_a2, 4, 0.8, word="moves"), run_time=self.fit(0.8, "w:several"))
        r_a2.become(T("4 moves", size=22, color=TEAL).move_to(cell(1, 0), aligned_edge=LEFT))
        new_s = parcel(50, color=BLUE).move_to(bays[3])
        no_a2 = cross(s=0.26).next_to(r_a2, RIGHT, buff=0.22)
        self.play(FadeIn(new_s, shift=0.3 * DOWN), Create(no_a2), run_time=self.fit(0.35, "w:several"))

        # several: each is best at something
        self.at("w:several")
        cap = caption("each is best at something", y=-2.9, size=26, color=INK)
        self.play(Indicate(ok_a1, color=GREEN, scale_factor=1.5), Indicate(ok_l2, color=GREEN, scale_factor=1.5),
                  FadeIn(cap, shift=0.15 * UP), run_time=0.8)
        self.finish()
