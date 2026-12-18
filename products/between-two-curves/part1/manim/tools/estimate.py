"""Estimated timing.json from narration/FNN.txt, for building and storyboarding before any audio exists.

  python tools/estimate.py

Writes timing.json in the same shape tools/timing.mjs writes from the recorded audio
({duration, cues, gaps, words: [{w, s}]}), plus "estimated": true, so the kit and the scenes work the same way
before and after the narration is recorded. Once audio/FNN.js exist, run `node tools/timing.mjs` instead.

The rate is the outline's budget, 13.5 characters a second on average: each word takes (letters + 1) / 14.3 s,
plus a pause after punctuation (comma 0.22 s, colon or semicolon 0.3 s, full stop or question mark 0.42 s).
`<gap N>` is N seconds of silence; `{sN}` is a cue at the next word.
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
RATE = 14.3
LEAD = 0.25          # silence before the first word
TAIL = 0.35          # after the last word
PAUSE = {",": 0.22, ";": 0.3, ":": 0.3, ".": 0.42, "?": 0.42, "!": 0.42}


def estimate(text):
    t = LEAD
    words, cues, gaps = [], {}, []
    pending = []
    for tok in re.findall(r"\{s\d+\}|<gap \d+>|\S+", text):
        if tok.startswith("{"):
            pending.append(tok[1:-1])
            continue
        if tok.startswith("<gap"):
            d = float(tok[5:-1])
            gaps.append({"at": round(t, 3), "d": d})
            t += d
            continue
        for c in pending:
            cues[c] = round(t, 3)
        pending = []
        words.append({"w": tok, "s": round(t, 3)})
        t += (len(re.sub(r"[^\w]", "", tok)) + 1) / RATE
        t += PAUSE.get(tok[-1], 0.0)
    for c in pending:        # a cue at the very end
        cues[c] = round(t, 3)
    return {"duration": round(t + TAIL, 3), "cues": cues, "gaps": gaps, "words": words, "estimated": True}


out = {}
for f in sorted((HERE / "narration").glob("F*.txt")):
    lines = f.read_text().strip().splitlines()
    out[f.stem] = estimate(" ".join(l for l in lines if not l.startswith("#")))
(HERE / "timing.json").write_text(json.dumps(out, indent=1))
total = sum(v["duration"] for v in out.values())
print(f"frames {len(out)}  speech+gaps {total:.1f} s  ({int(total // 60)}:{int(total % 60):02d})  estimated")
