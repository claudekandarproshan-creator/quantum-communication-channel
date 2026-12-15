# Story script and voiceover

Linear story, 8 checkpoints joined by door/portal fly-throughs: CP00 Intro → CP01 BB84 + Eve → CP02 B92 → CP03 E91 → CP04 Entanglement Earth↔Moon → CP05 Applications → CP06 Trusted nodes → CP07 QRNG. All visuals are labelled **SIMULATION**.

| File | Use |
|---|---|
| `script.md` | Full script: per line ID, timing, narration, caption, visual beat |
| `lines.json` | Same, machine-readable. Line IDs like `cp01-l03`; `start`/`end` are seconds from the checkpoint's start; each checkpoint has `duration_s` (includes a 3 s portal at the end) |
| `voiceover.txt` | Narration only, for a voice artist or TTS |
| `srt/cpXX.srt` | Subtitles per checkpoint |
| `ACCURACY_REVIEW.md` | Physics/accuracy review and corrections to the brief |
| `check_claims.py` | Re-checks every number in the narration |

Edit `story_data.py`, then `python3 scripts/build_script.py` to rebuild everything. Timings are estimates at 2.5 words/s; once real audio exists, replace `start`/`end` with measured values.
