# World Wanderer — V0.1

A slow, photographic travel simulator for the browser. Pick a city on the world map, arrive by air or rail,
walk between real places, talk to the people who live there, eat, watch the light change, sleep, and decide
where to go next. No registration, no API keys, no backend, no AI service: everything runs locally.

## Run it

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`dist/` is a static site with relative paths; it can be opened from any static host.

## How it is put together

| System | Where | Notes |
| --- | --- | --- |
| World data, routes, flight/rail sequences | `src/content/world.ts` | add a city module to `CITIES` and it appears on the map |
| Destination data (places, people, food, rides, events, culture) | `src/content/cities/<id>.ts` | one module per city; schema in `src/core/types.ts`, authoring rules in `docs/CONTENT_GUIDE.md` |
| Location graph and conditions | `src/core/game.ts` | pure helpers: links, opening hours, who is where, hidden places |
| Time simulation | `src/core/time.ts` | six slots from early morning to late night; actions cost minutes |
| Weather | `src/core/weather.ts` | one weather per city per day from the journey seed; events can change it |
| Transportation | links in city modules + `src/ui/SequencePlayer.tsx` | walks fade; scenic rides and inter-city travel play skippable sequences |
| NPC profiles | city modules (`npcs`) | schedule, voice, greetings that remember you, topic trees, typed-question keywords |
| Dialogue providers | `src/core/dialogue/` | `LocalDialogueProvider` (active), `MockDialogueProvider` (`?dialogue=mock`), `FutureAIDialogueProvider` (disabled extension point) |
| Dynamic events | `src/content/events.ts`, `src/core/events.ts` | 22 reusable templates plus city-specific ones; seeded, never back to back |
| Audio | `src/core/audio.ts` | all sound is synthesised with Web Audio: 26 soundscapes, six music moods, three volume buses, quiet mode |
| Assets | `src/core/assets.ts`, `scripts/fetch-photos.mjs` | lazy WebP in two sizes, neighbour preloading, painted fallback when a photo is missing |
| Travel journal | `src/ui/Journal.tsx` | journey log, postcards, people, meals, culture notes, personal notes |
| Save system | `src/core/save.ts`, `src/core/store.ts` | localStorage, written after every change; works without storage too |
| Localisation | `src/core/i18n.ts` | interface strings in one table; content strings are `{ en, zh }` |

## Photographs

Every photograph is a real place, taken by a real person, under a free licence. `assets-src/picks/<city>.json`
maps each photo key to a source image; `node scripts/fetch-photos.mjs <city>` downloads it, converts it to WebP in
two sizes, and records title, author, licence and source page in `src/content/photos.json`. That file is the
attribution manifest shown in the in-game credits (Menu → Photo credits).

Two sources are supported:

- **Open Images** (`{ "oi": "train/<id>" }`): Flickr photographs under CC BY 2.0. `scripts/openimages.mjs`
  searches the dataset index by title and builds contact sheets. The index CSVs (about 700 MB) are not in the
  repository; the script header says where to get them.
- **Wikimedia Commons** (`{ "file": "File:….jpg" }`): `scripts/commons.mjs` lists categories and checks licences
  (CC0, public domain, CC BY, CC BY-SA only). Commons rate-limits cloud addresses heavily, so V0.1 was sourced
  from Open Images; Commons originals are higher resolution and are the natural upgrade path.

```bash
node scripts/openimages.mjs sheet "fushimi inari|torii" sheet.jpg 24
```

```bash
node scripts/fetch-photos.mjs kyoto
```

```bash
node scripts/validate.mjs
```

## Adding a city

1. Write `src/content/cities/<id>.ts` following `docs/CONTENT_GUIDE.md`.
2. Add it to `CITIES` in `src/content/world.ts`.
3. Choose photographs for its photo keys in `assets-src/picks/<id>.json` (see `docs/PHOTO_GUIDE.md`) and run the fetch script.
4. `node scripts/validate.mjs <id>`.

## Future AI characters

`src/core/dialogue/provider.ts` defines the contract and the structured `NpcContext` (character profile, place,
culture, time, weather, travel history, previous topics, relationship, available actions).
`FutureAIDialogueProvider` shows where a model would plug in. It is disabled and contains no network code.
