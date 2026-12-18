"""Set up a Manim video project from its outline.

  tools/manim/.venv/bin/python tools/manim/scaffold.py products/<video>[/partN] [--force]

Reads <dir>/OUTLINE.md (title line "# Title", sections "## Sk. Name (~m min)", slides "**Sk.j: Title**" each with
"*Voiceover (FNN):*" and a "> ..." quote) and writes <dir>/manim/:
  video.json             title, slug and sections (read by the kit and every tool)
  narration/FNN.txt      "# FNN · slide title" then the voiceover, with {sN} cues and <gap N> pauses
  kit.py, tools/         from tools/manim/template (kit with no video-specific elements yet)
  fonts/, sfx/           Figtree, JetBrains Mono, Noto Sans; tick and chime
  timing.json            estimated from the narration (tools/estimate.py) until the voiceover is recorded
  .env                   a link to the shared ElevenLabs key, as other projects do
Existing kit.py, scenes/ and narration are kept unless --force.
"""
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
TEMPLATE = Path(__file__).resolve().parent / "template"
ASSETS = REPO / "products" / "the-slower-computer-wins" / "manim"   # fonts and sfx come from here


def parse(outline):
    text = outline.read_text()
    title = re.sub(r"\*\(.*?\)\*", "", text.splitlines()[0].lstrip("# ")).strip()
    sections, slides = [], []
    for block in re.split(r"\n(?=## S\d+\. )", text)[1:]:
        name = re.match(r"## S\d+\. (.+?)(?: \(~| \*\[|\n)", block).group(1).strip()
        found = re.findall(r"\*\*S\d+\.\d+: ([^\n]+?)\*\*.*?\*Voiceover \((F\d+)\):\*[ \t]*\n((?:>[^\n]*\n?)+)", block, re.S)
        if found:
            sections.append([name, len(found)])
            for st, fid, vo in found:
                slides.append((fid, st.strip(), " ".join(l.lstrip("> ").strip() for l in vo.splitlines()).strip()))
    ids = [f for f, _, _ in slides]
    assert ids == [f"F{i:02d}" for i in range(1, len(ids) + 1)], f"slides out of order: {ids}"
    return title, sections, slides


def main():
    d = Path(sys.argv[1]).resolve()
    force = "--force" in sys.argv
    title, sections, slides = parse(d / "OUTLINE.md")
    slug = re.sub(r"[^a-z0-9]+", "-", title.lower().replace("’", "").replace("'", "")).strip("-")
    m = d / "manim"
    m.mkdir(exist_ok=True)
    (m / "video.json").write_text(json.dumps({"title": title, "slug": slug, "sections": sections}, indent=1) + "\n")
    for sub in ("fonts", "sfx"):
        if not (m / sub).exists():
            shutil.copytree(ASSETS / sub, m / sub)
    (m / "tools").mkdir(exist_ok=True)
    for f in (TEMPLATE / "tools").iterdir():
        shutil.copy2(f, m / "tools" / f.name)
    if force or not (m / "kit.py").exists():
        shutil.copy2(TEMPLATE / "kit.py", m / "kit.py")
    for sub in ("scenes", "audio", "narration"):
        (m / sub).mkdir(exist_ok=True)
    for fid, st, vo in slides:
        p = m / "narration" / f"{fid}.txt"
        if force or not p.exists():
            p.write_text(f"# {fid} · {st}\n{vo}\n")
    env = m / ".env"
    if not env.exists() and not env.is_symlink() and (REPO / "products") in m.parents:
        env.symlink_to(Path("../" * len(m.relative_to(REPO / "products").parts)) / "the-easy-part" / "video" / ".env")
    if force or not (m / "timing.json").exists() or json.loads((m / "timing.json").read_text()).get("F01", {}).get("estimated"):
        subprocess.run([sys.executable, str(m / "tools" / "estimate.py")], check=True)
    print(f"{title} ({slug}): {len(slides)} slides in {len(sections)} sections -> {m}")


if __name__ == "__main__":
    main()
