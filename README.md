# Twin Harbors — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bal-mond/spot-difference-20261215/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bal-mond/spot-difference-20261215/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400/leaderboard)

Two harbor pictures sit side by side — and the right one is quietly lying.
A gull vanishes, a sail changes colour, the pier cat turns blue… Find every
difference before the tide-clock runs out.

## How to play

- **Click / tap** either picture where the two disagree. Found differences
  get a green ring and check mark on **both** panels, and the big counter
  at the top tells you how many are left.
- **Keyboard:** arrow keys move the golden crosshair (it hops between
  panels), **Enter/Space** marks, **H** spends a hint, **P** pauses,
  **M** mutes, **R** restarts the harbor.
- Wrong marks cost **−5 seconds** and a heart; three hearts lost (or an
  empty clock) and the tide takes the harbor.
- Finds in a row build a **streak bonus** (+100, +125, +150…). Hints ring
  one hidden difference for a few seconds but cost 50 points and are
  limited per harbor. Leftover time converts to score on a clear.

## Features

- **6 harbors, dawn to festival night** — First Light, Market Noon, Amber
  Dusk, Moonlit Tide, Storm Watch, Festival Night — each repainting the
  same procedurally drawn harbor (houses, lighthouse with a rotating beam,
  sailboats, bunting, a kite, gulls, a jumping fish, crates, barrels and
  one very patient pier cat) in a new palette.
- **5 → 10 differences** per harbor, drawn from a catalogue of 20 quiet
  changes (missing, recoloured, darkened, swapped), seeded per level so
  every run is fair and repeatable with `?seed=`.
- Animated scene: drifting clouds, flapping gulls, bobbing boats, chimney
  smoke, shimmering water, a dancing kite, twinkling stars, lamp glow.
- Progress pips, tide-clock bar that reddens under pressure, floating
  score feedback, screen shake on mistakes, confetti on a clear, and
  WebAudio bleeps — no audio or image files at all.
- Screenshot staging via `?shot=cover|dawn|night|win` freezes real
  mid-hunt moments for the entry screenshots.

## Tech

- `game/index.html` — the whole game: one static file, inline CSS/JS,
  canvas 2D, zero network requests, plays offline in desktop Chrome.
- `main.ts` — Node 22 hand-in program: copies `game/` and `screenshots/`
  to the output directory and writes `dossier.json` with the vendored
  `vendor/makefun-game.ts` helper. Deterministic across runs.
- `screenshots/` — four real browser renders of the game (1280×480).

Run locally by serving `game/` with any static server, or just open
`game/index.html`. Hand in with `MAKEFUN_OUTPUT_DIR=out node main.ts`.
