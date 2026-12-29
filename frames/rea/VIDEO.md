---
videomd: 1
name: 4449894-0
description: 'Made with (inferred): code / template render 63%, 3D render 37%'
source:
  file: 4449894_0.mp4
  sha256: c7b9b5b13a88cb0ec78fb7eebe2194fb67c1f40c50be04b5c57acfcea2b0104b
  duration: 23.5
  size: 720x1280
  fps: 12.0
  aspect: '9:16'
shots: 18
lang: en
made_mix:
  code_render: 0.6348
  cg_3d: 0.3652
confidence: 0.605
readers:
- tools
open_questions: 13
generator:
  name: rea-video
  version: 0.1.0
---

# 4449894_0.mp4

**Verdict** (inferred): Mixed production: code / template render 63% + 3D render 37%; overlays: animated sticker / GIF, static graphics, static sticker (composited in code / an editor); audio: voice + music 143.6BPM (to confirm, leaning stock library music) + 4 possible sound effects (unconfirmed signal candidates); packaging: stickers / GIFs ×2, 1 possible sound effects at text / sticker pops (unconfirmed)
**Made with** (inferred, by duration): code / template render 63%, 3D render 37%
**Remake**: 3 3D render shots → 1 generation unit, 1 MiniMax H3 / H3 Max call; code render / screen capture 15 shots → 1 code project (4 parts)

## Next steps

- No VLM ran: if you can see images, review first: `rea-video review <this dir>` → fill `review_answers.json` → `rea-video apply-review <this dir>`
- Remake: Capsule Cinema does the generation, assembly and checks. `rea-video remake <this dir>` hands over to it, does what can be done automatically and keeps the original elsewhere; `remake/status.md` says per shot what is left. Add incoming clips to `remake/mine.json` and run it again
- Code-rendered shots are best rebuilt in code by a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series), optionally on HyperFrames or Remotion, from the rhythm and key frames in `video/rhythm.md`; `rea-video code-remake <this dir>` only makes a quick draft for particles / data-visualisation pictures
- AI shots: prompts are in the generation units of `video/remake.md`; for automatic generation use Capsule Cinema: `scripts/remake_reference.py prepare <this dir>`, then `run <jobs.json> --dry-run` (paid: ask the user first)

## Open questions

- The VLM did not run (No VLM; live action / AI / 3D are told apart from pixel statistics only, so confidence is limited. An agent that can see images: run rea-vi…
- Shot #2 (1.1–2.2s): code / template render at only 56% confidence, runner-up 3D render
- Shot #5 (6.7–7.7s): code / template render at only 58% confidence, runner-up 3D render
- Shot #7 (8.7–10.6s): 3D render at only 51% confidence, runner-up code / template render
- Shot #8 (10.6–12.0s): code / template render at only 56% confidence, runner-up screen recording / screenshot
- Shot #9 (12.0–12.4s): code / template render at only 55% confidence, runner-up 3D render
- Shot #12 (12.7–13.8s): 3D render at only 53% confidence, runner-up code / template render
- Shot #13 (13.8–14.2s): code / template render at only 50% confidence, runner-up 3D render
- 5 more, see the `flag` lines in `video/timeline.md`

## Map

Read this page first; for detail, open only the file you need. Each line is `path | ~tokens | what is in it · when to read it`; paths are relative to this directory.

```videomd-map
video/timeline.md | 1082 | Timeline: one line per shot · what a stretch says, which shots need review, how a shot was made
video/content.md | 87 | Content and structure · what it says, the narrative line, structure, the script
video/cast.md | 51 | Cast, scenes and props · reference images for characters, first-frame prompts
video/sound.md | 663 | Sound · voice, music, sound effects, beats and sources
video/rhythm.md | 421 | Rhythm and key frames · when cuts and transitions happen, shot lengths, the change curve, key frames of each shot
video/packaging.md | 227 | Packaging · subtitles, styled text, stickers, picture-in-picture: timing and style
video/remake.md | 8732 | Remake plan · generation units, shoots, code builds, real material to collect, acting and emotion
video/shots/*.md | 390 | Per-shot detail, tokens per file on average · checking one shot: what is seen, the inference and its basis, prompts, frames
breakdown.json | 58632 | Full raw data · for programs; a model rarely needs it
shots/ | - | contact sheet, first and last frame of each shot · checking by eye
storyboard.jpg | - | storyboard of the whole video · the whole video at a glance
sfx/ | - | a clip of each sound effect · finding matching effects
packaging/ | - | subtitle files, packaging timeline, sticker frames · remaking subtitles and packaging
frames/ | - | picture scenes: full-size frames, the drawn layer cut out and sampled, measurements · remaking rendered pictures
audio.png | - | waveform and beat chart · seeing the rhythm
```

## How to read

- One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
- `story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
- Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).
- What is “seen” can be checked against the frames; what is “inferred” is the tools' and image readers' judgement, with the basis in each shot file. When they disagree, trust the frames.
