#!/usr/bin/env python3
"""Build script.md, lines.json and per-checkpoint .srt files from story_data.py."""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import story_data as D

def dur(text):
    return round(len(text.split()) / D.WPS + D.GAP, 1)

def srt_time(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"

out = {"title": D.TITLE, "type": "SIMULATION", "words_per_second": D.WPS, "gap_s": D.GAP,
       "portal_s": D.PORTAL, "checkpoints": []}
md = [f"# {D.TITLE}", "", "Voiceover script, on-screen captions and visual beats for the linear 3D story.",
      "Generated from `story_data.py` by `build_script.py`; edit the data file, then rebuild.", "",
      f"Timing assumes {D.WPS} words/s narration + {D.GAP}s pause per line; each checkpoint ends with a {D.PORTAL}s door/portal fly-through.",
      "Viewer controls: Back / Replay / Next only. No checkpoint menu (linear story).", ""]
os.makedirs(os.path.join(HERE, "srt"), exist_ok=True)
total = 0.0
for cp in D.CHECKPOINTS:
    t = 0.0; lines = []; srt = []
    for i, (nar, cap, beat) in enumerate(cp["lines"], 1):
        d = dur(nar); lid = f"{cp['id']}-l{i:02}"
        lines.append({"id": lid, "start": round(t, 1), "end": round(t + d, 1), "duration": d,
                      "narration": nar, "caption": cap, "beat": beat})
        srt += [str(i), f"{srt_time(t)} --> {srt_time(t + d - D.GAP)}", nar, ""]
        t += d
    length = round(t + D.PORTAL, 1); total += length
    out["checkpoints"].append({"id": cp["id"], "number": cp["n"], "title": cp["title"],
        "header": f"CHECKPOINT {cp['n']} · {cp['title'].upper()}", "source": cp["source"],
        "duration_s": length, "lines": lines})
    with open(os.path.join(HERE, "srt", f"{cp['id']}.srt"), "w") as f: f.write("\n".join(srt))
    md += [f"## CHECKPOINT {cp['n']} · {cp['title']}", "", f"*Visual source:* {cp['source']}  ",
           f"*Length:* ≈{length:.0f} s", "", "| ID | Time | Narration (voiceover) | On-screen caption | Visual beat |",
           "|---|---|---|---|---|"]
    for l in lines:
        md.append(f"| `{l['id']}` | {l['start']:.1f}–{l['end']:.1f} | {l['narration']} | {l['caption']} | {l['beat']} |")
    md.append("")
out["total_duration_s"] = round(total, 1)
md.insert(7, f"**Total runtime ≈ {total/60:.1f} min** across {len(D.CHECKPOINTS)} checkpoints.\n")
with open(os.path.join(HERE, "lines.json"), "w") as f: json.dump(out, f, ensure_ascii=False, indent=2)
with open(os.path.join(HERE, "script.md"), "w") as f: f.write("\n".join(md))
# plain read-aloud text for TTS / voice artist
with open(os.path.join(HERE, "voiceover.txt"), "w") as f:
    for cp in out["checkpoints"]:
        f.write(f"[{cp['header']}]\n")
        for l in cp["lines"]: f.write(f"{l['id']}: {l['narration']}\n")
        f.write("\n")
for cp in out["checkpoints"]: print(cp["id"], cp["duration_s"], "s", len(cp["lines"]), "lines")
print("total", round(total / 60, 2), "min")
