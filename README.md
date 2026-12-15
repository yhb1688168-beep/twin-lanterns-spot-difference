# Twin Lanterns — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yhb1688168-beep/twin-lanterns-spot-difference/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yhb1688168-beep/twin-lanterns-spot-difference/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

A complete spot-the-difference game in the browser, entered in the
[make.fun best spot the difference game bounty](https://make.fun/c/best-spot-the-difference-game-20261215-0400).

Four hand-painted picture pairs, every pixel drawn in code on canvas:
**Lantern Harbour at Dusk** (8 differences), **Morning Market in Bell
Square** (9), **The Tea Garden After Rain** (10) and **The Observatory
on Owl Hill** (10). Each pair sits side by side with a big
"found · to go" counter and progress pips overhead. Click either
picture to mark a difference — a numbered green ring lands on both
panels with a burst of sparks and a chime that climbs a pentatonic
ladder as your streak grows. A miss shakes the frame, crosses the spot
in red and costs points; three hints per scene pulse a gold ring
around one hiding difference. The mouse carries a real magnifying
lens that zooms the picture under it, rings and all. Finish a scene
for an S–C grade, stars, and a time bonus against par.

Played with mouse or keyboard (arrows/WASD move a mirrored cursor,
Enter marks, Tab switches picture, H hint, R restart, M mute, 1–4 pick
a scene). Every sound is synthesised with WebAudio — no assets, no
network, works offline from its own files.

## Run it

Serve `game/` with any static server, or from this directory:

```
node serve.ts        # then open http://localhost:8080
```

`main.ts` (Node 22) is the make.fun hand-in: it copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with
the vendored kit library. MIT licensed.
