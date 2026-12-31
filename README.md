# Curling Clash 🥌

A polished browser curling game — you (red) vs the CPU (yellow) over 5 ends.
Single self-contained HTML file, no external requests, works offline and on mobile.

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/cx040214/curling-clash/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/cx040214/curling-clash/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

## How to play

Open `game/index.html` in any modern browser.

- **Throw:** drag back from the stone like a slingshot and release. A longer drag
  means more power; dragging sideways adds curl (spin) to the stone. A dotted
  line previews the predicted path and a power bar shows your weight.
- **Sweep:** while your stone is sliding, tap or rub the ice just ahead of it.
  Sweeping reduces friction and curl, so the stone travels farther and straighter.
- **Score:** after all 16 stones, the team with the stone closest to the button
  scores one point for each of its stones closer than the opponent's best.
  Only one team scores per end. Stones that stop short of the hog line or slide
  through the house are removed.
- **Hammer:** the team that scores gives up the hammer (last stone) next end;
  a blank end keeps the hammer where it is.

## Features

- Drag-back throwing with trajectory preview and power meter
- Stone–stone collision physics with restitution and positional correction
- Realistic curl that increases as the stone slows, plus sweeping that
  counteracts friction and curl
- CPU opponent that draws, guards, and attempts takeouts with human-like error
- House scoring, hog/back-line rules, 5 ends, hammer rule, match result banner
- Shot-stone highlight, stone trails, ice spray particles, sweep marks
- Touch + mouse input, responsive layout, zero dependencies

## Project layout

- `game/index.html` — the whole game
- `main.ts` — entrypoint: copies `game/` and `screenshots/` to the output
  directory and writes `dossier.json`
- `screenshots/` — gameplay screenshots
- `LICENSE` — MIT

Run the entrypoint with Node ≥ 22.18:

```sh
node main.ts            # writes ./output (or $MAKEFUN_OUTPUT_DIR)
```
