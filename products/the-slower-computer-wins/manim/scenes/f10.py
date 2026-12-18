"""F10 · The internet (S3.2). Device: routes lighting on a network; the card-catalogue jump."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *


def node(pt, color=SLATE, r=0.16, fill=GRID):
    return Circle(radius=r).set_stroke(color, 2.4).set_fill(fill, 1).move_to(pt)


def terminal(pt, color, label):
    """A small screen on a stand (client or server), with a label under it."""
    scr = RoundedRectangle(corner_radius=0.06, width=0.62, height=0.44).set_stroke(color, 2.4).set_fill(color, 0.16)
    stand = Line(scr.get_bottom(), scr.get_bottom() + 0.14 * DOWN).set_stroke(color, 2.4)
    foot = Line(LEFT * 0.16, RIGHT * 0.16).set_stroke(color, 2.4).move_to(stand.get_end())
    g = VGroup(scr, stand, foot).move_to(pt)
    t = T(label, size=20, color=color).next_to(g, DOWN, buff=0.12)
    return VGroup(g, t)


def page_icon(num, color=AMBER):
    p = RoundedRectangle(corner_radius=0.05, width=1.08, height=1.1).set_stroke(color, 2).set_fill(BG, 1)
    lines = VGroup(*[Line(LEFT * 0.24, RIGHT * (0.24 if k % 2 == 0 else 0.1)).set_stroke(color, 1.6, opacity=0.6)
                     for k in range(4)]).arrange(DOWN, buff=0.1, aligned_edge=LEFT).move_to(p).shift(0.12 * UP)
    n = N(f"p. {num}", size=20, color=color).next_to(p.get_bottom(), UP, buff=0.08)
    return VGroup(p, lines, n)


class F10(Base):
    def construct(self):
        # ---- the network: eight slate nodes on a ring, a client left and a server right (illustration)
        c0 = np.array([0.0, 0.3, 0])
        rx, ry = 3.0, 1.9
        ang = [90, 45, 0, -45, -90, -135, 180, 135]   # n0 top, clockwise
        P = [c0 + np.array([rx * math.cos(math.radians(a)), ry * math.sin(math.radians(a)), 0]) for a in ang]
        nodes = VGroup(*[node(p) for p in P])
        cl_pt = c0 + np.array([-5.3, 0, 0])
        sv_pt = c0 + np.array([5.3, 0, 0])
        client = terminal(cl_pt, BLUE, "you")
        server = terminal(sv_pt, SLATE, "server")
        cdot, sdot = client[0][0].get_right(), server[0][0].get_left()
        illu = note("illustration").move_to([0, -2.55, 0])

        def seg(a, b, col=HAIR, w=2.2):
            return Line(a, b).set_stroke(col, w)
        # links: ring edges, two chords, client and server spokes
        ring = [(i, (i + 1) % 8) for i in range(8)]
        links = VGroup(*[seg(P[i], P[j]) for i, j in ring])
        links.add(seg(P[6], P[2]), seg(P[0], P[4]))
        links.add(seg(cdot, P[6]), seg(cdot, P[7]), seg(cdot, P[5]))
        links.add(seg(sdot, P[2]), seg(sdot, P[1]), seg(sdot, P[3]))
        net = VGroup(links, nodes, client, server)

        self.at("w:world")
        self.play(LaggedStart(*[GrowFromCenter(n) for n in nodes], lag_ratio=0.08),
                  FadeIn(client, shift=0.2 * RIGHT), FadeIn(server, shift=0.2 * LEFT), FadeIn(illu), run_time=0.9)
        self.at("w:information")
        self.play(LaggedStart(*[Create(l) for l in links], lag_ratio=0.05), run_time=0.8)

        # ---- s1 · three routes light in turn, each with its total delay; the shortest turns green
        def route(pts):
            return VMobject().set_points_as_corners(pts).set_stroke(TEAL, 5)
        routes = [
            (route([cdot, P[7], P[0], P[1], sdot]), "38 ms", P[0] + 0.45 * UP),
            (route([cdot, P[6], P[2], sdot]), "24 ms", c0 + 0.34 * UP + 1.2 * LEFT),
            (route([cdot, P[5], P[4], P[3], sdot]), "31 ms", P[4] + 0.45 * DOWN),
        ]
        labs = [N(t, size=22, color=TEAL).move_to(p) for _, t, p in routes]
        for l in labs:
            l.add_to_back(bg_rect(l, buff=0.06))
        self.at("w:routes")
        t_trav = self.key_time("w:travel")
        t_end = t_trav - 0.4
        per = (t_end - self.now) / 3
        for (r, _, _), l in zip(routes, labs):
            self.play(Create(r), FadeIn(l), run_time=per * 0.8)
            self.play(r.animate.set_stroke(opacity=0.35), l.animate.set_opacity(0.55), run_time=per * 0.2)
        self.at(t_trav)
        best, bl = routes[1][0], labs[1]
        packet = Square(0.2).set_stroke(BLUE, 2).set_fill(BLUE, 0.9).move_to(cdot)
        self.play(best.animate.set_stroke(GREEN, 6, opacity=1), bl[1].animate.set_opacity(1).set_color(GREEN),
                  FadeOut(VGroup(routes[0][0], routes[2][0], labs[0], labs[2])), run_time=0.27)
        self.add(packet)
        self.play(MoveAlongPath(packet, best.copy()), run_time=self.fit(0.6, "s2", margin=0.08), rate_func=linear)

        # ---- s2 · the network shrinks left; the card catalogue
        self.at("s2")
        self.remove(packet)
        small = VGroup(client[1], server[1], bl)
        netg = VGroup(net, best)
        self.play(netg.animate.scale(0.46).move_to([-3.95, 0.4, 0]), FadeOut(small), illu.animate.move_to([-3.95, -2.75, 0]),
                  run_time=self.fit(0.45, "w:search"))

        rows, cols = 7, 4
        dw, dh = 0.78, 0.46
        drawers = VGroup()
        letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        for k in range(rows * cols):
            d = RoundedRectangle(corner_radius=0.04, width=dw, height=dh).set_stroke(SLATE, 1.6).set_fill(GRID, 1)
            if k < 26:
                lab = T(letters[k], size=20, color=PAPER)
                knob = Dot(radius=0.03, color=SLATE)
                d = VGroup(d, lab, knob)
            else:
                d = VGroup(d.set_stroke(HAIR))
            drawers.add(d)
        drawers.arrange_in_grid(rows, cols, buff=0.06)
        for d in drawers[:26]:
            d[1].move_to(d[0]).shift(0.1 * UP)
            d[2].move_to(d[0]).shift(0.1 * DOWN)
        frame = RoundedRectangle(corner_radius=0.1, width=drawers.width + 0.3, height=drawers.height + 0.3)
        frame.set_stroke(SLATE, 2.6).set_fill(BG, 1)
        cab = VGroup(frame, drawers).move_to([0.95, -0.35, 0])
        drawers.move_to(frame)
        cab_lab = T("index", size=20, color=DIM).next_to(cab, DOWN, buff=0.12)
        self.at("w:search")
        self.play(FadeIn(cab, shift=0.2 * UP), FadeIn(cab_lab), run_time=0.45)

        q = card(T("convex", size=24, color=BLUE), pad=0.16, color=BLUE, fill=BG)
        q.move_to([0.95, 2.55, 0])
        qtag = T("query", size=20, color=DIM).next_to(q, LEFT, buff=0.2)
        self.at("w:use")
        self.play(FadeIn(q, shift=0.4 * DOWN), FadeIn(qtag), run_time=0.45)

        # on "fast," straight to drawer C: no scan
        self.at("w:fast")
        dc = drawers[2]
        self.play(q.animate.scale(0.6).move_to(dc[0].get_top() + 0.22 * UP), FadeOut(qtag), run_time=0.35,
                  rate_func=rush_into)
        out = dc.copy()
        self.play(out.animate.scale(1.6).move_to([4.5, 1.2, 0]).set_stroke(BLUE), dc[0].animate.set_fill(BG, 1),
                  q.animate.scale(1 / 0.6 * 0.9).move_to([4.5, 2.25, 0]), run_time=0.45)
        nos = T("straight to C: no scan", size=20, color=TEAL).move_to([4.5, 2.78, 0])
        # the index card with three page numbers pops up from the drawer
        ic_text = VGroup(T("convex", size=22, color=INK), N("12 · 87 · 203", size=22, color=AMBER)).arrange(DOWN, buff=0.12)
        ic = card(ic_text, pad=0.16, color=AMBER, fill=BG)
        ic.move_to(out.get_bottom() + 0.7 * DOWN)
        self.play(FadeIn(nos), FadeIn(ic, shift=0.35 * DOWN), run_time=self.fit(0.5, "w:lives"))

        # on "lives." the three pages fan out in amber
        self.at("w:lives")
        pages = VGroup(*[page_icon(n) for n in (12, 87, 203)])
        for p in pages:
            p.move_to(ic)
        targets = [np.array([3.55 + 1.2 * k, -1.95, 0]) for k in range(3)]
        self.play(*[p.animate.move_to(tg).rotate((1 - k) * 0.12) for k, (p, tg) in enumerate(zip(pages, targets))],
                  run_time=0.8)
        self.finish()
