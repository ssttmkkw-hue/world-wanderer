# Sourcing photographs

Each group (a city id, or `world`) has photo keys with hints. For every key, choose one real photograph and record
it in `assets-src/picks/<group>.json`:

```json
{ "gion": { "oi": "train/2ecac85f7dca3ed6", "pos": "50% 60%" } }
```

`pos` is optional CSS object-position (use it when the subject is off-centre; the image is cropped to fill both
wide desktop screens and tall phone screens, so the subject should survive a centre crop either way).

## Source: Open Images

Open Images is a public dataset of about 1.9 million Flickr photographs, all CC BY 2.0, indexed by the title the
photographer gave them. The index is searched locally and images download quickly, so look at a lot of candidates.

```bash
export NODE_USE_ENV_PROXY=1 NODE_NO_WARNINGS=1
node scripts/photo-hints.mjs <group>                      # keys and hints
node scripts/openimages.mjs search "fushimi inari|torii" 40    # list matches: regex on the title, case-insensitive
node scripts/openimages.mjs sheet "arashiyama|bamboo" /tmp/claude-0/s/764777360488/scratchpad/prev/<group>-a.jpg 24 0
#   → a contact sheet of 24 matches (4 per row) with their ids; Read the jpg to look. Last number is the offset for the next page.
node scripts/openimages.mjs view train/2ecac85f7dca3ed6 /tmp/claude-0/s/764777360488/scratchpad/prev/<group>-x.jpg   # one image at full size
node scripts/fetch-photos.mjs <group>                     # convert everything in the picks file, update the manifest
```

Search tips: titles are whatever the photographer typed, in any language. Try the place name, its local-language
or native-script name (伏見稲荷, 錦市場, Köprü, วัดอรุณ), neighbouring words ("gion", "geisha", "kiyomizu"), the dish
name, and generic words combined with the city ("kyoto.*street|street.*kyoto"). Matches are sorted with the
largest original files first, which tends to put better cameras at the top; page through with the offset.
Wikimedia Commons (`scripts/commons.mjs`, picks of the form `{ "file": "File:….jpg" }`) is also supported by the
pipeline but currently rate-limits this network to the point of being unusable: do not call it.

## What makes a good pick

- Landscape orientation only (sheets mark portrait images in red; the fetch script rejects them).
- It must really be the place or dish named: check the title, and look at the picture. If the exact subject is
  not in the dataset, use the nearest honest substitute (the same place from another angle, a neighbouring spot,
  the same kind of interior in the same city or country) and list the substitution in your report. Never use a
  different city's landmark.
- Photographic quality matters most: good light, level horizon, sharp, no watermarks, borders, date stamps,
  fisheye/360° panoramas or heavy HDR. Atmosphere over documentation. Avoid crowds, posed people and
  identifiable faces as the subject.
- Images are 1024 px on the long side and are enlarged for the screen, so prefer crisp, well-exposed photographs
  with a clear subject; fine busy detail and noisy night shots enlarge badly.
- Open the full-size `view` of every location and window photo before committing to it. Variety across a city:
  do not pick five photos that look alike.
- Night keys (`*-night`) must be real night or blue-hour photographs.
