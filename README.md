# 🥌 Curling Clash — Championship Edition

A dazzling, single-file browser curling game. No installs, no network — open
`game/index.html` and play, on desktop or mobile.
[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/cx040214/curling-clash/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/cx040214/curling-clash/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)


![Start](screenshots/1-start.jpg)
![Play](screenshots/2-play.jpg)
![End](screenshots/3-end.jpg)

## Features

- **Flashy visuals** — animated aurora background, glowing house, sheen sweeping
  across pebbled ice, stone trails, impact particles, screen shake, pulsing
  shot-stone highlight, dramatic banners and victory confetti.
- **Modes**
  - 🤖 **vs CPU** — Easy / Normal / Hard / **Master**. The AI reads the house and
    chooses draws, guards, freezes and takeouts based on score, stones left and
    hammer; Master aims with curl compensation and near-perfect weight.
  - 👥 **2 Players** — pass-and-play local versus on the same device.
  - **3 / 5 / 8 ends**, extra end on a tie.
- **Real curling rules** — 8 stones each per end, house scoring (only one team
  scores), hammer rule with blank-end retention, hog-line and back-line removal.
- **Physics** — friction, curl that grows as the stone slows, spin control,
  equal-mass stone collisions with restitution, side-board bounces.
- **Trajectory preview** — dotted path simulated with the real physics,
  collisions included, before you release.
- **Sweeping** — hold Space, the Sweep button, or rub the ice to carry your
  stone farther and straighter, with ice-spray particles.
- **Sound** — WebAudio-generated throw whoosh, impact clicks scaled by force,
  score chimes and a victory fanfare. Mutable.
- **Shot history & replay** — every throw logged with the resulting lie;
  one-click replay of the last throw.
- **Tutorial** — first-run overlay plus a Help button.

## How to play

1. **Drag back** anywhere and release to throw (slingshot). Drag farther for
   more weight; drag sideways to add curl/spin.
2. While your stone slides, **sweep** to extend its run.
3. Closest stones to the button score. Win the match over the chosen ends!

## Layout

- `game/index.html` — the entire game (self-contained, works offline)
- `main.ts` — copies `game/` + `screenshots/` to the output dir, writes `dossier.json`
- `screenshots/` — start / play / end captures

## License

MIT — see [LICENSE](LICENSE).
