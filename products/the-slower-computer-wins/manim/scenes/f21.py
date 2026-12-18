"""F21 · Hard problems (S5.3). Device: a web of threads that lights all at once from one card;
then two cards that differ in one word."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *


def stopwatch(r=0.36, color=TEAL):
    face = Circle(radius=r).set_stroke(color, 3).set_fill(GRID, 1)
    crown = RoundedRectangle(corner_radius=0.03, width=0.16, height=0.11).set_stroke(color, 2.5).set_fill(color, 0.4)
    crown.next_to(face, UP, buff=0.02)
    ticks = VGroup(*[Line(face.get_center() + (r - 0.07) * np.array([math.cos(a), math.sin(a), 0]),
                          face.get_center() + r * np.array([math.cos(a), math.sin(a), 0])).set_stroke(color, 2)
                     for a in np.linspace(0, TAU, 12, endpoint=False)])
    hand = Line(face.get_center(), face.get_center() + (r - 0.1) * UP).set_stroke(INK, 3)
    return VGroup(face, ticks, crown, hand)


NAMES = {0: "travelling salesman", 2: "satisfiability", 5: "scheduling", 7: "clique"}


class F21(Base):
    def construct(self):
        # ---- efficient = speed, top left
        word = T("efficient", size=30, color=INK).move_to([-5.0, 2.45, 0])
        self.at("w:efficient")
        self.play(FadeIn(word, shift=0.15 * UP), run_time=0.5)
        self.at("w:speed")
        watch = stopwatch().next_to(word, LEFT, buff=0.3)
        self.play(word.animate.set_color(TEAL), FadeIn(watch, scale=0.7), run_time=0.45)
        self.play(Rotate(watch[3], -TAU, about_point=watch[0].get_center()), run_time=self.fit(0.7, "s1"))

        # ---- s1: nine cards in a ring
        C = np.array([0.6, 0.35, 0])
        rx, ry = 4.7, 1.9
        pos = [C + np.array([rx * math.sin(math.radians(40 * k)), ry * math.cos(math.radians(40 * k)), 0]) for k in range(9)]
        cards = VGroup()
        for k in range(9):
            box = RoundedRectangle(corner_radius=0.1, width=2.45, height=0.95).set_stroke(SLATE, 2).set_fill(GRID, 1)
            box.move_to(pos[k])
            g = VGroup(box)
            if k in NAMES:
                nm = T(NAMES[k], size=20, color=INK).move_to(box.get_center() + 0.2 * UP)
                nm.set_z_index(3)
                g.add(nm)
            cards.add(g)
        for c in cards:
            c[0].set_z_index(2)
        title = T("NP-complete", size=32, color=INK, weight=BOLD).move_to(C + 0.8 * UP)
        self.at("w:np")
        self.play(LaggedStart(*[FadeIn(c, scale=0.85) for c in cards], lag_ratio=0.08), FadeIn(title),
                  run_time=self.fit(1.1, "w:found"))

        # ---- s2: no algorithm found; nothing proved
        self.at("w:found")
        qs = VGroup(*[T("?", size=24, color=DIM).move_to(c[0].get_center() + 0.2 * DOWN) for c in cards])
        qs.set_z_index(3)
        self.play(LaggedStart(*[FadeIn(q, scale=1.4) for q in qs], lag_ratio=0.07), run_time=0.9)

        self.at("w:proved")
        base_y = C[1] - 0.85
        post = Line([C[0], base_y, 0], [C[0], base_y + 0.85, 0]).set_stroke(SLATE, 3)
        foot = Line([C[0] - 0.35, base_y, 0], [C[0] + 0.35, base_y, 0]).set_stroke(SLATE, 4)
        beam = Line([C[0] - 1.25, base_y + 0.85, 0], [C[0] + 1.25, base_y + 0.85, 0]).set_stroke(SLATE, 3)

        def pan(x):
            top = np.array([x, base_y + 0.85, 0])
            bowl = Arc(radius=0.36, start_angle=PI, angle=PI).set_stroke(SLATE, 3).move_to(top + 0.5 * DOWN)
            strings = VGroup(Line(top, bowl.get_start()), Line(top, bowl.get_end())).set_stroke(SLATE, 1.5)
            return VGroup(strings, bowl)
        pans = VGroup(pan(C[0] - 1.25), pan(C[0] + 1.25))
        plabs = VGroup(T("found one", size=20, color=DIM).next_to(pans[0], DOWN, buff=0.08),
                       T("proved none", size=20, color=DIM).next_to(pans[1], DOWN, buff=0.08))
        scale_ = VGroup(foot, post, beam, pans, plabs)
        self.play(FadeIn(scale_, shift=0.2 * UP), run_time=0.7)

        # ---- s3: the web, and the light that would run through it
        edges = sorted({tuple(sorted((i, (i + d) % 9))) for i in range(9) for d in (1, 2)})
        threads = {e: Line(pos[e[0]], pos[e[1]]).set_stroke(LILAC, 2.2, opacity=0.8) for e in edges}
        web = VGroup(*threads.values())
        self.at("s3")
        self.play(FadeOut(scale_), Create(web, lag_ratio=0.05), run_time=self.fit(1.6, "w:exists"))

        dist = {0: 0}
        frontier = [0]
        while frontier:
            nxt = []
            for u in frontier:
                for a, b in edges:
                    v = b if a == u else a if b == u else None
                    if v is not None and v not in dist:
                        dist[v] = dist[u] + 1
                        nxt.append(v)
            frontier = nxt
        depth = max(dist.values())

        def lit(c):
            return c[0].animate.set_stroke(GREEN, 3).set_fill(interpolate_color(ManimColor(GRID), ManimColor(GREEN), 0.25), 1)

        self.at("w:exists")
        self.play(lit(cards[0]), qs[0].animate.set_color(GREEN), run_time=0.5)
        self.at("w:then")
        waves = []
        for k in range(1, depth + 1):
            ws = [v for v in dist if dist[v] == k]
            ts = [threads[e] for e in edges if {dist[e[0]], dist[e[1]]} == {k - 1, k}]
            waves.append(AnimationGroup(*[t.animate.set_stroke(GREEN, 3.2, opacity=1) for t in ts],
                                        *[lit(cards[v]) for v in ws], *[qs[v].animate.set_color(GREEN) for v in ws]))
        self.play(Succession(*waves), run_time=self.fit(2.2, "w:them#3"))
        self.at("w:them#3")
        nobody = note("no one has lit the first card", size=22).move_to(C + 0.1 * DOWN)
        self.play(*[c[0].animate.set_stroke(SLATE, 2).set_fill(GRID, 1) for c in cards],
                  web.animate.set_stroke(LILAC, 2.2, opacity=0.8), qs.animate.set_color(DIM), FadeIn(nobody),
                  run_time=self.fit(0.7, "s4"))

        # ---- s4: one word apart
        def pcard(first, x):
            full = T(first + " simple path", size=24, color=INK)
            words = VGroup(full[:len(first)], full[len(first):])
            box = RoundedRectangle(corner_radius=0.1, width=3.5, height=0.7).set_stroke(SLATE, 2).set_fill(GRID, 1)
            g = VGroup(box, words)
            words.move_to(box)
            return g.move_to([x, -2.6, 0])
        sc, lc = pcard("shortest", -2.2), pcard("longest", 3.2)
        ex = note("for example", size=20).move_to([0.5, -2.6, 0])
        self.at("w:almost")
        self.play(FadeIn(sc, shift=0.3 * UP), FadeIn(lc, shift=0.3 * UP), FadeIn(ex), run_time=0.7)
        self.at("w:small")
        self.play(Indicate(sc[1][0], color=AMBER, scale_factor=1.1), Indicate(lc[1][0], color=AMBER, scale_factor=1.1),
                  run_time=self.fit(1.0, "w:big"))
        self.at("w:big")
        okm = check(s=0.3)
        eff = VGroup(okm, T("efficient", size=22, color=GREEN)).arrange(RIGHT, buff=0.12).next_to(sc, LEFT, buff=0.3)
        j1 = Line(lc[0].get_top(), pos[3]).set_stroke(RED, 2.4)
        j2 = Line(lc[0].get_top(), pos[4]).set_stroke(RED, 2.4)
        self.play(sc[0].animate.set_stroke(GREEN, 3).set_fill(GREEN, 0.18), FadeIn(eff, shift=0.1 * UP),
                  lc[0].animate.set_stroke(RED, 3).set_fill(RED, 0.15), Create(j1), Create(j2), FadeOut(ex),
                  run_time=self.fit(0.9, self.tm["duration"]))
        self.finish()
