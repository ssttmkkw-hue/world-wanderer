# Photo sourcing notes (V0.1)

Reports from the photo selection pass, kept so that substitutions are on record. Where the exact subject was not available under a free licence, the nearest honest substitute was used; these are the first candidates to replace.

## World map

Group "world": 8 of 8 keys have a photo. `node scripts/fetch-photos.mjs world` ran with every line ✓, and I looked at all 8 final `-s.webp` files; none needed replacing.

Picks are in assets-src/picks/world.json; outputs are in public/assets/photos/world/.

Missing keys: none.

Substitutions and deviations from the hints:
- tgv → `train/1cf6f4f60d6367e3`: an SNCF TGV Duplex (set 713) at the platform under the iron-and-glass train shed, in standard SNCF blue/silver livery rather than Lyria livery. The title does not name the station; I identified it as Paris Gare de Lyon from the architecture. The only Lyria-liveried set in the dataset (SBB logo, TGV POS 4406) is a dull side-on shot at what looks like a different Paris station.
- train-window → `train/c146d861e47aec32`: titled "on the Glacier Express" — a Swiss alpine valley with a village, church and snow peaks, shot from the train. It is not Lake Thun; the dataset has no usable from-the-train Lake Thun photo. There is a faint window reflection at the left edge.
- gate → `train/d8c6c4f70fba2e12`: an ANA 747 at the gate seen through terminal window mullions, in soft low light rather than a true dawn or dusk sky.
- window-night → `train/8f58df04acc3b1f4`: a city grid of lights under the wing at deep blue hour, not full black night (the title says Miami; nothing in the frame identifies it).
- departures → `train/0d0f3f991163373d`: Munich Airport hall with a large board and travellers with luggage. The board reads "Abflug / Departures", so it visibly identifies a German airport — flag if the caption implies a different origin.
- title → `train/4629fb36a2b27981`: a tree-lined road into low golden sun. The road is straight, not winding; I chose it over the winding-road candidates because they were in flat grey light.

`pos` is set on departures (50% 15%, keeps the board in wide crops), gate (55% 45%), window-night (50% 65%), tgv (65% 50%, keeps the nose) and train-window (55% 60%).

Strongest three:
1. window — crisp wing over scattered white clouds with a deep blue sky.
2. departures — exactly the hint, with a sharp board and good depth.
3. title — real golden-hour atmosphere.

Least happy with:
1. window-dusk (`train/ab1c9edca98a2b0b`) — good pink cloud deck and wing silhouette, but a small, soft phone original that will look soft enlarged.
2. window-night — slightly noisy, and blue hour rather than night.
3. tgv — documentary midday light and no Lyria livery.

## Bangkok

Bangkok: 38 of 38 keys have a photo. `node scripts/fetch-photos.mjs bangkok` ran with no ✗ lines. Picks are in assets-src/picks/bangkok.json.

The dataset has no Yaowarat-at-night, Chinatown Gate, Airport Rail Link, BTS interior, Lumphini-by-day or several of the dishes, so 17 keys are substitutes, listed below.

**Substitutions (key → what the photo actually shows)**
- hotel-room → a real "Bangkok Hotel Room": warm yellow light, window on the left looking into a glazed bathroom, no city view.
- bts-station → an empty BTS platform with tracks and towers; not Saphan Taksin, no river or bridge.
- sathorn-pier → the cross-river ferry signed "Taksin – Sathorn – BTS" in front of the pier buildings and riverside towers; no express boat, and Taksin Bridge is out of frame.
- wat-arun → the central prang from inside the grounds behind the red fence; there is a floodlight mast and some scaffolding right of centre, and the sky is cloudy-bright rather than blue.
- wat-arun-sunset → Wat Arun floodlit at blue hour under a stormy sky, from across the river; not an orange silhouette.
- flower-market → a garland stall titled "Flower market, Bangkok": jasmine and rose garlands close up, no orchids or marigold piles.
- yaowarat-night → a Bangkok night street market (fruit stall under umbrellas, fairy lights); it is not Yaowarat and has no Chinese neon.
- lumphini → Lumphini Park at dusk with lit towers behind the trees; no lake, not daytime.
- khlong-bang-luang → wooden stilt houses on a Bangkok waterway with a vendor's boat (titled "River shopping, Bangkok"); no boardwalk or Artist's House.
- khlong-coffee → a wooden stilt house with a planted deck and tin roof over the water (titled "Homes along the river"); no stall or tables.
- dish-moo-ping → skewers on a long charcoal grill at a Bangkok street stall; the title says satay.
- dish-cha-yen → two tall glasses of Thai iced tea on a restaurant table; dark amber without the milk, and the window behind shows a non-Thai street.
- dish-kuay-jap → a Thai noodle soup with roast duck and crispy pork in clear broth; egg noodles, not rolled rice noodles.
- dish-pandan-toast → a kaya toast set (toast squares with a dish of green pandan-coconut kaya, tea, soft eggs) at Ya Kun, a Singapore-style chain; not a Thai filled bun.
- dish-bua-loy → a single tang yuan dumpling in clear syrup in a blue-and-white bowl.
- dish-pomegranate → a crate of whole pomegranates at a market; no juice bottles or cart.
- ride-arl → a BTS Skytrain on its viaduct above traffic at Silom; not the Airport Rail Link.
- ride-boat-pier → an orange-flag Chao Phraya Express Boat under way, packed with passengers, with a bridge behind; not docking.
- ride-bts-train → a BTS train approaching a platform crowded with waiting passengers.
- ride-bts-inside → a platform view with one train standing and another arriving, backlit; not a carriage interior.
- ride-tuktuk-night → a panned shot of a tuk-tuk at night under an overpass with blurred lights; location not stated in the title.
- ride-chinatown-gate → a daytime Bangkok Chinatown street (umbrella stalls, red Chinese/Thai banners, tuk-tuks); the gate itself is not shown and it is not night, so it contradicts the "lit gold" caption.

**As hinted, no substitution:** hotel-window, rooftop-night, soi-day, soi-night, flower-market-night, yaowarat-day, monitor-lizard, dish-kra-pao, dish-som-tam, dish-mango-sticky-rice, dish-hoi-tod (square original), ride-airport, ride-bts-city, ride-boat-river (tug with barges), ride-boat-watarun, ride-tuktuk.

**Strongest three**
- rooftop-night: blue-hour aerial of the Chao Phraya bend with lit towers and boats.
- ride-tuktuk: a tuk-tuk head-on in wet night traffic, headlights on.
- soi-night: a lit street-food stall with a Thai signboard, grilled fish and bare bulbs.

**Least happy with**
- ride-chinatown-gate: wrong subject and wrong time of day for the caption.
- yaowarat-night: dark, generic night market, not Chinatown.
- dish-cha-yen: no milk, and visibly not in Thailand; ride-bts-inside is a close fourth.

**Cropping:** `pos` is set on soi-day, wat-arun, wat-arun-sunset, lumphini and dish-cha-yen.

**Hotspots:** in src/content/cities/bangkok.ts I changed only numeric x/y values: 32 hotspots across the 10 locations and 7 NPC `where` entries. All are within x 12–88 and y 22–62. The diff is 39 lines, all x/y. Examples: the hotel window dot now sits on the window at the left, bus-one on the orange bus, gold-shop on the red 大金行 signs. Dots were placed against the daytime photo of each location, so they fit the night variants (soi, flowers, yaowarat) less precisely.

## Reykjavik

Group "reykjavik": 37 of 37 keys have a photo. `node scripts/fetch-photos.mjs reykjavik` ran with no ✗ lines. None missing.

Files:
- assets-src/picks/reykjavik.json
- public/assets/photos/reykjavik/ (74 files)
- src/content/cities/reykjavik.ts (only numeric x/y changed, on 42 hotspot and NPC `where` lines)

Exact matches, no substitution: window-esja, hallgrimskirkja-night, old-harbour, sun-voyager, seljalandsfoss, strokkur, blesi-pool, dish-plokkfiskur, dish-skyr, dish-kaffi, ride-hellisheidi, ride-lowland-horses, ride-eyjafjoll, ride-thingvellir, ride-haukadalur.

Substitutions (key → what the photo actually shows):
- guesthouse-room → a bright Scandinavian hotel bedroom (Avenue Hotel, Copenhagen), not an Icelandic guesthouse or attic; no people.
- bsi-terminal → Reykjavik city bus station with yellow Strætó buses (titled "Reykjavik Bus Station"), not BSÍ or Flybus coaches.
- skolavordustigur → titled "Looking down Skólavörðustígur": the right street, but looking downhill, so the church is not in frame (the evening/night variant shows it).
- geothermal-pool → Mývatn Nature Baths in north Iceland (outdoor geothermal pool with hut and steam), not a Reykjavik neighbourhood pool.
- grotta → Reykjavik seafront at dusk with black shore rocks and calm water (titled "Reykjavik Skyline"); there is no lighthouse. The dataset has no landscape Grótta or other Icelandic lighthouse.
- grotta-aurora → green aurora over a lone house at Höfn, Iceland; no lighthouse or sea.
- seljalandsfoss-behind → titled only "Iceland Waterfall": a view beside the falling curtain with a person on a grass mound, not from fully behind. The one true from-behind shot has a watermark strip.
- gljufrabui → an untitled-location "Canyon Waterfall": a narrow mossy gorge with a waterfall and stream; right look, not verified as Gljúfrabúi.
- reynisfjara → Vík-area black beach with surf, sea stacks and basalt cliff, titled only "Iceland"; it carries a thin photographer credit strip along the bottom edge.
- reynisfjara-columns → Svartifoss basalt columns at Skaftafell (Icelandic hexagonal columns around a waterfall), not Hálsanef.
- seljavallalaug → bathers in the hot stream at Landmannalaugar under lava hills; no concrete pool or hut.
- dish-humarsupa → "Icelandic Fish Soup", an orange creamy bisque with cream and dill; no bread in frame.
- dish-fish-of-day → white fish fillets with lemon slices in a cast-iron pan; not plated with potatoes.
- dish-rye-trout → a Reykjavik breakfast plate with smoked salmon and egg on dark rye, plus other items.
- dish-kleina → a plate of twisted cardamom pastry knots (Italian "anelli dolci al cardamomo"), baked rather than fried kleinur.
- dish-snudur → a tray of generic cinnamon rolls.
- ride-keflavik-lava → mossy lava field by the sea in Iceland, with a small figure; location not stated.
- ride-reykjanesbraut → a coastal road with a car under a cliff at Berunes, east Iceland.
- ride-reykjavik-skyline → view from Perlan: Hallgrímskirkja above the town, lupins and trees in the foreground; Esja barely visible.
- ride-skogafoss → Skógafoss seen from the top edge with a rainbow, not from across the plain.
- ride-dyrholaey → three puffins on the Dyrhólaey cliff edge above the sea; no arch or black sand.
- ride-laugarvatn → a steaming geothermal stream in west Iceland, not Laugarvatn.

Hotspots: all within x 12–88 and y 22–62, at least 12 apart per location. Two compromises:
- On the Skólavörðustígur day photo the "church" dot sits in the sky above the street end, because the church only appears in the night photo, where the dot is on the spire.
- At Grótta the "causeway" dot sits on the shoreline, since there is no causeway in the substitute photo.

Strongest three: old-harbour (boats under storm light with Esja behind), hallgrimskirkja-night (blue hour, floodlit, with the Leifur statue), window-esja (rooftops and snow-streaked Esja framed by a tower window). sun-voyager at sunset is close behind.

Least happy three: reynisfjara (credit strip on the bottom edge, visible on tall screens), grotta (no lighthouse), guesthouse-room (a hotel room rather than a cosy guesthouse). dish-plokkfiskur is also weak: a flash-lit restaurant snapshot, but the only real one in the dataset.

## Kyoto

KYOTO photo report

Coverage: 45 of 45 keys have a photo (fetch run clean, no ✗ lines; photos.json merged). Picks: assets-src/picks/kyoto.json. Files: public/assets/photos/kyoto/. Missing keys: none.

Hotspots: in src/content/cities/kyoto.ts only numeric x/y of hotspots and NPC `where` entries were changed (33 lines). Checked by script: all x within 12-88, y within 22-62, every pair in a location (hotspots + NPCs) at least 12 apart; tsc reports no errors in kyoto.ts. Placement was verified on overlay renders of every location photo (/tmp/claude-0/s/764777360488/scratchpad/prev/kyoto-ov-final.jpg). Where a location has day and night photos the dots are a compromise between the two.

Substitutions (key → what the photo actually shows); the Open Images index is thin for Kyoto specifics:
- inn-window → Daisen-in (Daitoku-ji) courtyard garden with camellia seen from a veranda; a temple courtyard, not a machiya tsuboniwa
- shirakawa-night → the illuminated weeping cherry in Maruyama Park at night (a few minutes from Shirakawa; no canal visible)
- hanamikoji → Hanamikoji at early dusk with lanterns lit, a few pedestrians and a scooter (not full daylight)
- yasaka-pagoda → rooftops, bamboo blinds and paper umbrellas of the Sannenzaka/Ninenzaka lane beside the pagoda; the pagoda itself is not in frame (the only landscape pagoda shots had a posed person or were portrait)
- yasaka-dusk → Higashiyama houses in golden sunset light with only the pagoda's spire visible at the top
- teahouse → Entoku-in (Kodai-ji) tatami room open to a moss and rock garden; a temple room, not a tea house interior
- nishiki → a single fish stall in Nishiki Market with its fishmonger; not the arcade/roof view
- shokudo → sushi counter with chef in Gion (a sushi bar, not a plain shokudo)
- inari-night → lit hanging lanterns at Fushimi Inari at night (close-up, not the torii tunnel)
- inari-yotsutsuji → wide view over Kyoto from a wooded hillside, titled only "Kyoto"; exact viewpoint unverified
- togetsukyo-dusk → Arashiyama riverside at blue hour: weir, cherry branches, lit restaurant; the bridge is not in frame
- dish-yudofu → tofu simmered in a clay pot with broth and scallions (not confirmed as Kyoto yudofu)
- dish-dashimaki → sliced rolled omelette (tamagoyaki) on a cutting board with a knife, not plated
- dish-sakuramochi → wagashi shop display case showing sakura-mochi beside kusa-mochi and warabi-mochi with price tags; no single plated sakuramochi exists in the index
- dish-warabimochi → matcha warabimochi with a bowl of matcha (green variety with cream and cherry, not the classic kinako one)
- dish-dango → mitarashi dango skewers on a lacquer tray (not three-colour hanami dango)
- dish-obanzai → Kyoto set meal of rice, soup, pickles and small dishes on lacquer; generic teishoku rather than labelled obanzai
- dish-nishin-soba → bowl of hot soba in broth with greens (toshikoshi soba); no herring
- dish-takenoko-gohan → bamboo shoot and maitake mixed rice, tight close-up
- ride-kix → grey Osaka Bay at dusk (the water the airport line crosses), no airport or bridge visible
- ride-toji → To-ji pagoda seen from the temple grounds with bare trees, not from the train
- ride-randen-omiya → purple Randen tram at Randen-Tenjingawa stop, not Shijo-Omiya terminus
- ride-randen-arashiyama → purple Randen car at Arashiyama station; no Kimono Forest
- ride-keihan-gion → Shijo-dori street scene: red/wooden Ichiriki-style wall, crossing, pedestrians; no Keihan station
- ride-keihan-train → green JR Nara-line train at Tofukuji station (not a Keihan train; same corridor)
- ride-keihan-inari → the vermilion gate of Fushimi Inari shrine rather than the Keihan station platform

Exact or near-exact: inn-room (Hiiragiya ryokan room), shirakawa, hanamikoji-night, kamogawa, kamogawa-dusk, kyoto-station, kyoto-tower-night, inari-torii (one walker seen from behind at bottom), bamboo, togetsukyo (man sitting on the bank in foreground), dish-asagohan, dish-okayu, dish-matcha, dish-kitsune-udon, dish-oyakodon, ride-haruka, ride-kyoto-platform, ride-randen-street.

3 strongest:
1. shirakawa — cherry blossom over the canal with machiya fronts
2. togetsukyo-dusk — blue-hour weir with lit riverside restaurant
3. inn-room — ryokan room with low table, shoji and garden (also very good: inari-torii, dish-matcha)

3 least happy with:
1. ride-keihan-gion — flat overcast street scene with wires and pedestrians, not a station
2. dish-sakuramochi — shop display case with price tags instead of a plated sweet
3. shirakawa-night — wrong spot (Maruyama Park tree), modest resolution with a festival lantern and sign in the foreground (also weak: nishiki stall instead of arcade, yasaka-pagoda without the pagoda)

Note: several originals are only 1024 px wide (inn-room, shirakawa-night, togetsukyo, ride-randen-street, ride-randen-arashiyama), so they are upscaled to 1600 and slightly soft.

## Paris

Paris: 48 of 48 keys have a photo. All are Open Images, CC BY 2.0, and the fetch script ran with no ✗ lines. Picks are in assets-src/picks/paris.json, output in public/assets/photos/paris/ (96 files).

Missing keys: none. About a third are substitutions, because the dataset has no usable photo of the exact subject.

**Substitutions (key → what the photo actually shows)**
- hotel-room → a larger room at the Hôtel du Louvre, Paris (bed, red carpet, striped armchairs); the window is only a sliver at the left edge and there is no balcony rail.
- window-rooftops → zinc roofs and chimney pots in the 5th, shot from the Institut Henri Poincaré, under a grey sky; the dome in the distance is small and is probably Val-de-Grâce, not the Panthéon.
- contrescarpe → a different Left Bank square with café terraces under parasols, titled only "odeon" (I think Carrefour de l'Odéon, 6th, not confirmed). It has no fountain, is busy with seated people, and has scaffolding in the background. The only real Contrescarpe photo is a near-black dusk shot.
- cafe-interior → inside a glass-walled café on the Champs-Élysées with red wicker chairs and customers seen from behind; no zinc bar, mirrors or tiled floor.
- cafe-terrace → a row of wicker chairs and round tables on a Paris terrace under warm evening light, not spring daylight.
- bistro → a dim, red-lit "Parisian restaurant" with fairy lights and diners at the back; no banquettes or chalkboard.
- metro-station → Tuileries station (line 1) with a motion-blurred train arriving, not Cardinal Lemoine.
- metro-train → an MF 01 train on the open-air viaduct section at Barbès–Rochechouart, not an MF 67 underground.
- metro-interior → a tilted, low-resolution snapshot inside a Paris métro car (pole, ads, line map).
- rer-b → an RER A train at an underground platform.
- gare-du-nord → a close view of a TGV under the train shed; no Eurostar and little of the roof.
- quais → the bouquiniste stalls with a seated bookseller under the plane trees; Notre-Dame is not in frame (it is in quais-night).
- louvre-night → the pyramid at night with a red neon art installation running down it.
- montmartre-night → a black-and-white night close-up of the Sacré-Cœur façade.
- batobus → a glass-roofed sightseeing boat passing Notre-Dame; it may not be a Batobus.
- odeon-night → a quiet lamp-lit Paris side street at night (exact location unknown), not the theatre.
- pantheon-night → the Paris Panthéon in last orange sunset light with a renovation crane. This is not true night or blue hour, so it breaks the guide's rule for `*-night` keys.
- latin-quarter-night → a real Latin Quarter street at night, but with pedestrians in the foreground and dry paving.
- jambon-beurre → a ham baguette sandwich with frisée salad on a plate, from a London bakery.
- oeuf-mayo → American devilled eggs with paprika.
- blanquette → veal stew in a pale cream sauce with apples and potatoes; no rice or carrots.
- ile-flottante → a modern plated "Floating Island" (meringue, mango, tapioca, ice cream).
- kir → Kir Royale in flutes.
- steak-frites → the Relais de Venise plate (sliced steak in green sauce with fries).
- croque-monsieur → a close-up of a grilled ham and gruyère sandwich with a browned top; no salad.
- cafe-creme → a top-down cup of coffee with crema, titled "Cafe Paris".
- tartine → a breakfast tray at a brasserie in Nancy (baguette, croissant, jam, butter, coffee).
- abbesses → Place des Abbesses with the Guimard entrance small in the middle distance beside a carousel.

**Strongest three**
- quais-night: Notre-Dame lit above the Seine with reflections.
- pont-neuf: the bridge, the tip of the Île de la Cité with its willow, and barges.
- montmartre-steps: a wet stairway with iron lamp posts.

**Least happy with**
- metro-interior: tilted and low resolution.
- contrescarpe: wrong square, crowded.
- hotel-room: wrong character, and the window hotspot sits on a curtain at the frame edge.

pantheon-night is the other one to replace if a real night shot turns up.

**Other changes**
- `pos` set on hotel-room (30% 50%), window-rooftops (50% 70%) and cafe-terrace (65% 50%).
- In src/content/cities/paris.ts I changed only x/y numbers: 28 hotspots and 10 NPC `where` entries. A diff with coordinates masked is otherwise identical to the original.
- All coordinates are within x 12–88 and y 22–62, and at least 12 apart within each location.
- Day and night variants share coordinates, so quais, pontneuf, louvre and montmartre dots are compromises, placed mainly for the day photo.
- Several hotspots have nothing matching to sit on because of the substitutions (fountain at the square, zinc-bar/eggs/dog in the café, statues/board/piano at Gare du Nord); I put them on plausible surfaces.

## Istanbul

ISTANBUL: 38 of 38 keys have a photo. `node scripts/fetch-photos.mjs istanbul` ran with no ✗ lines. Picks: assets-src/picks/istanbul.json. Output: public/assets/photos/istanbul/.

Missing: none. Several keys are substitutes, because Open Images has no exact match.

Substitutions (key -> what the photo actually shows):
- zincirli -> a bunting-hung cafe courtyard in an Istanbul back street (umbrella, stools, graffiti); not Zincirli Han, and no han courtyard exists in the dataset
- window -> Blue Mosque minarets seen between lead domes, taken from Hagia Sophia; no shutters, no sea
- hotel-terrace -> rooftop bar of a Sultanahmet hotel at sunset, two seated guests from behind
- gulhane -> an Istanbul park with plane trees, lawn and a judas tree in bloom (titled only "Istanbul"); no tulips, no tea terrace
- setustu -> the Bosphorus from above the sea walls with a ferry; no tea garden tables
- sultanahmet / sultanahmet-night -> fountain with the Blue Mosque only; Hagia Sophia is not in frame (the night shot has Ramadan mahya lights between the minarets)
- eminonu-night -> Galata Bridge restaurants at night, not the Eminönü quay
- kadikoy -> Üsküdar market street (Asian side) with a grape and fruit barrow; no fish stalls
- kadikoy-night -> a narrow Istanbul restaurant street at night ("Istanbul by Nite"); the district is unverified
- lokanta -> a Sultanahmet restaurant seen through its lit window at night, cook at the counter
- galata -> the tower from below beside an apartment facade; no lane, no tram
- airport -> old Atatürk airport interior (Turkish Airlines newspaper desk), not the new Istanbul Airport
- metro-m11 -> Marmaray trains at an above-ground platform; no M11 metro photo exists
- halic-bridge -> the Golden Horn metro bridge seen from a hillside, not from on the bridge
- ferry-tea -> three tulip glasses of tea on a stone ledge, not on a ferry
- ferry-skyline -> Blue Mosque and Hagia Sophia from the water, hazy telephoto
- haydarpasa -> the station seen from a ferry deck with a seated passenger in the foreground
- tram-t1 -> a modern T1 tram at an outer stop, not in Sultanahmet
- tram-gulhane -> a T1 tram on a Sirkeci-type shopping street
- istiklal-tram -> two heritage trams on Istiklal by day, with pedestrians
- menemen -> served on a white plate, not in a copper pan
- bal-kaymak -> a Turkish breakfast table (cheese plate, small cream dollop, jams); no honey-and-kaymak photo exists
- karniyarik -> generic stuffed aubergine halves topped with grated cheese
- sutlac -> "Arroz con leche" in a clay dish with a burnt top; looks like fırın sütlaç but is Spanish
- mercimek -> "soup in istanbul", a pale yellow soup that is probably lentil

Strongest 3:
- sirkeci: platform side with pink brick, round windows, horseshoe arches and the Orient Express tables
- eminonu-sunset: fishing rods and the bridge railing against low sun on the Golden Horn
- sultanahmet-night: blue hour, lit Blue Mosque, coloured fountain (galata-night is a close fourth)

Least happy with 3:
- zincirli: wrong kind of courtyard entirely
- airport: bland interior of the wrong airport
- bal-kaymak: not the dish (karniyarik and metro-m11 are also weak)

Quality check: I viewed 16 final `-s.webp` files in a 16:10 crop with a grid; all were sharp and crops were acceptable. `pos` is set on 20 keys with off-centre subjects. The dish and ride outputs were judged from the source images only, not the final files.

Hotspots: in src/content/cities/istanbul.ts I changed x/y only, on 38 lines (hotspots in all 10 locations plus 7 NPC `where` entries). All are within x 12-88 and y 22-62 and at least 12 apart per location. No type-check errors were reported for the file.
- Sultanahmet: the bluemosque dot is now on the mosque at left; ayasofya points at the right edge, since Hagia Sophia is not in the photo.
- Gulhane: the erguvan dot is on the judas tree.
- Eminönü: yenicami, rods and boats sit on the mosque, the rods and the ferry.
- Lokanta: the NPC is at the cook.
- Poor anchors remain where the photo lacks the object: sirkeci `kart` (no ticket machine), hotel `window` (now on the sea horizon), `bookshelf`, galata `tunel`, and sultanahmet `obelisk` (on the fountain).

## Lauterbrunnen

LAUTERBRUNNEN PHOTOS: 38 of 38 keys have a photo; `node scripts/fetch-photos.mjs lauterbrunnen` ends with no ✗ lines. Nothing is missing, but Open Images is very thin for this valley (about 10 usable Lauterbrunnen/Wengen/Mürren frames; nothing titled Staubbach, Trümmelbach, Iseltwald, Wengernalpbahn, Grütschalp, Älplermagronen, Nussgipfel or Hobelkäse). 13 keys are the real subject; the other 25 are the substitutes listed below.

Picks: assets-src/picks/lauterbrunnen.json

REAL SUBJECT (13)
- staubbach: Lauterbrunnen with Staubbach Falls at full height, church and chalets. It is taken from the village, not from the meadow at the foot.
- murren: Mürren lane with chalets and snowy peaks.
- murren-sunset: evening light on Eiger/Mönch/Jungfrau (per the photographer's title).
- ride-wab-valley: view down into the Lauterbrunnen valley from above.
- ride-ship: passenger boat on Lake Brienz at Bönigen.
- ride-thunersee: Spiez castle and Lake Thun.
- ride-blm: the Mürren railcar with Eiger/Mönch/Jungfrau, but in snow, not spring.
- dish-rivella, dish-beer (glass of lager on a Jungfrau-region map), dish-fondue (red caquelon; a charcuterie plate shares the frame), dish-raclette (table-grill pans, potatoes), dish-rosti (with fried egg), dish-schale (Milchkaffee in a bowl cup; a paperback is in frame).

SUBSTITUTIONS (key → what the photo actually shows)
- room → pine "Zirbenzimmer" guest room in Bad Kleinkirchheim, Austria; very wide frame (900x423).
- window → the valley and Staubbach Falls seen from the slopes on the Wengen side, not over village rooftops.
- village → farm chalets under the cliff on the Lauterbrunnen valley floor; white overcast sky, no church or street. The only church-and-falls photo went to staubbach.
- village-night → Rheineck (canton St Gallen) old-town street at night with Christmas lights. No alpine village night shot exists in the dataset.
- stube → Stube of Hotel Bareiss, Black Forest, Germany: wood-panelled, with a green tiled stove.
- station → red Jungfraubahn train at the Kleine Scheidegg platform, not a green-and-yellow train at Lauterbrunnen.
- valley → an unidentified Swiss valley (title only "Switzerland"): cliff wall, meadows, barns, snowy peaks.
- trummelbach → Schwattenfall in the Tamina gorge, Pfäfers: a forest gorge waterfall, not inside the rock.
- hut → old "Swiss Barn" of wood and stone in a meadow under cliffs; location not stated.
- wengen → Wengernalpbahn train and chalets above the valley (titled "Lauterbrunnen", evidently the Wengen slope); the Jungfrau is in cloud.
- terrace → viewing terrace with a bench facing the Jungfrau wall ("hiking Jungfrau" series); no restaurant tables.
- iseltwald → Lake Brienz from the shore with a wooded peninsula in the distance; no castle or jetty.
- ride-zrh → SBB train at the platform in Olten.
- ride-bob → red Matterhorn Gotthard Bahn narrow-gauge train at Göschenen.
- ride-valley → farm track into a steep Swiss mountain valley (title "Mountains, mountains"; location unverified).
- ride-wab-station → red Jungfraubahn railcar and rack track at Kleine Scheidegg under the Jungfrau.
- ride-wab-wengen → Jungfraubahn train below Eiger and Mönch at Kleine Scheidegg.
- ride-cabin → Schilthorn cable car cabin at Gimmelwald (same valley wall, other cableway).
- ride-winteregg → Jungfrau from Männlichen over a green meadow; no crocuses or track.
- ride-lake → Lake Brienz from the quay behind a flower box, not from a boat deck.
- ride-iseltwald → turquoise Brienzersee framed by autumn trees.
- dish-meringue → a pavlova with cream and berries.
- dish-aelplermagronen → baked macaroni cheese in enamel dishes.
- dish-hobelkaese → a mixed cheese board on wood.
- dish-nussgipfel → almond croissant with coffee cups.

HOTSPOTS
I moved the x/y of all 36 hotspots and the 9 NPC `where` entries in src/content/cities/lauterbrunnen.ts onto sensible features of the new photos (43 lines changed; two entries already fitted). Only numbers changed, all within x 12-88 and y 22-62 and at least 12 apart. I placed them from gridded previews of the -s.webp files and did not check them in the running app. Where the substitute lacks the narrated object, the dot sits on the nearest plausible thing: the village "church" on a small chalet, the station "clock" on a catenary mast, the Wengen "Jungfrau" on a cloud-capped peak.

STRONGEST 3
1. staubbach: the falls, church and chalets under a dramatic sky.
2. murren: crisp chalet lane with the peaks behind.
3. stube: warm panelled room with the tiled stove, even though it is in Germany.

LEAST HAPPY 3
1. village-night: wrong region and Christmas lights, against a spring narration of floodlit falls.
2. station: a red Jungfraubahn train where the text describes green-and-yellow trains at Lauterbrunnen; ride-wab-station and ride-wab-wengen are also red Jungfraubahn shots, so three frames look alike.
3. village: dull white sky and no church; trummelbach is close behind, being an open forest waterfall instead of the gorge interior.
