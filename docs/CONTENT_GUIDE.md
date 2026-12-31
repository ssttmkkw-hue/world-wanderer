# Writing a city for World Wanderer

A city is one TypeScript module: `src/content/cities/<id>.ts`, exporting `const city: CityDef` as default
(`import type { CityDef } from '../../core/types'`). Read `src/core/types.ts` first: the comments there are the spec.
Nothing else in the app needs to change when a city is added, apart from one line in `src/content/world.ts`.

## What the experience should feel like

The player has really arrived somewhere. They wake in a room, look out of the window, walk out into streets
they do not know, find somewhere to eat, talk to people who live there, ride something, watch the light change,
and go back to sleep. No quests, no score. Write like a good travel essayist, not like a brochure:

- Second person, present tense, concrete senses: what the air smells like, what is making that sound, what the
  light is doing. One precise detail beats three adjectives. No superlatives ("breathtaking", "must-see").
- Be accurate. Real place names, real dishes, plausible real prices in local currency, real customs.
  If you are not sure of a fact, leave it out.
- Narration (`desc`) is 1–2 sentences. Hotspot `text` is 1–3 sentences. NPC reply beats are 1–3 sentences each.
- Every string is `{ en, zh }`. Chinese is Simplified, written naturally (not translated word for word), with
  full-width punctuation. Keep local-language words where a traveller would hear them (e.g. おおきに, bonjour),
  with the meaning clear from context.

## Locations

- Form one connected graph. Links must be declared in **both directions** (A→B and B→A).
  Most links are `walk` (3–15 min). Use other modes where real: bus, metro, tram, train, taxi, ferry, cablecar,
  bike, boat. Give paid modes a `fare` in local currency.
- One location is the lodging (`kind: 'lodging'`, id = `lodgingLoc`). Give it a hotspot with `id: 'window'`
  and a `photo` (the view from the window) and text for looking out. Sleeping and resting are provided by the
  engine at lodging locations automatically.
- One location is `arrivalLoc` (usually the main station), kind `transit`.
- Give locations `descBy` for at least `sunset`/`evening`/`night` where the place really changes, and
  `descWeather.rain` for outdoor places. Use `photoBy` for an actual night photograph at the 3–5 places where
  night matters most (lantern-lit street, illuminated landmark, night market). The engine colour-grades the day
  photo for other slots, so not everything needs a variant.
- `open` hours for shops, cafés, restaurants, temples with gates, markets. Streets and viewpoints never close.
- 1–2 `hidden: true` locations per full city, revealed by an NPC topic or event effect (`{t:'reveal', loc}`).
  A hidden location still needs links both ways; the engine hides links to unrevealed places.
- Hotspots: 2–4 per location. Small true details: a noren curtain, a zinc counter, a tram bell, a cat on a wall.
  Attach a `culture` id to some so they unlock culture cards. Positions are % of the screen; keep x between 12
  and 88 and y between 22 and 62 so they stay clear of the interface, and spread them apart.
- `map` coordinates (0–100) should roughly follow real geography (north up) and be at least 9 apart.
- `ambience` must be an `AmbienceId`. `fx` sparingly (petals in Kyoto spring, mist at a waterfall, aurora on one
  Icelandic night view, steam in a geothermal area or over a noodle stall).

## People

NPCs are people, not information kiosks. Each needs a life: where they grew up, what they are tired of, what
they are proud of, an opinion, a habit of speech. Most conversations should exist only because meeting people is
part of travelling.

- `where`: one or more places/time slots. Staff are at their workplace during opening hours; others move
  (a retiree on the river path at dawn and in the tea house in the afternoon). x/y as for hotspots.
- `greet.first` for the first meeting; `greet.again` (2–3 lines) must show they remember the player.
- `topics`: 6–9 top-level topics per NPC, most with 1–3 `follow` topics (follow-ups can nest once more).
  Cover a mix: food, everyday life, a personal story, a local tradition, weather/season, an opinion about
  tourists or change, a recommendation, something funny or unexpected. Use `if: {minMet: 1}` for a couple of
  topics that only open on a later visit, and `if: {slots: [...]}` / `{weather: ['rain']}` for contextual ones.
- `keywords`: 3–8 lowercase words per topic in both languages (`['food','eat','breakfast','吃','早餐']`) so a
  typed question can find it.
- `quote`: on the 2–4 best answers, the single line worth keeping in a travel journal.
- Effects: at most a few per NPC. One NPC per city reveals a hidden place; one suggests another city
  (`{t:'suggest', city}` with ids `kyoto paris lauterbrunnen istanbul bangkok reykjavik`); some unlock culture cards.
- `fallback` (3 lines): in-character deflections for questions they cannot answer. `farewell` (2–3 lines).
- `voice`: one English sentence describing how they speak (for a future AI provider; unused in V0.1).

Example (shortened):

```ts
{
  id: 'okami', name: { en: 'Mrs. Fumiko Tanabe', zh: '田边富美子' },
  role: { en: 'Innkeeper, third generation', zh: '旅馆女将，第三代' },
  bio: { en: 'Runs the machiya inn her grandmother opened in 1952. Up at five; knows every guest’s tea preference by the second morning.', zh: '经营着祖母1952年开张的町屋旅馆。每天五点起床，住到第二天早晨，她就记得每位客人喝什么茶。' },
  voice: 'Polite Kyoto understatement, dry humour, never says no directly.',
  where: [{ loc: 'inn', slots: ['dawn', 'morning', 'evening', 'night'], x: 30, y: 48 }],
  greet: {
    first: { en: 'Ah, you found us. The lane confuses even the taxi drivers. Shoes off here, please. I’ll bring tea.', zh: '啊，您找到了。这条巷子连出租车司机都会迷路。请在这里脱鞋，我去泡茶。' },
    again: [
      { en: 'Welcome back. You walked a lot today. I can tell from the way you take off your shoes.', zh: '您回来了。今天走了不少路吧，看您脱鞋的样子就知道。' },
    ],
    bySlot: { dawn: { en: 'You are up early. The river is best before seven. Nobody there but herons.', zh: '起得真早。七点前的河边最好，除了白鹭什么人都没有。' } },
  },
  topics: [
    {
      id: 'house', ask: { en: 'How old is this house?', zh: '这栋房子有多少年了？' },
      keywords: ['house', 'old', 'inn', 'machiya', 'history', '房子', '历史', '町屋'],
      reply: [
        { en: 'About a hundred and ten years. It was a kimono merchant’s house. Narrow at the front, deep at the back. We call that an eel’s bed.', zh: '大概一百一十年。原本是和服商人的家。门面窄，进深长，我们叫它“鳗鱼的睡床”。' },
        { en: 'They taxed houses by the width of the street front. So Kyoto people built long. We have always been careful with money.', zh: '以前按临街的宽度收税，所以京都人就把房子往深里盖。我们向来精打细算。' },
      ],
      culture: undefined,
      effects: [{ t: 'culture', id: 'machiya' }],
      quote: { en: 'We call that an eel’s bed.', zh: '我们叫它“鳗鱼的睡床”。' },
      follow: [ /* … */ ],
    },
  ],
  fallback: [{ en: 'Hm. That I could not say. Ask me about tea and I am more useful.', zh: '嗯，这个我可说不好。问我茶的事，我还有点用。' }],
  farewell: [{ en: 'Take an umbrella. Kyoto sky changes its mind.', zh: '带把伞吧。京都的天说变就变。' }],
}
```
(`culture: undefined` above is only illustration; topics have no `culture` field — use `effects`.)

## Food

Venues attach to a location (`loc`). A venue has `intro`, optional `seats` (counter / window / terrace, each with
a line of atmosphere), and a `menu` of 3–5 dishes with real local names (`native`), honest local prices, a sensory
`desc` of what arrives, and a `note` of cultural explanation (how it is eaten, why it exists). Each dish needs
its own `photo` key. Restrict breakfast dishes etc. with `slots`.

## Rides

A `RideDef` is a short skippable cinematic: 2–4 frames, each a photo, a caption (one sentence) and an ambience.
Every city needs `arrivalRide` (airport → city, ending near `arrivalLoc`), and scenic links should reference rides
(`link.ride`), declared on both directions of the link.

## Events

City-specific `EventDef`s: small things that happen on arrival at a location. Natural, never dramatic. Give
`if` (slots, weather, `kinds`, `locs`), a `chance` (0.15–0.5), usually `once: true`, and 0–2 `choices`, each
with an optional `result` line and effects. The engine also has ~20 generic templates, so write only what is
particular to this city.

## Culture cards

`culture: Record<id, {title, text}>`: 2–4 sentences each, things a visitor actually wonders about. Unlocked via
`{t:'culture', id}` effects or `hotspot.culture`.

## Photos

Every photo key used anywhere must appear in `photos` with a precise English hint describing the real
photograph wanted, e.g. `'gion-night': 'Hanamikoji street in Gion, Kyoto at night, lanterns lit, wet pavement, few people, landscape'`.
Keys are lowercase-kebab, unique within the city. Prefer subjects that certainly exist as freely licensed
photographs on Wikimedia Commons (real places, real dishes). Landscape orientation. No people as the main subject.

## Checklist

- `npx tsc --noEmit` passes.
- Every `link.to`, `venue.loc`, `venue.host`, `where.loc`, `reveal.loc`, `goto.loc`, `culture` id, `ride` id and
  photo key resolves. (`node scripts/validate.mjs` checks this if present; otherwise check by hand.)
- All links are bidirectional; every location is reachable from `arrivalLoc`.
