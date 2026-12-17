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
SECTIONS = [("Intro", 1), ("Toolkit · Linear functions and matrices", 1), ("Problem 1 of 12", 3),
            ("Problem 2 of 12", 2), ("Problem 3 of 12", 2), ("Toolkit · Level sets", 1), ("Problem 4 of 12", 2),
            ("Problem 5 of 12", 2), ("Problem 6 of 12", 3), ("Problem 7 of 12", 2), ("Problem 8 of 12", 2),
            ("Toolkit · Maps and approximations", 1), ("Problem 9 of 12", 2), ("Problem 10 of 12", 3),
            ("Problem 11 of 12", 2), ("Problem 12 of 12", 4), ("Outro", 1)]
TAIL, GAP = 0.3, 0.3
TITLES = ["How this works", "Toolkit: linear functions and matrices", "Q: seven functions as matrices",
          "W: (a)–(d), read off the coefficients", "W: (e)–(g), one row per output", "Q: a plane as a level set",
          "W: bring z across", "Q: the output is a combination of columns", "W: linearity picks out the columns",
          "Toolkit: level sets", "Q: a function that switches off", "W: zero, a sphere, or nothing",
          "Q: three rings of level sets", "W: circles, and one empty set", "Q: spheres and planes",
          "W: (a)–(c), nested spheres", "W: (d), parallel planes", "Q: two vector fields, measured",
          "W: one length is constant, the other falls off", "Q: lines through a missing point",
          "W: divide by y², get lines", "Toolkit: maps and approximations", "Q: running out along radii",
          "W: the polar map, and a slice of the disk", "Q: turn the sphere, move the plane", "W: L turns the sphere",
          "W: follow the sign of x", "Q: the error is the square of the step", "W: expand the square",
          "Q: where the gravity approximations come from", "W: (a), Taylor in one variable",
          "W: (b), put in the vectors", "W: (c), sort the terms", "Twelve answers"]
assert len(TITLES) == 34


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
    out = [f'<!doctype html><meta charset="utf-8"><title>Pause and Map: Level Sets and Linear Maps: Manim storyboard</title>\n<style>{css}</style>',
           "<h1>Pause and Map: Level Sets and Linear Maps</h1>", '<div class="meta">Twelve worked problems on functions of several variables, part 1 of 3</div>',
           f'<div class="meta">Manim CE storyboard · 34 scenes in 17 sections · {mmss(total)} as voiced '
           f'({sum(TIMING[f]["duration"] for f in TIMING):.1f} s of speech, plus a 0.3 s tail and ~0.3 s gap per scene) · '
           'stills are frames of the 960×540 preview renders with the recorded audio, one at each narration cue + 0.5 s '
           '(and mid-pause for the twelve pause beats); the large one is the scene\'s end state</div>']
    t0 = 0.0
    n = 0
    for si, (sec, cnt) in enumerate(SECTIONS):
        out.append(f'<h2>{si:02d} · {html.escape(sec)} <span class="meta" style="font-size:16px">from {mmss(t0)}</span></h2>')
        for _ in range(cnt):
            n += 1
            fid = f"F{n:02d}"
            raw = (narr / f"{fid}.txt").read_text().strip().splitlines()
            if raw and raw[0].startswith("#"):
                raw = raw[1:]
            title = TITLES[n - 1]
            body = " ".join(l for l in raw if l.strip())
            body = html.escape(re.sub(r"\[[a-z ]+\]\s*", "", body))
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
