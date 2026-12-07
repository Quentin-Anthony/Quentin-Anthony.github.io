"""Draw the Paint-style doodles for the Selected papers list.

Each doodle is a 120x80 SVG on white paper, drawn with slightly wobbly strokes in the
same colors as the gradients animation in the first blog post. A fixed seed per doodle
keeps the output stable between runs.

Run: python3 tools/make_doodles.py   (writes src/assets/doodles/*.svg)
"""
import math, os, random

INK, RED, GREEN, BLUE, GRAY, YELLOW = "#111111", "#e3261b", "#1a9e1a", "#1f5bff", "#9a9a9a", "#f5c400"
FONT = "'Comic Sans MS','Comic Neue','Chalkboard SE','Marker Felt',cursive"
OUT = os.path.join(os.path.dirname(__file__), "..", "src", "assets", "doodles")


class Doodle:
    def __init__(self, seed):
        self.r = random.Random(seed)
        self.parts = []

    def j(self, amp):
        return (self.r.random() - 0.5) * amp

    def _poly(self, pts, color, w, dash=None, fill="none", close=False):
        d = "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in pts) + (" Z" if close else "")
        extra = f' stroke-dasharray="{dash}"' if dash else ""
        self.parts.append(f'<path d="{d}" fill="{fill}" stroke="{color}" stroke-width="{w}" '
                          f'stroke-linecap="round" stroke-linejoin="round"{extra}/>')

    def wob(self, x1, y1, x2, y2, amp=1.3, n=5):
        L = math.hypot(x2 - x1, y2 - y1) or 1
        nx, ny = -(y2 - y1) / L, (x2 - x1) / L
        pts = []
        for i in range(n + 1):
            t, o = i / n, (0 if i in (0, n) else self.j(amp))
            pts.append((x1 + (x2 - x1) * t + nx * o, y1 + (y2 - y1) * t + ny * o))
        return pts

    def line(self, x1, y1, x2, y2, color=INK, w=2, dash=None, amp=1.3):
        self._poly(self.wob(x1, y1, x2, y2, amp), color, w, dash)

    def arrow(self, x1, y1, x2, y2, color=INK, w=2, dash=None, head=6):
        self.line(x1, y1, x2, y2, color, w, dash)
        a = math.atan2(y2 - y1, x2 - x1)
        self._poly([(x2 - head * math.cos(a - 0.5), y2 - head * math.sin(a - 0.5)), (x2, y2),
                    (x2 - head * math.cos(a + 0.5), y2 - head * math.sin(a + 0.5))], color, w)

    def rect(self, x, y, w, h, color=INK, sw=2, fill="none"):
        c = [(x + self.j(1.2), y + self.j(1.2)), (x + w + self.j(1.2), y + self.j(1.2)),
             (x + w + self.j(1.2), y + h + self.j(1.2)), (x + self.j(1.2), y + h + self.j(1.2))]
        if fill != "none":
            self._poly(c, fill, 0.01, fill=fill, close=True)
        for i in range(4):
            (ax, ay), (bx, by) = c[i], c[(i + 1) % 4]
            self.line(ax, ay, bx, by, color, sw, amp=0.9)

    def ellipse(self, cx, cy, rx, ry, color=INK, sw=2, fill="none", n=28, dash=None):
        pts = []
        for i in range(n):
            t, k = 2 * math.pi * i / n, 1 + self.j(0.07)
            pts.append((cx + math.cos(t) * rx * k, cy + math.sin(t) * ry * k))
        self._poly(pts, color, sw, dash, fill, close=True)

    def dot(self, cx, cy, r, color):
        self.ellipse(cx, cy, r, r, color, 1, color, n=12)

    def text(self, x, y, s, size=12, color=INK, anchor="start", bold=False):
        weight = ' font-weight="bold"' if bold else ""
        self.parts.append(f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}"{weight} '
                          f'fill="{color}" text-anchor="{anchor}">{s}</text>')

    def snake(self, x1, x2, y, amp, periods, color, head_fill, eye, w=5, head=1.0):
        pts = [(x1 + (x2 - x1) * i / 40, y + amp * math.sin(2 * math.pi * periods * i / 40) + self.j(0.8))
               for i in range(41)]
        self._poly(pts, color, w)
        hx, hy = x2 + 5 * head, pts[-1][1]
        self.line(hx + 6 * head, hy, hx + 12 * head, hy, RED, 1.5, amp=0)
        self.line(hx + 12 * head, hy, hx + 15 * head, hy - 3 * head, RED, 1.5, amp=0)
        self.line(hx + 12 * head, hy, hx + 15 * head, hy + 3 * head, RED, 1.5, amp=0)
        self.ellipse(hx, hy, 7 * head, 5 * head, color, 1.5, head_fill, n=16)
        self.dot(hx + 2 * head, hy - 1.5 * head, 1.3 * head, eye)
        return pts

    def spline(self, pts, n=8):
        """Catmull-Rom curve through pts, sampled n points per segment."""
        P = [pts[0]] + list(pts) + [pts[-1]]
        out = []
        for i in range(1, len(P) - 2):
            p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
            for k in range(n):
                t = k / n
                out.append(tuple(0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t
                                       + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t ** 3) for j in (0, 1)))
        out.append(pts[-1])
        return out

    def raw(self, svg):
        self.parts.append(svg)

    def svg(self, label):
        body = "\n".join(self.parts)
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" width="120" height="80" '
                f'role="img" aria-label="{label}">\n<rect width="120" height="80" fill="#ffffff"/>\n{body}\n</svg>\n')


def zaya1():
    d = Doodle(1)
    d.dot(13, 40, 4, INK)
    d.arrow(19, 40, 37, 40)
    d.ellipse(46, 40, 8, 8, BLUE, 2)
    d.arrow(55, 36, 83, 16, GRAY, 1.6, "3 3")
    d.arrow(55, 40, 83, 40, RED, 2.2)
    d.arrow(55, 44, 83, 64, GRAY, 1.6, "3 3")
    d.rect(87, 9, 22, 14)
    d.rect(87, 33, 22, 14, GREEN, fill=GREEN)
    d.rect(87, 57, 22, 14)
    return d.svg("A token routed to one of three experts")


def covenant():
    d = Doodle(2)
    d.ellipse(60, 40, 26, 26, BLUE, 2)
    d.ellipse(60, 40, 10, 26, BLUE, 1.4)
    d._poly([(36, 30), (48, 33), (72, 33), (84, 30)], BLUE, 1.4)
    d._poly([(36, 50), (48, 47), (72, 47), (84, 50)], BLUE, 1.4)
    peers = [(20, 14), (98, 12), (104, 60), (16, 64), (62, 6)]
    for a, b in [(0, 4), (4, 1), (1, 2), (2, 3), (3, 0), (0, 2), (4, 3)]:
        d.line(*peers[a], *peers[b], RED, 1.4, "3 3")
    for x, y in peers:
        d.dot(x, y, 4, RED)
    return d.svg("Peers around a globe connected by dashed lines")


def zyfa():
    # The softmax exponential, its FP8 staircase approximation, and the E4M3 bit layout.
    d = Doodle(41)
    ox, oy, w, h, k = 10, 44, 100, 38, 3.0
    d.line(ox, oy, ox + w + 2, oy, INK, 1.6, amp=0.4)
    d.line(ox, oy, ox, oy - h - 2, INK, 1.6, amp=0.4)
    f = lambda t: oy - h * (math.exp(k * t) - 1) / (math.exp(k) - 1)
    stairs, n = [], 8
    for i in range(n):
        t0, t1 = i / n, (i + 1) / n
        y = f(t0)
        stairs += [(ox + w * t0, y), (ox + w * t1, y)]
        if i < n - 1:
            stairs.append((ox + w * t1, f(t1)))
    d._poly([(x + d.j(0.6), y + d.j(0.6)) for x, y in stairs], RED, 2)
    d._poly([(ox + w * t / 40, f(t / 40) + d.j(0.5)) for t in range(41)], BLUE, 2.2)
    d.text(ox + 14, 14, "eˣ", 14, BLUE, "middle", bold=True)
    for i in range(8):
        col = RED if i == 0 else (BLUE if i < 5 else GREEN)
        d.rect(5 + i * 9, 54, 9, 14, INK, 1.4, col)
    d.text(98, 66, "E4M3", 11, INK, "middle", bold=True)
    return d.svg("An exponential curve with a red FP8 staircase approximation, above the 8 bits of an E4M3 number")


def zamba():
    # A chain of Mamba blocks with one shared attention block feeding into it at two depths,
    # which also takes the original embedding x0 as input.
    d = Doodle(42)
    y, bh, bw = 50, 14, 13
    d.rect(3, y, bw, bh, INK, 1.6, "#d9d9d9")
    d.text(3 + bw / 2, y + 10.5, "x₀", 9, INK, "middle", bold=True)
    xs = [22 + 16 * i for i in range(6)]
    prev = 3 + bw
    for x in xs:
        d.line(prev, y + bh / 2, x, y + bh / 2, INK, 1.4, amp=0.3)
        d.rect(x, y, bw, bh, "#0c5f0c", 1.6, "#bfe6bf")
        d.text(x + bw / 2, y + 10.5, "M", 9, "#0c5f0c", "middle", bold=True)
        prev = x + bw
    d.rect(46, 8, 36, 16, BLUE, 2, "#dde8ff")
    d.text(64, 20, "attn", 11, BLUE, "middle", bold=True)
    for i in (1, 4):
        cx = xs[i] + bw / 2
        d.arrow(64 + (cx - 64) * 0.35, 24, cx, y - 2, BLUE, 1.8, "3 2", head=4)
    d._poly([(9.5, y - 1), (9.5 + d.j(0.6), 16), (44, 16 + d.j(0.6))], GRAY, 1.6)
    d._poly([(40, 13), (44, 16), (40, 19)], GRAY, 1.6)
    return d.svg("Six Mamba blocks in a chain, with one shared attention block feeding into two of them and taking the input embedding")


def blackmamba():
    d = Doodle(5)
    d.snake(6, 52, 58, 7, 1.5, INK, INK, "#ffffff")
    d.arrow(72, 50, 90, 18, GRAY, 1.6, "3 3")
    d.arrow(73, 52, 90, 41, RED, 2.2)
    d.arrow(72, 56, 90, 64, GRAY, 1.6, "3 3")
    d.rect(93, 9, 20, 14)
    d.rect(93, 33, 20, 14, GREEN, fill=GREEN)
    d.rect(93, 57, 20, 14)
    return d.svg("A black snake routing to one of three experts")


def codesign():
    d = Doodle(6)
    for x0, ok in [(8, True), (66, False)]:
        for i in range(4):
            d.line(x0 + i * 14, 12, x0 + i * 14, 54, GRAY, 1, amp=0.5)
            d.line(x0, 12 + i * 14, x0 + 42, 12 + i * 14, GRAY, 1, amp=0.5)
        if ok:
            d.rect(x0, 12, 42, 42, BLUE, 2.4)
        else:
            d.rect(x0, 12, 49, 47, RED, 2.4)
    d._poly([(20, 66), (26, 73), (37, 60)], GREEN, 3)
    d._poly([(80, 61), (92, 73)], RED, 3)
    d._poly([(92, 61), (80, 73)], RED, 3)
    return d.svg("A matrix that fits the GPU tile grid with a check, and one that spills over with an X")


def tree_attention():
    d = Doodle(7)
    leaves = [(8, 60), (36, 60), (64, 60), (92, 60)]
    mids, root = [(32, 38), (88, 38)], (60, 15)
    for i, (x, y) in enumerate(leaves):
        d.line(x + 10, y, *mids[i // 2], INK, 1.6)
    for m in mids:
        d.line(*m, *root, INK, 1.6)
    for x, y in leaves:
        d.rect(x, y, 20, 13, INK, 1.8)
        for k in range(3):
            d.line(x + 5 + k * 5, y + 13, x + 5 + k * 5, y + 16, INK, 1, amp=0)
    for m in mids:
        d.ellipse(*m, 6, 6, RED, 1.6, RED, n=16)
    d.ellipse(*root, 7, 7, RED, 1.6, RED, n=16)
    return d.svg("Four GPUs reduced pairwise up a tree to one result")


def neox_pythia():
    # GPT-NeoX's 3D parallelism: data-parallel replicas of a tensor x pipeline grid of GPUs.
    d = Doodle(43)
    cols, rows, c = 4, 2, 12
    fx, fy = 24, 40
    shifts = [(16, -12), (8, -6), (0, 0)]
    for k, (sx, sy) in enumerate(shifts):
        x0, y0 = fx + sx, fy + sy
        front = k == len(shifts) - 1
        for r in range(rows):
            for q in range(cols):
                d.rect(x0 + q * c, y0 + r * c, c, c, BLUE if front else GRAY, 1.6 if front else 1.2,
                       "#dde8ff" if front else "#ffffff")
    for (cx, cy) in [(fx, fy), (fx + cols * c, fy), (fx + cols * c, fy + rows * c)]:
        d.line(cx, cy, cx + 16, cy - 12, GRAY, 1.1, amp=0.3)
    d.arrow(fx, 74, fx + cols * c, 74, INK, 1.6, head=4)
    d.text(fx + cols * c + 10, 77, "PP", 10, INK, "middle", bold=True)
    d.arrow(fx - 7, fy + rows * c, fx - 7, fy, INK, 1.6, head=4)
    d.text(fx - 7, fy - 5, "TP", 10, INK, "middle", bold=True)
    d.arrow(fx + cols * c + 6, fy + rows * c - 2, fx + cols * c + 22, fy + rows * c - 14, RED, 1.6, head=4)
    d.text(fx + cols * c + 32, fy + rows * c - 14, "DP", 10, RED, "middle", bold=True)
    return d.svg("A tensor by pipeline grid of GPUs, repeated three times as data-parallel replicas")


def rwkv():
    d = Doodle(9)
    d.rect(10, 40, 24, 20, INK, 2)
    d.text(22, 54, "h", 12, INK, "middle")
    loop = [(22 + 10 * math.cos(math.radians(t)), 31 + 10 * math.sin(math.radians(t))) for t in range(40, -221, -20)]
    d._poly(loop, RED, 2)
    (ax, ay), (bx, by) = loop[-2], loop[-1]
    a = math.atan2(by - ay, bx - ax)
    d._poly([(bx - 5 * math.cos(a - 0.6), by - 5 * math.sin(a - 0.6)), (bx, by),
             (bx - 5 * math.cos(a + 0.6), by - 5 * math.sin(a + 0.6))], RED, 2)
    d.text(45, 54, "=", 16, INK, "middle")
    for i in range(4):
        x = 56 + i * 16
        d.rect(x, 44, 10, 12, INK, 1.6)
        d.arrow(x + 5, 14, x + 5, 41, RED, 1.8, head=4)
        if i < 3:
            d.line(x + 10, 50, x + 16, 50, INK, 1.6, amp=0)
    return d.svg("A recurrent cell with a loop, equal to an unrolled chain that takes all inputs at once")


def mcr_dl():
    d = Doodle(10)
    nodes = [(10, 10), (90, 10), (10, 58), (90, 58)]
    c = {i: (x + 10, y + 6) for i, (x, y) in enumerate(nodes)}
    d.line(*c[0], *c[1], RED, 2.2)
    d.line(*c[2], *c[3], BLUE, 2.2, "4 3")
    d.line(*c[0], *c[2], GREEN, 2.2, "1 4")
    d.line(*c[1], *c[3], RED, 2.2)
    d.line(*c[0], *c[3], BLUE, 1.8, "4 3")
    d.line(*c[1], *c[2], GREEN, 1.8, "1 4")
    for x, y in nodes:
        d.rect(x, y, 20, 13, INK, 1.8, "#ffffff")
    return d.svg("Four GPUs linked by three different styles of line")



DOODLES = {"zaya1": zaya1, "covenant-72b": covenant, "zyfa": zyfa, "zamba": zamba,
           "blackmamba": blackmamba, "codesign": codesign, "tree-attention": tree_attention,
           "neox-pythia": neox_pythia, "rwkv": rwkv, "mcr-dl": mcr_dl}

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for name, fn in DOODLES.items():
        with open(os.path.join(OUT, name + ".svg"), "w") as f:
            f.write(fn())
    print("wrote", len(DOODLES), "doodles to", os.path.normpath(OUT))
