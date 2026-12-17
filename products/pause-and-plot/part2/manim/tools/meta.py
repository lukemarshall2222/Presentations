"""Sidecars for the rendered video (run after tools/concat.py):
  out/chapters.txt, out/pause-and-plot-part2.srt, out/thumbnail.png, and the local player deck in ../remake/deck
  (chapters.js, video.json, captions.vtt, index.html, thumb.jpg, video.mp4 hard link)."""
import json
import os
import re
import shutil
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
P = HERE.parent
FF = "/Users/mars2292/repos/presentations/products/sketches-are-cheap/video/node_modules/@remotion/compositor-darwin-arm64"
ENV = dict(os.environ, DYLD_LIBRARY_PATH=FF)
TIMING = json.loads((HERE / "timing.json").read_text())
SLUG = "pause-and-plot-part2"
SECTIONS = [("Intro", 1), ("Toolkit: Functions of two vectors", 1), ("Problem 1: Linear in one slot", 2),
            ("Problem 2: Sort four variables into two vectors", 2), ("Toolkit: Vectors in ℝⁿ", 1),
            ("Problem 3: The rules, n times over", 2), ("Problem 4: A staircase reaches everything", 2),
            ("Problem 5: A staircase in ℝ⁴", 2), ("Problem 6: Five equations, two unknowns", 2),
            ("Problem 7: Linear functions on ℝⁿ", 2), ("Problem 8: Spot the dependence", 2),
            ("Problem 9: Bilinear? Symmetric?", 2), ("Problem 10: Which are symmetric?", 2),
            ("Toolkit: Length and angle in ℝⁿ", 1), ("Problem 11: The dot product in ℝⁿ", 2),
            ("Problem 12: Perpendicular to three vectors", 2), ("Problem 13: Orthogonal or not", 2),
            ("Problem 14: One identity, n times", 2), ("Problem 15: The far corner of a cube", 2),
            ("Problem 16: Two perpendicular directions", 2), ("Problem 17: An icosahedron in a cube", 3),
            ("Problem 18: The reverse triangle inequality", 2), ("Outro", 1)]
FIDS = [f"F{i:02d}" for i in range(1, 43)]


def dur(path):
    out = subprocess.run([f"{FF}/ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=duration", "-of", "csv=p=0", str(path)],
                         env=ENV, capture_output=True, text=True).stdout
    return float(out.strip())


def ts(t, sep=","):
    ms = round(t * 1000)
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d}{sep}{ms % 1000:03d}"


def mmss(t):
    s = int(t)
    return f"{s // 60}:{s % 60:02d}"


HOLD = 0.3  # the still hold tools/concat.py puts between scenes
offs, t = {}, 0.0
for fid in FIDS:
    offs[fid] = t
    t += dur(HERE / "media" / "videos" / fid.lower() / "1080p30" / f"{fid}.mp4") + HOLD
total_parts = t - HOLD
mp4 = HERE / "out" / f"{SLUG}.mp4"
total = dur(mp4)
assert abs(total - total_parts) < 0.5, (total, total_parts)

chapters, k = [], 0
for name, n in SECTIONS:
    chapters.append((name, 0.0 if k == 0 else round(offs[FIDS[k]], 2)))
    k += n
assert k == 42

srt, n = [], 0
for fid in FIDS:
    words = TIMING[fid]["words"]
    end_of = lambda i: words[i + 1]["s"] if i + 1 < len(words) else TIMING[fid]["duration"]
    cur = []

    def flush():
        global n
        if not cur:
            return
        a = offs[fid] + words[cur[0]]["s"]
        b = offs[fid] + min(end_of(cur[-1]), words[cur[-1]]["s"] + 1.2) + 0.15
        n += 1
        srt.append(f"{n}\n{ts(a)} --> {ts(b)}\n{' '.join(words[i]['w'] for i in cur)}\n")
        cur.clear()

    for i, w in enumerate(words):
        cur.append(i)
        if re.search(r"[.?!]$", w["w"]) or len(cur) >= 12 or (len(cur) >= 7 and re.search(r"[,;:]$", w["w"])):
            flush()
    flush()
srt_text = "\n".join(srt)

out = HERE / "out"
(out / "chapters.txt").write_text("".join(f"{mmss(c[1])} {c[0]}\n" for c in chapters))
(out / f"{SLUG}.srt").write_text(srt_text)
thumb = HERE / "media" / "thumb" / "images" / "thumb" / "Thumb_ManimCE_v0.22.1.png"
shutil.copyfile(thumb, out / "thumbnail.png")

deck = P / "remake" / "deck"
deck.mkdir(parents=True, exist_ok=True)
(deck / "chapters.js").write_text("const CHAPTERS = " + json.dumps([{"name": c[0], "t": c[1]} for c in chapters], separators=(",", ":")) + ";\n")
(deck / "video.json").write_text(json.dumps({"seconds": round(total, 2)}, separators=(",", ":")) + "\n")
(deck / "captions.vtt").write_text("WEBVTT\n\n" + re.sub(r"(\d\d:\d\d:\d\d),(\d\d\d)", r"\1.\2", srt_text))
player = (P.parents[1] / "verified-rust" / "part1" / "remake" / "deck" / "index.html").read_text()
player = re.sub(r"<title>.*?</title>", "<title>Pause and Plot: Any Number of Dimensions</title>", player, count=1, flags=re.S)
(deck / "index.html").write_text(player)
from PIL import Image
Image.open(thumb).convert("RGB").resize((640, 360)).save(deck / "thumb.jpg", quality=88)
v = deck / "video.mp4"
if v.exists():
    v.unlink()
os.link(mp4, v)
print(f"total {mmss(total)} ({total:.2f}s), {len(chapters)} chapters, {n} caption cues")
