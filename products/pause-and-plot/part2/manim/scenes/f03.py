import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *


def layout():
    """Problem 1's question state, shared with F04."""
    tk = toolkit1().dock()
    cl = tk.clamp
    tk.extra.remove(cl)
    q = QCard(mixed("Show that ", "$b(U, V) = u_1 v_1$", " is linear in ", "$U$", " when ", "$V$", " is held fixed.",
                    size=26, color=INK),
              mixed("$U = (u_1, u_2)$", ",  ", "$V = (v_1, v_2)$", size=22, color=DIM, tex_size=32))
    f = X("b(", "U", r",\;", "V", ")", "=", "u_1", r"\,", "v_1", size=64, color=INK)
    f[1].set_color(BLUE); f[3].set_color(BLUE)
    f.move_to([-2.2, -0.5, 0])
    vcl = top_clamp(f[3])
    held = note("V held fixed", size=24, color=AMBER).next_to(f, DOWN, buff=0.4).align_to(f[1], LEFT)
    return dict(tk=tk, clamp=cl, q=q, f=f, vcl=vcl, held=held)


class F03(Base):
    """S2.1 Q: linear in one slot. The clamp from S1.1 closes on V (callback)."""

    def construct(self):
        L = layout()
        tk, q, f = L["tk"], L["q"], L["f"]
        self.add(tk, L["clamp"])
        self.play(FadeIn(q.box, shift=1.2 * RIGHT), run_time=0.5)
        self.at("1.52s")
        self.play(Write(q.body[0]), FadeIn(q.body[1]), run_time=self.fit(1.0, "2.08s"))
        self.at("2.08s")
        self.play(Write(f), run_time=1.0)
        slot = tk.machine.slots[0]
        self.at("4.08s")
        self.play(slot.animate(rate_func=there_and_back_with_pause).set_fill(AMBER, 1).set_stroke(AMBER), run_time=1.0)
        self.at("5.68s")
        self.play(FadeTransform(L["clamp"], L["vcl"], path_arc=0.6), run_time=0.6)
        self.at("6.32s")
        self.play(FadeIn(L["held"], shift=0.1 * UP), run_time=0.5)
        r = self.ring()
        self.at("s1")
        self.play(FadeIn(r), run_time=0.4)
        self.countdown()
        self.finish()
