---
videomd: 1
part: remake
tokens: 8720
---

## Remake plan

### Step by step

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below. 37% of the time is a 3D / animation; its steps are included.

1. **Write the content**: one picture of your own for each of the 18 shots in the shot list
2. **Fill in the prompts**: this run had no image reading, so the shot descriptions in the units are empty; have the agent read the shots first
3. **Generate**: 1 call (9 s), several shots each. Each shot gets one source frame for composition (subtitles erased, in `remake/refs/`), the swapped-in people, animals and products get reference images, and the prompt lists the shots in order
4. **Adapt the prompts to your model**: each unit's draft is already laid out in MiniMax H3 / H3 Max's shot, tag and audio format; refine it against the model's prompt guide before generating, or have the agent rewrite it against the guide
5. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
6. **Voice**: the original is TTS voice-over; record it yourself or use TTS
7. **Edit**: follow the order and lengths in the shot list; the original has 18 shots at 1.3s each; 7 transitions under “Edit”
8. **Subtitles and styled text**: timing and style under “Packaging layer”
9. **Music**: find a track at the same tempo and mood (source: to confirm, about 144 BPM, G major)
10. **Sound effects**: 4; place similar ones from a library at the times under “Sound”
11. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

**3 3D render shots → 1 generation unit, 1 MiniMax H3 / H3 Max call; code render / screen capture 15 shots → 1 code project (4 parts)**

### Generation units

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #7, #12, #17 | 8.7–10.6s, 12.7–13.8s, 16.6–22.2s | 8.6s | reference images |

**Why it is split this way**

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable

**Frames to make first (3)**

When swapping people or products, or switching to shot-by-shot image-to-video, prepare each shot's first frame as below:

| Shot | Role | How | Reference images | Save as |
|---|---|---|---|---|
| #7 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_007_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot007.png` |
| #12 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_012_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot012.png` |
| #17 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_017_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot017.png` |

- **#7 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame
- **#12 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. close-up, subject centred in frame
- **#17 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject centred in frame, camera push-in

**G1 · shots #7, #12, #17 · 8.6s**

- reference images: source frames of shots #7, #12, #17 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; three-quarter key + fill, hard light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:01.917, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:03.000, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**Prompt guides for MiniMax H3 / H3 Max**

- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_base_en.md
- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_ref_en.md
- https://platform.minimax.io/docs/api-reference/video-generation-v2-create
- https://docs.comfy.org/tutorials/video/minimax/minimax-h3-prompt-guide.md
- https://github.com/MiniMax-AI/MiniMax-H3/blob/main/skills/h3-prompt-writing/SKILL.md
- https://fuser.studio/articles/minimax-h3-prompt-guide
- https://fal.ai/learn/devs/minimax-h3-prompting-guide

### Code composition

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

- Part 1: shots #1–#6 (0.0–8.7s)
- Part 2: shots #8–#11 (10.6–12.7s)
- Part 3: shots #13–#16 (13.8–16.6s)
- Part 4: shots #18 (22.2–23.5s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame
- gradients / colour fields: CSS linear / radial gradients, or a few large circles with filter: blur() drifting slowly; glass cards with backdrop-filter
- UI / document: HTML / CSS cards and layout matched to the frame (radius, shadow, type sizes), elements enter with spring(); a real UI can be screen-recorded

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–1.1s | vector shapes | (to fill from the images: what the elements form and how they move) | static | ground #a29ab3 · #716879 #f5b366 #403433 #634e3c · drawn #f8b466 #605047 #090305 #372927 | — |
| #2 | 1.1–2.2s | vector shapes | (to fill from the images: what the elements form and how they move) | static frame, elements move inside it | ground #f7ca92 · #3e3b45 #97919a #5b555c #f5b07f · drawn #3e3a44 #f8c08c #0d080b #585157 | — |
| #3 | 2.2–4.2s | gradients / colour fields | (to fill from the images: what the elements form and how they move) | static frame, elements move inside it | ground #f0f6c5 · #d7c892 #755442 #312824 #4c4a45 · drawn #715b4a #291e1a #f1f7c5 #a685a4 | — |
| #4 | 4.2–6.7s | vector shapes | (to fill from the images: what the elements form and how they move) | static frame, elements move inside it | ground #846e57 · #b9ab82 #ba9a90 #a07c54 #56534b · drawn #555147 #150d0c #dec5ab #f7f3ef | — |
| #5 | 6.7–7.7s | gradients / colour fields | (to fill from the images: what the elements form and how they move) | static frame, elements move inside it | ground #ceac9e · #f8c486 #f7ad86 #8b5d4c #a28d95 · drawn #895a48 #453b36 #160907 | — |
| #6 | 7.7–8.7s | gradients / colour fields | (to fill from the images: what the elements form and how they move) | static frame, elements move inside it | ground #f6a768 · #f8bb6a #46504c #8399d9 #f7d409 · drawn #4a504a #201814 #8998d2 | — |
| #8 | 10.6–12.0s | UI / document | (to fill from the images: what the elements form and how they move) | static frame, elements move inside it | ground #d8f0f9 · #444f4c #8399d9 #2a2a28 #767275 · drawn #48514e #2c2928 #09090c #9697af | — |
| #9 | 12.0–12.4s | UI / document | (to fill from the images: what the elements form and how they move) | static frame, elements move inside it | ground #d8f0f9 · #424f4c #8399d9 #2b2a29 #756f72 · drawn #47504d #1b1a1a #8e9abb | — |
| #10 | 12.4–12.6s | vector shapes | (to fill from the images: what the elements form and how they move) | static | ground #d8f0f9 · #7c8288 #43504d #9c9fa4 #f1a685 · drawn #47504d #7d8085 #0b0808 #2f2a28 | — |
| #11 | 12.6–12.7s | vector shapes | (to fill from the images: what the elements form and how they move) | static | ground #d9f1fa · #7b8187 #9c9fa4 #8c9096 #acb2b6 · drawn #7d8186 #08090c #2f3236 #585b60 | — |
| #13 | 13.8–14.2s | vector shapes | (to fill from the images: what the elements form and how they move) | push in 6%/s, picture drifts up | ground #bef6f5 · #404745 #9dc4c3 #67696f · drawn #464e4d #100f12 #8a9ecd #9f8d84 | — |
| #14 | 14.2–14.8s | vector shapes | (to fill from the images: what the elements form and how they move) | static frame, elements move inside it | ground #a1d9bb · #cef5e9 #798082 #785c4b #f5f7fb · drawn #7d8080 #74584a #12120f | — |
| #15 | 14.8–15.2s | vector shapes | (to fill from the images: what the elements form and how they move) | static frame, elements move inside it | ground #a1d9bb · #cef5e9 #755c4e #798082 #95a1a2 · drawn #73574a #13120f #81817b | — |
| #16 | 15.2–16.6s | gradients / colour fields | (to fill from the images: what the elements form and how they move) | static | ground #5f76af · #4f5b80 #382d2d #3c4256 #4c4e51 · drawn #3c2c28 #09070e #3d4151 | — |
| #18 | 22.2–23.5s | vector shapes | (to fill from the images: what the elements form and how they move) | static frame, elements move inside it | ground #f7f8fa · #f84b2f #f5ca89 #0d0a0d #5e493c · drawn #fb482f #090303 #4c2219 #826658 | — |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #1 | 0.0–1.1s | #a49ab3 | #655e6b, centre (0.39, 0.41), radius 0.37 | #5a4e45 #0d0808 #f2b46c | 34 | 0.01 0.20 0.88 0.78 | near still |
| scene_02 | #2 | 1.1–2.2s | #969194 | #3f3c44, centre (0.46, 0.39), radius 0.49 | #434047 #f3c28e #0a0709 | 107 | 0.03 0.11 0.98 0.96 | near still |
| scene_03 | #3 | 2.2–4.2s | #d6cd94 | #554034, centre (0.13, 0.50), radius 0.25 | #251e19 #805f50 #d5e2c8 | 26 | 0.06 0.26 0.89 0.82 | near still |
| scene_04 | #4 | 4.2–6.7s | #b7997f | #776d65, centre (0.49, 0.27), radius 0.54 | #515448 #110c0a #eee1ca | 9 | 0.10 0.25 0.93 0.83 | near still |
| scene_05 | #5 | 6.7–7.7s | #ccaa9e | #a67055, centre (0.42, 0.46), radius 0.24 | #865b4c #130a08 #46433d | 22 | 0.13 0.14 0.97 0.83 | near still |
| scene_06 | #6 | 7.7–8.7s | #f1ad6a | #465048, centre (0.52, 0.67), radius 0.32 | #4f5955 #1c1814 #f3e00d | 30 | 0.15 0.12 0.86 0.97 | zoom out 4%/s, pans (+0.2%, +1.0%)/s |
| scene_07 | #8 | 10.6–12.0s | #daf6f9 | #424c44, centre (0.52, 0.73), radius 0.38 | #48534c #161816 #989bb3 | 59 | 0.09 0.12 0.93 0.97 | zoom out 5%/s, pans (+0.4%, +1.1%)/s, points wander |
| scene_08 | #9 | 12.0–12.4s | #daf6f9 | #47534b, centre (0.53, 0.69), radius 0.43 | #47534b #8a8a92 #110f0e | 87 | 0.12 0.01 0.91 0.97 | — |
| scene_09 | #10 | 12.4–12.6s | #daf6f9 | #465249, centre (0.51, 0.55), radius 0.60 | #47524a #7c8284 #0f0d0b | 108 | 0.10 0.03 0.89 0.97 | — |
| scene_10 | #11 | 12.6–12.7s | #f3cebe | #84807c, centre (0.44, 0.48), radius 0.27 | #7d8284 #0c0a0a #454b46 | 73 | 0.14 0.13 0.87 0.83 | — |
| scene_11 | #13 | 13.8–14.2s | #c3fef2 | #88aaa5, centre (0.50, 0.49), radius 0.17 | #0d0e0e #47524d #a09daf | 17 | 0.17 0.29 0.86 0.84 | near still |
| scene_12 | #14 | 14.2–14.8s | #a7e4ba | #7b8e83, centre (0.34, 0.49), radius 0.36 | #71574a #7e8281 #0f110d | 77 | 0.08 0.23 0.88 0.82 | near still |
| scene_13 | #15 | 14.8–15.2s | #a7e4ba | #8e8880, centre (0.43, 0.60), radius 0.31 | #70574a #7f8381 #0f100c | 67 | 0.09 0.23 0.89 0.82 | near still |
| scene_14 | #16 | 15.2–16.6s | #6377ac | #3f4457, centre (0.52, 0.69), radius 0.55 | #3c2f2d #08070b | 21 | 0.08 0.22 0.91 0.83 | near still |
| scene_15 | #18 | 22.2–23.5s | #fafafa | #989389, centre (0.48, 0.45), radius 0.27 | #0c0604 #eb3b31 #705245 | 14 | 0.30 0.27 0.68 0.65 | turns anticlockwise 1.0°/s |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

**Motion #1 0.0–1.1s · 4 events**

- Ground #a29ab3; other main colours #716879 #f5b366 #403433 #634e3c; drawn layer #f8b466 #605047 #090305 #372927
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 18%–79%, y 19%–26% · #010001 · [crop](shots/shot_001_st_01.jpg)
- S2. never moves: shape / text block · x 0%–2%, y 71%–75% · #65523c · [crop](shots/shot_001_st_02.jpg)
1. 0.25–0.33s · middle (x 13%–87%, y 35%–61%) · changes, instant · #7c6864 · [crop](shots/shot_001_el_01.jpg)
2. 0.83–1.00s · middle (x 0%–91%, y 32%–93%) · changes, unfolds leftward (draw-on / grow / wipe), instant · #706668 · [crop](shots/shot_001_el_02.jpg)
3. 0.92–1.00s · top left (x 7%–42%, y 6%–31%) · changes, instant · #a79cb7 · [crop](shots/shot_001_el_03.jpg)
4. 0.92–1.00s · bottom (x 33%–67%, y 66%–79%) · changes, instant · #a79cb7 · [crop](shots/shot_001_el_04.jpg)

**Motion #2 1.1–2.2s (wipe in) · 3 events**

- Ground #f7ca92; other main colours #3e3b45 #97919a #5b555c #f5b07f; drawn layer #3e3a44 #f8c08c #0d080b #585157
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 0%–20%, y 29%–66% · #403c47 · [crop](shots/shot_002_st_01.jpg)
- S2. never moves: shape / text block · x 69%–91%, y 32%–66% · #403c47 · [crop](shots/shot_002_st_02.jpg)
- S3. never moves: shape / text block · x 96%–100%, y 46%–66% · #403c47 · [crop](shots/shot_002_st_03.jpg)
- S4. never moves: shape / text block · x 31%–40%, y 52%–56% · #c97231 · [crop](shots/shot_002_st_04.jpg)
- S5. never moves: shape / text block · x 42%–60%, y 60%–66% · #a79cb7 · [crop](shots/shot_002_st_05.jpg)
- S6. never moves: shape / text block · x 4%–13%, y 74%–75% · #59525a · [crop](shots/shot_002_st_06.jpg)
- S7. never moves: shape / text block · x 42%–51%, y 74%–75% · #5a535b · [crop](shots/shot_002_st_07.jpg)
- S8. never moves: shape / text block · x 76%–84%, y 74%–75% · #5a535b · [crop](shots/shot_002_st_08.jpg)
- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 13% of the frame moves through the whole shot (x 0%–100%, y 71%–99%), e.g. drifting gradients, particle flow, breathing glow
1. 1.17–1.25s · bottom (x 33%–100%, y 74%–81%) · changes, instant · #5a535a · [crop](shots/shot_002_el_01.jpg)
2. 1.17–1.25s · bottom right (x 64%–98%, y 92%–100%) · changes, instant · #5a535b · [crop](shots/shot_002_el_02.jpg)
3. 1.83–1.92s · bottom (x 38%–62%, y 66%–72%) · changes, instant · #979098 · [crop](shots/shot_002_el_03.jpg)

**Motion #3 2.2–4.2s (blur in) · 3 events**

- Ground #f0f6c5; other main colours #d7c892 #755442 #312824 #4c4a45; drawn layer #715b4a #291e1a #f1f7c5 #a685a4
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: vertical line · x 9%–11%, y 31%–70% · #785440 · [crop](shots/shot_003_st_01.jpg)
- S2. never moves: shape / text block · x 22%–24%, y 56%–62% · #795440 · [crop](shots/shot_003_st_02.jpg)
- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 12% of the frame moves through the whole shot (x 11%–93%, y 39%–79%), e.g. drifting gradients, particle flow, breathing glow
1. 2.42–3.58s · middle (x 22%–98%, y 28%–69%) · changes, moves leftward, ease-in-out · #745551 · [crop](shots/shot_003_el_01.jpg)
2. 2.50–2.83s · bottom (x 36%–62%, y 79%–85%) · appears, linear · #241c12 · [crop](shots/shot_003_el_02.jpg)
3. 2.58–2.67s · middle left (x 7%–22%, y 25%–76%) · changes, instant · #352925 · [crop](shots/shot_003_el_03.jpg)

**Motion #4 4.2–6.7s (wipe in) · 3 events**

- Ground #846e57; other main colours #b9ab82 #ba9a90 #a07c54 #56534b; drawn layer #555147 #150d0c #dec5ab #f7f3ef
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 0%–100%, y 0%–41% · #846e59 · [crop](shots/shot_004_st_01.jpg)
- S2. never moves: shape / text block · x 49%–66%, y 50%–54% · #130c0e · [crop](shots/shot_004_st_02.jpg)
- S3. never moves: shape / text block · x 93%–100%, y 55%–62% · #8c724e · [crop](shots/shot_004_st_03.jpg)
- S4. never moves: shape / text block · x 40%–82%, y 56%–67% · #8c724e · [crop](shots/shot_004_st_04.jpg)
- S5. never moves: shape / text block · x 80%–91%, y 64%–69% · #2f2922 · [crop](shots/shot_004_st_05.jpg)
- S6. never moves: shape / text block · x 98%–100%, y 65%–68% · #7c6e4d · [crop](shots/shot_004_st_06.jpg)
- S7. never moves: shape / text block · x 0%–7%, y 66%–67% · #403837 · [crop](shots/shot_004_st_07.jpg)
- S8. never moves: shape / text block · x 47%–51%, y 80%–82% · #020002 · [crop](shots/shot_004_st_08.jpg)
- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 6% of the frame moves through the whole shot (x 7%–62%, y 34%–79%), e.g. drifting gradients, particle flow, breathing glow
- In sequence: 3 same-size elements, 0.08s apart, about 0.16s each (items 1, 2, 3 below)
1. 6.33–6.50s · middle left (x 4%–40%, y 31%–49%) · changes, moves leftward, instant · #bd9a90 · [crop](shots/shot_004_el_01.jpg)
2. 6.42–6.58s · bottom (x 36%–62%, y 74%–86%) · changes, instant · #b9a97e · [crop](shots/shot_004_el_02.jpg)
3. 6.50–6.58s · middle right (x 67%–100%, y 51%–71%) · changes, instant · #8c724e · [crop](shots/shot_004_el_03.jpg)

**Motion #5 6.7–7.7s · 12 events**

- Ground #ceac9e; other main colours #f8c486 #f7ad86 #8b5d4c #a28d95; drawn layer #895a48 #453b36 #160907
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 0%–100%, y 0%–39% · #f8c686 · [crop](shots/shot_005_st_01.jpg)
- S2. never moves: shape / text block · x 40%–42%, y 32%–39% · #f9a285 · [crop](shots/shot_005_st_02.jpg)
- S3. never moves: shape / text block · x 38%–62%, y 73%–75% · #755f58 · [crop](shots/shot_005_st_03.jpg)
- S4. never moves: shape / text block · x 49%–62%, y 78%–79% · #746058 · [crop](shots/shot_005_st_04.jpg)
- S5. never moves: shape / text block · x 47%–51%, y 81%–82% · #010002 · [crop](shots/shot_005_st_05.jpg)
- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 9% of the frame moves through the whole shot (x 0%–100%, y 12%–81%), e.g. drifting gradients, particle flow, breathing glow
1. 6.75–6.83s · middle left (x 0%–47%, y 41%–51%) · changes, instant · #46514d · [crop](shots/shot_005_el_01.jpg)
2. 6.75–7.08s · middle left (x 0%–40%, y 52%–61%) · changes, moves rightward, ease-out · #483a38 · [crop](shots/shot_005_el_02.jpg)
3. 6.75–7.50s · bottom left (x 11%–22%, y 66%–70%) · disappears, ease-in-out · #5f4337 · [crop](shots/shot_005_el_03.jpg)
4. 6.75–7.50s · bottom right (x 89%–100%, y 68%–73%) · disappears, ease-in-out · #6f5b4c · [crop](shots/shot_005_el_04.jpg)
5. 6.75–7.50s · bottom (x 27%–62%, y 75%–86%) · changes, moves leftward, ease-out · #94837b · [crop](shots/shot_005_el_05.jpg)
6. 6.75–7.58s · bottom left (x 0%–13%, y 75%–80%) · appears, slides rightward, ease-in-out · #6c543f · [crop](shots/shot_005_el_06.jpg)
7. 6.83–7.58s · middle (x 49%–67%, y 40%–46%) · appears, ease-in-out · #47504d · [crop](shots/shot_005_el_07.jpg)
8. 6.83–7.42s · middle (x 51%–64%, y 48%–60%) · appears, slides rightward, ease-in-out · #8796a5 · [crop](shots/shot_005_el_08.jpg)
9. 6.83–7.58s · middle right (x 76%–89%, y 57%–61%) · appears, ease-in-out · #533e37 · [crop](shots/shot_005_el_09.jpg)
10. 6.83–7.58s · middle (x 44%–58%, y 64%–70%) · appears, ease-in-out · #85584a · [crop](shots/shot_005_el_10.jpg)
11. 6.83–7.58s · bottom right (x 78%–93%, y 74%–80%) · appears, ease-in-out · #6d4d37 · [crop](shots/shot_005_el_11.jpg)
12. 7.33–7.42s · bottom (x 36%–67%, y 72%–79%) · changes, instant · #76615e · [crop](shots/shot_005_el_12.jpg)

**Motion #6 7.7–8.7s · 4 events**

- Ground #f6a768; other main colours #f8bb6a #46504c #8399d9 #f7d409; drawn layer #4a504a #201814 #8998d2
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 13%–51%, y 10%–32% · #f9d400 · [crop](shots/shot_006_st_01.jpg)
- S2. never moves: shape / text block · x 38%–42%, y 51%–54% · #46514d · [crop](shots/shot_006_st_02.jpg)
- S3. never moves: shape / text block · x 33%–76%, y 66%–84% · #46514d · [crop](shots/shot_006_st_03.jpg)
- S4. never moves: shape / text block · x 38%–44%, y 68%–73% · #46514d · [crop](shots/shot_006_st_04.jpg)
- S5. never moves: shape / text block · x 27%–40%, y 95%–100% · #8899d9 · [crop](shots/shot_006_st_05.jpg)
- S6. never moves: shape / text block · x 40%–44%, y 95%–96% · #8899d9 · [crop](shots/shot_006_st_06.jpg)
- S7. never moves: shape / text block · x 60%–69%, y 95%–100% · #8899d9 · [crop](shots/shot_006_st_07.jpg)
- [crop L1](shots/shot_006_ly_01.jpg) [crop L2](shots/shot_006_ly_02.jpg) · Continuous layer: 16% of the frame moves through the whole shot (x 2%–98%, y 2%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 7.75–7.92s · middle (x 36%–64%, y 40%–51%) · changes, instant · #c4a16a · [crop](shots/shot_006_el_01.jpg)
2. 7.75–7.92s · middle right (x 71%–89%, y 41%–76%) · changes, instant · #f8a467 · [crop](shots/shot_006_el_02.jpg)
3. 7.75–7.92s · middle left (x 16%–44%, y 42%–80%) · changes, instant · #f2a467 · [crop](shots/shot_006_el_03.jpg)
4. 7.75–7.92s · bottom (x 44%–89%, y 56%–81%) · changes, instant · #f8a768 · [crop](shots/shot_006_el_04.jpg)

**Motion #8 10.6–12.0s · 11 events**

- Ground #d8f0f9; other main colours #444f4c #8399d9 #2a2a28 #767275; drawn layer #48514e #2c2928 #09090c #9697af
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 36%–42%, y 55%–59% · #46514d · [crop](shots/shot_008_st_01.jpg)
- S2. never moves: shape / text block · x 36%–42%, y 60%–66% · #46514d · [crop](shots/shot_008_st_02.jpg)
- S3. never moves: shape / text block · x 36%–53%, y 66%–72% · #46514d · [crop](shots/shot_008_st_03.jpg)
- S4. never moves: shape / text block · x 31%–76%, y 68%–85% · #46514d · [crop](shots/shot_008_st_04.jpg)
- S5. never moves: horizontal line · x 24%–44%, y 99%–100% · #8599d6 · [crop](shots/shot_008_st_05.jpg)
- S6. never moves: horizontal line · x 60%–84%, y 99%–100% · #8599d6 · [crop](shots/shot_008_st_06.jpg)
- [crop L1](shots/shot_008_ly_01.jpg) [crop L2](shots/shot_008_ly_02.jpg) · Continuous layer: 10% of the frame moves through the whole shot (x 0%–100%, y 34%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 10.67–10.83s · middle (x 47%–69%, y 61%–70%) · changes, instant · #181e1c · [crop](shots/shot_008_el_01.jpg)
2. 10.67–10.92s · bottom (x 16%–87%, y 82%–100%) · changes, moves rightward, linear · #46514d · [crop](shots/shot_008_el_02.jpg)
3. 10.67–10.83s · bottom right (x 62%–87%, y 90%–100%) · changes, instant · #6c7689 · [crop](shots/shot_008_el_03.jpg)
4. 10.67–10.83s · bottom (x 27%–49%, y 90%–99%) · changes, instant · #8899d9 · [crop](shots/shot_008_el_04.jpg)
5. 10.83–11.83s · middle (x 0%–69%, y 28%–40%) · appears, slides rightward, ease-in-out · #918c84 · [crop](shots/shot_008_el_05.jpg)
6. 10.83–11.83s · middle left (x 0%–9%, y 41%–75%) · changes, moves upward, linear · #838b95 · [crop](shots/shot_008_el_06.jpg)
7. 10.92–11.92s · top left (x 0%–31%, y 4%–25%) · changes, moves upward, ease-in-out · #646971 · [crop](shots/shot_008_el_07.jpg)
8. 11.08–11.92s · top (x 36%–67%, y 15%–26%) · appears, slides rightward, ease-in-out · #7b858b · [crop](shots/shot_008_el_08.jpg)
9. 11.33–11.92s · top left (x 0%–31%, y 21%–32%) · changes, ease-in-out · #d0dde7 · [crop](shots/shot_008_el_09.jpg)
10. 11.67–11.92s · top (x 36%–47%, y 8%–11%) · appears, scales up, ease-in · #6c7078 · [crop](shots/shot_008_el_10.jpg)
11. 11.75–11.92s · top (x 44%–78%, y 0%–8%) · appears, slides rightward, instant · #849197 · [crop](shots/shot_008_el_11.jpg)

**Motion #9 12.0–12.4s · 0 events**

- Ground #d8f0f9; other main colours #424f4c #8399d9 #2b2a29 #756f72; drawn layer #47504d #1b1a1a #8e9abb
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 40%–42%, y 42%–45% · #f9a985 · [crop](shots/shot_009_st_01.jpg)
- S2. never moves: shape / text block · x 33%–44%, y 44%–51% · #46514d · [crop](shots/shot_009_st_02.jpg)
- S3. never moves: shape / text block · x 60%–62%, y 44%–46% · #f9a986 · [crop](shots/shot_009_st_03.jpg)
- S4. never moves: shape / text block · x 78%–91%, y 49%–70% · #46514d · [crop](shots/shot_009_st_04.jpg)
- S5. never moves: shape / text block · x 13%–82%, y 50%–85% · #46514d · [crop](shots/shot_009_st_05.jpg)
- S6. never moves: shape / text block · x 13%–18%, y 51%–52% · #f9a986 · [crop](shots/shot_009_st_06.jpg)
- S7. never moves: shape / text block · x 22%–89%, y 86%–100% · #8899d9 · [crop](shots/shot_009_st_07.jpg)
- [crop L1](shots/shot_009_ly_01.jpg) [crop L2](shots/shot_009_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 42%–100%, y 0%–36%), e.g. drifting gradients, particle flow, breathing glow

**Motion #10 12.4–12.6s · 0 events**

- Ground #d8f0f9; other main colours #7c8288 #43504d #9c9fa4 #f1a685; drawn layer #47504d #7d8085 #0b0808 #2f2a28
- No element motion measured (still picture or only slight changes)

**Motion #11 12.6–12.7s · 0 events**

- Ground #d9f1fa; other main colours #7b8187 #9c9fa4 #8c9096 #acb2b6; drawn layer #7d8186 #08090c #2f3236 #585b60
- No element motion measured (still picture or only slight changes)

**Motion #13 13.8–14.2s · 0 events**

- Ground #bef6f5; other main colours #404745 #9dc4c3 #67696f; drawn layer #464e4d #100f12 #8a9ecd #9f8d84
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 42%–55%, y 46%–49% · #46514d · [crop](shots/shot_013_st_01.jpg)
- S2. never moves: shape / text block · x 58%–60%, y 46%–49% · #8899d9 · [crop](shots/shot_013_st_02.jpg)
- S3. never moves: shape / text block · x 37%–62%, y 79%–85% · #020002 · [crop](shots/shot_013_st_03.jpg)
- [crop L1](shots/shot_013_ly_01.jpg) [crop L2](shots/shot_013_ly_02.jpg) · Continuous layer: 10% of the frame moves through the whole shot (x 2%–91%, y 26%–67%), e.g. drifting gradients, particle flow, breathing glow

**Motion #14 14.2–14.8s · 2 events**

- Ground #a1d9bb; other main colours #cef5e9 #798082 #785c4b #f5f7fb; drawn layer #7d8080 #74584a #12120f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 58%–99%, y 19%–34% · #54503b · [crop](shots/shot_014_st_01.jpg)
- S2. never moves: shape / text block · x 59%–90%, y 36%–46% · #585441 · [crop](shots/shot_014_st_02.jpg)
- S3. never moves: shape / text block · x 0%–100%, y 51%–100% · #d5f6e5 · [crop](shots/shot_014_st_03.jpg)
- S4. never moves: shape / text block · x 40%–45%, y 51%–55% · #727479 · [crop](shots/shot_014_st_04.jpg)
- S5. never moves: shape / text block · x 22%–27%, y 57%–60% · #7c8186 · [crop](shots/shot_014_st_05.jpg)
1. 14.42–14.50s · middle right (x 62%–89%, y 31%–40%) · changes, instant · #b9f5f8 · [crop](shots/shot_014_el_01.jpg)
2. 14.50–14.67s · middle left (x 2%–58%, y 14%–66%) · changes, moves upward, instant · #7e8186 · [crop](shots/shot_014_el_02.jpg)

**Motion #15 14.8–15.2s · 0 events**

- Ground #a1d9bb; other main colours #cef5e9 #755c4e #798082 #95a1a2; drawn layer #73574a #13120f #81817b
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 82%–89%, y 41%–45% · #889a9c · [crop](shots/shot_015_st_01.jpg)
- S2. never moves: shape / text block · x 44%–57%, y 65%–71% · #626b91 · [crop](shots/shot_015_st_02.jpg)
- S3. never moves: shape / text block · x 20%–33%, y 66%–69% · #331e18 · [crop](shots/shot_015_st_03.jpg)
- S4. never moves: shape / text block · x 36%–44%, y 66%–69% · #46514d · [crop](shots/shot_015_st_04.jpg)
- S5. never moves: shape / text block · x 38%–60%, y 80%–84% · #030000 · [crop](shots/shot_015_st_05.jpg)
- [crop L1](shots/shot_015_ly_01.jpg) [crop L2](shots/shot_015_ly_02.jpg) · Continuous layer: 9% of the frame moves through the whole shot (x 11%–69%, y 30%–68%), e.g. drifting gradients, particle flow, breathing glow

**Motion #16 15.2–16.6s (wipe in) · 1 events**

- Ground #5f76af; other main colours #4f5b80 #382d2d #3c4256 #4c4e51; drawn layer #3c2c28 #09070e #3d4151
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 64%–71%, y 22%–29% · #42455b · [crop](shots/shot_016_st_01.jpg)
- S2. never moves: shape / text block · x 93%–99%, y 23%–25% · #10132c · [crop](shots/shot_016_st_02.jpg)
- S3. never moves: shape / text block · x 73%–91%, y 24%–39% · #42455b · [crop](shots/shot_016_st_03.jpg)
- S4. never moves: shape / text block · x 73%–76%, y 30%–32% · #414556 · [crop](shots/shot_016_st_04.jpg)
- S5. never moves: shape / text block · x 76%–78%, y 34%–40% · #42465a · [crop](shots/shot_016_st_05.jpg)
- S6. never moves: shape / text block · x 87%–89%, y 42%–46% · #42455b · [crop](shots/shot_016_st_06.jpg)
- S7. never moves: shape / text block · x 56%–60%, y 44%–46% · #4b4d51 · [crop](shots/shot_016_st_07.jpg)
- S8. never moves: shape / text block · x 0%–100%, y 51%–100% · #515c7f · [crop](shots/shot_016_st_08.jpg)
1. 15.25–15.42s · middle (x 18%–98%, y 20%–76%) · changes, moves leftward, instant · #4b4d51 · [crop](shots/shot_016_el_01.jpg)

**Motion #18 22.2–23.5s (blur in) · 0 events**

- Ground #f7f8fa; other main colours #f84b2f #f5ca89 #0d0a0d #5e493c; drawn layer #fb482f #090303 #4c2219 #826658
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 28%–70%, y 26%–48% · #ff462f · [crop](shots/shot_018_st_01.jpg)
- [crop L1](shots/shot_018_ly_01.jpg) [crop L2](shots/shot_018_ly_02.jpg) · Continuous layer: 8% of the frame moves through the whole shot (x 27%–69%, y 29%–69%), e.g. drifting gradients, particle flow, breathing glow
