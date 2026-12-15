# Story player: Before the Bit

Open `player/index.html` over http (for example `python3 -m http.server` from the repo root, then http://localhost:8000/). The root `index.html` redirects here.

The story runs in one fixed line: 00 Intro → 01 BB84 with Eve → 02 B92 → 03 E91 → 04 Earth–Moon entanglement → 05 Applications → 06 Trusted nodes → 07 QRNG.
Between checkpoints the camera flies into a rune-carved stone gate with a swirling portal, through a ring tunnel, and a new portal opens onto the next scene (style taken from the reference video MIAU.mp4).

Controls: **Forward**, **Back**, **Replay** only (keys → ← R). There is no way to pick a checkpoint. **CC** toggles captions, **Voice** reads the narration with browser text-to-speech, **Auto** goes on by itself 3 s after a scene says it is done.

## Adding a scene
1. Put it at `scenes/<nn>-<name>/index.html` (for example `scenes/05-applications/index.html`).
2. Support `?autoplay=1`, and post `{type:'qkd-scene-complete', scene:'<nn>'}` to `window.parent` when it ends. Optional: listen for `{type:'qkd-replay'}`, and post `{type:'qkd-caption', text}` to drive captions yourself.
3. Voice script (optional): `scripts/<nn>-<anything>.json|vtt|md|txt`. In `.md`/`.txt`, lines starting `VO:` or `Narrator:` are used if present, otherwise every prose line. Without a script the narration in `player/story.js` is used.
4. Run `node tools/build-manifest.mjs` and commit `player/manifest.json`. Until a checkpoint has a scene, the player uses the older part folders (02 ← part3, 03 ← part2, 04 ← part1) or a placeholder.

## QA
`python3 -m http.server 8765 &` then `node tools/qa/player-e2e.mjs`. `?fast=1` shortens transitions, `?hold=1` turns Auto off, `?autostart=1` skips the splash.
