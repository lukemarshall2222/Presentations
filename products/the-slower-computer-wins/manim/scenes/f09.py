"""F09 · Three billion letters (S3.1). Device: a magnifier sliding along three billion letters.
Showpiece: ZoomedScene. The zoomed camera's frame only ever sits on the bar, so the chrome never enters the
display; the display has an opaque backing (an opaque camera background plus a BG plate behind it)."""
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

BAR_Y = 0.0
BAR_L, BAR_R = -6.5, 6.5
CW = 0.02                     # one base per cell: 650 cells across the screen
BAR_H = 0.1
NCELL = int(round((BAR_R - BAR_L) / CW))
I0 = 258                      # the first window's first cell
WINDOW = "GATTCACGTAACCTG"    # what the first window reads (15 letters)
SLIDE = 30                    # cells the frame slides along
TINT = {"A": "#4f6f96", "C": "#8f7448", "G": "#4f8366", "T": "#86577a"}   # four tints (illustration)
DISP_W, DISP_H = 7.5, 1.5
DISP_C = np.array([0, 1.8, 0])


def cell_x(i):
    return BAR_L + (i + 0.5) * CW


class F09(BaseZoom):
    def __init__(self, **kw):
        super().__init__(
            zoomed_display_width=DISP_W, zoomed_display_height=DISP_H, zoomed_display_center=DISP_C,
            zoom_factor=15 * CW / DISP_W,
            zoomed_camera_config={"default_frame_stroke_width": 3, "background_opacity": 1},
            zoomed_camera_frame_starting_position=[cell_x(I0) - CW / 2 + 7.5 * CW, BAR_Y, 0],
            image_frame_stroke_width=2, **kw)

    def construct(self):
        rng = random.Random(7)
        seq = [rng.choice("ACGT") for _ in range(NCELL)]
        for k, ch in enumerate(WINDOW):
            seq[I0 + k] = ch

        # on "genome:" a thin bar across the full width, a fine four-colour noise
        cells = VGroup(*[Rectangle(width=CW * 0.86, height=BAR_H).set_stroke(width=0).set_fill(TINT[c], 1)
                         .move_to([cell_x(i), BAR_Y, 0]) for i, c in enumerate(seq)])
        # real letters, but only on the stretch the magnifier will pass over
        tmpl = {c: Text(c, font=MONO, font_size=48, color=INK, weight=BOLD) for c in "ACGT"}
        letters = VGroup()
        for i in range(I0 - 4, I0 + 15 + SLIDE + 4):
            t = tmpl[seq[i]].copy()
            t.scale_to_fit_height(BAR_H * 0.24).move_to([cell_x(i), BAR_Y, 0])
            letters.add(t)
        bar = VGroup(cells, letters)
        bill = note("illustration: A, C, G, T as four tints").next_to([BAR_R, BAR_Y, 0], UP, buff=0.18).align_to([BAR_R, 0, 0], RIGHT)
        self.at("w:genome")
        self.play(GrowFromEdge(bar, LEFT), FadeIn(bill), run_time=0.8)

        # on "three billion" the caption
        self.at("w:three billion")
        bcap = mixed(r"$\approx 3{,}000{,}000{,}000$", " base pairs", size=26, color=PAPER)
        bcap.next_to([0, BAR_Y, 0], DOWN, buff=0.32)
        self.play(FadeIn(bcap, shift=0.1 * UP), run_time=0.4)

        # the magnifier: the zoomed camera's frame sits on the bar and its display opens above it
        self.at("w:billion")
        frame = self.zoomed_camera.frame
        # the frame itself has no stroke (a stroke on it would be magnified into the display); a teal marker sits
        # just outside it, so the main view sees where the magnifier is and the zoomed camera never does
        frame.set_stroke(width=0)
        marker = always_redraw(lambda: Rectangle(width=frame.width + 0.07, height=frame.height + 0.07)
                               .set_stroke(TEAL, 2.5).move_to(frame))
        disp = self.zoomed_display
        disp.display_frame.set_stroke(TEAL, 2)
        self.activate_zooming(animate=False)
        links = always_redraw(lambda: VGroup(
            Line(frame.get_corner(UL), disp.get_corner(DL)), Line(frame.get_corner(UR), disp.get_corner(DR))
        ).set_stroke(TEAL, 1.2, opacity=0.5))
        self.add(links, marker)
        self.play(self.get_zoomed_display_pop_out_animation(), run_time=0.5)
        backing = Rectangle(width=DISP_W + 0.08, height=DISP_H + 0.08).set_stroke(width=0).set_fill(BG, 1).move_to(DISP_C)
        self.add(backing)              # sits under the display (the display is a foreground mobject)
        wcap = T("this window: 15 letters · the whole strand: 3 billion", size=22, color=TEAL)
        wcap.next_to(DISP_C + DISP_H / 2 * UP, UP, buff=0.14)

        # the frame slides along the bar and the letters stream past in the display
        self.at("w:chemical")
        self.play(frame.animate.shift(SLIDE * CW * RIGHT), FadeIn(wcap), run_time=self.fit(2.4, "w:that"),
                  rate_func=smooth)

        # s1 · ("Working out that") the display closes
        self.at("w:that")
        self.remove(backing)
        self.play(disp.animate.replace(frame, stretch=True), FadeOut(wcap), FadeOut(links), FadeOut(marker),
                  run_time=self.fit(0.35, "w:sequence", margin=0.0))
        self.remove_foreground_mobjects(disp, frame)
        self.remove(disp, frame, links, marker)
        self.renderer.camera.image_mobjects_from_cameras.remove(disp)
        self.zoom_activated = False

        # on "sequence," a blue read tag pins to the bar's left end
        self.at("w:sequence")
        iy = -1.65
        read = card(T("read", size=26, color=BLUE), pad=0.16, color=BLUE, fill=BLUE, opacity=0.14).move_to([-5.4, iy, 0])
        pin = Line(read.get_top(), [BAR_L + 0.05, BAR_Y - BAR_H / 2, 0]).set_stroke(BLUE, 2)
        self.play(FadeIn(read, shift=0.2 * UP), Create(pin), run_time=0.5)

        # on "databases," a stack of storage drawers, and a copy of the bar folds into it
        self.at("w:databases")
        drawers = VGroup()
        for k in range(3):
            d = RoundedRectangle(corner_radius=0.05, width=1.7, height=0.34).set_stroke(SLATE, 2).set_fill(GRID, 1)
            h = Line(LEFT * 0.18, RIGHT * 0.18).set_stroke(SLATE, 3)
            drawers.add(VGroup(d, h.move_to(d)))
        drawers.arrange(DOWN, buff=0.04).move_to([-1.3, iy, 0])
        store = T("store", size=24, color=PAPER).next_to(drawers, RIGHT, buff=0.2)
        self.play(FadeIn(drawers, shift=0.2 * UP), FadeIn(store), run_time=0.45)
        ghost = cells.copy().set_opacity(0.6)
        self.add(ghost)
        self.play(ghost.animate.stretch_to_fit_width(1.4).stretch_to_fit_height(0.1).move_to(drawers[1]).set_opacity(0),
                  run_time=0.7)
        self.remove(ghost)

        # on "analyse" a lilac magnifier glyph and the word
        self.at("w:analyse")
        lens = VGroup(Circle(radius=0.28).set_stroke(LILAC, 4),
                      Line(ORIGIN, 0.32 * (DOWN + RIGHT)).set_stroke(LILAC, 5))
        lens[1].shift(lens[0].point_at_angle(-PI / 4) - lens[1].get_start())
        anl = T("analyse", size=26, color=LILAC)
        tool = VGroup(lens, anl).arrange(RIGHT, buff=0.2).move_to([3.0, iy, 0])
        self.play(FadeIn(tool, shift=0.2 * UP), run_time=0.45)

        # on "sophisticated algorithms." a lilac bracket joins the three
        self.at("w:sophisticated")
        three = VGroup(read, drawers, store, tool)
        br = Brace(three, DOWN, buff=0.15, color=LILAC)
        bl = T("algorithms", size=28, color=LILAC).next_to(br, DOWN, buff=0.08)
        self.play(GrowFromCenter(br), FadeIn(bl), run_time=self.fit(0.6, "s2"))

        # s2 · on "time," a clock whose wedge shrinks
        self.at("w:time")
        cc = np.array([-2.4, 1.85, 0])
        face = Circle(radius=0.62).set_stroke(TEAL, 3).set_fill(GRID, 1).move_to(cc)
        w0 = Sector(radius=0.54, start_angle=PI / 2, angle=-0.8 * TAU, arc_center=cc).set_stroke(width=0).set_fill(TEAL, 0.4)
        w1 = Sector(radius=0.54, start_angle=PI / 2, angle=-0.25 * TAU, arc_center=cc).set_stroke(width=0).set_fill(TEAL, 0.4)
        tl = T("time", size=26, color=TEAL).next_to(face, RIGHT, buff=0.25)
        self.play(FadeIn(face), FadeIn(w0), FadeIn(tl), run_time=0.4)
        self.play(Transform(w0, w1), run_time=self.fit(1.0, "w:machines"))

        # on "money," an amber coin stack that grows
        self.at("w:money")
        coins = VGroup(*[Ellipse(width=0.9, height=0.26).set_stroke(AMBER, 2).set_fill(GRID, 1) for _ in range(6)])
        for k, c in enumerate(coins):
            c.move_to([2.1, 1.3 + 0.16 * k, 0])
        ml = T("money", size=26, color=AMBER).next_to(coins, RIGHT, buff=0.25).align_to(tl, DOWN)
        self.play(FadeIn(coins[:2]), FadeIn(ml), run_time=0.3)
        self.play(LaggedStart(*[FadeIn(c, shift=0.25 * DOWN) for c in coins[2:]], lag_ratio=0.3),
                  run_time=self.fit(0.9, "w:information"))

        # on "information" the bar brightens
        self.at("w:information")
        self.play(*[c.animate.set_fill(interpolate_color(ManimColor(TINT[s]), WHITE, 0.4), 1)
                    for c, s in zip(cells, seq)], run_time=0.8)
        self.finish()
