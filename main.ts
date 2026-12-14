// LANTERN TIDE — make.fun entrypoint.
// Copies the playable game and screenshots into MAKEFUN_OUTPUT_DIR
// (or ./out) and writes the judge dossier alongside them.
import { cpSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");
mkdirSync(out, { recursive: true });

for (const dir of ["game", "screenshots"]) {
  const src = join(here, dir);
  if (existsSync(src)) cpSync(src, join(out, dir), { recursive: true });
}

const dossier = `LANTERN TIDE
============

The twist, in one picture: you do not choose bait. You release
coloured paper lanterns onto a flooded, lantern-lit night market,
and each species rises only to the colour it loves. The lantern you
float decides what comes up out of the dark. Screenshot 1 is that
moment — an Ember lantern on the water, a 4.2 kg Ember Koi leaping
through its light, the angler's rod bent double on the bow.

How to play
-----------
Open game/index.html in any browser. No network, no assets: every
visual is canvas shapes and gradients drawn by the game itself.
  1-5 / click a swatch   release a lantern of that colour
  SPACE / click          cast — what rises depends on your lantern
  hold SPACE             reel, keeping the tension needle in the green
  M                      choose your water (7 waters, 6 modes)
  B                      boss hunt + rods, lures and market contracts
  L                      species log (84 species, arrow keys page it)
Progress (coin, found species, rod) persists in localStorage.

Breadth, all implemented and reachable in play
----------------------------------------------
- 7 waters, each with its own palette, silhouette and boss:
  Lantern Market Flood, Moonlit Mangrove, Coral Lantern Reef,
  Volcano Caldera Pool, Frozen Aurora Fjord, Sunken Temple Steps,
  Abyssal Lantern Trench.
- 84 species (12 per water, all 84 names unique), generated from
  authored tables: 5 lantern affinities, 4 tail plans, 5 patterns,
  body depth, rarity, weight and coin value per species. The fish
  painter is parametric, so no two species share a silhouette.
- 9 named boss fish, 26-120 kg, each answering to one lantern colour.
- 28 lures (7 materials x 4 shapes), 8 rods, market contracts.
- 6 modes: Free Cast, Lantern Festival, Contract Run, Boss Hunt,
  Deep Dive, Aurora Night.

Screenshots
-----------
Real renders of the game's own canvas draw code at 1280x720
(tools/shoot.mjs records the draw calls; tools/raster.py rasterizes
them — no browser was available in the build environment).
  01-lantern-tide-hero.png   mid-catch hero: boat, angler, giant koi,
                             floating lanterns, colour picker
  02-choose-your-water.png   7 waters as distinct mini-scenes + 6 modes
  03-boss-hunt.png           The Lantern Eater, stamina, rods/lures/contracts
  04-species-log.png         28 of 84 species, each a distinct fish
`;

writeFileSync(join(out, "dossier.txt"), dossier);
console.log("LANTERN TIDE ->", out);
console.log("copied game/ + screenshots/, wrote dossier.txt");
