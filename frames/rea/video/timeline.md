---
videomd: 1
part: timeline
shots: 18
tokens: 1067
---

# Timeline

One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
`story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).

```videomd-timeline
#01 0.0-1.1 | camera static | overlay static sticker | made~ code / template render 68% · runner-up 3D render 22% | material~ rendered by the creator | remake code render · Part 1
#02 1.1-2.2 | camera static (subject moves) | transition wipe 0.3s | overlay static sticker | made~ code / template render 56% · runner-up 3D render 35% | material~ rendered by the creator | remake code render · Part 1 | flag low confidence
#03 2.2-4.2 | camera static (subject moves) | transition blur 0.3s | made~ code / template render 76% · runner-up 3D render 17% | material~ rendered by the creator | remake code render · Part 1
#04 4.2-6.7 | camera static (subject moves) | transition wipe 0.2s | overlay animated sticker / GIF | made~ code / template render 90% · runner-up 3D render 3% | material~ rendered by the creator | remake code render · Part 1
#05 6.7-7.7 | camera static (subject moves) | overlay animated sticker / GIF | made~ code / template render 58% · runner-up 3D render 21% | material~ rendered by the creator | remake code render · Part 1 | flag low confidence
#06 7.7-8.7 | camera static (subject moves) | made~ code / template render 77% · runner-up 3D render 9% | material~ rendered by the creator | remake code render · Part 1
#07 8.7-10.6 | camera static (subject moves) | overlay graphic | made~ 3D render 51% · runner-up code / template render 31% | material~ rendered by the creator | remake AI generation / 3D render · G1 | flag low confidence
#08 10.6-12.0 | camera static (subject moves) | made~ code / template render 56% · runner-up screen recording / screenshot 16% | material~ rendered by the creator | remake code render · Part 2 | flag low confidence
#09 12.0-12.4 | camera static (subject moves) | transition jump cut | made~ code / template render 55% · runner-up 3D render 14% | material~ rendered by the creator | remake code render · Part 2 | flag low confidence
#10 12.4-12.6 | camera static | made~ code / template render 69% · runner-up static hold 19% | material~ rendered by the creator | remake code render · Part 2
#11 12.6-12.7 | camera — | made~ code / template render 70% · runner-up static hold 19% | material~ rendered by the creator | remake code render · Part 2
#12 12.7-13.8 | camera handheld shake | overlay graphic | made~ 3D render 53% · runner-up code / template render 25% | material~ rendered by the creator | remake AI generation / 3D render · G1 | flag low confidence
#13 13.8-14.2 | camera smooth move | made~ code / template render 50% · runner-up 3D render 43% | material~ rendered by the creator | remake code render · Part 3 | flag low confidence
#14 14.2-14.8 | camera static (subject moves) | made~ code / template render 45% · runner-up 3D render 34% | material~ rendered by the creator | remake code render · Part 3 | flag low confidence
#15 14.8-15.2 | camera smooth move | transition jump cut | made~ code / template render 42% · runner-up 3D render 39% | material~ rendered by the creator | remake code render · Part 3 | flag low confidence
#16 15.2-16.6 | camera static | transition wipe 0.2s | made~ code / template render 79% · runner-up static hold 9% | material~ rendered by the creator | remake code render · Part 3
#17 16.6-22.2 | camera smooth move | overlay graphic | made~ 3D render 43% · runner-up code / template render 43% | material~ rendered by the creator | remake AI generation / 3D render · G1 | flag low confidence
#18 22.2-23.5 | camera static (subject moves) | transition blur 0.2s | made~ code / template render 63% · runner-up AI-generated video 13% | material~ rendered by the creator | remake code render · Part 4
```
