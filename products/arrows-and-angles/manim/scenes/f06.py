import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F06(Base):
    """S1.4 The usual rules: each rule dropped into two component lanes as plain arithmetic."""

    def construct(self):
        rules_tex = [
            ["U + V", "=", "V + U"],
            ["(U + V) + W", "=", "U + (V + W)"],
            ["c(U + V)", "=", "cU + cV"],
            ["(a + b)U", "=", "aU + bU"],
            ["U", "+", "(-U)", "=", "0"],
        ]
        rules = VGroup(*[X(*r, size=38, color=INK) for r in rules_tex])
        rules.arrange(DOWN, buff=0.24, aligned_edge=LEFT)
        amb = {2: {0: [0], 2: [0, 3]}, 3: {0: [1, 3], 2: [0, 3]}}
        for i, parts in amb.items():
            for pi, idx in parts.items():
                for g in idx:
                    rules[i][pi][g].set_color(AMBER)
        cardbox = RoundedRectangle(corner_radius=0.2, width=6.6, height=rules.height + 0.7)
        cardbox.set_stroke(SLATE, 1.8).set_fill(GRID, 1).move_to([-2.4, 1.3, 0])
        rules.move_to(cardbox).align_to(cardbox, LEFT).shift(0.45 * RIGHT)

        # two component lanes
        lanes = VGroup()
        for k, y in enumerate([-1.35, -2.45]):
            band = RoundedRectangle(corner_radius=0.12, width=12.6, height=0.85).set_stroke(HAIR, 1.5).set_fill(GRID, 0.5)
            band.move_to([0, y, 0])
            lanes.add(band)
        llabs = VGroup(*[T(f"component {k + 1}", size=20, color=SLATE).move_to(lanes[k]).align_to(lanes[k], LEFT).shift(0.25 * RIGHT)
                         for k in range(2)])
        self.at("1.32s")
        self.play(FadeIn(cardbox), FadeIn(lanes), run_time=0.8)
        self.at("6.00s")
        self.play(FadeIn(llabs), run_time=0.5)

        lane_tex = [
            [["u_1 + v_1", "=", "v_1 + u_1"], ["u_2 + v_2", "=", "v_2 + u_2"]],
            [["(u_1 + v_1) + w_1", "=", "u_1 + (v_1 + w_1)"], ["(u_2 + v_2) + w_2", "=", "u_2 + (v_2 + w_2)"]],
            [["c(u_1 + v_1)", "=", "cu_1 + cv_1"], ["c(u_2 + v_2)", "=", "cu_2 + cv_2"]],
            [["(a + b)u_1", "=", "au_1 + bu_1"], ["(a + b)u_2", "=", "au_2 + bu_2"]],
            [["u_1", "+", "(-u_1)", "=", "0"], ["u_2", "+", "(-u_2)", "=", "0"]],
        ]
        state = {"lane": None, "mark": None}

        def lane_eqs(i):
            g = VGroup(*[X(*lane_tex[i][k], size=36, color=PAPER).move_to(lanes[k].get_center() + 0.4 * LEFT) for k in range(2)])
            lamb = {2: {0: [0], 2: [0, 4]}, 3: {0: [1, 3], 2: [0, 4]}}.get(i, {})
            for e in g:
                for pi, idx in lamb.items():
                    for gi in idx:
                        e[pi][gi].set_color(AMBER)
            return g

        ok = VGroup(check().move_to([3.6, -1.9, 0]), T("ordinary numbers", size=20, color=GREEN).move_to([4.95, -1.9, 0]))
        ok.move_to([4.6, -0.72, 0])

        def drop(i, rt):
            new = lane_eqs(i)
            anims = [Write(rules[i])]
            anims += [TransformFromCopy(rules[i], new[k]) for k in range(2)]
            if state["lane"] is not None:
                anims.append(FadeOut(state["lane"], shift=0.2 * DOWN))
            if state["mark"] is None:
                anims.append(FadeIn(ok))
                state["mark"] = ok
            self.play(AnimationGroup(anims[0], AnimationGroup(*anims[1:]), lag_ratio=0.45), run_time=rt)
            state["lane"] = new

        # s1
        self.at("8.16s")
        drop(0, 0.7)
        self.at("8.88s")
        drop(1, 0.95)
        # s2
        self.at("11.20s")
        drop(2, 0.95)
        self.at("12.60s")
        drop(3, 0.95)
        # s3
        self.at("15.12s")
        drop(4, 0.65)
        r5 = rules[4]
        a, b = r5[0].copy(), r5[2].copy()
        mid = (r5[0].get_center() + r5[2].get_center()) / 2
        lanes_now = state["lane"]
        anims = [a.animate.move_to(mid).scale(0.2).set_opacity(0), b.animate.move_to(mid).scale(0.2).set_opacity(0),
                 Indicate(r5[4], color=AMBER)]
        for k in range(2):
            e = lanes_now[k]
            tgt = X("0", "=", "0", size=36, color=PAPER).move_to(e)
            anims += [e[0].animate.move_to(tgt[0]).set_opacity(0), e[2].animate.move_to(tgt[0]).set_opacity(0),
                      ReplacementTransform(e[1], tgt[0]), e[3].animate.move_to(tgt[1]), e[4].animate.move_to(tgt[2])]
        self.add(a, b)
        self.at("15.84s")
        self.play(*anims, run_time=0.9)
        self.remove(a, b)

        # s4: pictures go, the rules stay
        thumb_c = np.array([4.4, 1.3, 0])
        o = thumb_c + np.array([-1.0, -0.8, 0])
        uu, vv = np.array([0.5, 1.1, 0]), np.array([1.4, 0.4, 0])
        thumb = VGroup(
            Polygon(o, o + uu, o + uu + vv, o + vv).set_stroke(BLUE, 1.5, opacity=0.6).set_fill(BLUE, 0.15),
            vec(o, o + uu, width=4), vec(o, o + vv, width=4), vec(o, o + uu + vv, width=4, color=INK),
        )
        self.at("s4")
        self.play(FadeIn(thumb), run_time=0.5)
        self.at("19.12s")
        fold = VGroup(lanes, llabs, lanes_now, ok)
        self.play(thumb.animate.set_color(DIM).shift(2.5 * RIGHT).set_opacity(0),
                  fold.animate.stretch(0.05, 1).set_opacity(0), run_time=0.9)
        self.remove(fold)
        card = VGroup(cardbox, rules)
        self.at("22.44s")
        self.play(card.animate.move_to([0, 0.6, 0]), run_time=0.7)
        self.play(Circumscribe(card, color=TEAL, buff=0.08, time_width=0.6), run_time=1.0)
        work = T("these rules do the work", size=28, color=INK).next_to(card, DOWN, buff=0.4)
        self.at("24.72s")
        self.play(FadeIn(work, shift=0.1 * UP), run_time=0.5)
        self.finish()
