"""F35 · Under every application (S9.2). Device: a cross-section of the ground under an app,
every stratum holding algorithms (small lilac fossils)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

TECH = [("processors", "architecture"), ("interfaces", "GUI"), ("object-oriented", "objects"),
        ("web", "web"), ("networks", "networking")]
STRATA = ["hardware design", "GUI", "network routing", "compiler · interpreter · assembler"]
GROUND = 1.25
LAYER_H = (GROUND - SAFE_BOT - 0.05) / 4


def alg_tag(size=20):
    t = T("algorithm", size=size, color=LILAC)
    box = RoundedRectangle(corner_radius=0.08, width=t.width + 0.3, height=t.height + 0.2)
    box.set_stroke(LILAC, 1.8).set_fill(BG, 0.9)
    return VGroup(box, t.move_to(box))


def fossil(scale=1.0, kind=0):
    """A small lilac 'fossil': a coiled shell or a little branching mark."""
    if kind % 2 == 0:
        sp = ParametricFunction(lambda t: np.array([0.018 * t * math.cos(t), 0.018 * t * math.sin(t), 0]),
                                t_range=[0, 4.2 * PI]).set_stroke(LILAC, 2.4)
        return sp.scale(scale)
    stem = Line(DOWN * 0.2, UP * 0.2)
    br = VGroup(stem, Line(ORIGIN, [0.14, 0.12, 0]), Line(DOWN * 0.08, [-0.14, 0.05, 0]), Line(UP * 0.1, [-0.1, 0.22, 0]))
    return br.set_stroke(LILAC, 2.4).scale(scale)


class F35(Base):
    def construct(self):
        # the five technologies, one tile each as it is named
        tiles = VGroup()
        for i, (_, name) in enumerate(TECH):
            t = T(name, size=24, color=PAPER)
            box = RoundedRectangle(corner_radius=0.1, width=2.2, height=0.62).set_stroke(SLATE, 1.8).set_fill(GRID, 1)
            tiles.add(VGroup(box, t.move_to(box)).move_to([-4.9 + 2.45 * i, 2.45, 0]))
        for (word, _), tile in zip(TECH, tiles):
            self.at("w:" + word)
            self.play(FadeIn(tile, shift=0.25 * DOWN), run_time=0.45)
        self.at("w:matter")
        ask = T("do algorithms still matter?", size=32, color=INK).move_to([0, 1.2, 0])
        self.play(FadeIn(ask, shift=0.15 * UP), run_time=0.5)
        self.at("w:yes")
        yes = check(s=0.42).next_to(ask, RIGHT, buff=0.25)
        self.play(Create(yes), run_time=0.4)

        # s1 · a journey-planning web service: a map, and three jobs that need algorithms
        self.at("w:journeys")
        win, mp = self.app_window()
        self.play(FadeOut(ask), FadeOut(yes), FadeIn(win, shift=0.2 * UP), run_time=0.7)
        self.at("w:all")
        wires = VGroup(*[Line(t.get_bottom(), [t.get_x() * 0.45, win.get_top()[1], 0]).set_stroke(HAIR, 2) for t in tiles])
        self.play(LaggedStart(*[Create(w) for w in wires], lag_ratio=0.12), run_time=0.8)

        tags = VGroup(*[alg_tag() for _ in range(3)])
        for k, y in enumerate((0.55, -0.55, -1.65)):
            tags[k].move_to([4.35, y, 0])
        self.at("w:routes")
        lead0 = DashedLine(tags[0].get_left(), mp["route"].point_from_proportion(0.8), dash_length=0.06).set_stroke(LILAC, 1.5)
        self.play(mp["route"].animate.set_stroke(LILAC, 6), FadeIn(tags[0], shift=0.2 * LEFT), Create(lead0), run_time=0.6)
        self.at("w:maps")
        lead1 = DashedLine(tags[1].get_left(), mp["tiles"][7].get_center(), dash_length=0.06).set_stroke(LILAC, 1.5)
        self.play(LaggedStart(*[Indicate(t, color=LILAC, scale_factor=1.0) for t in mp["tiles"]], lag_ratio=0.04),
                  FadeIn(tags[1], shift=0.2 * LEFT), Create(lead1), run_time=0.9)
        self.at("w:address")
        pin = self.pin().move_to(mp["pin_at"], aligned_edge=DOWN)
        lead2 = DashedLine(tags[2].get_left(), mp["pin_at"] + 0.3 * UP, dash_length=0.06).set_stroke(LILAC, 1.5)
        self.play(FadeIn(pin, shift=1.0 * DOWN, rate_func=rush_into),
                  FadeIn(tags[2], shift=0.2 * LEFT), Create(lead2), run_time=0.6)

        # s2 · an application with no algorithms of its own: the ground under it opens
        self.at("s2")
        app = self.plain_app()
        self.play(LaggedStart(FadeOut(VGroup(tiles, wires, tags, lead0, lead1, lead2, pin, win)),
                              FadeIn(app, shift=0.2 * DOWN), lag_ratio=0.45), run_time=0.9)
        self.at("w:rests")
        layers, labels, fossils, ftags = self.strata()
        ground = Line([-SAFE_X, GROUND, 0], [SAFE_X, GROUND, 0]).set_stroke(SLATE, 3)
        cut = Line([0, GROUND, 0], [0, SAFE_BOT + 0.05, 0]).set_stroke(INK, 3)
        self.play(Create(ground), Create(cut), run_time=0.4)
        self.play(FadeOut(cut), LaggedStart(*[GrowFromEdge(l, UP) for l in layers], lag_ratio=0.15),
                  LaggedStart(*[FadeIn(l) for l in labels], lag_ratio=0.15), run_time=0.9)

        for k, key in enumerate(("w:hardware", "w:graphical", "w:network")):
            self.at(key)
            self.play(labels[k].animate.set_color(INK),
                      LaggedStart(*[FadeIn(f, scale=0.4) for f in fossils[k]], lag_ratio=0.15),
                      FadeIn(ftags[k], shift=0.1 * UP), run_time=0.8)

        # s3 · the deepest stratum: compilers, interpreters, assemblers, the most densely packed
        self.at("w:compiler")
        self.play(labels[3].animate.set_color(INK), layers[3].animate.set_fill(SLATE, 0.2),
                  LaggedStart(*[FadeIn(f, scale=0.4) for f in fossils[3][:5]], lag_ratio=0.15),
                  FadeIn(ftags[3], shift=0.1 * UP), run_time=0.8)
        self.at("w:full")
        self.play(LaggedStart(*[FadeIn(f, scale=0.4) for f in fossils[3][5:]], lag_ratio=0.05), run_time=1.0)
        self.play(LaggedStart(*[f.animate(rate_func=there_and_back).set_stroke(INK) for f in fossils[3]], lag_ratio=0.02),
                  run_time=self.fit(0.6, self.tm["duration"], margin=0.0))
        self.finish()

    # ---------------------------------------------------------------- pieces
    def app_window(self):
        w, h = 6.4, 3.75
        frame = RoundedRectangle(corner_radius=0.12, width=w, height=h).set_stroke(SLATE, 2.4).set_fill(BG, 1)
        frame.move_to([-0.6, -0.75, 0])
        bar = Rectangle(width=w - 0.04, height=0.34).set_stroke(width=0).set_fill(GRID, 1)
        bar.align_to(frame, UP).shift(0.02 * DOWN).set_x(frame.get_x())
        dots_ = VGroup(*[Circle(radius=0.05).set_stroke(width=0).set_fill(c, 0.8) for c in (RED, AMBER, GREEN)])
        dots_.arrange(RIGHT, buff=0.08).move_to(bar).align_to(bar, LEFT).shift(0.15 * RIGHT)
        title = T("journey planner", size=20, color=DIM).move_to(bar)
        ex = note("for example").next_to(frame, DOWN, buff=0.08).align_to(frame, RIGHT)
        # the map: 6 x 4 tiles, streets on the tile edges
        mw, mh = w - 0.3, h - 0.55
        x0, y0 = frame.get_left()[0] + 0.15, frame.get_bottom()[1] + 0.12
        cw, ch = mw / 6, mh / 4
        tiles = VGroup()
        for r in range(4):
            for c in range(6):
                tiles.add(Rectangle(width=cw - 0.06, height=ch - 0.06).set_stroke(HAIR, 1).set_fill(GRID, 0.7)
                          .move_to([x0 + cw * (c + 0.5), y0 + ch * (r + 0.5), 0]))
        P = lambda c, r: np.array([x0 + cw * c, y0 + ch * r, 0])
        route = VMobject().set_points_as_corners([P(1, 0.5), P(1, 1), P(3, 1), P(3, 3), P(5, 3), P(5, 3.5)])
        route.set_stroke(PAPER, 4)
        start = Dot(P(1, 0.5), radius=0.09, color=BLUE)
        end = Dot(P(5, 3.5), radius=0.09, color=AMBER)
        # two house numbers on a street, the pin goes between them
        hx = P(4, 1)
        h12 = N("12", size=20, color=DIM).move_to(hx + np.array([-0.42, -0.2, 0]))
        h14 = N("14", size=20, color=DIM).move_to(hx + np.array([0.42, -0.2, 0]))
        win = VGroup(frame, tiles, route, start, end, h12, h14, bar, dots_, title, ex)
        return win, {"tiles": tiles, "route": route, "pin_at": hx}

    def pin(self):
        head = Circle(radius=0.15).set_stroke(AMBER, 2.5).set_fill(AMBER, 0.6)
        tip = Polygon([-0.12, -0.08, 0], [0.12, -0.08, 0], [0, -0.38, 0]).set_stroke(AMBER, 2.5).set_fill(AMBER, 0.6)
        head.move_to([0, 0.02, 0])
        return VGroup(tip, head)

    def plain_app(self):
        frame = RoundedRectangle(corner_radius=0.1, width=3.2, height=1.25).set_stroke(SLATE, 2.4).set_fill(BG, 1)
        frame.move_to([0, GROUND + 0.7, 0])
        bar = Rectangle(width=3.16, height=0.26).set_stroke(width=0).set_fill(GRID, 1).align_to(frame, UP).shift(0.02 * DOWN)
        t = T("an app", size=22, color=PAPER).move_to(frame).shift(0.12 * DOWN)
        none = note("no algorithms of its own").next_to(frame, RIGHT, buff=0.3)
        return VGroup(frame, bar, t, none)

    def strata(self):
        tops = [GROUND - k * LAYER_H for k in range(5)]
        fills = [0.16, 0.12, 0.09, 0.06]
        xs = np.linspace(-SAFE_X, SAFE_X, 60)
        def edge(k):
            if k == 0:
                return [np.array([x, GROUND, 0]) for x in xs]
            if k == 4:
                return [np.array([x, SAFE_BOT + 0.05, 0]) for x in xs]
            return [np.array([x, tops[k] + 0.09 * math.sin(0.9 * x + 1.7 * k), 0]) for x in xs]
        layers, labels, fossils, ftags = VGroup(), VGroup(), [], VGroup()
        rng = np.random.default_rng(7)
        counts = [3, 3, 3, 14]
        for k in range(4):
            pts = edge(k) + edge(k + 1)[::-1]
            lay = Polygon(*pts).set_stroke(HAIR, 1.5).set_fill(SLATE, fills[k])
            layers.add(lay)
            yc = tops[k] - LAYER_H / 2
            lab = T(STRATA[k], size=24, color=DIM).move_to([0, yc, 0]).align_to([-6.2, 0, 0], LEFT)
            labels.add(lab)
            fs = VGroup()
            if k < 3:
                spots = [(-0.6 + 1.9 * j + rng.uniform(-0.3, 0.3), yc + rng.uniform(-0.2, 0.2)) for j in range(counts[k])]
            else:
                spots = []
                for j in range(counts[k]):
                    col, row = j % 7, j // 7
                    spots.append((-0.9 + 0.82 * col + rng.uniform(-0.2, 0.2) + 0.4 * row, yc + 0.22 - 0.42 * row + rng.uniform(-0.06, 0.06)))
            for j, (x, y) in enumerate(spots):
                fs.add(fossil(1.0 if k < 3 else 0.85, kind=j + k).move_to([x, y, 0]).rotate(rng.uniform(0, TAU)))
            fossils.append(fs)
            tg = alg_tag().move_to([5.6, yc, 0])
            ftags.add(tg)
        return layers, labels, fossils, ftags
