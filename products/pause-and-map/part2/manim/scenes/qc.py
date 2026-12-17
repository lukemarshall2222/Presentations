"""Question cards and strips for the ten problems (shared by each problem's Q and W scenes)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

S = 24     # card prose
M = 34     # card maths


def L(*parts, size=S, tex=M, color=INK):
    return mixed(*parts, size=size, color=color, tex_size=tex)


def slot(size=M):
    return X(r"(?)", color=AMBER, size=size)


def stack(*rows, buff=0.2):
    return VGroup(*rows).arrange(DOWN, buff=buff, aligned_edge=LEFT)


# ---------------------------------------------------------------- Problem 1
def q1():
    head = L("The slope of ", "$\\cos(cx)$", " stays between ", "$-c$", " and ", "$c$", ".")
    head2 = T("Fill in the missing numbers:", size=S, color=INK)
    a = X(r"(a)\ \ |x - a| <", r"(?)", r"\ \Rightarrow\ |\cos 2x - \cos 2a| < \varepsilon", size=30)
    b = X(r"(b)\ \ |y - b| < \delta\ \Rightarrow\ |\cos 3y - \cos 3b| <", r"(?)", size=30)
    c1 = X(r"(c)\ \ \|(x, y) - (a, b)\| <", r"(?)", r"\ \Rightarrow", size=30)
    c2 = X(r"|\cos 2x\cos 3y - \cos 2a\cos 3b| < \varepsilon", size=30)
    for m in (a, b, c1, c2):
        m.set_color(INK)
    a[1].set_color(AMBER); b[1].set_color(AMBER); c1[1].set_color(AMBER)
    c = VGroup(c1, c2).arrange(DOWN, buff=0.12, aligned_edge=LEFT)
    c2.shift(0.62 * RIGHT)
    body = stack(head, head2, a, b, c, buff=0.24)
    cd = qcard(body)
    cd.parts = dict(a=a, b=b, c=c, slots=VGroup(a[1], b[1], c1[1]))
    return cd


def s1():
    a = X(r"(a)\ |x - a| < (?) \Rightarrow |\cos 2x - \cos 2a| < \varepsilon", size=28)
    b = X(r"(b)\ |y - b| < \delta \Rightarrow |\cos 3y - \cos 3b| < (?)", size=28)
    c = X(r"(c)\ \|(x, y) - (a, b)\| < (?) \Rightarrow |\cos 2x\cos 3y - \cos 2a\cos 3b| < \varepsilon", size=28)
    for m in (a, b, c):
        m.set_color(INK)
    top = VGroup(a, b).arrange(RIGHT, buff=0.6)
    body = VGroup(top, c).arrange(DOWN, buff=0.12, aligned_edge=LEFT)
    st = strip(body)
    st.parts = dict(a=a, b=b, c=c)
    return st


# ---------------------------------------------------------------- Problem 2
def q2():
    l1 = L("$F = (f_1, f_2)$", " is continuous, ", "$\\mathbb{R}^n \\to \\mathbb{R}^2$", ",")
    l2 = L("$g$", " is continuous, ", "$\\mathbb{R}^2 \\to \\mathbb{R}$", ". Prove:")
    a = L("(a)  ", "$g \\circ F$", " is continuous;")
    b = L("(b)  ", "$g(x, y) = x + y$", " is continuous;")
    c = VGroup(L("(c)  from (a) and (b):"), L("$f_1 + f_2$", " is continuous;")).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
    c[1].shift(0.48 * RIGHT)
    d = VGroup(L("(d)  from (a) and a suitable ", "$g$", ":"), L("$f_1 f_2$", " is continuous.")).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
    d[1].shift(0.48 * RIGHT)
    body = stack(l1, l2, a, b, c, d, buff=0.22)
    cd = qcard(body)
    cd.parts = dict(head=VGroup(l1, l2), a=a, b=b, c=c, d=d)
    return cd


def s2():
    body = L("$F = (f_1, f_2)$", ", ", "$g$", " continuous.   (a) ", "$g \\circ F$", "   (b) ", "$x + y$",
             "   (c) ", "$f_1 + f_2$", "   (d) ", "$f_1 f_2$", " continuous?", size=22, tex=30)
    return strip(body)


# ---------------------------------------------------------------- Problem 3
def q3():
    l1 = L("$f$", " is continuous on ", "$\\mathbb{R}^3$", ".")
    l1b = L("Show these are continuous:")
    a = L("(a)  ", "$10 + x\\,f(x, y, z)$", " on ", "$\\mathbb{R}^3$")
    b = L("(b)  ", "$f(x, x, y)$", " on ", "$\\mathbb{R}^2$")
    c = L("(c)  ", "$f(x_1x_2,\\ x_2x_3,\\ x_3x_4)$", " on ", "$\\mathbb{R}^4$")
    head = VGroup(l1, l1b).arrange(DOWN, buff=0.14, aligned_edge=LEFT)
    body = stack(head, a, b, c, buff=0.55)
    cd = qcard(body, width=5.6)
    cd.parts = dict(a=a, b=b, c=c)
    return cd


def s3():
    body = L("$f$", " continuous on ", "$\\mathbb{R}^3$", ":    (a) ", "$10 + x\\,f(x, y, z)$", "    (b) ", "$f(x, x, y)$",
             "    (c) ", "$f(x_1x_2,\\ x_2x_3,\\ x_3x_4)$", size=22, tex=30)
    return strip(body)


# ---------------------------------------------------------------- Problem 4
def q4():
    l1 = L("Show that the set")
    l2 = X(r"x^2 + y^2 < 1", size=40, color=INK)
    l3 = L("in ", "$\\mathbb{R}^3$", " is open.")
    body = stack(l1, l2, l3, buff=0.24)
    cd = qcard(body)
    return cd


def s4():
    return strip(L("Show that ", "$x^2 + y^2 < 1$", " in ", "$\\mathbb{R}^3$", " is open.", size=22, tex=30))


# ---------------------------------------------------------------- Problem 5
def q5():
    l1 = L("$T$", " is the solid triangle")
    l2 = X(r"x \ge 0,\quad y \ge 0,\quad x + y \le 1", size=M, color=INK)
    l3 = L("in ", "$\\mathbb{R}^2$", ".")
    a = L("(a)  Describe its boundary.")
    b = L("(b)  Show that")
    pt = N("(0.0001, 0.9998)", size=26, color=PAPER)
    b2 = L("is an interior point of ", "$T$", ".")
    ptrow = VGroup(pt).shift(0.6 * RIGHT)
    body = stack(l1, l2, l3, a, b, ptrow, b2, buff=0.2)
    l2.shift(0.3 * RIGHT)
    pt.shift(0.5 * RIGHT)
    cd = qcard(body, width=5.6)
    cd.parts = dict(pt=pt)
    return cd


def s5():
    return strip(L("$T$", ":  ", "$x \\ge 0,\\ y \\ge 0,\\ x + y \\le 1$", ".   (a) its boundary   (b) is ", "$(0.0001,\\ 0.9998)$",
                   " interior?", size=22, tex=30))


# ---------------------------------------------------------------- Problem 6
def q6():
    l1 = L("Sketch the graph of")
    l2 = X(r"f(x_1, x_2) = x_2", size=40, color=INK)
    l3 = L("on ", "$x_1^2 + x_2^2 \\le 2$", ",")
    l4 = L("and find the maximum value of ", "$f$", ".")
    l2.shift(0.3 * RIGHT)
    body = stack(l1, l2, l3, l4, buff=0.24)
    l2.shift(0.3 * RIGHT)
    return qcard(body)


def s6():
    return strip(L("Graph of ", "$f(x_1, x_2) = x_2$", " on ", "$x_1^2 + x_2^2 \\le 2$", ";  its maximum value?",
                   size=22, tex=30))


# ---------------------------------------------------------------- Problem 7
def q7():
    l1 = L("$f$", " is continuous on ", "$x^2 + y^2 \\le 1$", ",")
    l2 = L("its maximum value is ", "$10$", ",")
    l3 = X(r"f(1, 0) = 10,\qquad f(0, \tfrac14) = -10.", size=M, color=INK)
    l4 = L("Which are true?")
    body = stack(l1, l2, l3, l4, buff=0.2)
    return qcard(body, pad=0.26)


def claims(size=22, tex=31, w=6.25):
    """The four statement cards of Problem 7, each with an empty verdict box at its right."""
    a = L("(a)  ", "$f = 0$", " somewhere in the disk.", size=size, tex=tex)
    b = L("(b)  ", "$f$", " has a minimum value on the disk.", size=size, tex=tex)
    c = L("(c)  ", "${-10}$", " is the minimum value.", size=size, tex=tex)
    d1 = L("(d)  If ", "$x^2 + (y - \\tfrac14)^2$", " is small enough,", size=size, tex=tex)
    d2 = L("then ", "$f(x, y) < -9.98$", ".", size=size, tex=tex)
    d = VGroup(d1, d2).arrange(DOWN, buff=0.08, aligned_edge=LEFT)
    d2.shift(0.42 * RIGHT)
    out = []
    for m in (a, b, c, d):
        bx = RoundedRectangle(corner_radius=0.1, width=w, height=m.height + 0.3).set_stroke(SLATE, 1.6).set_fill(GRID, 1)
        m.move_to(bx).align_to(bx, LEFT).shift(0.16 * RIGHT)
        vb = RoundedRectangle(corner_radius=0.08, width=0.44, height=0.44).set_stroke(SLATE, 1.6).set_fill(BG, 1)
        vb.move_to(bx.get_right() + 0.38 * LEFT)
        g = VGroup(bx, m, vb)
        g.verdict = vb
        out.append(g)
    return out


def s7():
    return strip(L("$f$", " continuous on ", "$x^2 + y^2 \\le 1$", ",  max ", "$10$", ",  ", "$f(1, 0) = 10$", ",  ",
                   "$f(0, \\tfrac14) = -10$", size=22, tex=30))


# ---------------------------------------------------------------- Problem 8
def mat(entries=("-1", "5", "5", "-1"), color=INK, size=M):
    m = Matrix([[entries[0], entries[1]], [entries[2], entries[3]]], left_bracket="[", right_bracket="]",
               element_alignment_corner=ORIGIN, h_buff=0.9, v_buff=0.62)
    m.scale(size / 40)
    m.get_brackets().set_color(LILAC)
    m.get_entries().set_color(color)
    return m


def q8():
    lhs = X(r"F(X) =", size=M, color=INK)
    m = mat()
    xx = X("X", size=M, color=INK)
    top = VGroup(lhs, m, xx).arrange(RIGHT, buff=0.18)
    a = L("(a)  Find ", "$c$", " with ", "$\\|F(X)\\| \\le c\\,\\|X\\|$", ".")
    a[1].set_color(AMBER)
    b = L("(b)  Find ", "$d$", " with ", "$\\|F(X) - F(Y)\\| \\le d\\,\\|X - Y\\|$", ".")
    b[1].set_color(AMBER)
    c = L("(c)  Is ", "$F$", " uniformly continuous?")
    body = stack(top, a, b, c, buff=0.3)
    cd = qcard(body)
    cd.parts = dict(lhs=lhs, m=m, x=xx, a=a, b=b, c=c)
    return cd


def s8():
    return strip(L("$F(X) = \\begin{bmatrix} -1 & 5 \\\\ 5 & -1 \\end{bmatrix} X$", ".   (a) ", "$c$", "   (b) ", "$d$",
                   "   (c) uniformly continuous?", size=22, tex=28))


# ---------------------------------------------------------------- Problem 9
def q9():
    l1 = L("$C$", ", ", "$X$", ", ", "$Y$", " are in ", "$\\mathbb{R}^n$", ". Use Cauchy–Schwarz,")
    l2 = X(r"|A\cdot B| \le \|A\|\,\|B\|,", size=M, color=INK)
    l3 = L("to prove:")
    a = L("(a)  ", "$f(X) = C\\cdot X$", " is uniformly continuous on ", "$\\mathbb{R}^n$", ";")
    b = L("(b)  ", "$g(X, Y) = X\\cdot Y$", " is continuous on ", "$\\mathbb{R}^{2n}$", ".")
    body = stack(l1, l2, l3, a, b, buff=0.24)
    l2.shift(0.3 * RIGHT)
    return qcard(body)


def s9():
    return strip(L("Cauchy–Schwarz ", "$|A\\cdot B| \\le \\|A\\|\\,\\|B\\|$", ":   (a) ", "$C\\cdot X$",
                   " uniformly continuous   (b) ", "$X\\cdot Y$", " continuous", size=22, tex=30))


# ---------------------------------------------------------------- Problem 10
def identity(size=M):
    m = X(r"\frac{1}{\|X\|} - \frac{1}{\|Y\|} = ", r"\frac{\|Y\| - \|X\|}{", r"\|X\|\,\|Y\|", r"}", size=size, color=INK)
    return m


def q10():
    l1 = L("$f(X) = 1/\\|X\\|$", " on the set where ", "$\\|X\\| \\ge 2$", ".")
    l2 = L("Use")
    idn = identity()
    l3 = L("to show ", "$f$", " is uniformly continuous there.")
    body = stack(l1, l2, idn, l3, buff=0.26)
    idn.shift(0.3 * RIGHT)
    cd = qcard(body)
    cd.parts = dict(idn=idn)
    return cd


def s10():
    return strip(L("$f(X) = 1/\\|X\\|$", " on ", "$\\|X\\| \\ge 2$", ":  uniformly continuous?   Use  ",
                   "$\\frac{1}{\\|X\\|} - \\frac{1}{\\|Y\\|} = \\frac{\\|Y\\| - \\|X\\|}{\\|X\\|\\,\\|Y\\|}$",
                   size=22, tex=28))
