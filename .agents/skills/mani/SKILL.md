---
name: mani
description: Frame-by-frame Revideo animation for the Mani project. Use for the user's «مانی», «بازسازی رفرنس بعدی», «اولین برگ», black cat character swaps, extracting timed acting from supplied animation, or making a new short from the accumulated motion library.
---

# mani

Find the root by walking up from the current workspace or the skill directory until both motion/library.json and remake/package.json exist. At its project-local location, the root is three levels above this skill directory. If this skill was installed globally, use the open Mani project or MANI_ROOT. Resolve all project paths from that root. Start with `motion/library.json` for the current motion inventory and `motion/README.md` for data formats. The local library is the persistent memory for this workflow. Update it with measured evidence from each new clip. Describe data collection and reuse accurately, without claiming model training.


## Portable workflow

- Read START-HERE.md when present. On Windows run .\mani.cmd check from the project root and .\mani.cmd list to see available jobs. Use .\mani.cmd run <name> or .\mani.cmd node <relative script> [args] for the bundled runtime. An installed Node.js toolchain can use node mani.mjs instead. Work from remake/ when launching render scripts directly.
- Treat the project folder as self-contained. Use relative imports and environment-based paths. Record outputs in motion/library.json. Never use a previous computer's absolute path as a default. Keep the supplied original clips, raw voice and model sheet local.
- The current birthday cut is remake/output/Birthday-Final-clean.mp4. It uses S01-cat, S02-v2, S03-dusk, S04, S05-v3, S06, S07, S08-v2. See birthday-final.json. Birthday-Film-v2 is an alternate full pass. The ending uses birthday-s08-v2/stage.js which imports birthday-v2/s8.js and its present.js. Keep the previous seven scenes intact for an ending-only edit. Keep the final voice and default to no subtitles for this film.
- In an active sequence review, a request to change the design applies to the current shot or sequence unless the user asks for a wider revision. Distinguish the next sequence from the next library reference. For this character retain the model sheet and no hoodie. Keep the green birthday hat during the childhood scenes.
- For a new voice-driven film propose the cut timings and shot script before production when requested. Preserve originals, keep a separate working edit and avoid overwriting approved files during tests.

## Choose the job

- For a new reference, use the user's selection. For «بعدی» with no ID, follow the numeric list of `ins/*_0.mp4` after the last completed reference, skipping completed IDs and wrapping if needed. State which clip you picked. Inspect `analysis/notes.js`, the sheet at `analysis/<id>.jpg` and the source video. Treat preliminary time marks as estimates.
- For a character swap, duplicate the scene into a new folder, retain timing, camera, prop trajectories, subtitles, foreground occlusion and soundtrack. Replace character drawing calls. Adapt pose and reach to the model sheet. Reuse the AAC stream with FFmpeg stream copy when the user asks for the same sound. Verify frame count and matching audio. Use the verified pair `remake/leaf-v3/stage.js` and `remake/leaf-cat/stage.js` as the example.
- For an original film, the user approved First-Leaf-v3. Start from that project's staging and use the black cat if selected. Take motion timing and relative displacement from named library spans, re-stage hands and expressions, build new props, backgrounds and story. Match the physical contact frames and original pauses. Source UI, badges, captions and sound belong to the reconstruction, not a new story. Preserve the user's chosen production method.

## Match the acting when swapping in the cat

The user approved Weather Cat V2 for close motion transfer. For «بریم بعدی» in this series, continue the full reference reconstruction and the black cat version with a synchronized comparison, cat on the left and supplied original on the right, using one copy of the supplied soundtrack. Check the latest user direction for changes. For an original story keep First Leaf V3 as the staging example.

- Use the model sheet at `remake/leaf-cat/reference.jpg` and the shared rig at `remake/sculpt-v2/cat-rig.js`. The neutral eye line to hem is 312 units, the hem is 102 wide, ears rise 90 above the eye line and ankles sit at 410. Keep the angular ears, half-lidded eyes, whiskers and hooked tail recognizable through turns and wardrobe changes.
- Follow `remake/weather-v2/poses.js` and `remake/weather-v2/stage.js` for a close swap. Measure each shot separately. Anchor hands to the prop, feet to the floor, then follow the torso bend, head angle, facing, eye line and timing of held drawings. Retain the supplied cel's clothing and limb contours where they fit. Rebuild the cat's head, expressions and tail in that pose. Preserve profile and three-quarter views when the source turns.
- Compare neighboring frames around contacts, costume changes, fast exits, distant shots and occlusion. Inspect the space between ears for remnants of the old head, and check tail attachment and whisker visibility. See `remake/weather-v2/check.mjs` for timestamp and audio verification. Garment mask overlap measures visible clothing only.
- Record approved takes in `motion/library.json` with `approved: true`. Keep superseded versions available for comparisons. For a new scene choose clips by action across the full inventory. Use 4449894 for the traveling walk and holds, 4926589 for prop handoff and group entrances, 4955914 for recoil, tools and depth, 6151710 for lifting, turns and seated gestures, and 7463956 for costume changes, weather, pointing and strides. Check each clip's own range and frame rate.

## Capture and reuse

1. Measure actual stream rate, count, dimensions and timestamps with ffprobe. Keep the native rhythm. In this set both 12 and 13 fps occur. Frame ranges in the library use zero-based inclusive start and exclusive end. Convert to seconds only at the boundary. Check adjacent frames around abrupt changes.
2. For the Mani flat-colour look, preserve irregular black outlines, sparse palettes and asymmetric facial poses. Use source-derived SVG contours and actor-specific cels for motion. ImageGen can supply texture sheets or new art if requested. Keep background motion independent. In the approved walk the subject stays in frame, limbs switch every frame, the tree travels left, and foreground leaves move faster. A whole illustration held twice per pose lost the original rhythm.
3. Keep the approved projects intact. The 282-frame autumn reference lives under `frames/`. For another flat-colour reconstruction, adapt `motion/4926589/config.json`, `motion/tools/trace.mjs` and `remake/melon/` in a fresh target. Inspect the palette and ink at actual resolution. The tracer currently expects 720×1280 and integer fps. Use named motion segments including action, holds, reversals and contact. Save source region, units, confidence and failed detections. A colour centroid can move with deformation or framing. Verify the particular span visually before reuse. See `remake/melon/transfer.js` for normalized trajectories.
4. Render with Revideo from `remake/`. Verify decoded frame count, duration, extreme poses, occlusion and any accidental text. Check source and re-render side by side. Report measured similarity only with its metric. Preserve separate sources and outputs. Add paths, frame ranges, lessons, quality checks, and completion state to the project library. Test transfer on a different character when adding new motion for later production.
5. Deliver a playable local MP4 and the relevant source or library links in Persian. Clearly distinguish a full recreation, a transfer test, and an original short.
