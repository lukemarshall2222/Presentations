"""The twelve problem cards, shared by each problem's question and working scenes."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

MS = 34      # card maths size
PS = 24      # card prose size


def lab(s):
    return T(s, size=PS, color=DIM)


def p1_lines():
    """(a)-(g): each line a MathTex with parts [tag, name, args, '=', rhs]."""
    rows = [("(a)", "f", "(x_1, x_2)", "x_1 + 2x_2"),
            ("(b)", "f", "(x_1, x_2, x_3)", "x_1 + 2x_2"),
            ("(c)", "F", "(x_1, x_2)", r"(x_1,\ x_1 + 2x_2)"),
            ("(d)", "F", "(x_1, x_2, x_3)", r"(x_1,\ x_1 + 2x_2)"),
            ("(e)", "F", r"(x_1, \dots, x_4)", r"(x_4 - x_2,\ x_3 - x_1,\ x_2 + 5x_1,\ x_1 + x_2 + x_3 + x_4)"),
            ("(f)", "F", "(x_1, x_2)", r"(x_1,\ 5x_1,\ -x_2,\ -2x_1,\ x_2)"),
            ("(g)", "F", r"(x_1, \dots, x_5)", r"(x_1,\ 5x_1,\ -x_2,\ -2x_1,\ x_2)")]
    out = []
    for tg, nm, args, rhs in rows:
        m = X(r"\text{" + tg + r"}\ \ ", nm, args, "=", rhs, size=30, color=INK)
        m[0].set_color(DIM)
        out.append(m)
    return out


def card_p1():
    head = T("Write each linear function with a vector or a matrix C.", size=PS, color=INK)
    lines = [head] + p1_lines() + [T("Watch how many inputs each one takes.", size=PS, color=DIM)]
    c = ProblemCard(lines, width=10.0, top=2.05, left=-5.75, buff=0.14, pad=0.24)
    return c


def card_p2():
    l0 = mixed("The plane ", "$z = 2x + 3y$", " in ", r"$\mathbb{R}^3$", size=PS, tex_size=MS)
    l1 = T("is the 0 level set of a linear function", size=PS, color=INK)
    l2 = X(r"\ell : \mathbb{R}^3 \to \mathbb{R}", size=MS, color=INK)
    l2[0][0].set_color(LILAC)
    l3 = mixed("Find ", r"$\ell(x, y, z) = \;?$", size=PS, tex_size=MS)
    return ProblemCard([l0, l1, l2, l3], width=6.0, buff=0.26)


def card_p3():
    l0 = mixed("$L$", " is linear from ", r"$\mathbb{R}^n$", " to ", r"$\mathbb{R}^m$", ",", size=PS, tex_size=MS)
    l1 = mixed("and its matrix has columns ", r"$V_1, \dots, V_n$", ".", size=PS, tex_size=MS)
    l2 = T("Show that", size=PS, color=INK)
    l3 = X("L(X)", "=", "x_1", "V_1", "+", r"\dots", "+", "x_n", "V_n", size=40, color=INK)
    for i in (2, 7):
        l3[i].set_color(AMBER)
    for i in (3, 8):
        l3[i].set_color(LILAC)
    return ProblemCard([l0, l1, l2, l3], width=6.3, buff=0.26)


def card_p4():
    l0 = mixed(r"$f(X) = \|X\|^2$", " when ", r"$\|X\| < 1$", ",", size=PS, tex_size=MS)
    l1 = mixed(r"$f(X) = 0$", " when ", r"$\|X\| \ge 1$", ".", size=PS, tex_size=MS)
    l2 = T("Describe the level sets of f", size=PS, color=INK)
    l3 = mixed("when the domain is  ", r"$\text{(a)}\ \mathbb{R}\quad \text{(b)}\ \mathbb{R}^3\quad \text{(c)}\ \mathbb{R}^5$",
               size=PS, tex_size=MS)
    return ProblemCard([l0, l1, l2, l3], width=6.9, buff=0.26)


def card_p5():
    l0 = mixed("Describe the level sets ", "$c = 0,\ 1,\ 2$", " of", size=PS, tex_size=MS)
    l1 = X(r"\text{(a)}\ x^2 + y^2", r"\qquad\text{(b)}\ \sqrt{x^2 + y^2}", r"\qquad\text{(c)}\ \frac{1}{x^2 + y^2}", size=MS, color=INK)
    l2 = T("Which one is empty?", size=PS, color=INK)
    return ProblemCard([l0, l1, l2], width=9.4, top=2.82, buff=0.2, pad=0.24)


def card_p6():
    l0 = mixed("In ", r"$\mathbb{R}^3$", ", describe the level sets ", r"$c = \tfrac12,\ 1,\ 2$", " of", size=PS, tex_size=MS)
    l1 = X(r"\text{(a)}\ \|X\|^2\qquad \text{(b)}\ \|X\|", size=MS, color=INK)
    l2 = X(r"\text{(c)}\ \frac{1}{\|X\|^2}", size=MS, color=INK)
    l3 = mixed(r"$\text{(d)}\ U\cdot X$", ", where ", "$U$", " is a unit vector", size=PS, tex_size=MS)
    l4 = mixed("Hint: ", "$X$", " = (a vector along ", "$U$", ") + (one ", r"$\perp U$", ")", size=PS, tex_size=MS, color=DIM)
    return ProblemCard([l0, l1, l2, l3, l4], width=7.1, buff=0.22)


def card_p7():
    l0 = mixed("For ", r"$X \neq 0$", " in ", r"$\mathbb{R}^n$", ":   ", r"$F(X) = \frac{X}{\|X\|},\qquad G(X) = -\frac{X}{\|X\|^3}$",
               size=PS, tex_size=MS)
    l1 = mixed("Lengths ", r"$f = \|F\|,\ g = \|G\|$", ".", size=PS, tex_size=MS)
    l2 = mixed("Describe ", "$f = 1$", " and ", "$g = 1,\ 2,\ 4$", ".  Is ", "$f$", " ever 2?", size=PS, tex_size=MS)
    c = ProblemCard([l0, l1, l2], width=12.3, top=2.82, buff=0.16, pad=0.2)
    # lines 1 and 2 share a row, so the card stays short and the panels fit below it
    l2.next_to(l1, RIGHT, buff=0.4)
    h = (c.box.get_top()[1] - l1.get_bottom()[1]) + 0.2
    c.box.become(RoundedRectangle(corner_radius=0.18, width=12.3, height=h).set_stroke(SLATE, 1.6).set_fill(GRID, 1)
                 .move_to([c.box.get_center()[0], 2.82 - h / 2, 0]))
    assert l2.get_right()[0] < c.box.get_right()[0] - 0.15
    return c


def card_p8():
    l0 = X("f(x, y) = ", r"\frac{x^2 - y^2}{x^2 + y^2}", size=40, color=INK)
    l1 = mixed("for ", r"$(x, y) \neq (0, 0)$", ".", size=PS, tex_size=MS)
    l2 = mixed("Find each level set ", "$f = c$", ",", size=PS, tex_size=MS)
    l3 = mixed("looking only at points with ", r"$y \neq 0$", ".", size=PS, tex_size=MS)
    l4 = mixed("Hint: divide top and bottom by ", "$y^2$", ".", size=PS, tex_size=MS, color=DIM)
    return ProblemCard([l0, l1, l2, l3, l4], width=6.2, buff=0.24)


def card_p9():
    l0 = mixed("For each fixed ", r"$\theta$", ", as ", "$t$", " goes from 0 to 1, ", r"$F(t, \theta)$", " runs along the radius", size=PS, tex_size=MS)
    l1 = mixed("of the unit circle from ", "$(0, 0)$", " to ", r"$(\cos\theta, \sin\theta)$", ".", size=PS, tex_size=MS)
    l2 = mixed("(a) Write a rule for ", "$F$", ".   (b) Find the image of the rectangle ", r"$0 \le t \le 1,\ |\theta| \le 1$", ".",
               size=PS, tex_size=MS)
    return ProblemCard([l0, l1, l2], width=12.3, top=2.82, buff=0.16, pad=0.22)


def card_p10():
    l0 = T("Stereographic projection, plane to sphere:", size=PS, color=INK)
    l1 = X(r"S(x, y) = \frac{(2x,\ 2y,\ x^2 + y^2 - 1)}{1 + x^2 + y^2}", size=MS, color=INK)
    l2 = X(r"S^{-1}(s_1, s_2, s_3) = \frac{(s_1, s_2)}{1 - s_3}", size=MS, color=INK)
    l3 = X(r"L(x, y, z) = (x,\ z,\ -y)", size=MS, color=INK)
    l4 = mixed("Show ", "$L$", " keeps the unit sphere on itself, so", size=PS, tex_size=MS)
    l5 = mixed(r"$S^{-1}\circ L\circ S$", " maps the plane to itself.", size=PS, tex_size=MS)
    l6 = mixed("Where does the right half-plane ", "$x > 0$", " go?", size=PS, tex_size=MS)
    for l in (l1, l2, l3):
        l[0][0].set_color(LILAC)
    l2[0][1:3].set_color(LILAC)
    return ProblemCard([l0, l1, l2, l3, l4, l5, l6], width=7.0, buff=0.17, pad=0.24)


def card_p11():
    l0 = mixed(r"$f(X) = \|X\|^2$", " for ", "$X$", " in ", r"$\mathbb{R}^4$", ";", size=PS, tex_size=MS)
    l1 = X(r"g(X) = \|A\|^2 + 2A\cdot(X - A)", size=MS, color=INK)
    l2 = mixed("(a) With ", "$U = X - A$", ", show", size=PS, tex_size=MS)
    l3 = X(r"f(X) - g(X) = \|U\|^2", size=MS, color=INK)
    l4 = mixed("(b) Show it is at most ", "$10^{-4}$", size=PS, tex_size=MS)
    l5 = mixed("when ", r"$\|X - A\| < 10^{-2}$", ".", size=PS, tex_size=MS)
    return ProblemCard([l0, l1, l2, l3, l4, l5], width=6.6, buff=0.22, indent=[0, 0, 0, 0.45, 0, 0.45])


def card_p12():
    l0 = mixed("Gravity: ", r"$G(X) = \frac{X}{\|X\|^3}$", ".", size=PS, tex_size=30)
    l0b = mixed("Near ", r"$A \neq 0$", ", with ", "$X = A + U$", ":", size=PS, tex_size=30)
    l1 = X(r"L_1(U) = \frac{U}{\|A\|^3}", r",\quad L_2(U) = \frac{U}{\|A\|^3} - \frac{3(A\cdot U)A}{\|A\|^5}", size=30, color=INK)
    l2 = mixed("(a) Taylor, for ", "$a > 0$", ", ", "$a^2 + u > 0$", ":", size=PS, tex_size=30)
    l3 = X(r"(a^2 + u)^{-3/2} = a^{-3} - \tfrac32(a^2 + \theta_1)^{-5/2}u", size=30, color=INK)
    l4 = X(r"= a^{-3} - \tfrac32 a^{-5}u + \tfrac{15}{8}(a^2 + \theta_2)^{-7/2}u^2", size=30, color=INK)
    l5 = mixed("(b) Two formulas for ", "$G(A + U)$", ".", size=PS, tex_size=30)
    l6 = mixed("(c) Sort: ", r"$G(A) + L_1(U) + \text{large}$", ",", size=PS, tex_size=30)
    l7 = mixed("and ", r"$G(A) + L_2(U) + \text{small}$", ".", size=PS, tex_size=30)
    c = ProblemCard([l0, l0b, l1, l2, l3, l4, l5, l6, l7], width=7.6, buff=0.15, pad=0.24,
                    indent=[0, 0, 0, 0, 0.3, 0, 0, 0, 0.62])
    l4.shift((l3[0][10].get_x() - l4[0][0].get_x()) * RIGHT)       # the two '=' signs line up
    assert l4.get_right()[0] < c.box.get_right()[0] - 0.15 and l0b.get_right()[0] < c.box.get_right()[0] - 0.15
    return c
