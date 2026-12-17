"""Sidecars for the rendered video (run after tools/concat.py):
  out/chapters.txt, out/pause-and-map-part2.srt, out/thumbnail.png, and the local player deck in ../remake/deck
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
SLUG = "pause-and-map-part2"
SECTIONS = [("Intro", 1), ("Toolkit: continuity", 1), ("Problem 1: Fill in the tolerances", 3),
            ("Problem 2: Sums and products by composition", 3), ("Problem 3: Built from continuous pieces", 2),
            ("Toolkit: sets and extremes", 1), ("Problem 4: An open cylinder", 2), ("Problem 5: Inside the triangle, barely", 2),
            ("Problem 6: The highest point of a tilted disk", 2), ("Problem 7: True or false on the disk", 2),
            ("Toolkit: uniform continuity", 1), ("Problem 8: One δ for every point", 2), ("Problem 9: Dot products are continuous", 3),
            ("Problem 10: 1/‖X‖ away from the origin", 2), ("Outro", 1)]
FIDS = [f"F{i:02d}" for i in range(1, 29)]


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
assert k == 28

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
player = re.sub(r"<title>.*?</title>", "<title>Pause and Map: Tolerance and Precision</title>", player, count=1, flags=re.S)
(deck / "index.html").write_text(player)
from PIL import Image
Image.open(thumb).convert("RGB").resize((640, 360)).save(deck / "thumb.jpg", quality=88)
v = deck / "video.mp4"
if v.exists():
    v.unlink()
os.link(mp4, v)
print(f"total {mmss(total)} ({total:.2f}s), {len(chapters)} chapters, {n} caption cues")
