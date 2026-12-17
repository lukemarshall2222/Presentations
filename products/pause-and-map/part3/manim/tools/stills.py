"""Stills and storyboard page for the Manim preview renders.

  python tools/stills.py extract F01 [F02 ...]   stills at each cue + 0.5 s (and mid-gap), plus the last frame
  python tools/stills.py sheet OUT.jpg F01 ...   a tiled contact sheet of those stills (Pillow)
  python tools/stills.py page                     storyboard/manim/index.html
"""
import html
import json
import os
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
P = HERE.parent
OUT = P / "storyboard" / "manim"
STILLS = OUT / "stills"
FF = "/Users/mars2292/repos/presentations/products/sketches-are-cheap/video/node_modules/@remotion/compositor-darwin-arm64"
ENV = dict(os.environ, DYLD_LIBRARY_PATH=FF)
TIMING = json.loads((HERE / "timing.json").read_text())
SECTIONS = [("Intro", 1), ("Toolkit · polar coordinates", 1), ("Problem 1 of 7 · The upper half-plane, unrolled", 2),
            ("Problem 2 of 7 · A disk and a quadrant in polar", 2), ("Problem 3 of 7 · An ellipse in disguise", 3),
            ("Toolkit · cylindrical and spherical", 1), ("Problem 4 of 7 · Match the formulas to the shapes", 2),
            ("Problem 5 of 7 · The dot product on a sphere", 2), ("Problem 6 of 7 · Shapes of orbitals", 3),
            ("Toolkit · complex numbers as points", 1), ("Problem 7 of 7 · Every polynomial has a root", 5), ("Outro", 1)]
TAIL, GAP = 0.3, 0.3
TITLES = {"F01": "How this works", "F02": "Toolkit: polar coordinates", "F03": "Q: the upper half-plane, unrolled",
          "F04": "W: a strip of height π", "F05": "Q: a disk and a quadrant", "F06": "W: two rectangles",
          "F07": "Q: an ellipse in disguise", "F08": "W1: (a) into x and y", "F09": "W2: (b) complete the square",
          "F10": "Toolkit: cylindrical and spherical", "F11": "Q: match the formulas to the shapes",
          "F12": "W: four matches", "F13": "Q: the dot product on a sphere", "F14": "W: two identities",
          "F15": "Q: shapes of orbitals", "F16": "W1: (a)–(c) the size", "F17": "W2: (d)–(e) the shape",
          "F18": "Toolkit: complex numbers as points", "F19": "Q: every polynomial has a root",
          "F20": "W1: (a)–(c) the tools", "F21": "W2: (d) growth far out", "F22": "W3: (e) a lowest point",
          "F23": "W4: (f)–(g) push down", "F24": "Seven answers"}


def clip(fid, q="540p15"):
    return HERE / "media" / "videos" / fid.lower() / q / f"{fid}.mp4"


def probe_dur(path):
    out = subprocess.run([f"{FF}/ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=duration",
                          "-of", "csv=p=0", str(path)], env=ENV, capture_output=True, text=True).stdout
    return float(out.strip())


def still_times(fid):
    t = TIMING[fid]
    ts = [(v + 0.5, k) for k, v in sorted(t["cues"].items(), key=lambda kv: kv[1])]
    for g in t["gaps"]:
        ts.append((g["at"] + g["d"] / 2, "gap"))
    return sorted(ts)


def grab(src, t, dst):
    subprocess.run([f"{FF}/ffmpeg", "-y", "-v", "error", "-ss", f"{t:.3f}", "-i", str(src), "-frames:v", "1",
                    "-q:v", "3", str(dst)], env=ENV, check=True)


def extract(fids):
    STILLS.mkdir(parents=True, exist_ok=True)
    for fid in fids:
        src = clip(fid)
        for old in STILLS.glob(f"{fid}-*.jpg"):
            old.unlink()
        ts = still_times(fid)
        for k, (t, _) in enumerate(ts):
            grab(src, t, STILLS / f"{fid}-{k}.jpg")
        d = probe_dur(src)
        grab(src, max(0, d - 0.12), STILLS / f"{fid}-{len(ts)}.jpg")
        print(fid, len(ts) + 1, "stills")


def sheet(out, fids, cols=3, w=640):
    from PIL import Image, ImageDraw
    files = []
    for fid in fids:
        files += sorted(STILLS.glob(f"{fid}-*.jpg"), key=lambda p: int(p.stem.split("-")[1]))
    h = w * 9 // 16
    rows = (len(files) + cols - 1) // cols
    img = Image.new("RGB", (cols * w + (cols + 1) * 6, rows * (h + 22) + 6), "#000000")
    d = ImageDraw.Draw(img)
    for i, f in enumerate(files):
        im = Image.open(f).resize((w, h))
        x, y = 6 + (i % cols) * (w + 6), 6 + (i // cols) * (h + 22)
        img.paste(im, (x, y + 18))
        d.text((x, y + 2), f.stem, fill="#ffbf5e")
    img.save(out, quality=88)
    print(out, len(files))


def mmss(s):
    s = int(round(s))
    return f"{s // 60}:{s % 60:02d}"


def page():
    narr = HERE / "narration"
    total = sum(TIMING[f]["duration"] for f in TIMING) + len(TIMING) * (TAIL + GAP)
    css = """body{background:#16181d;color:#ebe7e0;font:16px/1.5 system-ui,sans-serif;margin:0;padding:32px 40px;max-width:1500px}
h1{font-size:34px;margin:0 0 4px}h2{margin:44px 0 6px;font-size:24px;color:#6aa9ff;border-top:1px solid #343a46;padding-top:22px}
.meta{color:#9aa3b5}.sc{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:22px;margin:20px 0 34px;align-items:start}
.stills{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.stills img{width:100%;border-radius:6px;display:block}
.stills img:last-child{grid-column:1/-1}.vo{background:#1f232b;border:1px solid #343a46;border-radius:10px;padding:14px 18px}
.id{font:700 15px ui-monospace,monospace;color:#ffbf5e}.cue{color:#5fd3e0;font:600 13px ui-monospace,monospace}.gap{color:#ff9d4d;font-weight:700}
.vo a{color:#6aa9ff}.title{font-weight:600}
@media(max-width:900px){.sc{grid-template-columns:1fr}}"""
    out = [f'<!doctype html><meta charset="utf-8"><title>Pause and Map: Round Coordinates: Manim storyboard</title>\n<style>{css}</style>',
           "<h1>Pause and Map: Round Coordinates</h1>",
           f'<div class="meta">Manim CE storyboard · 24 scenes in 12 sections · 7 pause beats · {mmss(total)} as voiced '
           f'({sum(TIMING[f]["duration"] for f in TIMING):.1f} s of speech, plus a 0.3 s tail and ~0.3 s gap per scene) · '
           'stills are frames of the 960×540 preview renders with the recorded audio, one at each narration cue + 0.5 s '
           '(and mid-pause for the seven pause beats); the large one is the scene\'s end state</div>']
    t0 = 0.0
    n = 0
    for si, (sec, cnt) in enumerate(SECTIONS):
        out.append(f'<h2>{si:02d} · {html.escape(sec)} <span class="meta" style="font-size:16px">from {mmss(t0)}</span></h2>')
        for _ in range(cnt):
            n += 1
            fid = f"F{n:02d}"
            raw = (narr / f"{fid}.txt").read_text().strip().splitlines()
            title = TITLES[fid]
            body = " ".join(l for l in raw if l.strip())
            body = html.escape(re.sub(r"\[[a-z ,]+\]\s*", "", body))
            body = re.sub(r"\{(s\d+)\}", r'<span class="cue">▸\1</span>', body)
            body = re.sub(r"&lt;gap (\d+)&gt;", r'<span class="gap">[pause \1 s, countdown ring]</span>', body)
            imgs = sorted(STILLS.glob(f"{fid}-*.jpg"), key=lambda p: int(p.stem.split("-")[1]))
            im = "".join(f'<img loading="lazy" src="stills/{p.name}">' for p in imgs)
            c = clip(fid)
            link = ""
            if c.exists() and c.stat().st_size < 12e6:
                link = f' · <a href="{os.path.relpath(c, OUT)}">preview clip</a> ({c.stat().st_size / 1e6:.1f} MB)'
            d = TIMING[fid]["duration"]
            out.append(f'<div class="sc"><div class="stills">{im}</div>\n<div class="vo"><div><span class="id">{fid}</span> '
                       f'<span class="title">{html.escape(title)}</span><br><span class="meta">at {mmss(t0)} · {d:.1f} s{link}</span></div>'
                       f'<p>{body}</p></div></div>')
            t0 += d + TAIL + GAP
    (OUT / "index.html").write_text("\n".join(out) + "\n")
    print(OUT / "index.html", mmss(total))


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "extract":
        extract(sys.argv[2:])
    elif cmd == "sheet":
        sheet(sys.argv[2], sys.argv[3:])
    elif cmd == "page":
        page()
