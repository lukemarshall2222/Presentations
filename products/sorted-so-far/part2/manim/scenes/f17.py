"""F17 · Searching: linear and binary (S5.2). Device: a sorted strip torn in half at each check.
Showpiece: TracedPath (the only one in the video): the probe's trail climbs in a zig-zag whose sideways runs halve."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from kit import *
from _s2b import *

CELLS = [31, 5, 17, 42, 3, 26, 11, 38, 20, 14, 29, 7]     # for example; v = 8 is not among them
V_LIN = 8
N_KEYS, V = 1000, 332                                      # illustration: the keys 1 .. 1000
X0, X1 = -6.0, 6.0                                          # the long strip's ends
YS = -1.5                                                   # its centre line
Y0, ROW = -1.08, 0.3                                        # the probe's first row, and the climb per check
DRIFT = 0.62                                                # how far a discarded part sinks


def kx(k):
    return X0 + (X1 - X0) * (k - 0.5) / N_KEYS


def search_steps(lo, hi, v):
    """Binary search with the discarded range at each probe: [(mid, (a, b) discarded or None if found)]."""
    out = []
    while lo <= hi:
        mid = (lo + hi) // 2
        if mid == v:
            out.append((mid, None))
            break
        if mid < v:
            out.append((mid, (lo, mid)))
            lo = mid + 1
        else:
            out.append((mid, (mid, hi)))
            hi = mid - 1
    return out


def ticks(a, b, color=TEAL):
    """Keys a..b as one VMobject of short vertical ticks (every hundredth one taller)."""
    vm = VMobject()
    for k in range(a, b + 1):
        h = 0.2 if k % 100 else 0.32
        vm.start_new_path(np.array([kx(k), YS - 0.15, 0]))
        vm.add_line_to(np.array([kx(k), YS - 0.15 + h, 0]))
    return vm.set_stroke(color, 1.1)


def ragged(x, color=SLATE):
    """A torn edge: a small zig-zag across the strip at x."""
    pts = [[x + (0.035 if i % 2 else -0.035), YS - 0.2 + 0.07 * i, 0] for i in range(7)]
    return VMobject().set_points_as_corners(pts).set_stroke(color, 2)


class F17(Captions, Base):
    def construct(self):
        # the numbers: linear search, and the binary search for 332 among 1 .. 1000
        assert V_LIN not in CELLS and len(CELLS) == 12
        assert (N_KEYS + 1) / 2 == 500.5
        steps = search_steps(1, N_KEYS, V)
        probes = [m for m, _ in steps]
        assert probes == binary_probes(1, N_KEYS, V) == [500, 250, 375, 312, 343, 327, 335, 331, 333, 332]
        assert len(probes) == 10 == int(math.log2(N_KEYS)) + 1
        runs = [abs(b - a) for a, b in zip(probes, probes[1:])]
        assert runs == [250, 125, 63, 31, 16, 8, 4, 2, 1]
        assert all((b - a) * (c - b) < 0 for a, b, c in zip(probes, probes[1:], probes[2:]))   # left and right in turn
        assert max(len(binary_probes(1, N_KEYS, v)) for v in range(1, N_KEYS + 1)) == 10

        title = method_card("linear search", w=2.9, h=0.62, size=24).move_to([0, 2.55, 0])
        qtxt = X(r"v = 8", color=BLUE, size=36)
        q = card(qtxt, pad=0.2).move_to([5.2, 2.55, 0])
        self.at("w:searching")
        self.play(FadeIn(q, shift=0.15 * DOWN), run_time=0.5)

        # linear search: a caret walks in from the left, one cell per beat
        a = ArrayStrip(CELLS, cell=0.8).at([0, 0.65, 0])
        ex = note("for example").next_to(a.cells, DOWN, buff=0.75).align_to(a.cells, RIGHT)
        self.at("w:linear")
        self.play(FadeIn(title, shift=0.15 * DOWN), FadeIn(a), FadeIn(ex), run_time=0.6)
        caret = Triangle().set_stroke(width=0).set_fill(TEAL, 1).stretch_to_fit_width(0.24).stretch_to_fit_height(0.16)
        cy = a.cells.get_bottom()[1] - 0.17
        caret.move_to([a.pos(0)[0], cy, 0])

        def walk(cells, k0, k1):
            t0, t1 = self.key_time(k0), self.key_time(k1)
            beat = (t1 - t0) / len(cells)
            for n, i in enumerate(cells):
                self.at(t0 + beat * n)
                extra = [FadeIn(caret)] if i == 1 else []
                self.play(Slide(caret, [a.pos(i)[0], cy, 0]), *extra, run_time=min(0.3, 0.7 * beat))

        walk(range(1, 8), "w:scans", "w:checked")
        brk = a.bracket(1, 6, color=SLATE)
        inv = T("none of these is v", size=22, color=SLATE).next_to(brk, DOWN, buff=0.14)
        self.at("w:checked")
        self.play(Create(brk), FadeIn(inv), run_time=0.45)

        # s1 · the worst case checks all n keys; (n + 1)/2 on average
        walk(range(8, 13), "w:worst", "w:all")
        crosses = VGroup(*[cross(s=0.13).move_to(a.pos(i) + np.array([0.26, 0.26, 0])) for i in range(1, 13)])
        brk2 = a.bracket(1, 12, color=SLATE)
        worst = VGroup(X("n", color=TEAL, size=40), T("checks, worst case", size=22, color=DIM)).arrange(RIGHT, buff=0.2)
        worst.move_to([-3.3, -1.65, 0])
        self.at("w:all")
        self.play(LaggedStart(*[Create(c) for c in crosses], lag_ratio=0.08), Transform(brk, brk2),
                  inv.animate.move_to(brk2.get_center() + DOWN * 0.35), FadeOut(caret), FadeIn(worst), run_time=0.7)
        avg = X(r"\tfrac{n+1}{2}", color=TEAL, size=44)
        avg_l = T("on average", size=22, color=DIM)
        avg_n = mixed("$n = 1000$", ": 500.5", size=22, color=DIM)
        avg_g = VGroup(VGroup(avg, avg_l).arrange(RIGHT, buff=0.2), avg_n).arrange(DOWN, buff=0.15, aligned_edge=LEFT)
        avg_g.move_to([1.0, -1.85, 0]).align_to(worst, UP).shift(0.08 * UP)
        self.at("w:n plus one")
        self.play(Write(avg), FadeIn(avg_l), FadeIn(avg_n), run_time=0.6)
        th1 = X(r"\Theta(n)", color=TEAL, size=44).move_to([4.6, -1.65, 0])
        th1b = boxed(th1)
        self.at("w:theta")
        self.play(Write(th1), Create(th1b), run_time=0.5)

        # s2 · sorted: a long strip of 1000 keys; check the middle, tear off the half that can't hold v
        segs = {}
        for mid, rng in steps:
            segs[mid] = ticks(*rng) if rng else ticks(mid, mid, AMBER)
        strip = VGroup(*segs.values())
        ends = VGroup(N("1", size=20, color=DIM).move_to([kx(1), YS + 0.42, 0]),
                      N("1,000", size=20, color=DIM).move_to([kx(N_KEYS) - 0.2, YS + 0.42, 0]))
        cap = VGroup(T("1,000 sorted keys", size=22, color=DIM), note("illustration")).arrange(RIGHT, buff=0.3)
        title2 = method_card("binary search", w=2.9, h=0.62, size=24).move_to(title)
        q2txt = X(r"v = 332", color=BLUE, size=36)
        q2 = card(q2txt, pad=0.2).move_to(q).align_to(q, RIGHT)
        self.at("w:sorted")
        self.play(FadeOut(VGroup(a, brk, inv, crosses, ex, worst, avg_g, th1, th1b)), FadeOut(title), FadeIn(title2),
                  FadeOut(q), FadeIn(q2), run_time=0.5)
        self.play(FadeIn(strip), FadeIn(ends), *self.stage(cap), run_time=self.fit(0.6, "w:middle"))

        probe = Dot(radius=0.075, color=LILAC).set_z_index(6)
        probe.move_to([kx(probes[0]), Y0, 0])
        p_lab = N(probes[0], size=20, color=LILAC).next_to([kx(probes[0]), Y0, 0], RIGHT, buff=0.15)
        cnt_x = 2.6

        def counter():
            k = 1 + int(math.floor((probe.get_center()[1] - Y0) / ROW + 0.08))
            num = N(max(k, 1), size=40, color=TEAL)
            lab = T("check" if k <= 1 else "checks", size=22, color=DIM)
            g = VGroup(num, lab).arrange(RIGHT, buff=0.18)
            lab.align_to(num, DOWN)
            return g.move_to([cnt_x, 0.45, 0]).align_to([cnt_x - 0.6, 0, 0], LEFT)
        cnt = counter()
        self.at("w:middle")
        self.play(FadeIn(probe, shift=0.9 * DOWN), run_time=0.4)
        self.play(FadeIn(p_lab), FadeIn(cnt), run_time=0.3)

        def tear(mid):
            """The part probed and discarded at `mid` sinks and greys, a torn edge on it."""
            a_, b_ = dict(steps)[mid]
            seg = segs[mid]
            x = kx(b_) + 0.006 if a_ == mid else kx(a_) - 0.006
            edge = ragged(x).set_stroke(opacity=0)
            seg.add(edge)
            return AnimationGroup(Slide(seg, seg.get_center() + DOWN * DRIFT),
                                  Restyle(seg, lambda m: m.set_stroke(SLATE, opacity=0.45)))

        self.at("w:throw")
        self.play(tear(probes[0]), FadeOut(p_lab), run_time=0.6)

        # s3 · keep halving: nine hops in one cascade, the trail climbing in a halving zig-zag
        trail = TracedPath(probe.get_center, stroke_color=LILAC, stroke_width=3)
        self.add(trail)
        cnt.add_updater(lambda m: m.become(counter()))
        hops = []
        for k, mid in enumerate(probes[1:], 1):
            hop = Slide(probe, [kx(mid), Y0 + ROW * k, 0], rate_func=linear)
            after = [tear(mid)] if dict(steps)[mid] else [Restyle(segs[mid], lambda m: m.set_stroke(AMBER, 4))]
            hops.append(Succession(hop, AnimationGroup(*after), lag_ratio=1.0))
        self.at("w:keep")
        self.play(Succession(*hops), run_time=2.5)
        trail.clear_updaters()
        cnt.clear_updaters()
        fresh = counter()
        assert fresh[0].text == "10"
        self.remove(cnt)
        self.add(fresh)
        cnt = fresh
        found = N(V, size=22, color=AMBER).next_to(probe, LEFT, buff=0.14)
        self.play(FadeIn(found), run_time=self.fit(0.3, "w:ten checks"))

        self.at("w:ten checks")
        self.play(Indicate(cnt[0], color=TEAL, scale_factor=1.3),
                  Restyle(trail, lambda m: m.set_stroke(blend(LILAC, INK, 0.55), 6), rate_func=there_and_back),
                  run_time=0.7)
        th2 = X(r"\Theta(\lg n)", color=TEAL, size=46).next_to(cnt, DOWN, buff=0.45).align_to(cnt, LEFT)
        th2b = boxed(th2)
        self.at("w:theta")
        self.play(Write(th2), Create(th2b), run_time=0.6)
        self.finish()
