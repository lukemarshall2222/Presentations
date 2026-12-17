"""Join the 30 full-quality scene MP4s into out/arrows-and-angles.mp4.

Each clip already ends 0.3 s after its voiceover (the kit's tail). Between scenes we add a further 0.3 s hold of
the scene's last frame with silence, so scene-to-scene gaps are ~0.6 s, as on the storyboard page.
Each scene's audio is padded to its own video length, so sound and picture stay in step across the joins.
"""
import os
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
FF = "/Users/mars2292/repos/presentations/products/sketches-are-cheap/video/node_modules/@remotion/compositor-darwin-arm64"
ENV = dict(os.environ, DYLD_LIBRARY_PATH=FF)
HOLD = 0.3
fids = [f"F{i:02d}" for i in range(1, 31)]
clips = [HERE / "media" / "videos" / f.lower() / "1080p30" / f"{f}.mp4" for f in fids]
holds = HERE / "media" / "holds"
holds.mkdir(parents=True, exist_ok=True)


def vdur(p):
    return float(subprocess.run([f"{FF}/ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=duration",
                                 "-of", "csv=p=0", str(p)], env=ENV, capture_output=True, text=True).stdout)


args, parts, seq, n = [], [], [], 0
for k, c in enumerate(clips):
    d = vdur(c)
    args += ["-i", str(c)]
    parts.append(f"[{n}:a]aresample=48000,apad,atrim=0:{d:.6f},asetpts=PTS-STARTPTS[a{n}];")
    seq.append(f"[{n}:v][a{n}]")
    n += 1
    if k < len(clips) - 1:
        last = holds / f"{fids[k]}.png"
        subprocess.run([f"{FF}/ffmpeg", "-y", "-v", "error", "-sseof", "-0.1", "-i", str(c), "-frames:v", "1", str(last)],
                       env=ENV, check=True)
        args += ["-loop", "1", "-framerate", "30", "-t", f"{HOLD}", "-i", str(last)]
        parts.append(f"[{n}:v]format=yuv420p[h{n}];anullsrc=r=48000:cl=stereo,atrim=0:{HOLD}[s{n}];")
        seq.append(f"[h{n}][s{n}]")
        n += 1
fc = "".join(parts) + "".join(seq) + f"concat=n={len(seq)}:v=1:a=1[v][a]"
(HERE / "out").mkdir(exist_ok=True)
subprocess.run([f"{FF}/ffmpeg", "-y", "-v", "error", *args, "-filter_complex", fc, "-map", "[v]", "-map", "[a]",
                "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-pix_fmt", "yuv420p", "-r", "30",
                "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(HERE / "out" / "arrows-and-angles.mp4")],
               env=ENV, check=True)
print("wrote out/arrows-and-angles.mp4")
