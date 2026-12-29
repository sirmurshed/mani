---
videomd: 1
part: packaging
tokens: 215
---

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- Stickers / GIFs: static sticker / image ×1, animated sticker / GIF ×1
- Possible SFX hits (unconfirmed signal candidates) on: cut ×2, sticker in ×1
- 2 persistent layers (unchanged across cuts: lay each on once for its span, not per shot): static sticker / image 0.1–2.1s, animated sticker / GIF 4.3–7.6s

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 0.10–2.10s | static sticker / image | x20% y20% w55% h11% | static | medium (unchanged across a cut) | `packaging/sticker_01.jpg` |
| 4.30–7.60s | animated sticker / GIF | x45% y80% w15% h6% | animated | medium (unchanged across a cut) | `packaging/sticker_02.jpg` |

- Remake: find matching stickers and GIFs in an asset library
