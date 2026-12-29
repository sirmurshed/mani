# How this video was made: 4449894_0.mp4

**How it was made**: Mixed production: code / template render 63% + 3D render 37%

- 0:23 · vertical 9:16 · 18 shots, 1.3s each on average
- Confidence 60%, based on: tool measurements
- ⚠️ **No image model has looked at the picture yet**: live action / AI / 3D / code render come from pixel statistics only and are often wrong across the board after platform transcoding. Turn on a VLM or have an agent review the shots before remaking from this report
- ⚠️ 13 points are uncertain, see “Open questions”

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | code / template render 15 shots (63%), 3D render 3 shots (37%) | AI in 1 generation; screen recording / motion graphics in code |
| **Packaging** | Stickers / GIFs: static sticker / image ×1, animated sticker / GIF ×1; Possible SFX hits (unconfirmed signal candidates) on: cut ×2, sticker in ×1; 2 persistent layers (unchanged across cuts: lay each on once for its span, not per shot): static sticker / image 0.1–2.1s, animated sticker / GIF 4.3–7.6s | export `packaging/timeline.json` for timeline alignment |
| **Sound** | voice（TTS voice-over）, music (144 BPM, to confirm), 4 sound effects | voice: TTS voice-over; music: find a track with the same tempo and mood; effects: add from a library at the listed times |

## Content and structure

- The whole video's content was not analysed this time (needs AI image reading); subtitle text is under “Packaging layer”

- No narrative line this time (what each shot is doing in the story needs AI image reading); the “Picture” column of the shot list is a start

## Shot list

| # | Frame | Time | Picture | Camera | Made with |
|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 1.1s | — | static | code / template render |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:01.1 · 1.2s | — | static (subject moves) | code / template render |
| 3 | ![#3](shots/shot_003_first.jpg) | 0:02.2 · 2.0s | — | static (subject moves) | code / template render |
| 4 | ![#4](shots/shot_004_first.jpg) | 0:04.2 · 2.4s | — | static (subject moves) | code / template render |
| 5 | ![#5](shots/shot_005_first.jpg) | 0:06.7 · 1.0s | — | static (subject moves) | code / template render |
| 6 | ![#6](shots/shot_006_first.jpg) | 0:07.7 · 1.0s | — | static (subject moves) | code / template render |
| 7 | ![#7](shots/shot_007_first.jpg) | 0:08.7 · 1.9s | — | static (subject moves) | 3D render |
| 8 | ![#8](shots/shot_008_first.jpg) | 0:10.6 · 1.4s | — | static (subject moves) | code / template render |
| 9 | ![#9](shots/shot_009_first.jpg) | 0:12.0 · 0.4s | — | static (subject moves) | code / template render |
| 10 | ![#10](shots/shot_010_first.jpg) | 0:12.4 · 0.2s | — | static | code / template render |
| 11 | ![#11](shots/shot_011_first.jpg) | 0:12.6 · 0.1s | — | — | code / template render |
| 12 | ![#12](shots/shot_012_first.jpg) | 0:12.7 · 1.1s | — | handheld shake | 3D render |
| 13 | ![#13](shots/shot_013_first.jpg) | 0:13.8 · 0.5s | — | smooth move | code / template render |
| 14 | ![#14](shots/shot_014_first.jpg) | 0:14.2 · 0.5s | — | static (subject moves) | code / template render |
| 15 | ![#15](shots/shot_015_first.jpg) | 0:14.8 · 0.4s | — | smooth move | code / template render |
| 16 | ![#16](shots/shot_016_first.jpg) | 0:15.2 · 1.4s | — | static | code / template render |
| 17 | ![#17](shots/shot_017_first.jpg) | 0:16.6 · 5.6s | — | smooth move | 3D render |
| 18 | ![#18](shots/shot_018_first.jpg) | 0:22.2 · 1.3s | — | static (subject moves) | code / template render |

## Cast, scenes and props

- No cast extracted this time (needs AI image reading); shots where the face detector saw a face (person or character): #5, #8, #18

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- Stickers / GIFs: static sticker / image ×1, animated sticker / GIF ×1
- Possible SFX hits (unconfirmed signal candidates) on: cut ×2, sticker in ×1
- 2 persistent layers (unchanged across cuts: lay each on once for its span, not per shot): static sticker / image 0.1–2.1s, animated sticker / GIF 4.3–7.6s

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 0.10–2.10s | static sticker / image | x20% y20% w55% h11% | static | medium (unchanged across a cut) | ![sticker_01](packaging/sticker_01.jpg) |
| 4.30–7.60s | animated sticker / GIF | x45% y80% w15% h6% | animated | medium (unchanged across a cut) | ![sticker_02](packaging/sticker_02.jpg) |

- Remake: find matching stickers and GIFs in an asset library

## Sound

**Voice**

- female-leaning; sung
- Source: TTS voice-over
- Remake: TTS voice-over: CapCut text-to-speech or another TTS tool, with a similar voice and pace

**Music**

- Tempo: 144 BPM; G major; ending: ends before the video
- Source: to confirm
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (4)

| Time | Listen | Type | Description | On screen |
|---|---|---|---|---|
| 0.10s | [listen](sfx/sfx_01.wav) | ding | — | static sticker / image appears |
| 11.25s | [listen](sfx/sfx_02.wav) | ding | — | — |
| 13.56s | [listen](sfx/sfx_03.wav) | ding | — | cut |
| 22.12s | [listen](sfx/sfx_04.wav) | pop | — | cut |

- Remake: take a similar effect from your editor's library and place it at that time

<details class="ref"><summary>Sound measurements and evidence</summary>

![audio](audio.png)

- Loudness -17.9 dBFS, peak -0.8 dBFS
- sound runs across cuts, laid in post as one bed (background changes 10.9dB at cuts vs 6.8dB within shots)
- Voice on 62% of the duration, pitch about 344.5Hz
- Voice source: TTS voice-over (TTS voice-over 64%, human recording 27%, native dialogue from the AI video model 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- tempo may also be 71.8/287.1 BPM; music on 34% of the duration (14.48–22.47s); section changes at 12.0s, 16.5s; 12% of cuts land on a beat (chance: about 11%)
- Music source: to confirm (stock library music 60%, AI-generated music 20%, well-known song 20%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - Nothing about this track beyond the format prior and weak cues like the ending (no source heard, no platform music tag): source to confirm; an AI-generated bed cannot be told from a library bed here
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song
- Effects source: added in post from an SFX library / editor (added in post from an SFX library / editor 57%, generated with the picture by the video model (native audio) 29%, location sound 14%)
  - Cartoon SFX in 3D / animated videos are also often procedurally synthesised or added from a library (e.g. the capsule-cinema plush recipe synthesises them)

</details>

## Open questions

- The VLM did not run (No VLM; live action / AI / 3D are told apart from pixel statistics only, so confidence is limited. An agent that can see images: run rea-video review, look at each shot and merge with apply-review; otherwise configure a VLM: set GEMINI_API_KEY to use Gemini directly; for another multimodal model (GPT-4o, Doubao, Qwen-VL...), set REA_VLM_BASE_URL, REA_VLM_API_KEY and REA_VLM_MODEL. Then rerun with --vlm): live action / AI / 3D is decided by signal forensics alone; configure a multimodal model and rerun with --vlm, or have an agent review the frames
- Shot #2 (1.1–2.2s): code / template render at only 56% confidence, runner-up 3D render
- Shot #5 (6.7–7.7s): code / template render at only 58% confidence, runner-up 3D render
- Shot #7 (8.7–10.6s): 3D render at only 51% confidence, runner-up code / template render
- Shot #8 (10.6–12.0s): code / template render at only 56% confidence, runner-up screen recording / screenshot
- Shot #9 (12.0–12.4s): code / template render at only 55% confidence, runner-up 3D render
- Shot #12 (12.7–13.8s): 3D render at only 53% confidence, runner-up code / template render
- Shot #13 (13.8–14.2s): code / template render at only 50% confidence, runner-up 3D render
- Shot #14 (14.2–14.8s): code / template render at only 45% confidence, runner-up 3D render
- Shot #15 (14.8–15.2s): code / template render at only 42% confidence, runner-up 3D render
- Shot #17 (16.6–22.2s): 3D render at only 43% confidence, runner-up code / template render
- No AI listened to the soundtrack: real voice versus TTS is inferred from the waveform; the effects were picked off the mix where the sound jumps, so plosives and drum hits can be counted too. Play the stems and each effect under “Sound” to check
- music source to confirm: most likely stock library music (60%); how to check is under “Sound”

# Part two · Remake plan

Planned for **MiniMax H3 / H3 Max**: ≤15 s per call, several shots per call, takes reference video (3 clips, ≤15 s in all), ≤9 reference images, first / last frame, native sound. Name another model and the split, lengths and prompts are redone for it.

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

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

### AI generation

**1 generation, 9 s in total**

> ⚠️ G1: the prompts are the tool's drafts, already in MiniMax H3 / H3 Max's layout. Check them against the model's conventions and good prompts for similar shots, then put the finals into `remake/prompts.json` and have the agent check the format.

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #7, #12, #17 | 8.7–10.6s, 12.7–13.8s, 16.6–22.2s | 8.6s | reference images |

<details class="ref"><summary>Why it is split this way</summary>

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable

</details>

<details><summary>Frames to make first (3)</summary>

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

</details>

<details><summary>G1 · shots #7, #12, #17 · 8.6s</summary>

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

</details>

<details><summary>Prompt guides for MiniMax H3 / H3 Max</summary>

- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_base_en.md
- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_ref_en.md
- https://platform.minimax.io/docs/api-reference/video-generation-v2-create
- https://docs.comfy.org/tutorials/video/minimax/minimax-h3-prompt-guide.md
- https://github.com/MiniMax-AI/MiniMax-H3/blob/main/skills/h3-prompt-writing/SKILL.md
- https://fuser.studio/articles/minimax-h3-prompt-guide
- https://fal.ai/learn/devs/minimax-h3-prompting-guide

</details>

### Code build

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

<details class="ref"><summary>Motion #1 0.0–1.1s · 4 events</summary>

![#1 0.0–1.1s](shots/shot_001_strip.jpg)

- Ground #a29ab3; other main colours #716879 #f5b366 #403433 #634e3c; drawn layer #f8b466 #605047 #090305 #372927
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–1.1s](shots/shot_001_elements.jpg)

- S1. never moves: shape / text block · x 18%–79%, y 19%–26% · #010001 · [crop](shots/shot_001_st_01.jpg)
- S2. never moves: shape / text block · x 0%–2%, y 71%–75% · #65523c · [crop](shots/shot_001_st_02.jpg)
1. 0.25–0.33s · middle (x 13%–87%, y 35%–61%) · changes, instant · #7c6864 · [crop](shots/shot_001_el_01.jpg)
2. 0.83–1.00s · middle (x 0%–91%, y 32%–93%) · changes, unfolds leftward (draw-on / grow / wipe), instant · #706668 · [crop](shots/shot_001_el_02.jpg)
3. 0.92–1.00s · top left (x 7%–42%, y 6%–31%) · changes, instant · #a79cb7 · [crop](shots/shot_001_el_03.jpg)
4. 0.92–1.00s · bottom (x 33%–67%, y 66%–79%) · changes, instant · #a79cb7 · [crop](shots/shot_001_el_04.jpg)

</details>

<details class="ref"><summary>Motion #2 1.1–2.2s (wipe in) · 3 events</summary>

![#2 1.1–2.2s (wipe in)](shots/shot_002_strip.jpg)

- Ground #f7ca92; other main colours #3e3b45 #97919a #5b555c #f5b07f; drawn layer #3e3a44 #f8c08c #0d080b #585157
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 1.1–2.2s (wipe in)](shots/shot_002_elements.jpg)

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

</details>

<details class="ref"><summary>Motion #3 2.2–4.2s (blur in) · 3 events</summary>

![#3 2.2–4.2s (blur in)](shots/shot_003_strip.jpg)

- Ground #f0f6c5; other main colours #d7c892 #755442 #312824 #4c4a45; drawn layer #715b4a #291e1a #f1f7c5 #a685a4
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 2.2–4.2s (blur in)](shots/shot_003_elements.jpg)

- S1. never moves: vertical line · x 9%–11%, y 31%–70% · #785440 · [crop](shots/shot_003_st_01.jpg)
- S2. never moves: shape / text block · x 22%–24%, y 56%–62% · #795440 · [crop](shots/shot_003_st_02.jpg)
- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 12% of the frame moves through the whole shot (x 11%–93%, y 39%–79%), e.g. drifting gradients, particle flow, breathing glow
1. 2.42–3.58s · middle (x 22%–98%, y 28%–69%) · changes, moves leftward, ease-in-out · #745551 · [crop](shots/shot_003_el_01.jpg)
2. 2.50–2.83s · bottom (x 36%–62%, y 79%–85%) · appears, linear · #241c12 · [crop](shots/shot_003_el_02.jpg)
3. 2.58–2.67s · middle left (x 7%–22%, y 25%–76%) · changes, instant · #352925 · [crop](shots/shot_003_el_03.jpg)

</details>

<details class="ref"><summary>Motion #4 4.2–6.7s (wipe in) · 3 events</summary>

![#4 4.2–6.7s (wipe in)](shots/shot_004_strip.jpg)

- Ground #846e57; other main colours #b9ab82 #ba9a90 #a07c54 #56534b; drawn layer #555147 #150d0c #dec5ab #f7f3ef
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 4.2–6.7s (wipe in)](shots/shot_004_elements.jpg)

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

</details>

<details class="ref"><summary>Motion #5 6.7–7.7s · 12 events</summary>

![#5 6.7–7.7s](shots/shot_005_strip.jpg)

- Ground #ceac9e; other main colours #f8c486 #f7ad86 #8b5d4c #a28d95; drawn layer #895a48 #453b36 #160907
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#5 6.7–7.7s](shots/shot_005_elements.jpg)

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

</details>

<details class="ref"><summary>Motion #6 7.7–8.7s · 4 events</summary>

![#6 7.7–8.7s](shots/shot_006_strip.jpg)

- Ground #f6a768; other main colours #f8bb6a #46504c #8399d9 #f7d409; drawn layer #4a504a #201814 #8998d2
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#6 7.7–8.7s](shots/shot_006_elements.jpg)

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

</details>

<details class="ref"><summary>Motion #8 10.6–12.0s · 11 events</summary>

![#8 10.6–12.0s](shots/shot_008_strip.jpg)

- Ground #d8f0f9; other main colours #444f4c #8399d9 #2a2a28 #767275; drawn layer #48514e #2c2928 #09090c #9697af
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#8 10.6–12.0s](shots/shot_008_elements.jpg)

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

</details>

<details class="ref"><summary>Motion #9 12.0–12.4s · 0 events</summary>

![#9 12.0–12.4s](shots/shot_009_strip.jpg)

- Ground #d8f0f9; other main colours #424f4c #8399d9 #2b2a29 #756f72; drawn layer #47504d #1b1a1a #8e9abb
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#9 12.0–12.4s](shots/shot_009_elements.jpg)

- S1. never moves: shape / text block · x 40%–42%, y 42%–45% · #f9a985 · [crop](shots/shot_009_st_01.jpg)
- S2. never moves: shape / text block · x 33%–44%, y 44%–51% · #46514d · [crop](shots/shot_009_st_02.jpg)
- S3. never moves: shape / text block · x 60%–62%, y 44%–46% · #f9a986 · [crop](shots/shot_009_st_03.jpg)
- S4. never moves: shape / text block · x 78%–91%, y 49%–70% · #46514d · [crop](shots/shot_009_st_04.jpg)
- S5. never moves: shape / text block · x 13%–82%, y 50%–85% · #46514d · [crop](shots/shot_009_st_05.jpg)
- S6. never moves: shape / text block · x 13%–18%, y 51%–52% · #f9a986 · [crop](shots/shot_009_st_06.jpg)
- S7. never moves: shape / text block · x 22%–89%, y 86%–100% · #8899d9 · [crop](shots/shot_009_st_07.jpg)
- [crop L1](shots/shot_009_ly_01.jpg) [crop L2](shots/shot_009_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 42%–100%, y 0%–36%), e.g. drifting gradients, particle flow, breathing glow

</details>

<details class="ref"><summary>Motion #10 12.4–12.6s · 0 events</summary>

![#10 12.4–12.6s](shots/shot_010_strip.jpg)

- Ground #d8f0f9; other main colours #7c8288 #43504d #9c9fa4 #f1a685; drawn layer #47504d #7d8085 #0b0808 #2f2a28
- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #11 12.6–12.7s · 0 events</summary>

![#11 12.6–12.7s](shots/shot_011_strip.jpg)

- Ground #d9f1fa; other main colours #7b8187 #9c9fa4 #8c9096 #acb2b6; drawn layer #7d8186 #08090c #2f3236 #585b60
- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #13 13.8–14.2s · 0 events</summary>

![#13 13.8–14.2s](shots/shot_013_strip.jpg)

- Ground #bef6f5; other main colours #404745 #9dc4c3 #67696f; drawn layer #464e4d #100f12 #8a9ecd #9f8d84
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#13 13.8–14.2s](shots/shot_013_elements.jpg)

- S1. never moves: shape / text block · x 42%–55%, y 46%–49% · #46514d · [crop](shots/shot_013_st_01.jpg)
- S2. never moves: shape / text block · x 58%–60%, y 46%–49% · #8899d9 · [crop](shots/shot_013_st_02.jpg)
- S3. never moves: shape / text block · x 37%–62%, y 79%–85% · #020002 · [crop](shots/shot_013_st_03.jpg)
- [crop L1](shots/shot_013_ly_01.jpg) [crop L2](shots/shot_013_ly_02.jpg) · Continuous layer: 10% of the frame moves through the whole shot (x 2%–91%, y 26%–67%), e.g. drifting gradients, particle flow, breathing glow

</details>

<details class="ref"><summary>Motion #14 14.2–14.8s · 2 events</summary>

![#14 14.2–14.8s](shots/shot_014_strip.jpg)

- Ground #a1d9bb; other main colours #cef5e9 #798082 #785c4b #f5f7fb; drawn layer #7d8080 #74584a #12120f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#14 14.2–14.8s](shots/shot_014_elements.jpg)

- S1. never moves: shape / text block · x 58%–99%, y 19%–34% · #54503b · [crop](shots/shot_014_st_01.jpg)
- S2. never moves: shape / text block · x 59%–90%, y 36%–46% · #585441 · [crop](shots/shot_014_st_02.jpg)
- S3. never moves: shape / text block · x 0%–100%, y 51%–100% · #d5f6e5 · [crop](shots/shot_014_st_03.jpg)
- S4. never moves: shape / text block · x 40%–45%, y 51%–55% · #727479 · [crop](shots/shot_014_st_04.jpg)
- S5. never moves: shape / text block · x 22%–27%, y 57%–60% · #7c8186 · [crop](shots/shot_014_st_05.jpg)
1. 14.42–14.50s · middle right (x 62%–89%, y 31%–40%) · changes, instant · #b9f5f8 · [crop](shots/shot_014_el_01.jpg)
2. 14.50–14.67s · middle left (x 2%–58%, y 14%–66%) · changes, moves upward, instant · #7e8186 · [crop](shots/shot_014_el_02.jpg)

</details>

<details class="ref"><summary>Motion #15 14.8–15.2s · 0 events</summary>

![#15 14.8–15.2s](shots/shot_015_strip.jpg)

- Ground #a1d9bb; other main colours #cef5e9 #755c4e #798082 #95a1a2; drawn layer #73574a #13120f #81817b
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#15 14.8–15.2s](shots/shot_015_elements.jpg)

- S1. never moves: shape / text block · x 82%–89%, y 41%–45% · #889a9c · [crop](shots/shot_015_st_01.jpg)
- S2. never moves: shape / text block · x 44%–57%, y 65%–71% · #626b91 · [crop](shots/shot_015_st_02.jpg)
- S3. never moves: shape / text block · x 20%–33%, y 66%–69% · #331e18 · [crop](shots/shot_015_st_03.jpg)
- S4. never moves: shape / text block · x 36%–44%, y 66%–69% · #46514d · [crop](shots/shot_015_st_04.jpg)
- S5. never moves: shape / text block · x 38%–60%, y 80%–84% · #030000 · [crop](shots/shot_015_st_05.jpg)
- [crop L1](shots/shot_015_ly_01.jpg) [crop L2](shots/shot_015_ly_02.jpg) · Continuous layer: 9% of the frame moves through the whole shot (x 11%–69%, y 30%–68%), e.g. drifting gradients, particle flow, breathing glow

</details>

<details class="ref"><summary>Motion #16 15.2–16.6s (wipe in) · 1 events</summary>

![#16 15.2–16.6s (wipe in)](shots/shot_016_strip.jpg)

- Ground #5f76af; other main colours #4f5b80 #382d2d #3c4256 #4c4e51; drawn layer #3c2c28 #09070e #3d4151
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#16 15.2–16.6s (wipe in)](shots/shot_016_elements.jpg)

- S1. never moves: shape / text block · x 64%–71%, y 22%–29% · #42455b · [crop](shots/shot_016_st_01.jpg)
- S2. never moves: shape / text block · x 93%–99%, y 23%–25% · #10132c · [crop](shots/shot_016_st_02.jpg)
- S3. never moves: shape / text block · x 73%–91%, y 24%–39% · #42455b · [crop](shots/shot_016_st_03.jpg)
- S4. never moves: shape / text block · x 73%–76%, y 30%–32% · #414556 · [crop](shots/shot_016_st_04.jpg)
- S5. never moves: shape / text block · x 76%–78%, y 34%–40% · #42465a · [crop](shots/shot_016_st_05.jpg)
- S6. never moves: shape / text block · x 87%–89%, y 42%–46% · #42455b · [crop](shots/shot_016_st_06.jpg)
- S7. never moves: shape / text block · x 56%–60%, y 44%–46% · #4b4d51 · [crop](shots/shot_016_st_07.jpg)
- S8. never moves: shape / text block · x 0%–100%, y 51%–100% · #515c7f · [crop](shots/shot_016_st_08.jpg)
1. 15.25–15.42s · middle (x 18%–98%, y 20%–76%) · changes, moves leftward, instant · #4b4d51 · [crop](shots/shot_016_el_01.jpg)

</details>

<details class="ref"><summary>Motion #18 22.2–23.5s (blur in) · 0 events</summary>

![#18 22.2–23.5s (blur in)](shots/shot_018_strip.jpg)

- Ground #f7f8fa; other main colours #f84b2f #f5ca89 #0d0a0d #5e493c; drawn layer #fb482f #090303 #4c2219 #826658
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#18 22.2–23.5s (blur in)](shots/shot_018_elements.jpg)

- S1. never moves: shape / text block · x 28%–70%, y 26%–48% · #ff462f · [crop](shots/shot_018_st_01.jpg)
- [crop L1](shots/shot_018_ly_01.jpg) [crop L2](shots/shot_018_ly_02.jpg) · Continuous layer: 8% of the frame moves through the whole shot (x 27%–69%, y 29%–69%), e.g. drifting gradients, particle flow, breathing glow

</details>

### Edit

- Cut in the order and lengths of the shot list
- Rhythm: 1.3s per shot; transitions blur transition×2, cut×10, jump cut×2, wipe×3

**Transitions**

| Time | Into shot | Transition |
|---|---|---|
| 0.8–1.2s | #2 | wipe, 0.3s |
| 2.2–2.6s | #3 | blur transition, 0.3s |
| 4.2–4.4s | #4 | wipe, leftwards, 0.2s |
| 15.1–15.3s | #16 | wipe, leftwards, 0.2s |
| 22.2–22.4s | #18 | blur transition, 0.2s |

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:01.083 · code / template render + code / editor overlays (static sticker)</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 68%, 3D render 22%, screen recording / screenshot 4% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 73% flat colour blocks, 95% of pixels use only 21 colours, 49% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#2 00:01.083–00:02.250 · code / template render + code / editor overlays (static sticker)</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 56%, 3D render 35%, screen recording / screenshot 3% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 59% flat colour blocks, 95% of pixels use only 17 colours, 61% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#3 00:02.250–00:04.250 · code / template render</summary>

![shot_003](shots/shot_003.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 76%, 3D render 17%, AI-generated video 2% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The picture is smooth colour gradients with almost no material texture (5% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 68% flat colour blocks, 95% of pixels use only 16 colours, 39% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#4 00:04.250–00:06.667 · code / template render + code / editor overlays (animated sticker / GIF)</summary>

![shot_004](shots/shot_004.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 90%, 3D render 3%, screen recording / screenshot 2% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 83% flat colour blocks, 95% of pixels use only 19 colours, 48% axis-aligned edges
  - 99% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#5 00:06.667–00:07.667 · code / template render + code / editor overlays (animated sticker / GIF)</summary>

![shot_005](shots/shot_005.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 58%, 3D render 21%, AI-generated video 10% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The picture is large saturated colour fields with almost no material texture (3% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 80% flat colour blocks, 95% of pixels use only 14 colours, 28% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#6 00:07.667–00:08.667 · code / template render</summary>

![shot_006](shots/shot_006.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 77%, 3D render 9%, screen recording / screenshot 6% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The picture is large saturated colour fields with almost no material texture (5% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 76% flat colour blocks, 95% of pixels use only 13 colours, 15% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#7 00:08.667–00:10.583 · 3D render + code / editor overlays (static graphics)</summary>

![shot_007](shots/shot_007.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); cool tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 51%, code / template render 31%, AI-generated video 11% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 54% flat colour blocks, 95% of pixels use only 9 colours, 30% axis-aligned edges

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#8 00:10.583–00:12.000 · code / template render</summary>

![shot_008](shots/shot_008.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 56%, screen recording / screenshot 16%, 3D render 11% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 76% flat colour blocks, 95% of pixels use only 16 colours, 12% axis-aligned edges
  - Dense fine high-frequency detail on a flat background (small text / UI), looks like a screenshot or document

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#9 00:12.000–00:12.417 · code / template render</summary>

![shot_009](shots/shot_009.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 55%, 3D render 14%, screen recording / screenshot 14% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 78% flat colour blocks, 95% of pixels use only 15 colours, 14% axis-aligned edges
  - Dense fine high-frequency detail on a flat background (small text / UI), looks like a screenshot or document

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#10 00:12.417–00:12.583 · code / template render</summary>

![shot_010](shots/shot_010.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 69%, static hold 19%, screen recording / screenshot 7% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Picture is almost entirely still: 100% of adjacent frames are pixel-identical, first-to-last frame difference 0.00
  - Rendered texture: 55% flat colour blocks, 95% of pixels use only 22 colours, 10% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#11 00:12.583–00:12.667 · code / template render</summary>

![shot_011](shots/shot_011.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 70%, static hold 19%, screen recording / screenshot 8% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Picture is almost entirely still: 100% of adjacent frames are pixel-identical, first-to-last frame difference 0.00
  - Rendered texture: 56% flat colour blocks, 95% of pixels use only 13 colours, 13% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#12 00:12.667–00:13.750 · 3D render + code / editor overlays (static graphics)</summary>

![shot_012](shots/shot_012.jpg)

**Visible on screen** (check against the frames)
- Framing / light: close-up; centred; key light frontal (from the camera side; both sides of the subject about equally bright); hard light (sharp shadow edge); neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 53%, code / template render 25%, AI-generated video 11% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 54% flat colour blocks, 95% of pixels use only 18 colours, 22% axis-aligned edges

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#13 00:13.750–00:14.250 · code / template render</summary>

![shot_013](shots/shot_013.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 50%, 3D render 43%, AI-generated video 2% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 63% flat colour blocks, 95% of pixels use only 3 colours, 39% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#14 00:14.250–00:14.750 · code / template render</summary>

![shot_014](shots/shot_014.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 45%, 3D render 34%, screen recording / screenshot 10% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 72% flat colour blocks, 95% of pixels use only 31 colours, 35% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#15 00:14.750–00:15.167 · code / template render</summary>

![shot_015](shots/shot_015.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 42%, 3D render 39%, screen recording / screenshot 7% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 76% flat colour blocks, 95% of pixels use only 26 colours, 34% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#16 00:15.167–00:16.583 · code / template render</summary>

![shot_016](shots/shot_016.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 79%, static hold 9%, screen recording / screenshot 8% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Picture is almost entirely still: 92% of adjacent frames are pixel-identical, first-to-last frame difference 0.63
  - The picture is large saturated colour fields with almost no material texture (7% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 80% flat colour blocks, 95% of pixels use only 12 colours, 33% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#17 00:16.583–00:22.167 · 3D render + code / editor overlays (static graphics)</summary>

![shot_017](shots/shot_017.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium shot; centred; camera push-in; key light frame right, three-quarter front; hard light (sharp shadow edge); cool tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 43%, code / template render 43%, AI-generated video 6% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 74% flat colour blocks, 95% of pixels use only 15 colours, 34% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 5 frames, correlation 0.18) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#18 00:22.167–00:23.500 · code / template render</summary>

![shot_018](shots/shot_018.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 63%, AI-generated video 13%, 3D render 9% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 91% flat colour blocks, 95% of pixels use only 4 colours, 15% axis-aligned edges
  - 97% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

### Metadata clues

- Encoder: `AVC Coding`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D needs image reading (a VLM or an AI assistant's review), and a look at the frames yourself.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; the package for models starts at `VIDEO.md`.

---

Made with [REA-VIDEO](https://github.com/JuneYaooo/rea-video) · https://github.com/JuneYaooo/rea-video
