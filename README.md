[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/kimikuman12/lantern-tide/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/kimikuman12/lantern-tide/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

# LANTERN TIDE

[![make.fun competition](https://img.shields.io/badge/make.fun-best--fishing--game--20261213--1200-ffb35c)](https://make.fun/competitions/best-fishing-game-20261213-1200)
[![repo](https://img.shields.io/badge/repo-lantern--tide-2ee6a8)](https://github.com/kimikuman12/lantern-tide)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

**Release coloured lanterns to call species up from the dark:
7 waters, 84 species, 28 lures, 9 boss fish.**

You fish a flooded, lantern-lit night market from the bow of a sampan.
You do not choose bait — you release coloured paper lanterns onto the
water, and each species rises only to the colour it loves. Float an
ember lantern and ember-loving fish come up; float violet and the deep
things read it. The lantern you choose is the whole game.

![LANTERN TIDE hero](screenshots/01-lantern-tide-hero.png)

## Play

Open `game/index.html` in any browser. Single file, no network, no
external assets — every visual is canvas shapes and gradients.

| Input | Action |
|---|---|
| `1`–`5` or click a swatch | Release a lantern of that colour |
| `SPACE` or click | Cast — what rises depends on your lantern |
| Hold `SPACE` | Reel, keeping the tension needle in the green |
| `M` | Choose your water (7 waters, 6 modes) |
| `B` | Boss hunt, rods, lures, market contracts |
| `L` + arrow keys | Species log, 84 species over 3 pages |

Progress (coin, found species, rod) persists in `localStorage`.

## What's in the water

- **7 waters**, each with its own palette, silhouette and boss: Lantern
  Market Flood, Moonlit Mangrove, Coral Lantern Reef, Volcano Caldera
  Pool, Frozen Aurora Fjord, Sunken Temple Steps, Abyssal Lantern Trench.
- **84 species** (12 per water, all names unique) from authored tables:
  5 lantern affinities, 4 tail plans, 5 patterns, body depth, rarity,
  weight and coin value. The fish painter is parametric, so no two
  species share a silhouette.
- **9 named boss fish**, 26–120 kg, each answering to one lantern colour —
  from The Lantern Eater to Grandfather Tide, who is why the tide moves.
- **28 lures** (7 materials × 4 shapes), **8 rods**, market contracts.
- **6 modes**: Free Cast, Lantern Festival, Contract Run, Boss Hunt,
  Deep Dive, Aurora Night.

![Choose your water](screenshots/02-choose-your-water.png)
![Boss hunt](screenshots/03-boss-hunt.png)
![Species log](screenshots/04-species-log.png)

## Build / entrypoint

`node main.ts` copies `game/` and `screenshots/` into
`$MAKEFUN_OUTPUT_DIR` (or `./out`) and writes `dossier.txt` there.

Screenshots are real renders of the game's own canvas draw code at
1280×720: `node tools/shoot.mjs` records the draw calls and
`tools/raster.py` rasterizes them (no browser in the build environment).

MIT licensed. Built for the make.fun competition
`best-fishing-game-20261213-1200`.
