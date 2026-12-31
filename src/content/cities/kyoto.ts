import type { CityDef } from '../../core/types';

/**
 * Kyoto in early April. Cherry blossom week, cool mornings, a small machiya inn off the
 * Shirakawa canal in Gion. The inn, the tea house and the shokudo are invented; streets,
 * shrines, stations, fares and dishes are real.
 */
export const city: CityDef = {
  id: 'kyoto',
  name: { en: 'Kyoto', zh: '京都' },
  country: { en: 'Japan', zh: '日本' },
  tagline: {
    en: 'Wooden lanes, a canal under cherry trees, and a city that lowers its voice.',
    zh: '木格子的巷子，樱花下的水渠，一座说话轻声的城市。',
  },
  intro: {
    en: 'Kyoto was the capital for a thousand years and still behaves like someone who does not need to prove it. In early April the cherry trees along the canals and the river open for about a week, mornings are cold enough for a jacket, and most of what matters is found on foot in the lanes east of the Kamo River.',
    zh: '京都做了一千年的都城，至今仍是一副不必向谁证明什么的样子。四月初，水渠和河岸的樱花大约只开一个星期，清晨还得披件外套，而这座城市真正要紧的东西，大多藏在鸭川以东那些只能步行的巷子里。',
  },
  lat: 35.01,
  lon: 135.77,
  currency: { code: 'JPY', symbol: '¥', perUsd: 150 },
  climate: { cloudy: 0.25, rain: 0.2, fog: 0.03, snow: 0 },
  music: 'koto',
  hub: { en: 'Kansai International Airport', zh: '关西国际机场' },
  arrivalLoc: 'station',
  arrivalRide: 'haruka',
  lodgingLoc: 'inn',
  lodgingRate: 16000,

  /* ───────────────────────── locations ───────────────────────── */

  locations: [
    {
      id: 'inn',
      name: { en: 'Tsubaki-an, a machiya inn', zh: '椿庵 · 町屋旅馆' },
      kind: 'lodging',
      photo: 'inn-room',
      desc: {
        en: 'A six-mat room: tatami, a low table, paper screens that turn the daylight to milk. The house smells of cedar and of rice cooking somewhere downstairs.',
        zh: '六叠大的房间：榻榻米、一张矮桌，纸拉门把日光滤成了牛奶色。屋里有杉木的味道，楼下不知哪里正煮着米饭。',
      },
      descBy: {
        dawn: {
          en: 'Grey light behind the paper screens. Below, someone slides a wooden door open as quietly as a wooden door allows.',
          zh: '纸拉门后透着灰白的光。楼下有人拉开木门，动作轻得不能再轻，木门还是响了一声。',
        },
        evening: {
          en: 'The futon has been laid out while you were gone, the corner of the quilt folded back. A lamp is on in the garden.',
          zh: '你出门的时候，被褥已经铺好，被角折起一道。院子里亮着一盏灯。',
        },
        night: {
          en: 'The house ticks as it cools. Far off a bicycle brake squeals, and then there is nothing at all.',
          zh: '房子凉下来，木头偶尔咯的一声。远处有辆自行车刹了一下，然后什么声音都没有了。',
        },
      },
      descWeather: {
        rain: {
          en: 'Rain runs down the chain that hangs from the gutter and drums on the garden stones. It is a good day to be a little late going out.',
          zh: '雨水顺着屋檐垂下的雨链往下淌，敲在院子的石头上。这样的日子，晚一点出门也无妨。',
        },
      },
      ambience: 'room',
      ambienceBy: { night: 'night-quiet' },
      map: { x: 72, y: 28 },
      links: [
        { to: 'lane', mode: 'walk', minutes: 2 },
        { to: 'station', mode: 'taxi', minutes: 15, fare: 1900 },
      ],
      hotspots: [
        {
          id: 'window', x: 52, y: 30,
          label: { en: 'Look out at the garden', zh: '看看窗外的小院' },
          photo: 'inn-window',
          text: {
            en: 'The window gives onto a garden the size of two tatami mats: a stone lantern, a basin, moss, one camellia that has dropped three red flowers exactly where they look best. Beyond the wall, the tiled roofs of the lane.',
            zh: '窗外是个只有两张榻榻米大的小院：一座石灯笼、一只水钵、一片青苔，还有一株山茶，落下的三朵红花恰好掉在最好看的位置。墙外是巷子里一排排的瓦屋顶。',
          },
        },
        {
          id: 'alcove', x: 12, y: 44,
          label: { en: 'The alcove', zh: '壁龛' },
          text: {
            en: 'A scroll with four brushed characters and, below it, a single sprig of cherry in a bamboo vase. Nothing else. The empty space is doing most of the work.',
            zh: '一幅四个字的挂轴，下面的竹花器里插着一小枝樱花，此外什么也没有。留白才是这里的主角。',
          },
        },
        {
          id: 'corridor', x: 86, y: 48,
          label: { en: 'The long corridor', zh: '长长的走廊' },
          culture: 'machiya',
          text: {
            en: 'The house is barely five metres wide and runs back and back: shop room, stairs, garden, kitchen, storehouse. The floorboards are polished dark by a century of socks.',
            zh: '房子宽不过五米，却一进又一进地往里伸：店面、楼梯、小院、厨房、仓库。地板被一百年来往的袜子磨得又黑又亮。',
          },
        },
      ],
    },
    {
      id: 'lane',
      name: { en: 'Shirakawa lane', zh: '白川畔的小巷' },
      kind: 'street',
      photo: 'shirakawa',
      photoBy: { evening: 'shirakawa-night', night: 'shirakawa-night' },
      desc: {
        en: 'The lane follows a shallow canal, clear enough to count the stones. Cherry and willow lean over the water from both banks, and the houses on the far side have their back verandas almost in it.',
        zh: '巷子沿着一条浅浅的水渠，水清得能数出河底的石子。两岸的樱花和柳树都向水面探着身子，对岸人家的后廊几乎就悬在水上。',
      },
      descBy: {
        dawn: {
          en: 'Nobody is out but a woman sweeping petals from her doorstep into a dustpan, a job she will have to do again by noon.',
          zh: '巷子里只有一位妇人，正把门前的花瓣扫进簸箕。这活儿到中午又得重做一遍。',
        },
        sunset: {
          en: 'The bamboo blinds across the canal turn amber. Inside one of them someone is tuning a shamisen, three notes over and over.',
          zh: '对岸的竹帘染成了琥珀色。帘子后面有人在给三味线调音，三个音，来来回回。',
        },
        evening: {
          en: 'The cherry trees are lit from below and the canal carries their reflection along with the petals. People speak quietly here without being asked to.',
          zh: '樱花树被灯从下往上照着，水渠载着花影和花瓣一起往前流。到了这里，没人提醒，大家说话也都放轻了。',
        },
        night: {
          en: 'The lights are off and the blossom is only a paleness overhead. The water goes on talking to itself.',
          zh: '灯熄了，头顶的樱花只剩一片朦胧的白。水还在自顾自地说着话。',
        },
      },
      descWeather: {
        rain: {
          en: 'Rain knocks the petals down in handfuls and pastes them to the paving stones. The canal runs a little faster, a little louder.',
          zh: '雨把花瓣一把一把打下来，贴在石板路上。水渠流得快了些，也响了些。',
        },
      },
      ambience: 'river',
      ambienceBy: { night: 'night-quiet' },
      fx: ['petals'],
      map: { x: 66, y: 38 },
      links: [
        { to: 'inn', mode: 'walk', minutes: 2 },
        { to: 'hanamikoji', mode: 'walk', minutes: 6 },
        { to: 'kamo', mode: 'walk', minutes: 6 },
        { to: 'shokudo', mode: 'walk', minutes: 7 },
      ],
      hotspots: [
        {
          id: 'bridge', x: 44, y: 46,
          label: { en: 'Tatsumi Bridge', zh: '巽桥' },
          text: {
            en: 'A bridge eight steps long with a low wooden railing. Every wedding photographer in Kyoto has a favourite spot on it, and most of them are here by nine.',
            zh: '八步就能走完的小桥，木栏杆低低的。京都每个婚纱摄影师在这桥上都有自己中意的位置，九点前多半已经到齐了。',
          },
        },
        {
          id: 'poem', x: 58, y: 58,
          label: { en: 'A stone with a poem', zh: '刻着和歌的石头' },
          text: {
            en: 'A poem by Yoshii Isamu is cut into the rock: he misses Gion so much that even in his sleep he hears the water flowing under his pillow. The teahouse he wrote it in stood exactly here, over the canal.',
            zh: '石头上刻着吉井勇的和歌，说他太想念祇园，连睡着的时候都听见水从枕头底下流过。他写这首歌的茶屋当年就在这里，架在水渠上。',
          },
        },
        {
          id: 'blossom', x: 40, y: 26,
          label: { en: 'Cherry branches', zh: '樱花枝' },
          culture: 'hanami',
          text: {
            en: 'Up close the flowers are nearly white, five notched petals with a blush at the centre. A bulbul is working through them upside down, drinking and dropping the ones it has finished with.',
            zh: '凑近了看，花几乎是白的，五片花瓣尖上各有一道小缺口，只在花心透一点红。一只栗耳短脚鹎倒挂在枝上，一朵一朵地吸花蜜，喝完就随口丢掉。',
          },
        },
        {
          id: 'heron', x: 44, y: 62,
          label: { en: 'A grey heron', zh: '一只苍鹭' },
          text: {
            en: 'A heron stands in the canal outside a restaurant kitchen, as it apparently does every day, perfectly still, with the patience of a regular who knows the staff.',
            zh: '一只苍鹭站在某家料理店厨房外的水里，一动不动，看样子天天如此，一副跟店里人很熟的老主顾派头。',
          },
        },
      ],
    },
    {
      id: 'hanamikoji',
      name: { en: 'Hanamikoji, Gion', zh: '祇园 · 花见小路' },
      kind: 'street',
      photo: 'hanamikoji',
      photoBy: { evening: 'hanamikoji-night', night: 'hanamikoji-night' },
      desc: {
        en: 'A straight stone-paved street between two rows of dark wooden teahouses, every front closed behind lattice and bamboo blinds. There are no shop windows, and very few signs larger than a hand.',
        zh: '一条笔直的石板路，两旁是成排的深色木造茶屋，家家门面都藏在木格子和竹帘后面。这里没有橱窗，招牌也很少有比手掌大的。',
      },
      descBy: {
        dawn: {
          en: 'The street is empty and freshly wet. Somebody has already sprinkled water in front of each door.',
          zh: '街上空无一人，地面刚刚洒过水。每家门前都已经有人泼过了。',
        },
        sunset: {
          en: 'The red paper lanterns come on one by one. Taxis creep along at walking pace and stop without sounding their horns.',
          zh: '红纸灯笼一盏接一盏亮起来。出租车以走路的速度慢慢往前挪，停下时也不按喇叭。',
        },
        evening: {
          en: 'Lantern light on wet stone. A door slides open, a few bars of shamisen and laughter fall into the street, and the door slides shut again.',
          zh: '灯笼的光落在湿漉漉的石板上。一扇门拉开，几声三味线和笑声漏到街上，门又合上了。',
        },
        night: {
          en: 'Most of the lanterns are dark now. Your own footsteps sound louder than they should.',
          zh: '灯笼大多已经熄了。自己的脚步声听起来比平时要响。',
        },
      },
      descWeather: {
        rain: {
          en: 'The paving shines like lacquer. People pass under paper-coloured umbrellas, close to the walls, saying sorry to each other with small bows.',
          zh: '石板路亮得像上了漆。行人撑着伞贴着墙根走，擦肩时互相微微点头致歉。',
        },
      },
      ambience: 'street-quiet',
      ambienceBy: { evening: 'night-quiet', night: 'night-quiet' },
      map: { x: 66, y: 52 },
      links: [
        { to: 'lane', mode: 'walk', minutes: 6 },
        { to: 'kamo', mode: 'walk', minutes: 7 },
        { to: 'yasaka', mode: 'walk', minutes: 12 },
        { to: 'station', mode: 'bus', minutes: 22, fare: 230 },
      ],
      hotspots: [
        {
          id: 'ichiriki', x: 22, y: 36,
          label: { en: 'The red wall', zh: '红色的墙' },
          text: {
            en: 'The corner house with rust-red walls is Ichiriki, a teahouse about three hundred years old. You cannot book a table. Someone who is already a guest has to bring you, and answer for you.',
            zh: '街角那栋铁锈红墙的房子是“一力亭”，一家大约三百年的茶屋。这里订不了位，得由老客人带着进门，并且替你担保。',
          },
        },
        {
          id: 'lantern', x: 76, y: 30,
          label: { en: 'A paper lantern', zh: '纸灯笼' },
          culture: 'maiko',
          text: {
            en: 'Each lantern carries the same crest: eight white circles linked in a ring, a skewer of dumplings seen by someone with a sense of design. It is the mark of this geiko district, Gion Kobu.',
            zh: '每只灯笼上都是同一个纹样：八个白圈连成一串，像是被懂设计的人画出来的团子串。这是祇园甲部这片花街的徽记。',
          },
        },
        {
          id: 'inuyarai', x: 62, y: 62,
          label: { en: 'Curved bamboo fence', zh: '弧形的竹篱' },
          text: {
            en: 'A skirt of split bamboo bows out from the foot of the wall. It is called inuyarai, a dog-fender: it keeps off rain splash, dogs, and people who lean.',
            zh: '墙根外鼓着一圈劈开的竹条，叫“犬矢来”，意思是挡狗的。它挡泥水、挡狗，也挡爱往墙上靠的人。',
          },
        },
        {
          id: 'sign', x: 80, y: 48,
          label: { en: 'A notice at a side alley', zh: '岔巷口的告示' },
          text: {
            en: 'A sign at the mouth of the alley: private road, no photography, fine ¥10,000. Behind it the alley is as pretty as you would expect, and somebody’s home.',
            zh: '巷口立着告示：私人道路，禁止拍照，违者罚款一万日元。告示后面的巷子果然很美，同时也是别人的家。',
          },
        },
      ],
    },
    {
      id: 'yasaka',
      name: { en: 'Yasaka Pagoda and Ninenzaka', zh: '八坂塔 · 二年坂' },
      kind: 'landmark',
      photo: 'yasaka-pagoda',
      photoBy: { sunset: 'yasaka-dusk', evening: 'yasaka-dusk' },
      desc: {
        en: 'The lane climbs between wooden shopfronts and at the top of it, far too big for the street, stands a five-storey pagoda. Its dark eaves stack up against the hills like a pile of hats.',
        zh: '坡道夹在两排木造店面之间往上爬，尽头立着一座五重塔，对这条小街来说大得不成比例。深色的塔檐一层叠一层，衬着后面的山，像摞起来的一叠斗笠。',
      },
      descBy: {
        dawn: {
          en: 'At this hour the slope belongs to delivery scooters and one photographer with a tripod who looks personally offended to see you.',
          zh: '这个钟点，坡道上只有送货的小摩托，还有一位架着三脚架的摄影师，他看见你时一脸被冒犯的表情。',
        },
        sunset: {
          en: 'The sky behind the pagoda goes the colour of a peach and the tiles turn black against it. The shops are pulling their shutters down.',
          zh: '塔后面的天空变成了桃子的颜色，瓦片在它前面成了纯黑。店家正在一扇扇拉下卷帘门。',
        },
        evening: {
          en: 'The day-trippers have gone down the hill. Lamps mark the edges of the steps and the pagoda is a cut-out against a dark blue sky.',
          zh: '一日游的人都下山了。台阶边亮着小灯，八坂塔成了深蓝天幕上的一张剪影。',
        },
        night: {
          en: 'Shuttered, silent, and steeper than it seemed by day. A cat crosses the lane without looking either way.',
          zh: '店门紧闭，四下无声，坡也比白天显得更陡。一只猫穿过巷子，左右都不看一眼。',
        },
      },
      descWeather: {
        rain: {
          en: 'Water runs down the gutters on both sides of the steps. The slope fills with umbrellas, and from above it looks like a slow river of them.',
          zh: '台阶两侧的水沟哗哗地流。坡道上撑满了伞，从高处看去像一条缓缓流动的伞河。',
        },
      },
      ambience: 'street-busy',
      ambienceBy: { dawn: 'street-quiet', evening: 'night-quiet', night: 'night-quiet' },
      map: { x: 78, y: 62 },
      links: [
        { to: 'hanamikoji', mode: 'walk', minutes: 12 },
        { to: 'teahouse', mode: 'walk', minutes: 4 },
      ],
      hotspots: [
        {
          id: 'pagoda', x: 27, y: 24,
          label: { en: 'The pagoda', zh: '五重塔' },
          text: {
            en: 'Forty-six metres of timber, last rebuilt in 1440. It belongs to a temple called Hokan-ji, of which it is very nearly all that is left.',
            zh: '四十六米高的木塔，眼前这一座重建于1440年。它属于一座叫法观寺的寺院，如今寺里剩下的差不多也只有它了。',
          },
        },
        {
          id: 'monkeys', x: 22, y: 50,
          label: { en: 'Strings of cloth balls', zh: '成串的彩色布球' },
          text: {
            en: 'At the little Koshin-do hall, hundreds of bright cloth balls hang in bunches. Each is a monkey with its hands and feet tied together: you give up one desire, write a wish on the monkey, and leave it here.',
            zh: '小小的庚申堂前挂着几百只鲜艳的布球，一串一串的。每一只都是手脚被捆在一起的猴子：你放下一个欲望，把心愿写在猴子身上，留在这里。',
          },
        },
        {
          id: 'steps', x: 76, y: 60,
          label: { en: 'The stone steps', zh: '石阶' },
          text: {
            en: 'They say that if you trip on Ninenzaka you will have two years of bad luck. On Sannenzaka, the next slope up, it is three, and a shop there has long sold gourds as a charm against falling.',
            zh: '据说在二年坂摔一跤，要倒两年的霉。再往上的三年坂则是三年，那边有家老店一直在卖葫芦，说是能保人不摔跤。',
          },
        },
      ],
    },
    {
      id: 'teahouse',
      name: { en: 'Saryo Matsukaze, a tea house', zh: '茶寮 松风' },
      kind: 'food',
      photo: 'teahouse',
      desc: {
        en: 'Behind a gate you would have walked past: a tatami room open on one side to a moss garden. An iron kettle is murmuring over charcoal, and nobody here is in a hurry, least of all the kettle.',
        zh: '一扇很容易错过的门后面，是一间朝着苔庭敞开的榻榻米房间。炭火上的铁釜低声响着，这里没有人着急，最不着急的就是那只釜。',
      },
      descBy: {
        sunset: {
          en: 'The low sun comes in under the eaves and lies across the tatami in a long gold strip. The last guests speak in whispers.',
          zh: '斜阳从屋檐下钻进来，在榻榻米上铺了一条长长的金色。最后几位客人说话都压着嗓子。',
        },
      },
      descWeather: {
        rain: {
          en: 'Rain on moss makes almost no sound. You hear it instead on the eaves and in the stone basin, under the murmur of the kettle.',
          zh: '雨落在青苔上几乎没有声音，只能从屋檐和石水钵里听见它，衬在铁釜的低鸣底下。',
        },
      },
      ambience: 'cafe',
      open: {
        from: 10, to: 17.5,
        closedNote: {
          en: 'The gate is shut and the noren has been taken in. Tea is served from ten until half past five.',
          zh: '门关着，暖帘已经收了进去。茶寮十点开门，下午五点半打烊。',
        },
      },
      map: { x: 88, y: 54 },
      links: [{ to: 'yasaka', mode: 'walk', minutes: 4 }],
      hotspots: [
        {
          id: 'kettle', x: 22, y: 62,
          label: { en: 'The iron kettle', zh: '铁釜' },
          culture: 'matcha',
          text: {
            en: 'The water is kept just below a boil, and the kettle sings with a soft, steady hiss. Tea people call that sound matsukaze, wind in the pines. The house is named after it.',
            zh: '水始终保持在将沸未沸的温度，釜里发出轻而匀的嘶嘶声。茶人管这声音叫“松风”，松林里的风。这家店的名字就是这么来的。',
          },
        },
        {
          id: 'garden', x: 68, y: 40,
          label: { en: 'The moss garden', zh: '苔庭' },
          text: {
            en: 'Moss, three stones, a maple in new leaf, and a bamboo spout that fills, tips, and knocks once on a rock. You wait for the next knock without meaning to.',
            zh: '青苔、三块石头、一棵刚抽新叶的枫树，还有一截竹筒，接满水就翻倒，在石头上“笃”地敲一下。你不知不觉就等起了下一声。',
          },
        },
        {
          id: 'whisk', x: 14, y: 30,
          label: { en: 'A bamboo whisk', zh: '茶筅' },
          text: {
            en: 'The whisk is carved from one piece of bamboo, split into about a hundred tines finer than pine needles. It will last a few months of daily use, and then it is retired with thanks.',
            zh: '茶筅是用一整节竹子削出来的，劈成一百来根比松针还细的穗。天天用的话能撑几个月，然后道一声谢，让它退休。',
          },
        },
      ],
    },
    {
      id: 'kamo',
      name: { en: 'Kamo riverside', zh: '鸭川河畔' },
      kind: 'nature',
      photo: 'kamogawa',
      photoBy: { sunset: 'kamogawa-dusk', evening: 'kamogawa-dusk' },
      desc: {
        en: 'The river is wide, shallow and fast, sliding over low weirs with a steady hush. A gravel path follows the bank, with joggers, a man practising trumpet badly under the bridge, and herons standing in the current like umbrellas someone forgot.',
        zh: '河面宽，水浅而急，漫过一道道矮堰，发出不停歇的沙沙声。河岸上有条碎石路，有人在跑步，桥底下有个小号吹得不怎么样的人在练习，苍鹭立在水里，像谁忘了带走的几把伞。',
      },
      descBy: {
        dawn: {
          en: 'Mist lifts off the water and the eastern hills are a flat grey outline. The only people out are old men walking briskly with their hands behind their backs.',
          zh: '水面上浮着一层薄雾，东山只是一道扁平的灰色轮廓。岸上只有背着手快步走的老人。',
        },
        sunset: {
          en: 'Couples and students have come down to sit along the bank, each pair almost exactly the same distance from the next. The water turns copper.',
          zh: '情侣和学生都下到河岸边坐着，每一对和下一对之间的距离几乎分毫不差。河水成了铜色。',
        },
        evening: {
          en: 'The restaurants on the west bank throw their light onto the water. Somebody nearby is playing a guitar, quietly enough to be forgiven.',
          zh: '西岸餐馆的灯光倒映在水上。近处有人在弹吉他，声音轻得叫人挑不出毛病。',
        },
        night: {
          en: 'The river is a sound and a few broken reflections. A late train hums under the east bank and is gone.',
          zh: '河只剩下水声和几片碎掉的倒影。东岸地下有末班电车嗡嗡驶过，随即归于安静。',
        },
      },
      descWeather: {
        rain: {
          en: 'The river has gone the colour of milk tea and the weirs are louder. Under Sanjo Bridge a row of people wait it out, looking at the rain as if it were a programme.',
          zh: '河水成了奶茶色，堰口的声音也大了。三条大桥下站着一排躲雨的人，像看节目一样望着雨。',
        },
        fog: {
          en: 'The far bank has disappeared. A heron takes off, three slow wingbeats, and disappears too.',
          zh: '对岸不见了。一只苍鹭起飞，慢慢扇了三下翅膀，也不见了。',
        },
      },
      ambience: 'river',
      fx: ['petals'],
      map: { x: 56, y: 44 },
      links: [
        { to: 'lane', mode: 'walk', minutes: 6 },
        { to: 'hanamikoji', mode: 'walk', minutes: 7 },
        { to: 'nishiki', mode: 'walk', minutes: 10 },
        { to: 'shokudo', mode: 'walk', minutes: 10 },
        { to: 'inari', mode: 'train', minutes: 14, fare: 220, ride: 'keihan' },
      ],
      hotspots: [
        {
          id: 'heron', x: 40, y: 62,
          label: { en: 'A heron in the shallows', zh: '浅滩上的苍鹭' },
          text: {
            en: 'It stands below the weir where the small fish get confused, and has not moved in the time you have been watching. Then it has a fish, and you did not see how.',
            zh: '它站在堰口下面，小鱼到了那里会晕头转向。你看了半天，它一动没动。然后它嘴里就有了一条鱼，你根本没看清是怎么回事。',
          },
        },
        {
          id: 'giboshi', x: 44, y: 30,
          label: { en: 'Sanjo Bridge railing', zh: '三条大桥的栏杆' },
          text: {
            en: 'The railing posts wear onion-shaped bronze caps, green with age. A few are originals from 1590. This bridge was the last stop of the Tokaido, the old road from Edo: five hundred kilometres, walked.',
            zh: '栏杆柱头上戴着洋葱形的青铜帽，已经泛绿，其中有几只是1590年的原物。这座桥是东海道的终点，从江户到这里五百公里，当年全靠两条腿走。',
          },
        },
        {
          id: 'yuka', x: 18, y: 36,
          label: { en: 'Carpenters on the west bank', zh: '西岸的木匠' },
          text: {
            en: 'Behind the restaurants, carpenters are bolting together wooden platforms on stilts over the bank. From May to September people will eat dinner on them in the river breeze. April is just the hammering.',
            zh: '餐馆背后，木匠们正在河岸上搭架高的木台。五月到九月，人们会坐在上面吹着河风吃晚饭，叫作“纳凉床”。四月只听得见敲钉子的声音。',
          },
        },
      ],
    },
    {
      id: 'nishiki',
      name: { en: 'Nishiki Market', zh: '锦市场' },
      kind: 'market',
      photo: 'nishiki',
      desc: {
        en: 'One covered lane, four hundred metres long and about three wide, under a roof of red, yellow and green glass. It smells of grilling eel, roasting tea and brine, in that order, as you walk east.',
        zh: '一条带顶棚的窄巷，长四百米，宽不过三米，头顶是红、黄、绿三色的玻璃。一路往东走，先是烤鳗鱼的味道，接着是焙茶，然后是腌菜的咸香。',
      },
      descBy: {
        morning: {
          en: 'The stalls are still setting out. A fishmonger hoses his slab, a boy carries a tray of tofu at arm’s length, and the first chefs are shopping with baskets and few words.',
          zh: '店家还在摆货。鱼店老板冲洗着案板，一个男孩伸直胳膊端着一盘豆腐，第一批来采买的厨师拎着篮子，话不多。',
        },
        sunset: {
          en: 'Shutters are coming down along the lane. What is left of the day’s pickles and grilled fish is being marked down with a red pen.',
          zh: '巷子里的卷帘门正在一扇扇落下。当天剩下的腌菜和烤鱼被红笔改了价。',
        },
      },
      ambience: 'market',
      open: {
        from: 9.5, to: 18,
        closedNote: {
          en: 'The shutters are down the whole length of the lane, each one painted with a rooster or a vegetable after Jakuchu. Most stalls open around half past nine and close by six.',
          zh: '整条巷子的卷帘门都拉下了，每一扇上都印着若冲笔下的鸡或者蔬菜。多数店铺九点半左右开门，六点前收摊。',
        },
      },
      map: { x: 44, y: 48 },
      links: [
        { to: 'kamo', mode: 'walk', minutes: 10 },
        { to: 'station', mode: 'metro', minutes: 9, fare: 220 },
        { to: 'togetsukyo', mode: 'tram', minutes: 40, fare: 250, ride: 'randen' },
      ],
      hotspots: [
        {
          id: 'barrels', x: 24, y: 56,
          label: { en: 'Pickle barrels', zh: '腌菜桶' },
          culture: 'tsukemono',
          text: {
            en: 'Cedar tubs of rice bran with the tops of vegetables poking out: aubergine, cucumber, a white radish as long as your arm. The woman behind them digs one out bare-handed, rinses it and slices it while you watch.',
            zh: '一只只杉木桶里装满米糠，露出蔬菜的头：茄子、黄瓜，还有胳膊那么长的白萝卜。摊后的阿姨徒手挖出一根，冲干净，当着你的面切片。',
          },
        },
        {
          id: 'roof', x: 50, y: 24,
          label: { en: 'The coloured roof', zh: '彩色顶棚' },
          text: {
            en: 'Red, yellow, green, repeating all the way down. On a sunny day the tofu under the yellow panels looks like custard and the fish under the red look alarmed.',
            zh: '红、黄、绿，一路重复到尽头。晴天的时候，黄玻璃底下的豆腐像布丁，红玻璃底下的鱼看着一脸惊慌。',
          },
        },
        {
          id: 'octopus', x: 56, y: 62,
          label: { en: 'Octopus on sticks', zh: '竹签上的小章鱼' },
          text: {
            en: 'Tako-tamago: a glazed baby octopus the colour of a toffee apple, with a quail’s egg hidden in its head. A sign asks you, politely and in four languages, to eat it here in front of the stall and not while walking.',
            zh: '“章鱼蛋”：一只酱得像糖苹果那么红亮的小章鱼，脑袋里塞着一颗鹌鹑蛋。牌子上用四种语言客客气气地写着：请在摊位前吃完，不要边走边吃。',
          },
        },
        {
          id: 'jakuchu', x: 82, y: 30,
          label: { en: 'A banner with a rooster', zh: '画着公鸡的布幡' },
          text: {
            en: 'The painter Ito Jakuchu was born in this lane in 1716, eldest son of a vegetable wholesaler. He ran the shop until he was forty, then handed it to his brother and painted chickens for the rest of his life.',
            zh: '画家伊藤若冲1716年就出生在这条巷子里，是蔬菜批发商家的长子。他守着铺子到四十岁，然后把店交给弟弟，后半辈子都在画鸡。',
          },
        },
      ],
    },
    {
      id: 'shokudo',
      name: { en: 'Onishi Shokudo', zh: '大西食堂' },
      kind: 'food',
      photo: 'shokudo',
      desc: {
        en: 'Seven stools at a counter and two tables, off a covered arcade where the greengrocer knows everybody. Along the counter stand big bowls of the day’s dishes, and the menu is strips of paper on the wall in someone’s brisk handwriting.',
        zh: '吧台前七张凳子，外加两张桌子，开在一条连蔬菜店老板都认识所有街坊的拱廊商店街旁。吧台上排着几大钵当天的家常菜，菜单是贴在墙上的一条条纸签，字写得很利落。',
      },
      descBy: {
        evening: {
          en: 'Every stool but one is taken. The television over the fridge is showing baseball with the sound low, and steam from the dashi pot has fogged the lower half of the window.',
          zh: '凳子只剩一张空着。冰箱上方的电视小声放着棒球赛，高汤锅的热气把窗玻璃的下半截蒙成了白色。',
        },
      },
      descWeather: {
        rain: {
          en: 'Wet umbrellas stand in a bucket by the door. On a rainy day everyone orders something in broth, and the cook has made extra.',
          zh: '门边的桶里插着湿漉漉的伞。下雨天大家都点带汤的，老板早就多备了一锅。',
        },
      },
      ambience: 'restaurant',
      fx: ['steam'],
      open: {
        from: 11, to: 21,
        closedNote: {
          en: 'The noren is inside and the light is off. A card on the door says eleven to nine, closed Wednesdays, in handwriting you will come to recognise.',
          zh: '暖帘收进去了，灯也关着。门上的卡片写着十一点到九点，周三休息，那笔字你以后会认得。',
        },
      },
      map: { x: 82, y: 34 },
      links: [
        { to: 'lane', mode: 'walk', minutes: 7 },
        { to: 'kamo', mode: 'walk', minutes: 10 },
      ],
      hotspots: [
        {
          id: 'noren', x: 16, y: 34,
          label: { en: 'The door curtain', zh: '门口的暖帘' },
          culture: 'noren',
          text: {
            en: 'An indigo curtain, split in three, faded almost to grey where forty years of hands have parted it. When it hangs outside, the shop is open. That is the whole system.',
            zh: '一幅靛蓝色的布帘，分成三片，被四十年来掀帘子的手磨得发白。帘子挂在外面就是营业中，整套规矩就这么简单。',
          },
        },
        {
          id: 'bowls', x: 46, y: 58,
          label: { en: 'Bowls on the counter', zh: '吧台上的大钵' },
          culture: 'obanzai',
          text: {
            en: 'Simmered bamboo shoots with seaweed, hijiki with fried tofu, rape blossoms in mustard, something brown and excellent made from the lees of tofu. You point, and a little of each appears.',
            zh: '裙带菜煮春笋、羊栖菜烧油豆腐、芥末拌油菜花，还有一钵看着不起眼、吃着极好的炒豆腐渣。你用手一指，每样就给你盛来一小碟。',
          },
        },
        {
          id: 'menu', x: 55, y: 26,
          label: { en: 'Paper strips on the wall', zh: '墙上的纸签' },
          text: {
            en: 'Each dish has its own strip of paper, yellowed to different degrees according to seniority. The newest, still white, says: bamboo shoot rice, until they run out.',
            zh: '每道菜各占一条纸签，按资历泛着深浅不一的黄。最新的一条还是白的，写着：竹笋饭，卖完为止。',
          },
        },
      ],
    },
    {
      id: 'station',
      name: { en: 'Kyoto Station', zh: '京都站' },
      kind: 'transit',
      photo: 'kyoto-station',
      photoBy: { evening: 'kyoto-tower-night', night: 'kyoto-tower-night' },
      desc: {
        en: 'You come up out of the platforms into a canyon of glass and steel with the sky caught in its roof. Outside, past the bus ranks, Kyoto Tower stands on top of a hotel like a candle on a cake.',
        zh: '从月台上来，眼前是一道玻璃和钢铁筑成的峡谷，屋顶的网格里兜着一片天。走出去，越过一排排公交站台，京都塔立在一栋酒店楼顶，像蛋糕上插的蜡烛。',
      },
      descBy: {
        dawn: {
          en: 'The concourse is nearly empty and smells of floor polish and the first coffee. A cleaner is working along the handrails with a cloth, one at a time.',
          zh: '大厅里几乎没人，闻得到地板蜡和第一壶咖啡的味道。一位清洁工拿着抹布，正一根一根地擦扶手。',
        },
        evening: {
          en: 'Office workers pour toward the gates and the great staircase lights up, step by step, with a pattern of falling petals. The tower outside glows white.',
          zh: '下班的人潮涌向检票口，大阶梯一级一级亮了起来，灯光拼成飘落的花瓣。外面的京都塔通体发白。',
        },
        night: {
          en: 'The last trains are being announced by a voice that never sounds tired. Shutters are half down on the lunchbox stalls.',
          zh: '广播里报着末班车，那个声音永远听不出疲倦。便当店的卷帘门已经拉下了一半。',
        },
      },
      ambience: 'station',
      ambienceBy: { night: 'night-city' },
      map: { x: 46, y: 78 },
      links: [
        { to: 'inn', mode: 'taxi', minutes: 15, fare: 1900 },
        { to: 'hanamikoji', mode: 'bus', minutes: 22, fare: 230 },
        { to: 'nishiki', mode: 'metro', minutes: 9, fare: 220 },
        { to: 'inari', mode: 'train', minutes: 8, fare: 150 },
        { to: 'arashiyama', mode: 'train', minutes: 25, fare: 240 },
      ],
      hotspots: [
        {
          id: 'tower', x: 52, y: 30,
          label: { en: 'Kyoto Tower', zh: '京都塔' },
          text: {
            en: 'Built in 1964, to the horror of nearly everyone. It has no steel frame, only a welded shell, and is meant to recall a candle, or a lighthouse for a city with no sea. People have grown fond of it the way you grow fond of an uncle.',
            zh: '1964年建成，当时几乎人人反对。塔身没有钢骨架，只有一层焊接的外壳，据说造型取自蜡烛，或者一座给没有海的城市用的灯塔。如今京都人对它的感情，就像对家里某位叔叔。',
          },
        },
        {
          id: 'stairs', x: 84, y: 58,
          label: { en: 'The great staircase', zh: '大阶梯' },
          text: {
            en: 'A hundred and seventy-one steps climb from the fourth floor to the roof garden. Once a year, in February, teams race up them. The rest of the year people sit on them and eat sandwiches.',
            zh: '一百七十一级台阶从四楼一直通到屋顶花园。每年二月，有人在这里比赛往上冲。其余的日子，大家坐在台阶上吃三明治。',
          },
        },
        {
          id: 'buses', x: 28, y: 60,
          label: { en: 'The bus ranks', zh: '公交站台' },
          text: {
            en: 'Green city buses, boarded at the back door and paid at the front as you get off: ¥230, any distance within the city. The queue for the 206 toward Gion is orderly and extremely long.',
            zh: '绿色的市营巴士，后门上车，下车时在前门付钱，市内一律230日元。开往祇园的206路前面排着队，秩序井然，长得惊人。',
          },
        },
      ],
    },
    {
      id: 'inari',
      name: { en: 'Fushimi Inari Shrine', zh: '伏见稻荷大社' },
      kind: 'landmark',
      photo: 'inari-torii',
      photoBy: { evening: 'inari-night', night: 'inari-night' },
      desc: {
        en: 'Behind the main hall the path enters a tunnel of vermilion gates set so close that the light between them comes through in slats. It goes up the mountain like that, gate after gate, for four kilometres.',
        zh: '主殿后面，山道钻进一条朱红鸟居连成的隧道，一座挨着一座，光只能从缝隙里一条条漏进来。就这样一座接一座，沿着山往上延伸四公里。',
      },
      descBy: {
        dawn: {
          en: 'The gates are damp and the colour is deeper for it. A priest in white crosses the courtyard, and a crow comments on him from the roof.',
          zh: '鸟居沾着潮气，颜色因此更深。一位白衣神职穿过庭院，屋顶上一只乌鸦对着他发表了几句意见。',
        },
        sunset: {
          en: 'The low sun finds the gaps and lays orange bars across the path. The crowd is thinning, heading down toward the smell of grilled sparrow and rice cakes.',
          zh: '夕阳找到了鸟居之间的缝隙，在山道上铺下一道道橙色的光栅。人群渐渐稀了，都往山下飘着烤麻雀和烤年糕香味的地方走。',
        },
        evening: {
          en: 'Lanterns hang at intervals inside the tunnel and the gates between them fade to black. The shrine never closes. Very few people know what to do with that information.',
          zh: '隧道里隔一段挂一盏灯笼，灯与灯之间的鸟居隐入黑暗。这座神社从不关门，只是很少有人想过拿这一点来做什么。',
        },
        night: {
          en: 'Lantern, darkness, lantern. Something rustles off in the bamboo, and you remember that the foxes here are supposed to be on your side.',
          zh: '一盏灯，一段黑，又一盏灯。竹林里有什么窸窣响了一下，你提醒自己：这里的狐狸应该是站在你这边的。',
        },
      },
      descWeather: {
        rain: {
          en: 'Rain darkens the gates to the colour of wet brick and the stone steps shine. Under the tunnel you stay almost dry.',
          zh: '雨把鸟居淋成了湿砖的颜色，石阶泛着光。走在隧道底下，身上几乎淋不着。',
        },
      },
      ambience: 'temple',
      ambienceBy: { night: 'night-quiet' },
      map: { x: 66, y: 90 },
      links: [
        { to: 'station', mode: 'train', minutes: 8, fare: 150 },
        { to: 'kamo', mode: 'train', minutes: 14, fare: 220, ride: 'keihan' },
        { to: 'yotsutsuji', mode: 'walk', minutes: 35 },
      ],
      hotspots: [
        {
          id: 'fox', x: 24, y: 42,
          label: { en: 'A stone fox', zh: '石狐狸' },
          culture: 'kitsune',
          text: {
            en: 'A fox sits on a plinth with a red bib round its neck and a key in its mouth: the key to the rice granary. Its partner across the path holds a jewel, and both look as if they know something about you.',
            zh: '一只狐狸蹲在石座上，脖子上系着红围兜，嘴里衔着一把钥匙，那是粮仓的钥匙。对面的同伴叼着一颗宝珠。两只看上去都像是知道你的什么事。',
          },
        },
        {
          id: 'gates', x: 56, y: 32,
          label: { en: 'Writing on the gates', zh: '鸟居上的字' },
          culture: 'torii',
          text: {
            en: 'Walking up, the gates are blank. Turn round and every one is carved in black: a name, an address, a date. A noodle company in Osaka, a taxi firm, a dentist. Each gate is a thank-you with a receipt.',
            zh: '往上走的时候，鸟居上什么都没有。一回头，每座背面都刻着黑字：名字、地址、日期。大阪的面条公司、出租车行、牙科诊所。每一座鸟居都是一封附了收据的感谢信。',
          },
        },
        {
          id: 'stones', x: 78, y: 54,
          label: { en: 'The heavy-light stones', zh: '轻重石' },
          text: {
            en: 'Two stone lanterns, each with a round stone on top. Make a wish, guess the weight, lift. If the stone is lighter than you expected, the wish comes true. Everyone lifts with a suspiciously straight face.',
            zh: '两座石灯笼，顶上各放一块圆石。许个愿，估一下重量，再抬起来：比想的轻，愿望就能成。每个抬石头的人都一脸可疑的若无其事。',
          },
        },
      ],
    },
    {
      id: 'yotsutsuji',
      name: { en: 'Yotsutsuji, the upper mountain', zh: '四辻 · 稻荷山上段' },
      kind: 'view',
      photo: 'inari-yotsutsuji',
      hidden: true,
      desc: {
        en: 'Half an hour of steps above the last tour group, the gates open at a crossroads on the ridge and the whole south of the city lies below, flat and silver. A bench, an old tea shop, and wind in the cedars.',
        zh: '把最后一个旅行团甩在身后，再爬半小时台阶，鸟居在山脊的一个十字路口豁然打开，整个京都南部平平地铺在脚下，泛着银光。这里有一张长凳、一家老茶店，还有杉树间的风。',
      },
      descBy: {
        dawn: {
          en: 'The city is under a lid of haze with only the tower sticking through. You have the bench, the view and the crows to yourself.',
          zh: '城市盖着一层薄霭，只有京都塔的尖顶露在外面。长凳、风景和乌鸦，此刻都归你一个人。',
        },
        sunset: {
          en: 'The sun goes down behind the western hills, past Arashiyama, and the plain fills with small lights. The tea shop owner is bringing in her benches.',
          zh: '太阳落到岚山那一带的西山后面，平原上亮起了细碎的灯火。茶店的女主人正把长凳往屋里收。',
        },
        evening: {
          en: 'The city is a field of lights now, with the dark line of the river through it. Up here it is cold, and quiet enough to hear your own breathing slow down.',
          zh: '城市成了一片灯海，中间一道暗线是河。山上很凉，静得能听见自己的呼吸慢下来。',
        },
        night: {
          en: 'Lanterns, cedar trunks, the lights of the plain. You are slightly less brave than you were at the bottom, and it is worth it.',
          zh: '灯笼、杉树干、平原上的灯火。你的胆子比在山脚时小了一点，但这一趟很值。',
        },
      },
      descWeather: {
        rain: {
          en: 'Cloud has come down onto the ridge and the view is a white wall. The cedars drip, and the moss on the stone altars is greener than seems possible.',
          zh: '云压到了山脊上，风景成了一堵白墙。杉树滴着水，石祠上的青苔绿得不像真的。',
        },
        fog: {
          en: 'The gates below you vanish into fog four at a time. It is like standing inside a woodblock print.',
          zh: '脚下的鸟居四座四座地没入雾里。你像是站进了一幅浮世绘。',
        },
      },
      ambience: 'forest',
      ambienceBy: { night: 'night-quiet' },
      map: { x: 80, y: 86 },
      links: [{ to: 'inari', mode: 'walk', minutes: 25 }],
      hotspots: [
        {
          id: 'view', x: 36, y: 46,
          label: { en: 'The view south-west', zh: '西南方的风景' },
          text: {
            en: 'Roofs to the horizon, the pale line of the elevated railway, and far off the hills where Kyoto runs out and Osaka begins. From here the city of two thousand temples looks like anywhere, which is oddly comforting.',
            zh: '屋顶一直铺到天边，一道浅色的线是高架铁路，更远处的丘陵那边，京都结束，大阪开始。从这里看，这座拥有两千座寺院的城市和任何一座城市没什么两样，莫名叫人安心。',
          },
        },
        {
          id: 'altars', x: 74, y: 62,
          label: { en: 'Small stone altars', zh: '小石祠' },
          text: {
            en: 'Off the path the hillside is crowded with private altars, hundreds of them, each a stone with its own name for the god, its own pair of foxes and a thicket of toy-sized gates left by visitors.',
            zh: '山道旁的坡上挤满了私人供奉的石祠，有好几百座。每一座都有自己给神明起的名号、自己的一对狐狸，还有参拜者留下的一丛丛玩具大小的鸟居。',
          },
        },
        {
          id: 'cat', x: 52, y: 62,
          label: { en: 'A cat on a warm stone', zh: '晒暖石头的猫' },
          text: {
            en: 'A tortoiseshell cat is asleep on the one flat stone that gets the sun. The mountain has many cats and they are all employed, in a loose sense, by the foxes.',
            zh: '一只玳瑁猫睡在唯一晒得到太阳的那块平石上。这座山上猫很多，宽泛地说，它们都受雇于狐狸。',
          },
        },
      ],
    },
    {
      id: 'arashiyama',
      name: { en: 'Arashiyama bamboo grove', zh: '岚山竹林小径' },
      kind: 'nature',
      photo: 'bamboo',
      desc: {
        en: 'The path bends into the bamboo and the temperature drops. The stems go up twenty metres, green and jointed, and the light at the bottom is the colour of weak tea.',
        zh: '小径一拐进竹林，气温就降了下来。竹竿一节一节，碧绿地拔上去二十米高，落到底下的光是淡茶的颜色。',
      },
      descBy: {
        dawn: {
          en: 'No one. The stems creak against each other high up, and somewhere a bush warbler is practising the one phrase it knows.',
          zh: '一个人也没有。高处的竹竿互相挤着，吱呀作响，不知哪里有只树莺在练它唯一会的那一句。',
        },
        afternoon: {
          en: 'The path is full from fence to fence and moves at the speed of its slowest selfie. Look up: nobody else is, and it is all still there.',
          zh: '小径上人挤得满满当当，前进的速度取决于最慢的那张自拍。抬头看吧：没人往上看，可上面的一切都还在。',
        },
        evening: {
          en: 'The grove is unlit and the path is a paler strip between two black walls. The bamboo sounds much larger in the dark.',
          zh: '竹林里没有灯，小径只是两堵黑墙之间一条稍浅的带子。在黑暗里，竹子的声音听起来大了许多。',
        },
      },
      descWeather: {
        rain: {
          en: 'Rain never quite reaches the path. It ticks on the leaves far overhead and comes down later, second-hand, in heavy single drops.',
          zh: '雨始终落不到小径上。它在头顶很高的叶子上滴答作响，过一阵才转手落下来，一大滴一大滴的。',
        },
      },
      ambience: 'forest',
      fx: ['sunrays'],
      map: { x: 10, y: 30 },
      links: [
        { to: 'togetsukyo', mode: 'walk', minutes: 12 },
        { to: 'station', mode: 'train', minutes: 25, fare: 240 },
      ],
      hotspots: [
        {
          id: 'canopy', x: 50, y: 24,
          label: { en: 'Look up', zh: '抬头看' },
          text: {
            en: 'The tops sway a metre either way in wind you cannot feel down here, and knock together with a hollow sound, like someone slowly sorting wooden spoons.',
            zh: '竹梢在你感觉不到的风里左右各摆出一米，互相碰撞，发出空空的声响，像有人在慢条斯理地整理一堆木勺。',
          },
        },
        {
          id: 'fence', x: 22, y: 56,
          label: { en: 'The brushwood fence', zh: '竹枝篱笆' },
          text: {
            en: 'The fence along the path is made from the grove’s own trimmings, bundles of bamboo twigs tied with black cord. It gets rebuilt in sections, so some of it is always gold and some always grey.',
            zh: '路边的篱笆用的就是这片竹林修下来的细枝，一捆捆拿黑绳扎紧。篱笆是分段翻修的，所以总有几段金黄，几段灰白。',
          },
        },
        {
          id: 'nonomiya', x: 36, y: 62,
          label: { en: 'A black gate', zh: '黑色的鸟居' },
          text: {
            en: 'Nonomiya Shrine has a gate of unpeeled logs, bark still on, the oldest style there is. Imperial princesses once spent a year here purifying themselves before being sent to serve at Ise. It turns up in The Tale of Genji as the scene of a sad goodbye.',
            zh: '野宫神社的鸟居用的是不剥皮的原木，是最古老的一种样式。从前被选去伊势侍奉神宫的皇女，要先在这里斋戒一年。《源氏物语》里有一场伤感的离别就发生在此地。',
          },
        },
      ],
    },
    {
      id: 'togetsukyo',
      name: { en: 'Togetsukyo Bridge', zh: '渡月桥' },
      kind: 'view',
      photo: 'togetsukyo',
      photoBy: { sunset: 'togetsukyo-dusk' },
      desc: {
        en: 'A long low bridge on wooden-looking piers crosses a wide green river, and behind it the mountain is patched with wild cherry, pink among the dark cedars like something spilled.',
        zh: '一座又长又矮的桥架在看似木造的桥墩上，横过宽阔的碧绿河面。桥后的山上，山樱一团一团地开在深色的杉林间，粉粉的，像不小心洒了什么。',
      },
      descBy: {
        dawn: {
          en: 'The river steams faintly in the cold and the bridge is empty from end to end. A man in waders is checking something by the weir.',
          zh: '清冷的空气里，河面微微冒着白汽，桥上从头到尾空无一人。一个穿着防水裤的人正在堰边查看什么。',
        },
        sunset: {
          en: 'The rental boats have been tied up in a row. The mountain goes dark first, then the water, and the bridge lamps come on with no ceremony at all.',
          zh: '出租的小船已经拴成了一排。先暗下来的是山，然后是水，桥上的灯就那么亮了，没有任何仪式。',
        },
        evening: {
          en: 'The souvenir street has closed and taken the crowd with it. What remains is the sound of the weir and a tram bell from the little station.',
          zh: '土产街一关门，人群也跟着散了。剩下的只有堰口的水声，和小车站传来的电车铃声。',
        },
      },
      descWeather: {
        rain: {
          en: 'Cloud hangs in shreds halfway up the mountain. The bridge is a line of umbrellas, and the river underneath has turned the green of old jade.',
          zh: '云一缕一缕地挂在半山腰。桥上是一排伞，桥下的河水成了老玉的那种绿。',
        },
        fog: {
          en: 'The mountain is gone and the bridge walks out into white. The name suddenly makes sense.',
          zh: '山不见了，桥一直走进白茫茫里。“渡月”这个名字忽然就说得通了。',
        },
      },
      ambience: 'river',
      fx: ['petals'],
      map: { x: 10, y: 44 },
      links: [
        { to: 'arashiyama', mode: 'walk', minutes: 12 },
        { to: 'nishiki', mode: 'tram', minutes: 40, fare: 250, ride: 'randen' },
      ],
      hotspots: [
        {
          id: 'bridge', x: 64, y: 56,
          label: { en: 'The bridge', zh: '桥' },
          text: {
            en: 'A hundred and fifty-five metres. The piers are concrete, from 1934, but the railings are cypress so that it still looks the way it should. An emperor watching the moon travel across the sky above it gave it the name: Moon-Crossing Bridge.',
            zh: '全长一百五十五米。桥墩是1934年的混凝土，栏杆却用了桧木，为的是让它看起来还是该有的样子。当年一位天皇看着月亮从桥上方移过夜空，给它取了“渡月”这个名字。',
          },
        },
        {
          id: 'river', x: 24, y: 62,
          label: { en: 'One river, three names', zh: '一条河，三个名字' },
          text: {
            en: 'Upstream of the bridge this water is the Hozu, at the bridge it is the Oi, and below the bridge it becomes the Katsura. Nobody finds this strange.',
            zh: '同一条河，上游叫保津川，流到桥边叫大堰川，过了桥又改叫桂川。没有人觉得这有什么奇怪。',
          },
        },
        {
          id: 'poles', x: 22, y: 48,
          label: { en: 'Randen Arashiyama Station', zh: '岚电岚山站' },
          text: {
            en: 'The tram terminus has no walls. Around the platforms stand six hundred clear poles, each wrapped round a roll of dyed kimono cloth and lit from inside after dark. At the end of the platform there is a hot-spring footbath, with a towel included in the price.',
            zh: '电车的终点站没有围墙。月台四周立着六百根透明的柱子，每根里面都卷着一匹染好的和服布料，天黑后从里面亮灯。月台尽头有个温泉足汤，票价里含一条毛巾。',
          },
        },
      ],
    },
  ],

  /* ───────────────────────── people ───────────────────────── */

  npcs: [
    {
      id: 'okami',
      name: { en: 'Mrs. Fumiko Tanabe', zh: '田边富美子' },
      role: { en: 'Innkeeper of Tsubaki-an, third generation', zh: '椿庵女将，第三代' },
      bio: {
        en: 'Runs the four-room inn her grandmother opened in 1952. Up at five, at the wholesale market by six on a small scooter, and by the second morning she knows how you take your tea.',
        zh: '经营着祖母1952年开张的旅馆，一共四间房。每天五点起床，六点骑着小摩托到批发市场，住到第二天早上，她就记得你喝茶的习惯。',
      },
      voice: 'Polite Kyoto understatement with dry humour; never says no directly, and compliments usually contain a small instruction.',
      where: [{ loc: 'inn', slots: ['dawn', 'morning', 'evening', 'night'], x: 30, y: 50 }],
      greet: {
        first: {
          en: 'Okoshiyasu, welcome. You found us, so you are already better than most taxi drivers. Shoes off here, please, and mind your head on the beam. It has been there longer than any of us.',
          zh: '“おこしやす”，欢迎光临。您能找到这儿，已经比大多数出租车司机强了。请在这里脱鞋，小心头上的横梁，它在这儿的年头比我们谁都长。',
        },
        again: [
          { en: 'Welcome back. You walked a long way today. I can tell from how you take off your shoes.', zh: '您回来了。今天走了不少路吧，看您脱鞋的样子就知道。' },
          { en: 'Ah, good. I kept the bath warm. And you remembered the beam this time.', zh: '啊，回来得正好，洗澡水给您温着呢。这回您记得那根横梁了。' },
          { en: 'There you are. I was just telling the camellia you would be back before dark.', zh: '您来了。我刚才还跟那棵山茶说，您天黑前准回来。' },
        ],
        bySlot: {
          dawn: { en: 'Ohayo-san. You are up before the crows. The canal is at its best before seven, with nobody there but the heron.', zh: '“おはようさん”，早啊。您起得比乌鸦还早。七点以前的白川最好，除了那只苍鹭谁也没有。' },
          night: { en: 'Still awake? The house is noisier at night than people expect. It is only the wood, stretching.', zh: '还没睡？这房子夜里比客人想的要吵一点。没事，只是木头在伸懒腰。' },
        },
        rain: { en: 'Kyoto rain. Take the big umbrella by the door, the black one. The small ones are for people I like less.', zh: '京都的雨啊。门口那把黑色的大伞您拿去用。小的那几把，是留给我没那么喜欢的客人的。' },
      },
      topics: [
        {
          id: 'house',
          ask: { en: 'How old is this house?', zh: '这栋房子有多少年了？' },
          keywords: ['house', 'old', 'inn', 'machiya', 'history', 'building', '房子', '历史', '町屋', '旅馆'],
          reply: [
            { en: 'About a hundred and ten years. It was a kimono-cord merchant’s house. Narrow at the front and long at the back. We call that an eel’s bed.', zh: '大概一百一十年了。原先是做和服腰绳生意的人家。门面窄，进深长，我们管这叫“鳗鱼的睡床”。' },
            { en: 'They say houses were once taxed by the width of the street front, so everyone built deep. Whether that is true or not, it sounds exactly like us.', zh: '据说从前是按临街的宽度收税，所以家家都往深里盖。是真是假不好说，不过听着确实像我们京都人干的事。' },
          ],
          effects: [{ t: 'culture', id: 'machiya' }],
          quote: { en: 'Narrow at the front and long at the back. We call that an eel’s bed.', zh: '门面窄，进深长，我们管这叫“鳗鱼的睡床”。' },
          follow: [
            {
              id: 'house-garden',
              ask: { en: 'Why is there a garden in the middle?', zh: '为什么房子中间有个小院？' },
              keywords: ['garden', 'courtyard', 'moss', 'lantern', '院子', '庭院', '青苔'],
              reply: [
                { en: 'That little garden is the lungs. A house this long would be dark and stale without it. It pulls the air through and lets down a square of sky.', zh: '那个小院是这房子的肺。这么深的屋子，没有它就又暗又闷。它把风引进来，还放下一小块天。' },
                { en: 'In summer I pour water on the stones at four o’clock and the whole house cools by a degree. My grandmother did it with the same ladle.', zh: '夏天下午四点，我往石头上泼水，整个屋子能凉下一度。我祖母当年用的也是这把勺子。' },
              ],
            },
            {
              id: 'house-winter',
              ask: { en: 'Is it cold in winter?', zh: '冬天冷吗？' },
              keywords: ['winter', 'cold', 'heating', '冬天', '冷'],
              reply: [
                { en: 'Terribly. These houses were built for August. In January the cold comes up through the floor and sits in your knees.', zh: '冷得很。这种房子是为八月盖的。到了一月，寒气从地板底下往上钻，专往膝盖里坐。' },
                { en: 'You came in the right week. April forgives the house everything.', zh: '您来得正是时候。到了四月，这房子的毛病就都可以原谅了。' },
              ],
            },
          ],
        },
        {
          id: 'breakfast',
          ask: { en: 'What is for breakfast here?', zh: '这里的早饭吃什么？' },
          keywords: ['breakfast', 'food', 'eat', 'morning', 'rice', '早饭', '早餐', '吃', '米饭'],
          reply: [
            { en: 'Rice from the clay pot, miso soup, a piece of grilled fish, rolled omelette, tofu, pickles. Or rice porridge, if last night was a long one.', zh: '土锅煮的米饭、味噌汤、一块烤鱼、高汤蛋卷、豆腐、腌菜。昨晚要是喝多了，也可以改成白粥。' },
            { en: 'Nothing clever. Breakfast should not surprise anybody. It is from seven until half past nine, in the room by the garden.', zh: '没什么花样。早饭这东西，不该吓着人。七点到九点半，在靠小院的那间屋子里吃。' },
          ],
          follow: [
            {
              id: 'breakfast-miso',
              ask: { en: 'The miso soup is pale and sweet. Why?', zh: '这味噌汤颜色淡，还带甜味，为什么？' },
              keywords: ['miso', 'soup', 'sweet', 'white', '味噌', '汤', '甜', '白味噌'],
              reply: [
                { en: 'That is white miso, Kyoto’s own. More rice in it, less salt, only a few weeks of fermenting. The court liked things gentle.', zh: '那是白味噌，京都自己的东西。米曲放得多，盐少，只发酵几个星期。从前宫里的人口味就爱清淡柔和。' },
                { en: 'Guests from Tokyo say it tastes like dessert. I tell them their soup tastes like the sea had an argument.', zh: '东京来的客人说它喝着像甜品。我就回他们：你们的汤喝着像大海刚吵完一架。' },
              ],
            },
          ],
        },
        {
          id: 'speech',
          ask: { en: 'Is it true Kyoto people never say what they mean?', zh: '听说京都人说话从不直说，是真的吗？' },
          keywords: ['kyoto', 'people', 'polite', 'indirect', 'dialect', 'mean', 'language', '京都人', '说话', '方言', '客气', '直说'],
          reply: [
            { en: 'We say exactly what we mean. We simply say it one room away from where you are standing, and trust you to walk over.', zh: '我们说的都是真心话，只不过是隔着一间屋子说的，相信您自己会走过来听。' },
            { en: 'If a neighbour tells me “your daughter’s piano is coming along nicely”, I close the window. It saves everyone an unpleasant afternoon.', zh: '要是邻居对我说“府上千金的钢琴真是越弹越好了”，我就去把窗户关上。这样大家都省了一个不愉快的下午。' },
          ],
          effects: [{ t: 'culture', id: 'kyokotoba' }],
          quote: { en: 'We say exactly what we mean. We simply say it one room away from where you are standing.', zh: '我们说的都是真心话，只不过是隔着一间屋子说的。' },
          follow: [
            {
              id: 'speech-bubuzuke',
              ask: { en: 'And the story about offering guests rice with tea?', zh: '那“请客人吃茶泡饭”的说法呢？' },
              keywords: ['bubuzuke', 'tea', 'rice', 'leave', 'guest', '茶泡饭', '送客', '客人'],
              reply: [
                { en: 'Bubuzuke. “Won’t you stay for a bowl?”, meaning it is time you went home. Everyone in Japan knows that story.', zh: '“ぶぶ漬け”，茶泡饭。“要不要吃碗茶泡饭再走？”意思是您该回去了。这个故事全日本都知道。' },
                { en: 'I am seventy-one and nobody has ever said it to me. Either it is a comedian’s invention, or I have always left on time.', zh: '我今年七十一了，从来没人对我说过这句话。要么它是说相声的编出来的，要么就是我每次都走得很准时。' },
              ],
            },
            {
              id: 'speech-ookini',
              ask: { en: 'What should I say for thank you?', zh: '“谢谢”该怎么说？' },
              keywords: ['thanks', 'thank', 'ookini', 'word', 'say', '谢谢', '怎么说', '道谢'],
              reply: [
                { en: 'Ookini. Soft, with the voice going down at the end. In a shop, on the bus, to the man who makes your noodles.', zh: '“おおきに”。说得软一点，尾音往下落。在店里、公交车上、对给您煮面的师傅，都可以说。' },
                { en: 'It also means “no, thank you”, depending on the face that goes with it. You will learn the face.', zh: '它还能表示“不用了，谢谢”，全看说的时候配什么表情。那个表情您慢慢就会了。' },
              ],
            },
          ],
        },
        {
          id: 'blossom',
          ask: { en: 'Where should I see the cherry blossom?', zh: '樱花该去哪里看？' },
          keywords: ['cherry', 'blossom', 'sakura', 'flowers', 'see', 'spring', '樱花', '赏花', '花', '春天'],
          reply: [
            { en: 'You are standing two minutes from it. Go to the canal at six in the morning, before the brides arrive with their photographers.', zh: '离这儿走两分钟就是。早上六点去白川边，赶在新娘子和摄影师到之前。' },
            { en: 'Then again at night, when the lamps are on. The same trees, and you will not believe they are the same trees.', zh: '晚上亮了灯再去一趟。还是那几棵树，可您不会相信是同一批。' },
          ],
          follow: [
            {
              id: 'blossom-cold',
              ask: { en: 'It is colder than I expected.', zh: '比我想的要冷。' },
              keywords: ['cold', 'weather', 'chilly', 'jacket', '冷', '天气', '外套'],
              reply: [
                { en: 'We have a word for that: hanabie, the blossom chill. The flowers open and the cold comes back for one last look.', zh: '这个有专门的说法，叫“花冷え”，花开时节的倒春寒。花一开，冷空气总要回来再看最后一眼。' },
                { en: 'It keeps the petals on the trees a few days longer, so we do not complain. Much.', zh: '天冷，花能在枝头多留几天，所以我们不抱怨。不怎么抱怨。' },
              ],
              quote: { en: 'The flowers open and the cold comes back for one last look.', zh: '花一开，冷空气总要回来再看最后一眼。' },
            },
          ],
        },
        {
          id: 'grandmother',
          ask: { en: 'Have you always run the inn?', zh: '您一直在经营这家旅馆吗？' },
          keywords: ['family', 'grandmother', 'life', 'story', 'young', 'always', '家人', '祖母', '故事', '年轻', '一直'],
          reply: [
            { en: 'No. At twenty I ran away as far as Osaka and sold gloves in a department store for nine years. I thought this house was a museum with chores.', zh: '不是。二十岁那年我逃了，一口气逃到大阪，在百货公司卖了九年手套。那时候觉得这房子就是座要干家务的博物馆。' },
            { en: 'Then my mother fell on the stairs, and I came back for a month. That was forty-two years ago.', zh: '后来母亲在楼梯上摔了一跤，我回来帮一个月的忙。那是四十二年前的事了。' },
          ],
          follow: [
            {
              id: 'grandmother-regret',
              ask: { en: 'Do you ever regret coming back?', zh: '回来以后后悔过吗？' },
              keywords: ['regret', 'sorry', 'osaka', 'miss', '后悔', '大阪', '想念'],
              reply: [
                { en: 'Every February, when the pipes freeze. And then a guest comes back after ten years and remembers which room, and I forget about the pipes.', zh: '每年二月水管冻住的时候都后悔。可接着就有客人隔了十年又回来，还记得当年住的是哪一间，我就把水管的事忘了。' },
              ],
            },
          ],
        },
        {
          id: 'change',
          ask: { en: 'Has the neighbourhood changed?', zh: '这一带变化大吗？' },
          keywords: ['change', 'tourists', 'neighbourhood', 'crowds', 'visitors', 'suitcase', '变化', '游客', '街坊', '行李箱'],
          reply: [
            { en: 'Three houses in this lane are guesthouses now, with a keypad on the door and nobody inside who knows when the rubbish goes out.', zh: '这条巷子里有三户改成了民宿，门上装着密码锁，里头没有一个人知道哪天收垃圾。' },
            { en: 'I do not mind visitors. I am in the business of visitors. I mind suitcase wheels on stone at six in the morning. If you ever start a religion, please make that a sin.', zh: '我不讨厌客人，我本来就是吃这碗饭的。我讨厌的是早上六点行李箱轮子碾石板的声音。您哪天要是创个教，请务必把这一条列为罪过。' },
          ],
        },
        {
          id: 'dinner',
          ask: { en: 'Where do people around here eat dinner?', zh: '附近的人晚饭一般去哪儿吃？' },
          keywords: ['dinner', 'restaurant', 'recommend', 'eat', 'evening', 'local', '晚饭', '餐馆', '推荐', '晚上'],
          reply: [
            { en: 'Onishi’s, by the Furukawa-cho arcade, seven minutes from here. Seven stools. His mother cooked there before him and he has not been allowed to change the menu.', zh: '去古川町商店街旁边的大西食堂，走七分钟。七张凳子。那店以前是他母亲掌勺，菜单到现在都不许他改。' },
            { en: 'Tell him Tanabe sent you. He will pretend to be annoyed and then give you extra bamboo shoots.', zh: '跟他说是田边介绍的。他会装出一副嫌麻烦的样子，然后多给您夹几块笋。' },
          ],
        },
        {
          id: 'bath',
          ask: { en: 'The bath is wooden. How do I use it?', zh: '浴桶是木头的，该怎么用？' },
          keywords: ['bath', 'wash', 'tub', 'hot', 'water', '洗澡', '浴桶', '泡澡', '热水'],
          if: { slots: ['evening', 'night'] },
          reply: [
            { en: 'Wash first, sitting on the little stool, and rinse properly. Then get into the tub with nothing but yourself. The water is for soaking, not for soap.', zh: '先坐在小凳子上把身子洗干净，冲透了，再什么都不带地进浴桶。桶里的水是用来泡的，不是用来打肥皂的。' },
            { en: 'The tub is cypress. When it is hot it smells like a forest after rain. Stay until your shoulders come down from your ears.', zh: '浴桶是桧木做的，水一热，闻着像雨后的树林。泡到您的肩膀从耳朵边上放下来为止。' },
          ],
          quote: { en: 'Stay until your shoulders come down from your ears.', zh: '泡到您的肩膀从耳朵边上放下来为止。' },
        },
        {
          id: 'scooter',
          ask: { en: 'Was that you on the scooter this morning?', zh: '今天早上骑小摩托的是您吗？' },
          keywords: ['scooter', 'market', 'morning', 'shopping', 'ride', '摩托', '市场', '买菜'],
          if: { minMet: 1 },
          reply: [
            { en: 'You saw that. Yes. Fifty cubic centimetres and a basket. I go to the wholesale market at six, and the fish men are afraid of me.', zh: '被您看见了。是我。五十毫升的排量，前面带个筐。我六点去批发市场，卖鱼的那帮人都怕我。' },
            { en: 'And since you have caught me once already: on my day off I eat curry from a packet in front of the television. Please do not put that in a review.', zh: '既然已经被您撞见过一回，那我再招一件：休息日我是坐在电视机前吃速食咖喱的。这个请不要写进评价里。' },
          ],
        },
      ],
      fallback: [
        { en: 'Hm. That I could not say. Ask me about the house or about breakfast and I am more useful.', zh: '嗯，这个我可说不好。问我房子或者早饭的事，我还有点用。' },
        { en: 'What an interesting question. I shall think about it while I do the futons.', zh: '这问题真有意思。我铺被褥的时候好好想一想。' },
        { en: 'My grandmother would have known. I only know where she kept the tea.', zh: '我祖母要是在，肯定答得上来。我只知道她把茶叶收在哪儿。' },
      ],
      farewell: [
        { en: 'Oki-tsukete, take care. And take an umbrella. The Kyoto sky changes its mind.', zh: '“お気をつけて”，路上小心。带把伞吧，京都的天说变就变。' },
        { en: 'Go slowly. The city has waited twelve hundred years. It can wait for you to tie your shoes.', zh: '慢慢走。这座城已经等了一千两百年，不差您系鞋带这一会儿。' },
        { en: 'Ookini. The door is not locked until eleven.', zh: '“おおきに”。十一点前门都不上锁。' },
      ],
    },
    {
      id: 'teamaster',
      name: { en: 'Ms. Yoshie Kuwabara', zh: '桑原良江' },
      role: { en: 'Tea teacher and owner of Matsukaze', zh: '茶道老师，“松风”主人' },
      bio: {
        en: 'Has taught tea for thirty years in the room behind the garden and serves the public in the front one. Corrects your posture with a look and drinks a station matcha latte when no student is watching.',
        zh: '在后院那间屋子里教了三十年茶道，前面这间对外待客。纠正你的坐姿只需要一个眼神；趁学生不在的时候，她会在车站买一杯抹茶拿铁。',
      },
      voice: 'Precise and unhurried, short sentences, strict about small things and unexpectedly mischievous about large ones.',
      where: [{ loc: 'teahouse', slots: ['morning', 'afternoon', 'sunset'], x: 54, y: 58 }],
      greet: {
        first: {
          en: 'Please, sit wherever the garden looks best to you. You need not kneel. Knees that are thinking about themselves cannot taste anything.',
          zh: '请坐，哪个位置看院子最顺眼就坐哪儿。不必跪坐。膝盖一心惦记着自己的时候，舌头是尝不出味道的。',
        },
        again: [
          { en: 'You came back. Good. The first bowl is only an introduction.', zh: '您又来了，很好。第一碗茶只算是打个招呼。' },
          { en: 'Ah. The same seat? You see, you already have a habit. That is how it starts.', zh: '啊，还是坐那个位置？您看，已经养成习惯了。凡事都是这么开头的。' },
          { en: 'Welcome. The kettle was just saying it was time somebody came.', zh: '欢迎。釜刚才还在念叨，说该来个人了。' },
        ],
        rain: { en: 'Come in out of the wet. Rain is the best weather for tea. The garden does the talking and we are let off.', zh: '快进来，别淋着。下雨天最适合喝茶，话都让院子说了，我们可以歇着。' },
      },
      topics: [
        {
          id: 'drink',
          ask: { en: 'Is there a right way to drink this?', zh: '喝这个有什么讲究吗？' },
          keywords: ['drink', 'matcha', 'tea', 'how', 'bowl', 'right', 'way', '喝', '抹茶', '茶', '讲究', '怎么'],
          reply: [
            { en: 'Eat the sweet first, all of it. Then take the bowl in both hands, turn it a little so you are not drinking from its front, and finish it in three or four sips.', zh: '先把点心吃完，整个吃完。然后双手捧起茶碗，稍微转一转，避开正面，分三四口喝完。' },
            { en: 'That is all. The rest is forty years of practice at making that look like nothing.', zh: '就这么多。剩下的，是用四十年工夫把这几个动作练得像什么都没做。' },
          ],
          effects: [{ t: 'culture', id: 'matcha' }],
          quote: { en: 'The rest is forty years of practice at making that look like nothing.', zh: '剩下的，是用四十年工夫把这几个动作练得像什么都没做。' },
          follow: [
            {
              id: 'drink-turn',
              ask: { en: 'Why turn the bowl?', zh: '为什么要转茶碗？' },
              keywords: ['turn', 'front', 'bowl', 'why', '转', '正面', '茶碗'],
              reply: [
                { en: 'The host gives you the bowl with its best face toward you. To put your mouth on that face would be a little greedy. So you turn it away, drink, and turn it back.', zh: '主人递茶碗的时候，把最好看的一面朝着您。直接把嘴凑上去，就显得有点贪了。所以转开了喝，喝完再转回来。' },
                { en: 'It is a small modesty. Most of tea is small modesties, placed end to end.', zh: '这是一点小小的谦让。茶道说到底，就是一连串小小的谦让接在一起。' },
              ],
            },
            {
              id: 'drink-slurp',
              ask: { en: 'I made a noise on the last sip. Sorry.', zh: '最后一口我喝出声了，抱歉。' },
              keywords: ['noise', 'slurp', 'sound', 'sorry', 'sip', '声音', '出声', '抱歉'],
              reply: [
                { en: 'Do not be. The last sip is supposed to be heard. It tells the host the bowl is empty and that you wanted the last of it.', zh: '不用道歉。最后一口本来就该让人听见。它告诉主人茶碗空了，也告诉主人您连最后一点都舍不得剩。' },
                { en: 'You did it correctly by accident. Those are the best corrections.', zh: '您是歪打正着。这样学会的规矩记得最牢。' },
              ],
            },
          ],
        },
        {
          id: 'sweet',
          ask: { en: 'What is today’s sweet?', zh: '今天的点心是什么？' },
          keywords: ['sweet', 'wagashi', 'cake', 'dessert', 'confection', '点心', '和果子', '甜点'],
          reply: [
            { en: 'It is called hana-ikada, flower raft. When the petals fall into a river and float down together, that is a flower raft. The pink is white bean paste, the blue line is the water.', zh: '叫“花筏”。花瓣落进河里，聚成一片往下漂，那就是花筏。粉色的部分是白豆沙，那一道蓝是水。' },
            { en: 'It will be made for about ten days. Then the petals are gone, so the sweet goes too, and we have something with wisteria.', zh: '这款只做十天左右。花瓣落尽了，点心也跟着下架，接下来换紫藤的。' },
          ],
          follow: [
            {
              id: 'sweet-maker',
              ask: { en: 'Do you make them yourself?', zh: '是您自己做的吗？' },
              keywords: ['make', 'maker', 'shop', 'bake', 'who', '做', '谁', '店'],
              reply: [
                { en: 'Goodness, no. A shop near Imadegawa has made them for my family since my mother’s time. The old man telephones each month to tell me what the season is.', zh: '哪里，不是我。今出川那边有家店，从我母亲那时候起就给我们家做。老先生每个月打电话来，通知我现在是什么时节。' },
                { en: 'I have a calendar. I do not tell him.', zh: '其实我有日历。不过我没告诉他。' },
              ],
            },
          ],
        },
        {
          id: 'learn',
          ask: { en: 'How long does it take to learn tea?', zh: '学茶道要多久？' },
          keywords: ['learn', 'study', 'long', 'teacher', 'lesson', 'years', 'practice', '学', '多久', '老师', '练习'],
          reply: [
            { en: 'I began at nineteen. When I was fifty, my teacher was still correcting the way I slid open the door.', zh: '我十九岁开始学。到了五十岁，我的老师还在纠正我拉门的手势。' },
            { en: 'She was right, too. I was opening it like somebody who wanted to get into the room.', zh: '她说得没错。我拉门的样子，像个急着要进屋的人。' },
          ],
          follow: [
            {
              id: 'learn-teacher',
              ask: { en: 'What was your teacher like?', zh: '您的老师是个什么样的人？' },
              keywords: ['teacher', 'her', 'like', 'remember', '老师', '什么样'],
              reply: [
                { en: 'Tiny, terrifying, and she smoked. She said a guest should leave feeling they had been very clever and very interesting, and that this was the host’s whole job.', zh: '个子很小，非常吓人，还抽烟。她说，要让客人走的时候觉得自己既聪明又有趣，做主人的全部功夫就在这里。' },
                { en: 'She died at ninety-four. I still lay out the charcoal as if she might walk in.', zh: '她九十四岁走的。我现在摆炭的时候，还是当她随时会推门进来。' },
              ],
              quote: { en: 'A guest should leave feeling they had been very clever and very interesting. That is the host’s whole job.', zh: '要让客人走的时候觉得自己既聪明又有趣，做主人的全部功夫就在这里。' },
            },
          ],
        },
        {
          id: 'bowl',
          ask: { en: 'This bowl has a gold line in it.', zh: '这只茶碗上有一道金线。' },
          keywords: ['bowl', 'gold', 'crack', 'repair', 'kintsugi', 'broken', '茶碗', '金', '裂', '修补', '金缮'],
          reply: [
            { en: 'A student dropped it in 1998. She cried for an hour. I had it mended with lacquer and gold, and now it is the bowl everybody asks about.', zh: '1998年一个学生失手摔的，她哭了一个钟头。我请人用漆和金粉补好，现在客人问得最多的就是这只碗。' },
            { en: 'I give it to people who look as if they have had a difficult year. Not that I am saying anything about you.', zh: '看着像是这一年过得不太顺的客人，我就用这只碗上茶。当然，我不是在说您。' },
          ],
          quote: { en: 'I give it to people who look as if they have had a difficult year.', zh: '看着像是这一年过得不太顺的客人，我就用这只碗上茶。' },
        },
        {
          id: 'latte',
          ask: { en: 'What do you think of matcha lattes and matcha ice cream?', zh: '您怎么看抹茶拿铁、抹茶冰淇淋这些东西？' },
          keywords: ['latte', 'ice', 'cream', 'modern', 'opinion', 'green', 'kitkat', '拿铁', '冰淇淋', '看法', '抹茶味'],
          reply: [
            { en: 'The street outside sells matcha in forty forms, including, I am told, a croquette. Most of it has met tea only briefly.', zh: '外面那条街上卖的抹茶制品有四十种，听说连抹茶可乐饼都有。其中大多数跟茶只有一面之缘。' },
            { en: 'But I will tell you something. At Kyoto Station there is a stand, and sometimes, in a hat, I buy a matcha latte. My students must never know.', zh: '不过我告诉您一件事。京都站里有个小摊，我偶尔会戴上帽子去买一杯抹茶拿铁。这事绝不能让我的学生知道。' },
          ],
        },
        {
          id: 'season',
          ask: { en: 'Does the tea room change with the seasons?', zh: '茶室会随着季节变吗？' },
          keywords: ['season', 'spring', 'april', 'change', 'hearth', 'summer', 'winter', '季节', '春天', '四月', '炉'],
          reply: [
            { en: 'Everything does. From November to April the kettle sits in a hearth sunk into the floor, close to the guests, to keep them warm. This is its last month.', zh: '什么都要变。十一月到四月，釜是架在地炉里的，离客人近，好让人暖和。这是地炉的最后一个月。' },
            { en: 'In May we close the hearth and move the fire to a brazier in the far corner. Same water, same tea. The room becomes summer overnight.', zh: '到了五月，把地炉封上，火移到远处角落的风炉里。水还是那个水，茶还是那个茶，可一夜之间屋子就入夏了。' },
          ],
        },
        {
          id: 'onceonly',
          ask: { en: 'People quote “one time, one meeting”. Do you believe it?', zh: '大家常说“一期一会”，您信这句话吗？' },
          keywords: ['ichigo', 'ichie', 'meeting', 'once', 'philosophy', 'saying', '一期一会', '相遇', '信'],
          reply: [
            { en: 'Ichigo ichie. It is on tote bags now, and on a brand of plum wine. I am a little tired of it.', zh: '“一期一会”。现在帆布袋上印着，连梅酒的牌子都叫这个。说实话我有点听腻了。' },
            { en: 'And yet. You and I, this bowl, this rain or this sun, that petal on the moss. It will not be arranged like this again. The tote bag is correct.', zh: '可是呢，您和我，这只碗，今天的雨或者太阳，青苔上那片花瓣，再也不会照这样凑到一起了。帆布袋说得没错。' },
          ],
          quote: { en: 'It will not be arranged like this again. The tote bag is correct.', zh: '再也不会照这样凑到一起了。帆布袋说得没错。' },
        },
        {
          id: 'quiet',
          ask: { en: 'Where do you go when you want quiet?', zh: '您想清静的时候去哪儿？' },
          keywords: ['quiet', 'peace', 'recommend', 'temple', 'where', 'calm', '清静', '安静', '推荐', '寺'],
          reply: [
            { en: 'Kennin-ji, at the south end of Hanamikoji, when the gate opens at ten. It is the oldest Zen temple in Kyoto, and people walk straight past it looking for geiko.', zh: '花见小路南头的建仁寺，十点一开门就去。那是京都最老的禅寺，可大家只顾着找艺伎，都从门口直接走过去了。' },
            { en: 'Sit on the veranda and look at the raked gravel. Then look up in the lecture hall. There are two dragons on the ceiling, and they are not old at all, and it does not matter.', zh: '坐在廊下看耙过的白砂。再到法堂里抬头看，天花板上有两条龙，画得一点都不古老，但这不要紧。' },
          ],
        },
        {
          id: 'whisk',
          ask: { en: 'Could I try whisking a bowl myself?', zh: '我能自己试着点一碗茶吗？' },
          keywords: ['whisk', 'try', 'make', 'myself', 'foam', '点茶', '自己', '试', '打'],
          if: { minMet: 1 },
          reply: [
            { en: 'I wondered when you would ask. Here. Hold the bowl with your left hand. Do not stir. Write the letter M, fast, from the wrist, as if you were shaking water off a brush.', zh: '我正想着您什么时候会开口。来，左手扶住碗。不要搅。用手腕飞快地写字母M，像甩掉毛笔上的水那样。' },
            { en: 'There. Foam like the head on a beer, a few large bubbles, one lump. That is exactly what my first bowl looked like, and I drank it with great pride.', zh: '好了。泡沫像啤酒花，有几个大泡，还有一个疙瘩。跟我当年点的第一碗一模一样，我那时候喝得可得意了。' },
          ],
          effects: [{ t: 'note', text: { en: 'Ms. Kuwabara let me whisk my own bowl of matcha. Write the letter M, from the wrist. One lump.', zh: '桑原老师让我自己点了一碗抹茶。用手腕写字母M。结了一个疙瘩。' } }],
        },
      ],
      fallback: [
        { en: 'That is outside my four and a half mats, I am afraid.', zh: '这个恐怕出了我这四叠半的范围。' },
        { en: 'I do not know. Shall we listen to the kettle and see whether it does?', zh: '我不知道。要不我们听听釜，看它知不知道？' },
        { en: 'You would have to ask someone who goes outdoors more than I do.', zh: '这得去问比我常出门的人。' },
      ],
      farewell: [
        { en: 'Thank you for coming. Mind the step. It is lower than it looks.', zh: '谢谢您来。小心台阶，它比看上去要矮。' },
        { en: 'Go gently. You are carrying a bowl of tea now, in a manner of speaking.', zh: '走慢些。打个比方说，您现在肚子里端着一碗茶呢。' },
        { en: 'Ookini. Come when it rains.', zh: '“おおきに”。下雨的时候再来。' },
      ],
    },
    {
      id: 'cook',
      name: { en: 'Kenji Onishi', zh: '大西健二' },
      role: { en: 'Cook and owner, Onishi Shokudo', zh: '大西食堂的老板兼厨师' },
      bio: {
        en: 'Cooked French food in an Osaka hotel for twelve years, then came home when his mother’s knees gave out and took over her seven stools. Makes the dashi at eight every morning and follows the Hanshin Tigers with more loyalty than hope.',
        zh: '在大阪的酒店里做了十二年法餐，母亲膝盖不行了才回来，接下她那七张凳子的小店。每天早上八点熬高汤，支持阪神虎队，忠心远远多过指望。',
      },
      voice: 'Gruff, quick, Kansai-blunt; teases regulars, hides kindness behind complaints, talks while his hands keep working.',
      where: [{ loc: 'shokudo', slots: ['morning', 'afternoon', 'sunset', 'evening'], x: 64, y: 38 }],
      greet: {
        first: {
          en: 'Irasshai. Sit anywhere there isn’t a person. Menu’s on the wall. If you can’t read it, point at the bowls. It’s all food.',
          zh: '“いらっしゃい”，欢迎。哪儿没人坐哪儿。菜单在墙上，看不懂就指那几个大钵，反正都是吃的。',
        },
        again: [
          { en: 'Oh, you again. Same stool. I’ll have to put your name on it.', zh: '哟，又是你，还是那张凳子。看来得在上面写你名字了。' },
          { en: 'Maido. You look hungrier than last time. Good. I made too much.', zh: '“まいど”，老主顾了啊。你看着比上回还饿。正好，我做多了。' },
          { en: 'Back already? Careful. That’s how you end up like old Fujii-san, who has been coming since before I could see over the counter.', zh: '又来了？当心啊，你就是这么一步步变成藤井老先生的，他从我还没吧台高的时候就在这儿吃了。' },
        ],
        rain: { en: 'Umbrella in the bucket. You want something in broth. Don’t argue, look at you.', zh: '伞插桶里。你得吃点带汤的。别争，瞧你那样儿。' },
      },
      topics: [
        {
          id: 'obanzai',
          ask: { en: 'What are all these dishes on the counter?', zh: '吧台上这几钵都是什么菜？' },
          keywords: ['obanzai', 'dishes', 'counter', 'bowls', 'food', 'home', 'cooking', '家常菜', '吧台', '菜', '钵', '吃'],
          reply: [
            { en: 'Obanzai. Kyoto home cooking. What your grandmother would make if she was from here and it was Tuesday. Vegetables, tofu, dried things from the cupboard, a bit of fish if there’s luck.', zh: '“おばんざい”，京都的家常菜。假如你奶奶是本地人，今天又刚好是个普通的星期二，她做的就是这些。蔬菜、豆腐、柜子里的干货，运气好再加点鱼。' },
            { en: 'Nothing here costs much. It just takes all morning.', zh: '这里头没一样值钱的东西，就是得花一上午。' },
          ],
          effects: [{ t: 'culture', id: 'obanzai' }],
          follow: [
            {
              id: 'obanzai-waste',
              ask: { en: 'What’s the brown one? It’s very good.', zh: '那钵褐色的是什么？很好吃。' },
              keywords: ['brown', 'okara', 'tofu', 'waste', 'lees', '褐色', '豆腐渣', '浪费'],
              reply: [
                { en: 'Okara. What’s left over when they make tofu. The tofu shop gives it to me nearly free, because otherwise it goes to pigs.', zh: '豆腐渣，做豆腐剩下来的东西。豆腐店差不多是白送给我的，不然就拿去喂猪了。' },
                { en: 'Fried slowly with carrot, burdock, the stems of the mushrooms. We’ve got a word, shimatsu: use the whole thing, to the end. Outsiders call it stingy. We call it manners.', zh: '加上胡萝卜、牛蒡、香菇柄，小火慢慢炒。我们有个词叫“始末”，意思是东西要从头用到尾。外地人说这是抠门，我们说这是教养。' },
              ],
              quote: { en: 'Use the whole thing, to the end. Outsiders call it stingy. We call it manners.', zh: '东西要从头用到尾。外地人说这是抠门，我们说这是教养。' },
            },
            {
              id: 'obanzai-mother',
              ask: { en: 'Are these your mother’s recipes?', zh: '这些都是您母亲传下来的做法吗？' },
              keywords: ['mother', 'recipe', 'family', 'taught', '母亲', '妈妈', '做法', '传'],
              reply: [
                { en: 'Every one. She’s ninety, lives upstairs, and comes down on Fridays to taste the hijiki and tell me it was better in 1975.', zh: '每一样都是。她九十了，就住楼上，每个星期五下来尝一口羊栖菜，然后告诉我1975年的更好吃。' },
                { en: 'I put a little butter in one of them. One. She hasn’t found it in twenty years and I’m not telling you which.', zh: '其中有一样我偷偷放了点黄油，就一样。二十年了她都没尝出来，是哪一样我也不告诉你。' },
              ],
            },
          ],
        },
        {
          id: 'dashi',
          ask: { en: 'The broth tastes different from other places.', zh: '这里的汤头跟别处不太一样。' },
          keywords: ['dashi', 'broth', 'soup', 'stock', 'taste', 'kombu', '高汤', '汤', '汤头', '昆布', '味道'],
          reply: [
            { en: 'Kombu from Rishiri, way up in Hokkaido, sat in cold water all night. Bonito flakes in at the end, half a minute, out. That’s it.', zh: '北海道最北边利尻产的昆布，冷水泡一整夜。最后放鲣鱼花，半分钟，捞出来。就这样。' },
            { en: 'The water does the rest. Kyoto sits on a lake of soft groundwater. Kombu gives up everything in soft water. Try the same thing in Tokyo and you get a sad tea.', zh: '剩下的全靠水。京都地底下是一大片软水。昆布在软水里什么鲜味都肯交出来。同样的做法搬到东京，只能熬出一锅无精打采的茶。' },
          ],
          follow: [
            {
              id: 'dashi-pale',
              ask: { en: 'Is that why the food here looks so pale?', zh: '所以这里的菜颜色才这么淡？' },
              keywords: ['pale', 'light', 'colour', 'color', 'soy', 'salt', '颜色', '淡', '酱油', '咸'],
              reply: [
                { en: 'That’s the soy sauce. We use usukuchi, the light one, so a bamboo shoot still looks like a bamboo shoot.', zh: '那是酱油的关系。我们用的是淡口酱油，这样笋煮出来还是笋的颜色。' },
                { en: 'Light in colour. It’s actually saltier than the dark stuff. Typical Kyoto: looks gentle, isn’t.', zh: '淡的只是颜色，其实比浓口的还咸。很京都吧：看着温和，骨子里不是。' },
              ],
              quote: { en: 'Typical Kyoto: looks gentle, isn’t.', zh: '很京都吧：看着温和，骨子里不是。' },
            },
          ],
        },
        {
          id: 'takenoko',
          ask: { en: 'What is in season right now?', zh: '现在当季的是什么？' },
          keywords: ['season', 'spring', 'bamboo', 'shoot', 'takenoko', 'fresh', 'april', '当季', '时令', '笋', '竹笋', '春天'],
          reply: [
            { en: 'Bamboo shoots. Takenoko. From the hills out west, past Katsura. They dig them before sunrise, while the tip’s still underground, and they’re in my pot by ten.', zh: '笋，“たけのこ”。西边桂川过去那片丘陵产的。天亮前趁笋尖还没冒出土就挖，十点钟已经在我锅里了。' },
            { en: 'One that fresh you could eat raw, like a pear. By the afternoon it’s gone bitter. So for three weeks I’m a man in a hurry, and then it’s over and I can sit down.', zh: '这么新鲜的笋能生吃，跟梨似的。放到下午就发苦了。所以这三个星期我天天赶命，过了季才能坐下来歇口气。' },
          ],
        },
        {
          id: 'french',
          ask: { en: 'Have you always cooked here?', zh: '您一直在这儿做菜吗？' },
          keywords: ['always', 'story', 'life', 'french', 'hotel', 'osaka', 'before', 'career', '一直', '故事', '法餐', '酒店', '以前'],
          reply: [
            { en: 'Ha. No. Twelve years in a hotel kitchen in Osaka. French. White hat this tall. I could make you a sauce with eleven steps.', zh: '哈，不是。我在大阪的酒店后厨干了十二年，做法餐。白帽子有这么高。十一道工序的酱汁我都会做。' },
            { en: 'Then Mum’s knees went. I came back “for a while”. First week, a regular told me my miso soup tasted like it had been to university. Wasn’t a compliment.', zh: '后来我妈膝盖不行了，我说回来“顶一阵”。头一个星期，有位老客说我的味噌汤喝着像上过大学。那可不是夸我。' },
          ],
          quote: { en: 'A regular told me my miso soup tasted like it had been to university. Wasn’t a compliment.', zh: '有位老客说我的味噌汤喝着像上过大学。那可不是夸我。' },
          follow: [
            {
              id: 'french-miss',
              ask: { en: 'Do you miss the hotel?', zh: '您怀念酒店的日子吗？' },
              keywords: ['miss', 'hotel', 'regret', 'french', '怀念', '后悔', '酒店'],
              reply: [
                { en: 'I miss having someone else wash the pots. That’s all.', zh: '我只怀念有人替我刷锅。别的没了。' },
                { en: 'There, people ate my food and told the waiter. Here they tell me, with their mouth full, from one metre away. You can’t go back from that.', zh: '在那边，客人吃了我的菜，是讲给服务生听的。在这儿，他们隔着一米，嘴里还塞着饭，直接讲给我听。尝过这个，就回不去了。' },
              ],
            },
          ],
        },
        {
          id: 'herring',
          ask: { en: 'Why is there herring on the soba?', zh: '荞麦面上为什么放鲱鱼？' },
          keywords: ['herring', 'nishin', 'soba', 'fish', 'sea', 'noodles', '鲱鱼', '荞麦面', '鱼', '面', '海'],
          reply: [
            { en: 'Look at a map. We’re in a bowl of mountains, a long walk from any sea. For a thousand years the only fish that got here was dried, salted or half asleep.', zh: '你看看地图。我们窝在群山围成的盆里，离哪片海都得走上好远。一千年来，能送到这儿的鱼不是晒干的、腌过的，就是半死不活的。' },
            { en: 'Herring came down dried from Hokkaido, hard as a shoe. Somebody simmered it for two days in soy and sugar till it gave up, and put it on noodles. Kyoto cooking is mostly that. Being stubborn at something from far away.', zh: '鲱鱼是从北海道晒干了运来的，硬得像鞋底。有人用酱油和糖把它炖了两天，炖到它服软，再搁到面上。京都菜大半就是这么回事：跟远道而来的东西较劲。' },
          ],
          follow: [
            {
              id: 'herring-mackerel',
              ask: { en: 'So there was never fresh fish at all?', zh: '那以前完全吃不到鲜鱼吗？' },
              keywords: ['fresh', 'mackerel', 'saba', 'road', 'sushi', '鲜鱼', '青花鱼', '鲭', '寿司'],
              reply: [
                { en: 'Mackerel. They’d salt it on the beach at Obama, on the Japan Sea, and run it over the mountains on their backs. Eighty kilometres, a day and a night.', zh: '有青花鱼。在日本海那边的小滨，鱼一上岸就抹盐，然后人背着翻山往这儿赶。八十公里，一天一夜。' },
                { en: 'By the time it got here the salt had gone in exactly right. So we pressed it on rice and called it a delicacy. That road’s still called the Mackerel Road.', zh: '等到了京都，盐味刚好渗透。我们把它压在饭上，就成了一道名菜。那条路到现在还叫“鲭街道”。' },
              ],
            },
          ],
        },
        {
          id: 'tigers',
          ask: { en: 'Who is playing on the television?', zh: '电视上是谁在比赛？' },
          keywords: ['television', 'tv', 'baseball', 'tigers', 'hanshin', 'game', 'sport', '电视', '棒球', '阪神', '比赛'],
          reply: [
            { en: 'Hanshin Tigers. Don’t ask the score. If the sound’s off, they’re losing.', zh: '阪神虎。别问比分。电视要是静音了，就说明他们正在输。' },
            { en: 'When they win I knock fifty yen off the beer. Costs me very little over a season, I can tell you.', zh: '他们赢球那天，啤酒便宜五十日元。跟你说，一个赛季下来我也让不了几个钱。' },
          ],
        },
        {
          id: 'visitors',
          ask: { en: 'Do many travellers find this place?', zh: '有很多游客找到这儿来吗？' },
          keywords: ['tourists', 'travellers', 'foreign', 'visitors', 'photo', 'opinion', '游客', '外国人', '拍照', '看法'],
          reply: [
            { en: 'More every year. Somebody wrote about us on a phone somewhere. They come in, photograph the noodles for five minutes from every side, and then tell me the soup is lukewarm.', zh: '一年比一年多。不知道谁在手机上写了我们。他们进来，把一碗面从各个角度拍上五分钟，然后跟我说汤不够热。' },
            { en: 'But last autumn a big Frenchman ate my rolled omelette and cried. Actually cried. I gave him another one. So I’m undecided.', zh: '不过去年秋天，有个大块头的法国人吃了我的高汤蛋卷，哭了，是真哭。我又给他煎了一个。所以这事我还没拿定主意。' },
          ],
        },
        {
          id: 'pickles',
          ask: { en: 'Where do you buy your pickles?', zh: '您的腌菜是在哪儿买的？' },
          keywords: ['pickles', 'buy', 'nishiki', 'market', 'shop', 'recommend', '腌菜', '渍物', '买', '锦市场', '推荐'],
          reply: [
            { en: 'Nishiki Market, Nakagawa’s, about halfway down on the north side. Thirty years. She’s never once given me the weight I asked for. Always more.', zh: '锦市场的中川家，差不多在巷子中段，靠北边。买了三十年，她从来没有一回是照我要的分量给的，回回都多。' },
            { en: 'Say Onishi sent you and she’ll make you taste everything. Go hungry. And don’t tell her I said she talks a lot.', zh: '你就说是大西介绍的，她会让你把每样都尝一遍。空着肚子去。还有，别告诉她我说她话多。' },
          ],
        },
        {
          id: 'offmenu',
          ask: { en: 'Is there anything that isn’t on the wall?', zh: '有没有墙上没写的菜？' },
          keywords: ['secret', 'special', 'off', 'menu', 'hidden', 'extra', '隐藏', '特别', '菜单', '没写'],
          if: { minMet: 1 },
          reply: [
            { en: 'Second visit and already asking. All right. Here. The burnt rice from the bottom of the pot, a bit of salt, pressed into a ball. I eat it standing up when nobody’s looking.', zh: '才来第二回就问这个。行吧，给。锅底的锅巴，撒点盐，捏成团。平时我都是趁没人看，站着吃的。' },
            { en: 'No charge. It isn’t food, it’s a secret.', zh: '不收钱。这不算菜，算个秘密。' },
          ],
          effects: [{ t: 'note', text: { en: 'Onishi-san gave me a ball of scorched rice from the bottom of the pot. “It isn’t food, it’s a secret.”', zh: '大西老板给了我一个锅巴饭团。“这不算菜，算个秘密。”' } }],
          quote: { en: 'No charge. It isn’t food, it’s a secret.', zh: '不收钱。这不算菜，算个秘密。' },
        },
      ],
      fallback: [
        { en: 'No idea. I know dashi and I know the Tigers’ batting order. Outside that I’m an amateur.', zh: '不知道。我懂高汤，也背得出阪神的打线。出了这两样，我就是个外行。' },
        { en: 'Ask Fujii-san when he’s in. He’s got an opinion on everything and most of an evening to give it.', zh: '等藤井先生来了你问他。他对什么都有看法，而且有一整晚的工夫讲。' },
        { en: 'Hm? Sorry, the fish needed turning. What was it?', zh: '嗯？不好意思，刚才得给鱼翻个面。你说什么来着？' },
      ],
      farewell: [
        { en: 'Ookini! Mind the step, mind the bicycles.', zh: '“おおきに！”小心台阶，小心自行车。' },
        { en: 'Come back before the bamboo shoots finish. I’m not doing them in May for anybody.', zh: '趁笋还没下市再来啊。到了五月，谁来我都不做。' },
        { en: 'Thanks. Closed Wednesdays. Everything else, I’m here.', zh: '谢了。周三休息，其他时候我都在。' },
      ],
    },
    {
      id: 'student',
      name: { en: 'Haruka Mizuno', zh: '水野遥' },
      role: { en: 'Forestry student, Kyoto University', zh: '京都大学森林科学专业学生' },
      bio: {
        en: 'Twenty-one, from Kochi on the island of Shikoku, in her third year studying forests. Works mornings in a bakery, cycles everywhere, and spends most evenings on the river bank with a convenience-store coffee and a notebook.',
        zh: '二十一岁，来自四国的高知，在念森林科学三年级。早上在面包店打工，去哪儿都骑车，傍晚多半拿着便利店咖啡和笔记本坐在鸭川边。',
      },
      voice: 'Quick, friendly, a little self-mocking; an outsider’s amused view of Kyoto and sudden bursts of detail about trees.',
      where: [{ loc: 'kamo', slots: ['afternoon', 'sunset', 'evening'], x: 72, y: 62 }],
      greet: {
        first: {
          en: 'Oh, hi! Sorry, was I staring? You look like someone about to open a snack by the river, and I was deciding whether to warn you. Look up. See those birds circling?',
          zh: '啊，你好！不好意思，我是不是一直盯着你看？你看着像是正要在河边掏零食出来吃，我在犹豫要不要提醒你。往上看，看见那几只打转的鸟了吗？',
        },
        again: [
          { en: 'Hey, it’s you! Still got all your lunch? Then you’re learning.', zh: '嘿，是你！午饭没被抢走吧？那说明你学乖了。' },
          { en: 'Oh good, company. I’ve been pretending to study for an hour.', zh: '太好了，来伴儿了。我已经假装看了一个小时的书。' },
          { en: 'You again! Sit, sit. Leave the correct gap, though. People will talk.', zh: '又是你！坐坐坐。不过间隔要留对，不然会被人说闲话的。' },
        ],
        bySlot: {
          evening: { en: 'Evening! You picked the good hour. The trumpet guy has gone home and the guitar guy is actually decent.', zh: '晚上好！你挑了个好时候。吹小号的那位回家了，弹吉他的这位水平还真不错。' },
        },
      },
      topics: [
        {
          id: 'kites',
          ask: { en: 'What about the birds?', zh: '那些鸟怎么了？' },
          keywords: ['birds', 'kite', 'hawk', 'sandwich', 'steal', 'tonbi', '鸟', '鸢', '老鹰', '三明治', '抢'],
          reply: [
            { en: 'Black kites. Tonbi. They come from behind, at about fifty kilometres an hour, and take the sandwich out of your hand without touching your fingers. It’s honestly impressive.', zh: '那是黑鸢，“とんび”。它们从背后来，时速五十公里上下，把三明治从你手里叼走，连手指都不碰一下。说实话，挺让人佩服的。' },
            { en: 'I lost a whole croquette roll in my first week. I’d only had one bite. I still think about it.', zh: '我来京都第一个星期就丢了一整个可乐饼面包，才咬了一口。到现在我还会想起它。' },
          ],
        },
        {
          id: 'name',
          ask: { en: 'Haruka, like the airport train?', zh: '遥（はるか）……跟机场那趟特急同名？' },
          keywords: ['name', 'haruka', 'train', 'express', 'airport', '名字', '遥', '特急', '机场'],
          reply: [
            { en: 'Yes. Like the train. Limited express, reserved seats, slightly late. I have heard every version of that joke since I moved here.', zh: '对，跟那趟车一样。特急，对号入座，稍微晚点。搬来以后，这个梗的每一种说法我都听过了。' },
            { en: 'It just means “far away”. My parents picked it, and then were surprised when I left Shikoku.', zh: '其实就是“遥远”的意思。名字是我爸妈起的，结果我离开四国的时候，他们还挺吃惊。' },
          ],
        },
        {
          id: 'spacing',
          ask: { en: 'Why is everyone sitting the same distance apart?', zh: '为什么大家坐得间隔都一样？' },
          keywords: ['couples', 'distance', 'apart', 'sitting', 'spacing', 'gap', 'bank', '情侣', '间隔', '距离', '坐'],
          reply: [
            { en: 'You noticed! It has a name: the law of equal spacing of the Kamo River. Nobody measures. A new couple arrives and sits exactly in the middle of the biggest gap. Then everyone shuffles.', zh: '你发现啦！这个有名字的，叫“鸭川等间隔法则”。没人拿尺量。新来的一对会正好坐进最大那个空当的正中间，然后大家再各自挪一挪。' },
            { en: 'A professor at my university actually studied it. That’s Kyoto for you. Even sitting down, people are being considerate at each other.', zh: '我们学校还真有老师研究过这个。京都就是这样，连坐下来这件事，大家都在互相客气。' },
          ],
          quote: { en: 'A new couple arrives and sits exactly in the middle of the biggest gap. Then everyone shuffles.', zh: '新来的一对会正好坐进最大那个空当的正中间，然后大家再各自挪一挪。' },
          follow: [
            {
              id: 'spacing-you',
              ask: { en: 'And who do you sit here with?', zh: '那你平时跟谁一起坐在这儿？' },
              keywords: ['boyfriend', 'girlfriend', 'alone', 'you', 'date', '男朋友', '一个人', '约会', '你'],
              reply: [
                { en: 'A textbook on soil. We’ve been together two years, and it’s not going well.', zh: '跟一本讲土壤的教科书。我们在一起两年了，感情不太顺。' },
                { en: 'Honestly, I like it alone. In Kochi you go and look at the sea. Here you look at the river. Same thing, you just need the water to be moving.', zh: '说真的，我喜欢一个人来。在高知，大家去看海，在这儿就看河。道理一样，只要眼前的水在动就行。' },
              ],
            },
          ],
        },
        {
          id: 'mountain',
          ask: { en: 'You study forests. Is there a good walk near the city?', zh: '你是学森林的，市区附近有好走的山路吗？' },
          keywords: ['walk', 'hike', 'forest', 'mountain', 'inari', 'trail', 'quiet', 'recommend', 'secret', '散步', '爬山', '森林', '山', '稻荷', '推荐', '安静'],
          reply: [
            { en: 'Fushimi Inari. No, wait, hear me out. Everyone photographs the first two hundred metres of gates and goes back for ice cream. Keep climbing. Half an hour of steps.', zh: '伏见稻荷。等等，先听我说完。所有人都只拍最开头那两百米鸟居，然后就下山吃冰淇淋去了。你接着往上爬，半个小时的台阶。' },
            { en: 'There’s a crossroads on the ridge called Yotsutsuji. A bench, a view over the whole south of the city, old cedars, about nine people. Go late in the day. I’ll mark it on your map.', zh: '山脊上有个十字路口，叫四辻。一张长凳，能看到整个京都南边，还有老杉树，总共大概九个人。傍晚去最好。我帮你在地图上标出来。' },
          ],
          effects: [
            { t: 'reveal', loc: 'yotsutsuji' },
            { t: 'note', text: { en: 'Haruka marked a place on my map: Yotsutsuji, half an hour above the crowds at Fushimi Inari. “Go late in the day.”', zh: '遥在我的地图上标了一个地方：四辻，从伏见稻荷的人群往上再爬半小时。“傍晚去最好。”' } },
          ],
          follow: [
            {
              id: 'mountain-night',
              ask: { en: 'Is it safe up there after dark?', zh: '天黑以后山上安全吗？' },
              keywords: ['night', 'dark', 'safe', 'scary', 'boar', '晚上', '天黑', '安全', '害怕', '野猪'],
              reply: [
                { en: 'Safe, yes. The path is lit and the shrine never closes. There are signs about wild boar, but the boar have better things to do.', zh: '安全是安全的。山道有灯，神社也从不关门。路边立着“小心野猪”的牌子，不过野猪有它们自己的正事要忙。' },
                { en: 'Scary, also yes, a bit. Hundreds of stone foxes and your own footsteps. I went up at midnight once with friends, and we all came down very polite.', zh: '吓人也是真的，有那么一点。几百只石狐狸，再加上自己的脚步声。我跟朋友半夜上去过一回，下来的时候个个都变得特别有礼貌。' },
              ],
            },
          ],
        },
        {
          id: 'student-life',
          ask: { en: 'What is it like being a student here?', zh: '在这里当学生是什么感觉？' },
          keywords: ['student', 'university', 'life', 'study', 'bicycle', 'live', 'rent', '学生', '大学', '生活', '自行车', '住'],
          reply: [
            { en: 'One person in ten in this city is a student. So everything old belongs to the temples, and everything cheap belongs to us. Curry shops, second-hand bookshops, bars with six seats.', zh: '这座城市每十个人里就有一个是学生。所以凡是老的东西都归寺院，凡是便宜的东西都归我们。咖喱店、旧书店、只有六个座位的小酒吧。' },
            { en: 'And it’s flat, so everybody cycles. My bicycle is called Daikon. It’s white and it cost about the same as one.', zh: '而且市区很平，人人都骑车。我的自行车叫“萝卜”，白色的，价钱也跟一根萝卜差不多。' },
          ],
          follow: [
            {
              id: 'student-bakery',
              ask: { en: 'Do you have a part-time job?', zh: '你有在打工吗？' },
              keywords: ['job', 'work', 'part', 'bakery', 'bread', '打工', '工作', '面包', '面包店'],
              reply: [
                { en: 'A bakery, six to nine every morning. Here’s a thing nobody expects: Kyoto buys more bread than almost anywhere else in Japan. The city of temples runs on toast.', zh: '在面包店，每天早上六点到九点。说个谁都想不到的事：京都人买面包的量在全日本数一数二。这座寺庙之城是靠吐司运转的。' },
                { en: 'The monks come in too. Robes, shaved heads, four curry buns. I’ve stopped being surprised.', zh: '和尚也来买。一身僧袍，光着头，要四个咖喱面包。我已经见怪不怪了。' },
              ],
              quote: { en: 'The city of temples runs on toast.', zh: '这座寺庙之城是靠吐司运转的。' },
            },
          ],
        },
        {
          id: 'outsider',
          ask: { en: 'Was it hard to settle in Kyoto?', zh: '刚来京都的时候难适应吗？' },
          keywords: ['kochi', 'home', 'hometown', 'outsider', 'settle', 'landlady', 'people', '高知', '家乡', '外地人', '适应', '房东'],
          reply: [
            { en: 'In Kochi people tell you what they think before you’ve sat down. Here, my landlady said, “Your friends are so lively.” I said thank you. It took me a month to understand she meant: be quiet.', zh: '在高知，你还没坐稳，人家就把心里话全说了。在这儿，我房东跟我说：“你的朋友们真有活力呀。”我说谢谢。过了一个月我才明白，她的意思是：安静点。' },
            { en: 'Now I’m bilingual. Last week I told a classmate his presentation was “very thorough”, and he looked hurt, so I’m getting good.', zh: '现在我算是掌握两门语言了。上星期我夸一个同学的报告“做得非常详尽”，他一脸受伤。可见我进步不小。' },
          ],
          quote: { en: 'My landlady said, “Your friends are so lively.” It took me a month to understand she meant: be quiet.', zh: '房东说：“你的朋友们真有活力呀。”过了一个月我才明白，她的意思是：安静点。' },
        },
        {
          id: 'basin',
          ask: { en: 'Is the weather always like this?', zh: '这里的天气一直是这样吗？' },
          keywords: ['weather', 'climate', 'summer', 'winter', 'hot', 'cold', 'basin', '天气', '气候', '夏天', '冬天', '热', '冷'],
          reply: [
            { en: 'No! You’ve arrived in the one reasonable month. Kyoto is a basin, mountains on three sides. In summer the heat just sits in it like soup.', zh: '才不是！你正好赶上唯一讲道理的月份。京都是个盆地，三面都是山。到了夏天，热气就像一锅汤似的闷在里面。' },
            { en: 'And in winter there’s a special cold, sokobie, that rises out of the ground into your feet. April and November. The rest of the year we pay for those two.', zh: '冬天有种特别的冷，叫“底冷”，从地底下直往脚心里渗。只有四月和十一月是好的，其余的日子都在替这两个月还债。' },
          ],
        },
        {
          id: 'bamboo',
          ask: { en: 'What are you writing your thesis on?', zh: '你的毕业论文写什么？' },
          keywords: ['thesis', 'research', 'bamboo', 'study', 'trees', 'arashiyama', '论文', '研究', '竹子', '竹林', '岚山'],
          if: { minMet: 1 },
          reply: [
            { en: 'Bamboo. Specifically, bamboo behaving badly. When a farmer gets too old to dig the shoots, the grove escapes. It moves several metres a year and swallows the forest next door.', zh: '竹子。准确地说，是不守规矩的竹子。种笋的农家老了，挖不动了，竹林就会跑出来，一年往外扩好几米，把隔壁的树林整个吞掉。' },
            { en: 'So when you’re in the grove at Arashiyama, remember that it only looks like that because people thin it by hand every winter. All that wildness is gardening.', zh: '所以你去岚山竹林的时候记着，它之所以是那个样子，是因为每年冬天都有人一根一根地间伐。你看到的野趣，全是园艺。' },
          ],
          quote: { en: 'All that wildness is gardening.', zh: '你看到的野趣，全是园艺。' },
        },
      ],
      fallback: [
        { en: 'Hmm, no idea, sorry! If it had leaves I could maybe tell you.', zh: '嗯……这个我真不知道，抱歉！要是长叶子的东西，我或许还能说上两句。' },
        { en: 'I’ve only been here three years. In Kyoto that makes me roughly a tourist.', zh: '我才来了三年。按京都的标准，我差不多还算游客。' },
        { en: 'Good question. I’m going to write that down and pretend I thought of it.', zh: '好问题。我要记下来，然后假装是我自己想到的。' },
      ],
      farewell: [
        { en: 'See you! Guard your snacks!', zh: '回头见！看好你的零食！' },
        { en: 'Bye! If you go up the mountain, say hi to the cats for me.', zh: '拜拜！要是上了稻荷山，替我跟那些猫问个好。' },
        { en: 'Hona, mata. That’s Kyoto for “well then, later”. See, I’m assimilating.', zh: '“ほな、また”，京都话的“那回头见”。你看，我正在被同化。' },
      ],
    },
    {
      id: 'fujii',
      name: { en: 'Mr. Osamu Fujii', zh: '藤井修' },
      role: { en: 'Retired yuzen dyer, river walker', zh: '退休的友禅染匠人，每天沿河散步' },
      bio: {
        en: 'Seventy-seven. Spent fifty years dyeing kimono silk in a workshop near Horikawa, and as a boy rinsed the cloth in this river. Walks six kilometres of bank every morning, knows the herons individually, and takes his evening sake at Onishi’s.',
        zh: '七十七岁。在堀川附近的作坊里染了五十年和服绸缎，小时候就在这条河里漂洗布料。每天早上沿河走六公里，每只苍鹭他都认得，晚上则到大西食堂喝上一壶。',
      },
      voice: 'Slow, amused, old Kyoto dialect; long pauses, exact about colours and birds, vague about everything else.',
      where: [
        { loc: 'kamo', slots: ['dawn', 'morning'], x: 56, y: 60 },
        { loc: 'shokudo', slots: ['evening'], x: 30, y: 50 },
      ],
      greet: {
        first: {
          en: 'Ah, a traveller. You have the look of someone with nowhere to be. Good. That is the correct way to be in Kyoto. Mind the bicycles, though. They come up silent, like debts.',
          zh: '啊，是位旅客。看您的样子，像是哪儿也不急着去。好，在京都就该这样。不过当心自行车，它们来的时候没声音，跟欠的债一样。',
        },
        again: [
          { en: 'Ah, the walker. The Section Chief was asking after you. That heron there, the fat one.', zh: '啊，是那位散步的客人。“科长”刚才还问起您呢。就是那只苍鹭，胖的那只。' },
          { en: 'You again. Good. I have been saving up an observation about clouds and had nobody to give it to.', zh: '又见面了，好。我攒了一条关于云的心得，正愁没人可讲。' },
          { en: 'Still in Kyoto? It does that. People come for three days and I see them on this path for a week.', zh: '您还在京都？这地方就是这样。说好待三天的人，我能在这条路上碰见他们一个星期。' },
        ],
        bySlot: {
          evening: { en: 'Well, well. You found Kenji’s place. Sit here. The boy cooks nearly as well as his mother, which I tell him every evening for his own good.', zh: '哟，您也找到健二这家店了。坐这儿吧。这小子的手艺快赶上他妈了，这话我每晚都说给他听，是为他好。' },
          dawn: { en: 'You are early. So is the mist. Give it ten minutes and you will see the hills come out one at a time.', zh: '您来得早，雾也来得早。等十分钟，您能看见东山一座一座地露出来。' },
        },
        rain: { en: 'A little rain. The herons do not mind it and neither do I. We are both mostly waterproof by now.', zh: '下了点雨。苍鹭不在乎，我也不在乎。到了这个岁数，我们俩都差不多防水了。' },
      },
      topics: [
        {
          id: 'walk',
          ask: { en: 'Do you walk here every day?', zh: '您每天都来这儿散步吗？' },
          keywords: ['walk', 'every', 'day', 'morning', 'routine', 'exercise', '散步', '每天', '早上', '走路'],
          reply: [
            { en: 'Every day since I retired. From Sanjo up to where the two rivers meet at Demachi, and back. Six kilometres. My doctor says it is the only sensible thing I do.', zh: '退休以后天天来。从三条往北走到出町两条河汇合的地方，再折回来，六公里。我的医生说，这是我干的唯一一件靠谱的事。' },
            { en: 'At Demachi there are stepping stones across the river, some of them shaped like turtles. Children hop over. I hop over too, when nobody is counting.', zh: '出町那儿有一排过河的踏脚石，其中几块凿成了乌龟的样子。小孩子都蹦着过河。趁没人数着的时候，我也蹦。' },
          ],
        },
        {
          id: 'yuzen',
          ask: { en: 'What work did you do?', zh: '您以前是做什么工作的？' },
          keywords: ['work', 'job', 'dye', 'yuzen', 'kimono', 'silk', 'craft', 'retired', '工作', '染', '友禅', '和服', '丝绸', '手艺'],
          reply: [
            { en: 'Yuzen. Dyeing silk for kimono. You draw the pattern in rice paste, brush the colours in, steam it, and then all the paste has to be washed out in running water.', zh: '友禅染，给做和服的绸子上色。先用米糊勾出图样，再把颜色一笔笔刷进去，上锅蒸，最后得用流水把糊全部漂掉。' },
            { en: 'When I was a boy, that running water was this river. Bolts of silk twelve metres long, tied to stakes, streaming out in the current. Red, purple, green. From the bridge it looked as if the river were flying flags.', zh: '我小时候，那流水就是这条河。十二米长的整匹绸子拴在木桩上，顺着水漂开。红的、紫的、绿的。从桥上看，像是河在挂旗子。' },
          ],
          quote: { en: 'From the bridge it looked as if the river were flying flags.', zh: '从桥上看，像是河在挂旗子。' },
          follow: [
            {
              id: 'yuzen-stop',
              ask: { en: 'Why did it stop?', zh: '后来为什么不这么做了？' },
              keywords: ['stop', 'why', 'pollution', 'law', 'ended', '停', '为什么', '污染', '禁止'],
              reply: [
                { en: 'The law. Nineteen seventy-one. And quite right too. Downstream of us the river ran whatever colour was in fashion that year.', zh: '法律不让了，1971年的事。禁得也对。那时候我们下游的河水，哪一年流行什么颜色，它就是什么颜色。' },
                { en: 'After that we washed the cloth indoors, in tanks, with well water. The silk did not care. I did, a little. February in the river was cold enough to make you religious, and I still missed it.', zh: '打那以后就改在屋里，用水槽和井水洗。绸子无所谓，我倒有点舍不得。二月下河冷得能让人当场信佛，可我还是想它。' },
              ],
            },
            {
              id: 'yuzen-tell',
              ask: { en: 'How can I tell real yuzen when I see it?', zh: '怎么才能认出真正的友禅？' },
              keywords: ['real', 'tell', 'genuine', 'recognise', 'line', 'pattern', '真', '认', '分辨', '线', '图样'],
              if: { minMet: 1 },
              reply: [
                { en: 'Look closely at the edge of a flower. If there is a white line round it, fine as a hair, that is where the paste was. We call it itome, the thread’s eye. A printer leaves no such line.', zh: '凑近看一朵花的边。要是有一圈白线，细得像头发丝，那就是当初上糊的地方。我们叫它“丝目”。印花机印的可没有这条线。' },
                { en: 'Fifty years I drew that line. My hand still does it in my sleep. My wife says I have dyed several of her dreams.', zh: '那条线我勾了五十年，现在睡着了手还在动。我老伴说，她有好几个梦都被我染过。' },
              ],
            },
          ],
        },
        {
          id: 'herons',
          ask: { en: 'You seem to know the birds.', zh: '您好像认得这些鸟。' },
          keywords: ['birds', 'heron', 'egret', 'cormorant', 'duck', 'know', 'names', '鸟', '苍鹭', '白鹭', '鸬鹚', '鸭子'],
          reply: [
            { en: 'The big grey one is aosagi, the grey heron. The small white ones with yellow feet are egrets. The black ones drying their wings like laundry are cormorants.', zh: '灰色的大个子是苍鹭。小一点、白色、黄脚的是白鹭。那些黑的，张着翅膀像晾衣服的，是鸬鹚。' },
            { en: 'The big heron under the weir at Sanjo I call the Section Chief. He stands about all day, does nothing visible, and still gets the best fish. I worked under a man exactly like him.', zh: '三条那道堰口底下的大苍鹭，我叫它“科长”。成天站着，看不出在干什么，最好的鱼却总归它。我从前就在这么一位手底下干过活。' },
          ],
          follow: [
            {
              id: 'herons-ducks',
              ask: { en: 'Why is it called the Kamo, the Duck River?', zh: '为什么叫“鸭川”？' },
              keywords: ['duck', 'name', 'kamo', 'why', 'called', '鸭', '名字', '鸭川'],
              reply: [
                { en: 'There are ducks, certainly. But the name is older than that. It comes from the Kamo family, who had their shrines up this river before there was any capital here at all.', zh: '鸭子当然有。不过这名字比鸭子老。它来自贺茂氏一族，这里还没建都的时候，他们的神社就已经在这条河的上游了。' },
                { en: 'The character for duck was borrowed later, for the sound. The ducks have taken the credit ever since.', zh: '“鸭”这个字是后来借的音。打那以后，功劳就全让鸭子领了。' },
              ],
            },
          ],
        },
        {
          id: 'hanami',
          ask: { en: 'Do you still go out to see the blossom, after so many springs?', zh: '看了这么多个春天，您现在还专门去赏花吗？' },
          keywords: ['blossom', 'cherry', 'sakura', 'hanami', 'spring', 'flowers', 'petals', '樱花', '赏花', '花', '春天', '花瓣'],
          reply: [
            { en: 'Seventy-seven of them, and I have not got used to it. Every year I think, well, it cannot be as good as I remember. And every year it is slightly better, which is unreasonable.', zh: '七十七个春天了，还是没看惯。每年我都想：不可能有记忆里那么好吧。结果每年都比记忆里还好一点，实在不讲道理。' },
            { en: 'People say we love the cherry because it falls. I think that is something poets say. We love it because the winter here is long and then one morning the whole river bank is pink. You do not need a philosophy for that.', zh: '人家说，我们爱樱花是因为它会落。我看那是诗人说的话。我们爱它，是因为这儿的冬天太长，然后某天早上整条河岸忽然粉了。这用不着什么哲学。' },
          ],
          effects: [{ t: 'culture', id: 'hanami' }],
          quote: { en: 'The winter here is long and then one morning the whole river bank is pink. You do not need a philosophy for that.', zh: '这儿的冬天太长，然后某天早上整条河岸忽然粉了。这用不着什么哲学。' },
          follow: [
            {
              id: 'hanami-tarp',
              ask: { en: 'Who are the people sitting on blue sheets?', zh: '坐在蓝色塑料布上的都是什么人？' },
              keywords: ['blue', 'sheet', 'tarp', 'picnic', 'party', 'company', 'drink', '蓝色', '塑料布', '野餐', '公司', '喝酒'],
              reply: [
                { en: 'Offices, mostly. The youngest employee is sent out at dawn to sit on the sheet and hold the spot until the others finish work. I did it in 1967. I read an entire novel and got sunburnt.', zh: '多半是公司的人。资历最浅的那个，天一亮就被派来坐在塑料布上占位子，一直守到其他人下班。1967年我就干过这差事，看完了一整本小说，还晒脱了皮。' },
                { en: 'By nine in the evening nobody is looking at a single flower. But they are under them, and that counts.', zh: '到晚上九点，已经没有一个人在看花了。不过人是坐在花底下的，这也算数。' },
              ],
            },
          ],
        },
        {
          id: 'river-change',
          ask: { en: 'Has the river changed in your lifetime?', zh: '这辈子看下来，这条河变了吗？' },
          keywords: ['change', 'river', 'clean', 'dirty', 'past', 'old', 'days', 'better', '变化', '河', '干净', '脏', '以前'],
          reply: [
            { en: 'Everyone my age tells you things were better before. Not this. In the sixties the river stank. Dye, soap, whatever the houses threw in. You would not have sat beside it with a girl.', zh: '我这个年纪的人，个个都说从前好。这条河可不是。六十年代它是臭的，染料、肥皂，住家什么都往里倒。那时候谁也不会带姑娘来河边坐着。' },
            { en: 'Now there are sweetfish coming up it in summer, and children standing in it with nets. I helped make it dirty and lived to see it clean. Not many people get both.', zh: '现在一到夏天有香鱼洄游上来，孩子们拿着网兜站在水里。我亲手帮着把它弄脏，又活着看到它变清。两样都赶上的人不多。' },
          ],
          quote: { en: 'I helped make it dirty and lived to see it clean. Not many people get both.', zh: '我亲手帮着把它弄脏，又活着看到它变清。两样都赶上的人不多。' },
        },
        {
          id: 'wife',
          ask: { en: 'Does your family walk with you?', zh: '家里人陪您一起散步吗？' },
          keywords: ['family', 'wife', 'married', 'children', 'home', 'alone', '家人', '老伴', '妻子', '孩子', '家'],
          reply: [
            { en: 'My wife? No, no. She has aerobics on Tuesdays, chorus on Thursdays, and on the other days she likes the house without me in it. That is why I walk six kilometres and not three.', zh: '我老伴？不不。她星期二跳健身操，星期四去合唱团，其余几天喜欢家里没有我。所以我走的是六公里，不是三公里。' },
            { en: 'Fifty-one years. The secret is a river of sufficient length.', zh: '五十一年了。秘诀就是：得有一条够长的河。' },
          ],
          quote: { en: 'Fifty-one years. The secret is a river of sufficient length.', zh: '结婚五十一年了。秘诀就是：得有一条够长的河。' },
        },
        {
          id: 'sake',
          ask: { en: 'What are you drinking?', zh: '您喝的是什么？' },
          keywords: ['drink', 'sake', 'beer', 'alcohol', 'cup', 'fushimi', '喝', '酒', '清酒', '啤酒', '伏见'],
          if: { slots: ['evening'] },
          reply: [
            { en: 'Sake from Fushimi, warmed. One flask. Kenji knows not to bring a second, whatever I say.', zh: '伏见的清酒，烫过的，就一壶。不管我说什么，健二都知道不能给我上第二壶。' },
            { en: 'Fushimi is down south, a little past the fox shrine. Same soft water that makes the tofu and the dashi. In this town the water does the work and we take the bows.', zh: '伏见在南边，过了稻荷神社再往前一点。酒用的水跟做豆腐、熬高汤的是同一种软水。在这座城里，活儿是水干的，鞠躬谢幕的是我们。' },
          ],
        },
        {
          id: 'colours',
          ask: { en: 'What colour would you call the river this morning?', zh: '照您看，今天早上的河是什么颜色？' },
          keywords: ['colour', 'color', 'light', 'morning', 'sky', 'mist', '颜色', '光', '早晨', '天空', '雾'],
          if: { slots: ['dawn', 'morning'] },
          reply: [
            { en: 'Now that is a dyer’s question. Near the bank, mouse grey. We had a hundred greys with mouse in the name. Further out, where the sky is on it, a thin indigo we called kame-nozoki.', zh: '这可是染匠才会问的问题。靠岸这边是鼠灰，带“鼠”字的灰色我们少说有一百种。再往外，映着天的那一片，是很淡的一种靛蓝，我们叫它“瓶窥”。' },
            { en: 'It means “a peek into the vat”. The cloth has only glanced at the dye and come out again. I always liked that one. The laziest blue.', zh: '意思是“往染缸里瞄了一眼”。布只在染料里探了一下头就出来了。我一向喜欢这个颜色，最懒的蓝。' },
          ],
        },
      ],
      fallback: [
        { en: 'Ah. That is beyond me. I know colours, birds and one river.', zh: '啊，这我可答不上来。我只懂颜色、鸟，还有这一条河。' },
        { en: 'Hm. Ask me again tomorrow. I think slowly, but I do arrive.', zh: '嗯……明天再问我吧。我想事情慢，不过总归想得到。' },
        { en: 'My wife would know. She knows everything, and tells me in instalments.', zh: '我老伴肯定知道。她什么都知道，只是分期讲给我听。' },
      ],
      farewell: [
        { en: 'Hona, well then. Keep to the left of the path, the cyclists take the right.', zh: '“ほな”，那就这样。靠路左边走，右边是骑车的。' },
        { en: 'Go on, then. The Section Chief and I have a busy morning of standing ahead of us.', zh: '您去吧。我和“科长”今天上午站桩的日程排得很满。' },
        { en: 'Ookini. Same river tomorrow, slightly different water.', zh: '“おおきに”。明天还是这条河，水稍微换了一点。' },
      ],
    },
    {
      id: 'ines',
      name: { en: 'Inês Carvalho', zh: '伊内斯·卡瓦略' },
      role: { en: 'Ceramicist from Porto, travelling alone', zh: '来自波尔图的陶艺师，独自旅行' },
      bio: {
        en: 'Thirty-four, makes tableware in a shared studio in Porto. Came to Kyoto for three weeks to learn kintsugi, the mending of broken pots with lacquer and gold, and has discovered that three weeks is roughly long enough to mend one cup.',
        zh: '三十四岁，在波尔图的一间合用工作室里做餐具。她来京都三个星期学金缮，就是用漆和金粉修补碎掉的器皿，结果发现三个星期差不多只够补好一只杯子。',
      },
      voice: 'Warm, direct, laughs at herself; a craftsperson’s eye for surfaces, and fluent English with the occasional Portuguese word.',
      where: [
        { loc: 'yasaka', slots: ['dawn', 'morning'], x: 34, y: 56 },
        { loc: 'lane', slots: ['sunset', 'evening'], x: 72, y: 58 },
      ],
      greet: {
        first: {
          en: 'Olá! Sorry, hello. You have the face of someone else who goes out at odd hours to see this city with nobody in it. We should form a club.',
          zh: '“Olá！”啊抱歉，你好。看你的表情，也是专挑没人的钟点出来看这座城市的吧。我们该成立个俱乐部。',
        },
        again: [
          { en: 'Olá, it’s you! Kyoto is a village, I keep saying it. How are your feet?', zh: '“Olá”，是你！我就说京都是个村子。你的脚还好吗？' },
          { en: 'My fellow early bird. Did you find breakfast yet, or are we both running on beauty?', zh: '我的早起同好。你吃过早饭了吗，还是说咱俩都在靠美景充饥？' },
          { en: 'Ah, good, a friendly face. I have not spoken a full sentence aloud since yesterday.', zh: '啊，太好了，一张熟面孔。从昨天到现在，我还没开口说过一句完整的话。' },
        ],
        bySlot: {
          evening: { en: 'Boa noite. Look at the water. I came for five minutes and that was an hour ago.', zh: '“Boa noite”，晚上好。你看那水面。我本来只打算待五分钟，那已经是一个钟头前的事了。' },
          sunset: { en: 'You too? I think everyone who sees this canal once comes back at this hour.', zh: '你也来了？我看凡是见过这条水渠的人，到这个钟点都会再回来。' },
        },
      },
      topics: [
        {
          id: 'why',
          ask: { en: 'What brought you to Kyoto?', zh: '你为什么来京都？' },
          keywords: ['why', 'kyoto', 'here', 'trip', 'travel', 'pottery', 'ceramics', '为什么', '京都', '旅行', '陶艺', '陶瓷'],
          reply: [
            { en: 'Pots. I make plates and cups in Porto, and for a potter this city is like Vienna for a violinist. The street below the big temple, Gojo-zaka, has been potters’ workshops for four hundred years.', zh: '为了陶器。我在波尔图做盘子和杯子，对做陶的人来说，这座城市就像维也纳之于拉小提琴的。清水寺下面那条五条坂，四百年来一直是陶工的作坊街。' },
            { en: 'And I broke my favourite cup in January. So I came to learn how to mend it properly. That is an expensive way to fix a cup, yes. I know.', zh: '还有，我一月份摔了自己最喜欢的杯子，所以专程来学怎么把它好好补起来。为修一只杯子，这代价是有点高，我知道。' },
          ],
          follow: [
            {
              id: 'why-kintsugi',
              ask: { en: 'How is the mending going?', zh: '补得怎么样了？' },
              keywords: ['kintsugi', 'mend', 'repair', 'gold', 'lacquer', 'cup', 'lesson', '金缮', '修补', '漆', '金', '杯子', '课'],
              reply: [
                { en: 'Slowly! I thought: glue, gold, one afternoon. No. The glue is urushi, the sap of a tree, and each layer must sit in a damp box for days. My teacher says the lacquer decides, not me.', zh: '慢得很！我原以为：上胶，描金，一个下午搞定。才不是。那“胶”是大漆，一种树的汁液，每涂一层都得放进潮湿的柜子里养上好几天。老师说，这事漆说了算，我说了不算。' },
                { en: 'Also it gives you a rash, like poison ivy. Look at my wrist. My teacher says now the lacquer knows me. I think that is a joke. I am not completely sure.', zh: '而且它会让人起疹子，跟碰了毒藤一样。你看我手腕。老师说，这下漆认识你了。我想这是句玩笑，不过不敢完全确定。' },
              ],
            },
            {
              id: 'why-crack',
              ask: { en: 'Why show the crack and not hide it?', zh: '为什么不把裂痕藏起来，反而要让它露着？' },
              keywords: ['crack', 'hide', 'show', 'broken', 'beauty', 'meaning', '裂', '藏', '露', '碎', '美'],
              reply: [
                { en: 'I asked the same. My teacher shrugged and said, “It broke. That happened. Why should the cup lie?”', zh: '我也这么问过。老师耸耸肩说：“它碎过，这是发生过的事。杯子为什么要撒谎？”' },
                { en: 'At home we would glue it so nobody sees, or throw it out. I have been thinking about that sentence for two weeks, and not only about cups.', zh: '在我们那边，要么粘得让人看不出来，要么干脆扔掉。这句话我想了两个星期，想的也不只是杯子。' },
              ],
              quote: { en: '“It broke. That happened. Why should the cup lie?”', zh: '“它碎过，这是发生过的事。杯子为什么要撒谎？”' },
            },
          ],
        },
        {
          id: 'portugal',
          ask: { en: 'Portugal and Japan are a long way apart.', zh: '葡萄牙和日本离得可真远。' },
          keywords: ['portugal', 'porto', 'home', 'portuguese', 'far', 'history', 'tempura', 'bread', '葡萄牙', '波尔图', '家乡', '历史', '天妇罗', '面包'],
          reply: [
            { en: 'Yes, but we got here first! Fifteen forty-three, by accident, in a storm. We brought guns, which I apologise for, and frying things in batter, which I do not.', zh: '是远，可我们是最早到的！1543年，被一场风暴刮来的，纯属意外。我们带来了火枪，这个我道歉；还带来了裹面糊油炸的吃法，这个我不道歉。' },
            { en: 'The word for bread here is pan. From our pão. And that yellow sponge cake in the gift shops, castella? Ours. I walk around feeling like a distant relative.', zh: '日语里面包叫“パン”，就是我们的pão。还有土产店里那种黄色的蜂蜜蛋糕，长崎蛋糕？也是我们的。我走在街上，感觉自己像个远房亲戚。' },
          ],
          quote: { en: 'We brought guns, which I apologise for, and frying things in batter, which I do not.', zh: '我们带来了火枪，这个我道歉；还带来了裹面糊油炸的吃法，这个我不道歉。' },
          follow: [
            {
              id: 'portugal-miss',
              ask: { en: 'What do you miss from home?', zh: '你想念家乡的什么？' },
              keywords: ['miss', 'home', 'coffee', 'homesick', '想念', '想家', '咖啡'],
              reply: [
                { en: 'A coffee the size of a thumb, drunk standing at a counter, for seventy cents. And people being loud. Nobody here is loud. On day ten I went to a baseball bar just to hear shouting.', zh: '想念拇指那么大的一杯咖啡，站在吧台边喝掉，七十欧分。还想念吵吵嚷嚷的人。这儿没人大声说话。第十天的时候，我专门找了家看棒球的酒吧，就为了听人喊两嗓子。' },
                { en: 'But the old coffee houses here, the kissaten, are wonderful. Dark wood, a man in a waistcoat, coffee dripped through cloth. He takes eight minutes over it and you would not dare to hurry him.', zh: '不过这里的老咖啡馆，叫“喫茶店”的，真是好。深色木头，穿马甲的老先生，咖啡用法兰绒滤布慢慢滴。他一杯要做八分钟，你根本不敢催。' },
              ],
            },
          ],
        },
        {
          id: 'alone',
          ask: { en: 'How is it, travelling alone?', zh: '一个人旅行感觉怎么样？' },
          keywords: ['alone', 'solo', 'lonely', 'travel', 'yourself', '一个人', '独自', '孤单', '旅行'],
          reply: [
            { en: 'The first three days I talked to myself in shops. Then something changes. You start to hear things. A broom. The crossing signal that sings like a cuckoo. Your own shoes.', zh: '头三天，我在店里自言自语。然后有些东西就变了，你开始听得见声音：扫帚声，学布谷鸟叫的过街信号，还有自己的鞋子。' },
            { en: 'With a friend, I would have seen Kyoto and discussed it. Alone, I think it has just happened to me.', zh: '要是跟朋友一起来，我会是“看过了京都，还讨论了一番”。一个人来，更像是京都就这么发生在了我身上。' },
          ],
          quote: { en: 'With a friend, I would have seen Kyoto and discussed it. Alone, it has just happened to me.', zh: '跟朋友一起来，是看过了京都还讨论了一番。一个人来，是京都就这么发生在了我身上。' },
        },
        {
          id: 'crowds',
          ask: { en: 'How do you cope with the crowds?', zh: '人这么多，你是怎么应付的？' },
          keywords: ['crowds', 'tourists', 'busy', 'people', 'avoid', 'early', 'tip', '人多', '游客', '拥挤', '避开', '早'],
          reply: [
            { en: 'I am a tourist complaining about tourists, I know. But I have two rules. One: the alarm. Before eight, the slope below the pagoda belongs to you and a man delivering tofu.', zh: '我自己就是游客，还抱怨游客，我知道。不过我有两条规矩。第一：闹钟。八点以前，八坂塔下的那条坡道只属于你和一个送豆腐的。' },
            { en: 'Two: when a street is full, turn left. Any left. One street over there is a woman watering plants in a hundred pots, and a cat, and not one person with a camera. It works every time.', zh: '第二：哪条街人满了，就往左拐，随便哪个路口。隔一条街就是一位给上百盆花浇水的太太，一只猫，一个拿相机的都没有。回回都灵。' },
          ],
          quote: { en: 'When a street is full, turn left. Any left.', zh: '哪条街人满了，就往左拐，随便哪个路口。' },
        },
        {
          id: 'trip',
          ask: { en: 'Is it true about bad luck if you fall on Ninenzaka?', zh: '听说在二年坂摔跤会倒霉，是真的吗？' },
          keywords: ['fall', 'trip', 'steps', 'luck', 'slope', 'superstition', '摔', '台阶', '倒霉', '坡', '迷信'],
          reply: [
            { en: 'Two years of it, they say. I can report on this, because I fell on my first morning. Fully. A whole school group saw, and one girl bowed to me, which made it worse.', zh: '说是要倒两年的霉。这个我有发言权，因为我到的第一天早上就摔了，结结实实的一跤。一整个修学旅行团都看见了，有个女生还朝我鞠了一躬，弄得我更难堪了。' },
            { en: 'Since then I have found my teacher, eaten the best tofu of my life, and broken nothing. So either the curse is slow or it only wanted my dignity.', zh: '可从那以后，我找到了老师，吃到了这辈子最好的豆腐，也没再摔坏过任何东西。所以要么这诅咒生效很慢，要么它只想要我的面子。' },
          ],
        },
        {
          id: 'eat',
          ask: { en: 'What have you been eating?', zh: '你这些天都吃了些什么？' },
          keywords: ['eat', 'food', 'tofu', 'favourite', 'lunch', 'sandwich', 'convenience', '吃', '美食', '豆腐', '最喜欢', '便利店'],
          reply: [
            { en: 'Tofu, simmered in a clay pot with nothing but a piece of seaweed. Yudofu. In Portugal tofu is a punishment. Here it tastes like fresh cream that went to a monastery.', zh: '豆腐。就用一只土锅、一片昆布清煮，叫汤豆腐。在葡萄牙，豆腐是一种惩罚。在这儿，它吃起来像出了家的鲜奶油。' },
            { en: 'And I must confess: the egg sandwich from the convenience store. Three times. I am a serious person with a food culture, and I dream about that sandwich.', zh: '还有件事我得坦白：便利店的鸡蛋三明治，我吃了三回。我是个正经人，来自一个讲究吃的国家，可我做梦都梦见那个三明治。' },
          ],
        },
        {
          id: 'next',
          ask: { en: 'Where will you go after Japan?', zh: '离开日本以后你打算去哪儿？' },
          keywords: ['next', 'after', 'where', 'go', 'istanbul', 'trip', 'recommend', 'country', '接下来', '之后', '去哪', '伊斯坦布尔', '推荐'],
          reply: [
            { en: 'Home, sadly. But if you are asking where you should go: Istanbul. I spent a month there for the tiles. Iznik blue, the red they could never copy anywhere else, whole mosque walls of it.', zh: '很遗憾，得回家了。不过你要是问我该去哪儿：伊斯坦布尔。我为了看瓷砖在那儿住过一个月。伊兹尼克的蓝，还有别处怎么都仿不出来的那种红，清真寺的整面墙都是。' },
            { en: 'It is the opposite of here. Everybody talks to you, the ferries hoot, a man brings you tea you did not order. After Kyoto’s silence you will want that. Go by the water at sunset and think of me.', zh: '那儿跟这里正相反。谁都来跟你搭话，渡轮呜呜地叫，有人端来一杯你根本没点的茶。在京都安静了这么久，你会想要那种热闹的。傍晚到海边去，顺便想起我。' },
          ],
          effects: [{ t: 'suggest', city: 'istanbul' }],
        },
        {
          id: 'kanjiro',
          ask: { en: 'Is there a place you would send another potter?', zh: '如果要给同行推荐一个地方，你会推荐哪儿？' },
          keywords: ['recommend', 'museum', 'potter', 'place', 'house', 'kanjiro', 'see', '推荐', '博物馆', '陶工', '地方', '故居'],
          if: { minMet: 1 },
          reply: [
            { en: 'I was waiting until I knew you a little. Kawai Kanjiro’s house, near Gojo. He was a potter, and it is simply his home, left as it was. His chairs, his stairs, a kiln the size of a hillside out the back.', zh: '我本来想跟你再熟一点才说的。五条附近的河井宽次郎纪念馆。他是位陶艺家，那里就是他的家，原样留着。他的椅子，他的楼梯，后院还有一座像小山坡那么大的登窑。' },
            { en: 'The day I went, a cat was asleep on one of his chairs and nobody moved it. I sat on the floor for two hours. Don’t tell too many people.', zh: '我去的那天，有只猫睡在他的一把椅子上，没人去挪它。我在地板上坐了两个小时。别告诉太多人。' },
          ],
          effects: [{ t: 'note', text: { en: 'Inês says: Kawai Kanjiro’s house near Gojo. A potter’s home left as it was, with a climbing kiln out the back. “Don’t tell too many people.”', zh: '伊内斯说：五条附近的河井宽次郎纪念馆。一位陶艺家的家，原样留着，后院有登窑。“别告诉太多人。”' } }],
        },
      ],
      fallback: [
        { en: 'Ah, that I don’t know. I have been here two weeks and I am an expert only in glue.', zh: '啊，这个我不知道。我来了两个星期，只在“胶”这一门上算专家。' },
        { en: 'Good question for a local. I am just another foreigner with a map upside down.', zh: '这得问本地人。我只是又一个把地图拿倒了的外国人。' },
        { en: 'Hmm. In Portuguese we say “não faço ideia”. I make no idea.', zh: '嗯……葡萄牙语里说“não faço ideia”，意思是：我毫无头绪。' },
      ],
      farewell: [
        { en: 'Até logo! See you on some corner, I’m sure.', zh: '“Até logo！”回头见，肯定又会在哪个街角碰上的。' },
        { en: 'Go, go, before the tour buses. And turn left!', zh: '快去吧，赶在旅游大巴到之前。记得往左拐！' },
        { en: 'Boa viagem. Walk slowly, there is a quiz later.', zh: '“Boa viagem”，旅途愉快。慢慢走，回头我要考你的。' },
      ],
    },
    {
      id: 'driver',
      name: { en: 'Takuya Mori', zh: '森拓也' },
      role: { en: 'Tram driver on the Randen line', zh: '岚电电车司机' },
      bio: {
        en: 'Twenty-nine, six years driving the one-car trams between Shijo-Omiya and Arashiyama. His grandfather drove the city streetcars until they were scrapped in 1978. Takes his break by the river with a canned coffee and a rice ball.',
        zh: '二十九岁，在四条大宫和岚山之间开了六年单节电车。他祖父开的是京都市电，一直开到1978年市电全线废止。休息的时候，他会带一罐咖啡和一个饭团到河边坐着。',
      },
      voice: 'Polite, earnest, careful standard Japanese that slips into Kyoto dialect when he relaxes; proud of his small railway and shy about saying so.',
      where: [{ loc: 'togetsukyo', slots: ['morning', 'afternoon', 'sunset'], x: 86, y: 60 }],
      greet: {
        first: {
          en: 'Ah, hello. Yes, it is a real uniform. I drive the tram, the small purple one. This is my break: twenty-two minutes, of which I have nineteen left.',
          zh: '啊，您好。对，这是真的制服。我是开电车的，就是那种紫色的小电车。现在是我的休息时间，一共二十二分钟，还剩十九分钟。',
        },
        again: [
          { en: 'Oh, hello again! Did you ride with us today? I always look at who gets off and never recognise anyone in time.', zh: '啊，又见面了！您今天坐我们的车了吗？我总是留意下车的乘客，可每次都来不及认出人来。' },
          { en: 'You came back to Arashiyama. Good. One visit is only enough for the bridge.', zh: '您又来岚山了，真好。只来一趟的话，顶多够看一座桥。' },
          { en: 'Hello! Same bench. I have fourteen minutes today. Please, sit.', zh: '您好！还是这张长凳。我今天有十四分钟。请坐。' },
        ],
        rain: { en: 'Wet day. The tram is nice in the rain, actually. The windows steam up and everyone goes quiet.', zh: '下雨了啊。其实雨天的电车挺好的，车窗蒙上一层雾，大家都安静下来。' },
      },
      topics: [
        {
          id: 'tram',
          ask: { en: 'Tell me about the tram.', zh: '给我讲讲这条电车线吧。' },
          keywords: ['tram', 'randen', 'line', 'train', 'railway', 'ride', 'fare', 'ticket', '电车', '岚电', '线路', '铁路', '车票', '票价'],
          reply: [
            { en: 'The Randen. Running since 1910. One car, sometimes two. For part of the way we share the road with cars and wait at the traffic lights like everybody else.', zh: '岚电，1910年就通车了。一节车厢，有时候挂两节。有一段路我们跟汽车走同一条马路，碰上红灯也得跟大家一样等着。' },
            { en: 'It is ¥250 however far you go, and you pay as you get off, into the box beside me. Twenty-two minutes from end to end. It is not fast. It was never meant to be fast.', zh: '不管坐几站都是250日元，下车的时候投进我旁边的箱子里。从头坐到尾二十二分钟。它不快，本来也没打算快。' },
          ],
          follow: [
            {
              id: 'tram-best',
              ask: { en: 'Which is the best part of the line?', zh: '这条线上哪一段最好？' },
              keywords: ['best', 'part', 'view', 'cherry', 'tunnel', 'kitano', 'favourite', '最好', '风景', '樱花', '隧道', '北野'],
              reply: [
                { en: 'This week? Not my line, I am sorry to say. Change at Katabira-no-tsuji to the Kitano branch. Between Narutaki and Utano the track runs through a tunnel of cherry trees, about two hundred metres of them.', zh: '这个星期的话？很遗憾，不在我跑的这条线上。在帷子之辻换北野线。鸣泷和宇多野之间，铁轨从一条樱花隧道里穿过去，大概两百米长。' },
                { en: 'At night they light the trees, and the driver switches off the lamps inside the car and slows right down. The whole tram goes “ahh”. I have heard it from the cab. It is a good sound.', zh: '晚上树会打上灯，司机把车厢里的灯关掉，把车速放到最慢。整个车厢的人一起“啊——”地叹一声。我在驾驶室里听见过，那声音很好听。' },
              ],
              quote: { en: 'The driver switches off the lamps and slows right down. The whole tram goes “ahh”.', zh: '司机把车厢里的灯关掉，把车速放到最慢。整个车厢的人一起“啊——”地叹一声。' },
            },
          ],
        },
        {
          id: 'grandfather',
          ask: { en: 'Why did you become a tram driver?', zh: '你为什么会当电车司机？' },
          keywords: ['why', 'driver', 'become', 'grandfather', 'family', 'job', 'dream', '为什么', '司机', '祖父', '爷爷', '工作', '梦想'],
          reply: [
            { en: 'My grandfather drove the city streetcars. Kyoto had the first electric tram in Japan, in 1895, and lines all over the city. They took out the last one in 1978. He never rode a bus afterwards. On principle.', zh: '我爷爷开的是市电。日本第一条有轨电车就是1895年在京都通的，后来线路铺满全城。1978年最后一条也拆了。从那以后他再没坐过公交车，说是原则问题。' },
            { en: 'When I passed the driving exam I took his old cap to the hospital to show him. He looked at my uniform for a long time and said, “The purple is a bit much.” That was him saying well done.', zh: '我考过驾驶资格那天，带着他的旧帽子去医院给他看。他盯着我的制服看了很久，说了句：“这紫色有点过了。”那就是他夸我的方式。' },
          ],
          quote: { en: 'He looked at my uniform for a long time and said, “The purple is a bit much.” That was him saying well done.', zh: '他盯着我的制服看了很久，说：“这紫色有点过了。”那就是他夸我的方式。' },
        },
        {
          id: 'pointing',
          ask: { en: 'I saw a driver pointing at things and talking to himself.', zh: '我看见司机一边用手指着东西，一边自言自语。' },
          keywords: ['pointing', 'point', 'talking', 'signal', 'finger', 'gesture', 'safety', '指', '手指', '自言自语', '信号', '安全'],
          reply: [
            { en: 'Ha, yes. That is shisa kanko, pointing and calling. You point at the signal and say aloud, “Signal, green.” You point at the clock and say, “Departure, on time.”', zh: '哈，对。那叫“指差确认”，手指口呼。指着信号灯，出声说“信号，绿灯”。指着时钟，说“准点发车”。' },
            { en: 'It feels foolish for the first week. But the eye, the arm, the mouth and the ear all have to agree, so the mistake has four chances to be caught. Now I do it at home. “Gas, off.” My girlfriend finds it less charming than I do.', zh: '头一个星期觉得自己傻乎乎的。可是眼睛、胳膊、嘴巴、耳朵都得对上，这样一个差错就有四次被拦住的机会。现在我在家也这么干：“煤气，已关。”我女朋友可不像我这么欣赏这一套。' },
          ],
        },
        {
          id: 'names',
          ask: { en: 'The station names are hard to read.', zh: '这些站名好难念。' },
          keywords: ['names', 'station', 'read', 'kanji', 'hard', 'uzumasa', 'katabira', '站名', '念', '汉字', '难', '太秦'],
          reply: [
            { en: 'Please do not feel bad. Visitors from Tokyo cannot read them either. Uzumasa. Katabira-no-tsuji. Kurumazaki-jinja. Our line is famous for it. There are quiz books.', zh: '请别往心里去，东京来的客人也念不出来。太秦念“うずまさ”，帷子之辻念“かたびらのつじ”，还有车折神社。我们这条线就是以这个出名的，市面上甚至有猜站名的书。' },
            { en: 'Uzumasa is the film studio stop. Samurai dramas are shot there. Some mornings a man in full armour gets on with a convenience-store bag. He pays his ¥250 like anyone.', zh: '太秦那站是电影制片厂。武士剧都在那儿拍。有些早上会有一位全副铠甲的先生拎着便利店的袋子上车，跟大家一样付他的250日元。' },
          ],
        },
        {
          id: 'arashiyama',
          ask: { en: 'What should I do in Arashiyama?', zh: '在岚山该怎么逛？' },
          keywords: ['arashiyama', 'do', 'see', 'recommend', 'bamboo', 'bridge', 'quiet', 'tip', '岚山', '逛', '推荐', '竹林', '桥', '安静'],
          reply: [
            { en: 'The bamboo, of course, but before eight or after five. In between it is like the Yamanote line at rush hour, with selfie sticks.', zh: '竹林当然要去，不过得赶在八点前或者五点后。中间那段时间，就像早高峰的山手线，外加自拍杆。' },
            { en: 'Then cross the bridge and turn right, upstream, along the south bank. Ten minutes and the shops stop. There is only the river, very green, and the boats poling down from Kameoka. That is where I would eat my rice ball if I had forty minutes.', zh: '然后过桥往右拐，沿着南岸朝上游走。十分钟以后就没有店了，只剩一条很绿的河，还有从龟冈撑篙下来的游船。我要是有四十分钟休息，饭团就上那儿吃。' },
          ],
          follow: [
            {
              id: 'arashiyama-footbath',
              ask: { en: 'Is there really a footbath at the station?', zh: '车站里真的有足汤吗？' },
              keywords: ['footbath', 'foot', 'bath', 'onsen', 'station', 'hot', 'spring', '足汤', '泡脚', '温泉', '车站'],
              reply: [
                { en: 'On the platform, yes. Real hot-spring water. You sit with your trousers rolled up and watch the trams come in. It costs about the same as a ride, and you keep the towel.', zh: '有，就在月台上，是真正的温泉水。把裤腿卷起来坐着，看电车一趟趟进站。价钱跟坐一趟车差不多，毛巾可以带走。' },
                { en: 'Some colleagues say a railway should not have a bath. I say every railway should have a bath.', zh: '有同事说，铁路上不该有澡堂。我说，每条铁路都该有一个。' },
              ],
            },
          ],
        },
        {
          id: 'people',
          ask: { en: 'What is the hardest part of the job?', zh: '这份工作最难的是什么？' },
          keywords: ['hard', 'difficult', 'job', 'tourists', 'photo', 'track', 'danger', 'opinion', '难', '辛苦', '游客', '拍照', '铁轨', '危险'],
          reply: [
            { en: 'In November, leaves on the rail, and the wheels slip. In April, people on the rail. They stand between the tracks to photograph the tram coming. I am the tram that is coming.', zh: '十一月是落叶，铺在铁轨上车轮会打滑。四月是人，站在铁轨上。他们站到两条轨道中间，拍迎面开来的电车。而我就是那辆迎面开来的电车。' },
            { en: 'But then at the crossing near Arisugawa there is a small boy who waves every single day at 3:42. I ring the bell for him. It is not strictly in the rules. I have decided the rules did not think of him.', zh: '不过有栖川附近的道口有个小男孩，每天三点四十二分准时冲我挥手。我会为他拉一下铃。严格来说这不合规定。但我认定，规定是没考虑到他。' },
          ],
          quote: { en: 'I ring the bell for him. I have decided the rules did not think of him.', zh: '我会为他拉一下铃。我认定，规定是没考虑到他。' },
        },
        {
          id: 'lunch',
          ask: { en: 'What do you have for lunch?', zh: '你午饭吃什么？' },
          keywords: ['lunch', 'eat', 'food', 'rice', 'ball', 'onigiri', 'break', 'coffee', '午饭', '吃', '饭团', '休息', '咖啡'],
          reply: [
            { en: 'A rice ball my mother still makes, though I am twenty-nine and have told her to stop. Pickled plum in the middle. And a can of coffee from the machine, warm in winter, cold from about now.', zh: '我妈做的饭团。我都二十九了，叫她别做了，她照做不误。中间包一颗梅干。再加自动贩卖机里的一罐咖啡，冬天喝热的，差不多从这个时节起改喝凉的。' },
            { en: 'When the machine changes from the red buttons to the blue ones, that is how a driver knows it is spring. We do not see many blossoms. We see signals.', zh: '贩卖机上的按钮从红的换成蓝的，司机就知道春天到了。我们看不到多少花，我们看的是信号灯。' },
          ],
        },
        {
          id: 'firstday',
          ask: { en: 'Do you remember your first day driving alone?', zh: '你还记得第一次独自开车的那天吗？' },
          keywords: ['first', 'day', 'alone', 'nervous', 'remember', 'mistake', 'solo', '第一次', '第一天', '紧张', '记得', '失误'],
          if: { minMet: 1 },
          reply: [
            { en: 'Since it is you. I stopped forty centimetres past the mark at Saga station. Forty. I announced an apology to the whole car. There were three passengers, and one was asleep.', zh: '既然是您问。我在嵯峨站停过了头，超出停车线四十厘米，整整四十。我向全车乘客广播道了歉。当时车上一共三位乘客，其中一位还睡着了。' },
            { en: 'An old lady getting off patted my arm and said, “It’s all right, the station is long.” I think of her at every single stop. She probably has no idea she is still on my tram.', zh: '有位老太太下车的时候拍拍我的胳膊说：“不要紧，月台长着呢。”现在我每停一站都会想起她。她大概不知道，自己到现在还坐在我的车上。' },
          ],
          quote: { en: '“It’s all right, the station is long.” She probably has no idea she is still on my tram.', zh: '“不要紧，月台长着呢。”她大概不知道，自己到现在还坐在我的车上。' },
        },
      ],
      fallback: [
        { en: 'I am sorry, I do not know that. If it is not on the line between Omiya and Arashiyama, my knowledge becomes thin.', zh: '对不起，这个我不清楚。只要不在大宫到岚山这条线上，我知道的就很有限了。' },
        { en: 'Hm. I should know. I will ask at the depot, where there is a man who knows everything and enjoys it.', zh: '嗯……按理我该知道的。回车库我问问，那儿有位什么都懂、而且乐在其中的前辈。' },
        { en: 'Sorry. Could you ask me something with wheels?', zh: '抱歉，能不能问我点带轮子的？' },
      ],
      farewell: [
        { en: 'I must go, the next departure is mine. Please stand behind the yellow line. I mean that kindly.', zh: '我得走了，下一班是我开。请站在黄线后面，我这话是出于好意。' },
        { en: 'Thank you for talking. If you ride later, sit at the front. The view over my shoulder is the best seat in Kyoto.', zh: '谢谢您陪我聊天。待会儿要是坐车，请坐最前面。从我肩膀上方看出去，是全京都最好的座位。' },
        { en: 'Ookini. Departure, on time.', zh: '“おおきに”。准点发车。' },
      ],
    },
    {
      id: 'pickle',
      name: { en: 'Mrs. Chieko Nakagawa', zh: '中川千惠子' },
      role: { en: 'Pickle seller, Nishiki Market', zh: '锦市场的腌菜店老板娘' },
      bio: {
        en: 'Sixty-eight. Married into a Nishiki pickle shop from across the mountains in Shiga forty-five years ago and is still, to the neighbours, the bride from Shiga. Stirs the bran tubs by hand every day and has never given anyone the weight they asked for.',
        zh: '六十八岁。四十五年前从山那边的滋贺嫁进锦市场的腌菜店，在街坊嘴里至今还是“滋贺来的新媳妇”。她每天亲手翻米糠桶，给客人称东西从来不照人家要的分量。',
      },
      voice: 'Fast, loud for Kyoto, generous, gossipy; feeds people while talking and answers questions with other questions.',
      where: [{ loc: 'nishiki', slots: ['morning', 'afternoon'], x: 72, y: 48 }],
      greet: {
        first: {
          en: 'Oideyasu! Come, come, don’t stand in the middle, you’ll be run over by a grandmother. Here, try this. No, don’t ask what it is yet. Eat first.',
          zh: '“おいでやす！”来来来，别站路中间，当心被哪位老奶奶撞着。喏，尝尝这个。先别问是什么，吃了再说。',
        },
        again: [
          { en: 'You’re back! I said to my husband, that one will be back. He owes me a hundred yen.', zh: '你回来啦！我跟我老头子说，这位客人准会再来。他欠我一百日元。' },
          { en: 'Ah, my taster. Good timing, I’ve just opened a new tub. Hold out your hand.', zh: '啊，我的试吃员来了。来得正好，我刚开了一桶新的。手伸出来。' },
          { en: 'Maido, maido! Did you finish the last lot already? You’re nearly a Kyoto person.', zh: '“まいど、まいど！”上回买的已经吃完啦？你都快成京都人了。' },
        ],
        bySlot: {
          morning: { en: 'Ohayo-san! You’re early, good, the chefs haven’t taken the best ones yet. Here, open your mouth.', zh: '“おはようさん！”来得早，好，最好的还没被那帮厨师挑走。来，张嘴。' },
        },
      },
      topics: [
        {
          id: 'try',
          ask: { en: 'What should I try?', zh: '我该尝尝哪一种？' },
          keywords: ['try', 'taste', 'recommend', 'pickles', 'which', 'best', 'kyoto', '尝', '试吃', '推荐', '腌菜', '渍物', '哪种'],
          reply: [
            { en: 'This week? Nanohana. Rape blossoms, picked in bud and salted. See, still green, a little yellow. Bitter the way spring is bitter. In two weeks they’re gone and you’ll have to wait a year.', zh: '这个星期？“菜の花”。油菜花趁着还是花苞就摘下来，拿盐腌。你看，还是绿的，带一点黄。是春天的那种苦。再过两个星期就没了，想吃得等明年。' },
            { en: 'Then this purple one, shibazuke. Aubergine and red shiso. That one’s here all year and it’s the one that makes you eat a second bowl of rice.', zh: '还有这个紫的，柴渍。茄子加红紫苏。这个一年到头都有，专门让人添第二碗饭。' },
          ],
          effects: [{ t: 'culture', id: 'tsukemono' }],
          follow: [
            {
              id: 'try-shibazuke',
              ask: { en: 'Why is it so purple?', zh: '它为什么这么紫？' },
              keywords: ['purple', 'shibazuke', 'shiso', 'colour', 'ohara', '紫', '柴渍', '紫苏', '颜色', '大原'],
              reply: [
                { en: 'The shiso leaf. No dye, nothing. Just leaves, salt and a hot summer. It comes from Ohara, the village up in the hills north of here, where the shiso grows best.', zh: '全靠紫苏叶子。没加色素，什么都没加，就是叶子、盐，再加一个大热的夏天。这是北边山里大原那个村子的东西，那儿的紫苏长得最好。' },
                { en: 'They say an empress who became a nun up there, eight hundred years ago, was given it by the villagers and gave it its name. She’d lost her whole family in a war. I hope it helped. A good pickle does help.', zh: '传说八百年前，有位出家当了尼姑的皇太后住在那儿，村里人拿这个送给她，名字就是她起的。她的家人全死在了战乱里。但愿这腌菜给过她一点安慰。好腌菜是真能安慰人的。' },
              ],
            },
            {
              id: 'try-winter',
              ask: { en: 'What do I miss by not coming in winter?', zh: '我不是冬天来的，错过了什么？' },
              keywords: ['winter', 'senmaizuke', 'turnip', 'suguki', 'miss', 'season', '冬天', '千枚渍', '芜菁', '酸茎', '错过'],
              reply: [
                { en: 'Senmaizuke! A turnip as big as a baby’s head, shaved on a plane like a carpenter’s, thin enough to read through. “A thousand slices.” Sweet, with kombu. November to February.', zh: '千枚渍啊！婴儿脑袋那么大的圣护院芜菁，拿木匠用的那种刨子刨成片，薄得能透着看报纸，所以叫“千枚”。甜口的，夹着昆布。十一月到二月才有。' },
                { en: 'And suguki, which is sour and smells like a barn, and which I love. So you’ll have to come back when it’s cold. I’ve decided.', zh: '还有酸茎，酸的，闻着像牲口棚，可我就爱那一口。所以天冷了你得再来一趟。这事我替你定了。' },
              ],
            },
          ],
        },
        {
          id: 'bran',
          ask: { en: 'What is in the wooden tubs?', zh: '这些木桶里装的是什么？' },
          keywords: ['tub', 'barrel', 'bran', 'nuka', 'wooden', 'ferment', 'stir', '木桶', '米糠', '糠床', '发酵', '搅'],
          reply: [
            { en: 'Nuka. Rice bran, salt, water, and sixty years. My mother-in-law started this tub before I was married. You bury the vegetable in the evening and dig it up in the morning.', zh: '米糠。米糠、盐、水，再加六十年。这一桶是我婆婆在我过门以前起的。菜晚上埋进去，早上挖出来。' },
            { en: 'But it’s alive, so it has to be turned over by hand every single day, to the bottom, or it sulks and goes sour. I haven’t been away more than two nights since 1983. People have dogs. I have this.', zh: '可它是活的，每天都得用手翻，一直翻到桶底，不然它就闹脾气、发酸。1983年以后我出门从没超过两晚。人家养狗，我养这个。' },
          ],
          quote: { en: 'I haven’t been away more than two nights since 1983. People have dogs. I have this.', zh: '1983年以后我出门从没超过两晚。人家养狗，我养这个。' },
          follow: [
            {
              id: 'bran-hands',
              ask: { en: 'By hand? Not with a spoon?', zh: '一定得用手？不能用勺子吗？' },
              keywords: ['hand', 'hands', 'spoon', 'taste', 'different', '手', '勺子', '味道', '不一样'],
              reply: [
                { en: 'By hand. Whatever lives on your hands goes in and lives in the bran. So every house’s pickles taste a bit different. Mine taste of me, if you want to put it that way. My husband says that explains the saltiness.', zh: '得用手。你手上带着什么，就跟着进去，在糠里安家。所以家家户户的腌菜味道都不大一样。非要说的话，我家的就是我的味道。我老头子说，怪不得那么咸。' },
              ],
            },
          ],
        },
        {
          id: 'shiga',
          ask: { en: 'Are you from Kyoto?', zh: '您是京都本地人吗？' },
          keywords: ['from', 'born', 'kyoto', 'shiga', 'hometown', 'family', 'married', 'husband', '本地人', '出生', '滋贺', '老家', '嫁', '丈夫'],
          reply: [
            { en: 'Me? No! Shiga. One mountain away, twenty minutes on the train. I married in here forty-five years ago.', zh: '我？不是！我是滋贺的，隔一座山，坐电车二十分钟。四十五年前嫁过来的。' },
            { en: 'And the tofu man across the lane still calls me “the bride from Shiga”. Forty-five years! His family’s been here since Edo times, so I suppose I only arrived this morning.', zh: '对面的豆腐店老板到现在还叫我“滋贺来的新媳妇”。四十五年了啊！不过他家从江户时代就在这儿，在他眼里我大概是今天早上才到的。' },
          ],
          follow: [
            {
              id: 'shiga-kyoto',
              ask: { en: 'What surprised you about Kyoto people?', zh: '京都人有什么地方让您觉得意外？' },
              keywords: ['surprised', 'kyoto', 'people', 'different', 'manners', '意外', '京都人', '不一样', '规矩'],
              reply: [
                { en: 'In Shiga, if you like something you say so. Here, my mother-in-law looked at my first batch of pickles and said, “How brave.” I was pleased for a week.', zh: '在滋贺，喜欢什么就直说。到了这儿，我婆婆看了我腌的第一桶菜，说了句：“真有胆量啊。”我还高兴了一个星期。' },
                { en: 'But she taught me everything in the end, and never once directly. I miss her. When a customer says my pickles are good, I still look round to see what her face is doing.', zh: '不过到头来，她什么都教给我了，而且没有一次是直着教的。我挺想她。现在客人一夸我的腌菜，我还是会回头看看她脸上是什么表情。' },
              ],
              quote: { en: 'When a customer says my pickles are good, I still look round to see what her face is doing.', zh: '客人一夸我的腌菜，我还是会回头看看她脸上是什么表情。' },
            },
          ],
        },
        {
          id: 'market',
          ask: { en: 'Has the market changed?', zh: '市场跟以前比变了吗？' },
          keywords: ['market', 'change', 'nishiki', 'tourists', 'sticks', 'old', 'days', 'opinion', '市场', '变化', '游客', '以前', '看法'],
          reply: [
            { en: 'Has it! When I came, it was fish, fish, tofu, fish. You sold to restaurants and to housewives with baskets. Nobody ate anything standing up. It would’ve been like eating in the bath.', zh: '变大了去了！我刚来的时候，一路都是鱼店、鱼店、豆腐店、鱼店。东西是卖给料理店，卖给拎菜篮的太太们的。没人站着吃东西，那就跟在澡盆里吃饭一样不像话。' },
            { en: 'Now it’s everything on a stick. Strawberry on a stick, eight hundred yen! But the young ones need the rent paid, and the fishmonger’s son could never make a living off fish alone. I don’t like it and I don’t blame them. You can do both.', zh: '现在什么都串在签子上。草莓串，八百日元一串！可年轻人得交房租，鱼店家的儿子光靠卖鱼也养不活自己。我不喜欢这样，但我不怪他们。这两样可以同时成立。' },
          ],
          quote: { en: 'I don’t like it and I don’t blame them. You can do both.', zh: '我不喜欢这样，但我不怪他们。这两样可以同时成立。' },
        },
        {
          id: 'water',
          ask: { en: 'Why is the market in this particular lane?', zh: '市场为什么偏偏开在这条巷子里？' },
          keywords: ['why', 'here', 'history', 'water', 'well', 'fish', 'lane', 'origin', '为什么', '历史', '水', '井', '鱼', '由来'],
          reply: [
            { en: 'Water. Dig down anywhere under this lane and you hit cold, clean water, the same temperature all year. Four hundred years ago, with no ice, that’s how you kept fish alive in a city this far from the sea.', zh: '因为水。这条巷子底下随便哪儿往下挖，都能挖到又凉又干净的水，一年到头一个温度。四百年前没有冰，在离海这么远的城里，鱼就是靠这个养活的。' },
            { en: 'There’s a spring you can drink from at the little shrine at the east end, Nishiki Tenmangu. Go and taste it. People bring bottles. And look at the shrine gate while you’re there. The ends of it go straight into the buildings on either side. They built first and measured after.', zh: '东头那座小神社，锦天满宫，里面有口泉水可以直接喝。你去尝一口，好多人带着瓶子来接。顺便看看神社的鸟居，横梁的两头直接戳进了两边的楼里。这是先盖了房，后量的尺寸。' },
          ],
        },
        {
          id: 'walking',
          ask: { en: 'Is it rude to eat while walking here?', zh: '在这儿边走边吃是不是不礼貌？' },
          keywords: ['rude', 'walking', 'eat', 'manners', 'rules', 'street', 'etiquette', '不礼貌', '边走边吃', '规矩', '礼仪'],
          reply: [
            { en: 'Good of you to ask! Yes. The lane’s three metres wide. One sauce-covered octopus on somebody’s kimono sleeve and we’ve all got a problem.', zh: '你还知道问，真不错！是不礼貌。这巷子才三米宽。但凡有一只裹满酱汁的章鱼蹭到谁的和服袖子上，大家都有麻烦。' },
            { en: 'Buy it, stand right there in front of the shop, eat it, give the stick back. The shopkeeper gets to watch your face. That’s half of why we do this job.', zh: '买了就站在店门口吃，吃完把签子还回去。店家还能看看你吃的时候是什么表情。我们干这行，一半就是图这个。' },
          ],
        },
        {
          id: 'howto',
          ask: { en: 'How do I eat these at home?', zh: '这些买回去该怎么吃？' },
          keywords: ['how', 'eat', 'home', 'rice', 'ochazuke', 'keep', 'store', '怎么吃', '回家', '米饭', '茶泡饭', '保存'],
          reply: [
            { en: 'Plain white rice, hot. Pickle on top. Nothing else. No soy sauce, please, I’m begging you, it’s already seasoned.', zh: '一碗热腾腾的白饭，腌菜放上面，别的什么都不用。求你了，千万别再浇酱油，它本来就有味道。' },
            { en: 'And at the very end of the meal, the last bit of rice, a few pickles, pour green tea over the lot. Ochazuke. That’s how you finish a meal in Kyoto. Bowl’s clean, you’re warm, nothing wasted.', zh: '吃到最后，剩下一口饭，放几片腌菜，拿绿茶一浇。茶泡饭。京都人一顿饭就是这么收尾的。碗干净了，人也暖了，一点没浪费。' },
          ],
        },
        {
          id: 'onishi',
          ask: { en: 'Mr. Onishi at the shokudo says he buys from you.', zh: '大西食堂的老板说，他的腌菜是在您这儿买的。' },
          keywords: ['onishi', 'shokudo', 'cook', 'kenji', 'customer', '大西', '食堂', '老板', '健二'],
          if: { visited: 'shokudo' },
          reply: [
            { en: 'Kenji! Thirty years. He came back from Osaka with a tall hat and ideas, and asked me if I had anything “more acidic”. I sold him the same pickles his mother bought and told him they were new.', zh: '健二啊！三十年的老主顾了。他当年从大阪回来，带着一顶高帽子和一脑袋想法，问我有没有“酸度更高一点的”。我把他妈一直买的那几样卖给他，跟他说是新品。' },
            { en: 'And did he say I talk too much? He always says that. He should listen more. He might learn where the butter goes.', zh: '他是不是还说我话多？他回回都这么说。他该多听听人说话，说不定就能明白黄油该往哪儿放了。' },
          ],
        },
        {
          id: 'present',
          ask: { en: 'You always give me more than I pay for.', zh: '您每次给的都比我付钱买的多。' },
          keywords: ['more', 'extra', 'free', 'gift', 'generous', 'weight', '多给', '送', '大方', '分量'],
          if: { minMet: 1 },
          reply: [
            { en: 'Shh. That’s called omake. A little extra. If I gave you exactly two hundred grams, we’d be finished, you and me. Now you owe me a visit. It’s very cunning.', zh: '嘘。这叫“おまけ”，添头。我要是不多不少给你正好两百克，咱俩的账就两清了。这样一来，你还欠我一趟。精明得很吧。' },
            { en: 'Here. This one’s for the train. Young ginger. Don’t open it in the carriage or you’ll make friends.', zh: '喏，这包带着车上吃，是嫩姜。别在车厢里打开，不然会招来一堆新朋友。' },
          ],
          effects: [{ t: 'note', text: { en: 'Mrs. Nakagawa slipped a packet of pickled young ginger into my bag. Omake: a little extra, so that I owe her a visit.', zh: '中川太太往我包里塞了一包腌嫩姜。这叫“おまけ”，添头，这样我就欠她一趟回访。' } }],
          quote: { en: 'If I gave you exactly two hundred grams, we’d be finished, you and me. Now you owe me a visit.', zh: '我要是不多不少给你正好两百克，咱俩的账就两清了。这样一来，你还欠我一趟。' },
        },
      ],
      fallback: [
        { en: 'Eh? No idea, dear. Ask me about vegetables or about the neighbours.', zh: '诶？这我可不知道。问我蔬菜的事，或者街坊的事吧。' },
        { en: 'That’s a question for my husband. He doesn’t know either, but he takes longer to say so.', zh: '这得问我老头子。他也不知道，不过他要花更长的时间才说得出“不知道”。' },
        { en: 'I couldn’t tell you. Here, have a radish while you think of an easier one.', zh: '这我说不上来。喏，先吃片萝卜，慢慢想个容易点的问题。' },
      ],
      farewell: [
        { en: 'Ookini, ookini! Keep it cool and eat it within the week!', zh: '“おおきに、おおきに！”放阴凉的地方，一个星期内吃完啊！' },
        { en: 'Off you go. And eat some rice, you look like you’ve been living on photographs.', zh: '去吧去吧。记得吃点米饭，看你这样子像是光靠拍照过日子的。' },
        { en: 'Mata kite ya! Come again. I’ll know if you don’t.', zh: '“また来てや！”下次再来。你要是不来，我可是知道的。' },
      ],
    },
  ],

  /* ───────────────────────── food ───────────────────────── */

  venues: [
    {
      id: 'inn-breakfast',
      name: { en: 'Breakfast at Tsubaki-an', zh: '椿庵的早饭' },
      loc: 'inn',
      host: 'okami',
      intro: {
        en: 'The room by the garden, a low table, a cushion. Mrs. Tanabe brings things one tray at a time and names each dish as she sets it down, quietly, as if introducing guests.',
        zh: '靠小院的那间屋子，一张矮桌，一只坐垫。田边女士一次端来一个托盘，每放下一样就轻声报一遍名字，像在介绍客人。',
      },
      seats: [
        {
          id: 'garden',
          label: { en: 'Facing the garden', zh: '面朝小院' },
          line: { en: 'The screen is open a hand’s width. A sparrow is drinking from the stone basin and taking its time.', zh: '拉门开着一掌宽的缝。一只麻雀正在石水钵边喝水，不紧不慢。' },
        },
        {
          id: 'alcove',
          label: { en: 'By the alcove', zh: '靠着壁龛' },
          line: { en: 'Your back is to the scroll and the whole room is in front of you: the grain of the table, the steam, the shadow of the camellia on the paper.', zh: '背后是挂轴，整间屋子都在眼前：桌面的木纹、升起的热气，还有纸拉门上山茶的影子。' },
        },
      ],
      minutes: 40,
      menu: [
        {
          id: 'asagohan',
          name: { en: 'Japanese breakfast set', zh: '和式早餐' },
          native: '和朝食',
          price: 1800,
          photo: 'dish-asagohan',
          slots: ['dawn', 'morning'],
          desc: {
            en: 'A tray of small dishes: rice from the clay pot with a crust at the bottom, pale sweet miso soup, a piece of salt-grilled salmon, rolled omelette, simmered greens, pickles, and a pot of roasted tea.',
            zh: '一托盘小碟：土锅煮的米饭，锅底带一层锅巴；颜色浅淡、微甜的白味噌汤；一块盐烤三文鱼、高汤蛋卷、煮青菜、腌菜，外加一壶焙茶。',
          },
          note: {
            en: 'The rule of thumb is “one soup, three dishes” around a bowl of rice. You move between them as you like; there is no order. Hold the rice bowl in your hand, and never stand your chopsticks upright in it.',
            zh: '基本格局是“一汤三菜”配一碗饭。先吃哪样随意，没有顺序。饭碗要端在手里，筷子千万别直插在饭上。',
          },
        },
        {
          id: 'okayu',
          name: { en: 'Morning rice porridge', zh: '朝粥' },
          native: '朝粥',
          price: 1400,
          photo: 'dish-okayu',
          slots: ['dawn', 'morning'],
          desc: {
            en: 'A lidded bowl of white rice porridge, very hot and very plain, with a single pickled plum, a dish of salted kombu and a thick, glossy dashi sauce to pour over.',
            zh: '一只盖碗，里面是滚烫的白粥，素净到底。配一颗梅干、一小碟盐昆布，还有一盅浓稠发亮的高汤芡汁，自己浇上去。',
          },
          note: {
            en: 'Asagayu is what Kyoto gives a stomach that had a long night, and what Zen monks eat every morning. Its whole point is to taste of almost nothing, so you notice the plum.',
            zh: '朝粥是京都人用来安抚前一晚操劳过度的胃的，也是禅寺僧人每天的早饭。它的好处就在于几乎没有味道，于是你才会留意到那颗梅干。',
          },
        },
        {
          id: 'yudofu',
          name: { en: 'Simmered tofu', zh: '汤豆腐' },
          native: '湯豆腐',
          price: 1200,
          photo: 'dish-yudofu',
          slots: ['dawn', 'morning'],
          desc: {
            en: 'A small clay pot over a flame: blocks of soft tofu trembling in clear water with one square of kombu. Beside it, a dipping sauce, grated ginger and chopped green onion.',
            zh: '小火上坐着一只土锅，清水里只有一方昆布，几块嫩豆腐在水里微微发颤。旁边是蘸汁、姜泥和葱花。',
          },
          note: {
            en: 'It began as temple food around Nanzen-ji. Lift the tofu out with the little wire ladle just as it starts to sway. If it is boiling, it is already overdone.',
            zh: '汤豆腐最早是南禅寺一带的寺院料理。豆腐刚开始在水里晃的时候，就用小漏勺捞出来。等水滚了，就已经煮老了。',
          },
        },
        {
          id: 'dashimaki',
          name: { en: 'Rolled omelette with rice', zh: '高汤蛋卷配米饭' },
          native: '出汁巻き卵',
          price: 1000,
          photo: 'dish-dashimaki',
          slots: ['dawn', 'morning'],
          desc: {
            en: 'A thick yellow roll, cut in four, so full of stock that it weeps when you press it. Grated radish on the side, a bowl of rice, a cup of tea.',
            zh: '厚厚一卷，金黄色，切成四段，里面的高汤多到一按就往外渗。旁边配萝卜泥、一碗米饭和一杯茶。',
          },
          note: {
            en: 'Kyoto’s rolled omelette has no sugar, only dashi, about a third of the volume. It is cooked in a square copper pan in thin layers, each rolled over the last. Tokyo’s version is sweet; people here regard that as a cake.',
            zh: '京都的蛋卷不放糖，只加高汤，汤要占到三分之一左右。用方形铜锅一层一层薄薄地煎，每层都卷到前一层上。东京的蛋卷是甜的，这边的人认为那该算点心。',
          },
        },
      ],
    },
    {
      id: 'matsukaze',
      name: { en: 'Saryo Matsukaze', zh: '茶寮 松风' },
      loc: 'teahouse',
      host: 'teamaster',
      intro: {
        en: 'You leave your shoes on the stone and step up onto tatami. There is no menu on the table, only a card with four lines of brushwork and a small dish holding today’s sweet as a sample.',
        zh: '把鞋留在踏脚石上，迈上榻榻米。桌上没有菜单，只有一张毛笔写了四行字的卡片，还有一只小碟，盛着今天的点心当样品。',
      },
      seats: [
        {
          id: 'veranda',
          label: { en: 'On the veranda', zh: '坐在廊下' },
          line: { en: 'Your knees are in the sun and the rest of you is in shade. The bamboo spout fills, tips, knocks.', zh: '膝盖晒着太阳，身子留在荫里。竹筒接满了水，一翻，“笃”的一声。' },
        },
        {
          id: 'hearth',
          label: { en: 'Near the kettle', zh: '靠近铁釜' },
          line: { en: 'You can feel the charcoal on one cheek. From here you watch the whisk at work, and hear the exact moment the tea is ready.', zh: '一侧脸颊能感到炭火的热。坐在这儿可以看着茶筅起落，也听得出茶点好的那一瞬。' },
        },
      ],
      minutes: 35,
      menu: [
        {
          id: 'matcha-set',
          name: { en: 'Matcha with the seasonal sweet', zh: '抹茶配当季上生果子' },
          native: '抹茶と季節の上生菓子',
          price: 1200,
          photo: 'dish-matcha',
          desc: {
            en: 'A wide bowl holding three mouthfuls of bright green tea under a fine foam, and beside it on a square of paper a single soft sweet shaped like petals on water.',
            zh: '一只敞口茶碗，里面是三口的量，鲜绿的茶汤上浮着一层细沫。旁边一方怀纸上放着一枚软糯的点心，做成花瓣浮在水面的样子。',
          },
          note: {
            en: 'The sweet comes first and is finished before the tea, so its sweetness is still in your mouth to meet the bitterness. Bowl in both hands, a small turn, three or four sips, and the last one may be heard.',
            zh: '点心先上，要在喝茶前吃完，好让嘴里留着的甜去迎茶的苦。双手捧碗，稍微转一下，三四口喝完，最后一口可以出声。',
          },
        },
        {
          id: 'sakuramochi',
          name: { en: 'Sakura mochi with sencha', zh: '樱饼配煎茶' },
          native: '桜餅と煎茶',
          price: 900,
          photo: 'dish-sakuramochi',
          desc: {
            en: 'A pink dumpling of coarse sticky rice, wrapped in a dark salted cherry leaf, with a small cup of sencha the colour of new grass.',
            zh: '粉红色的糯米团，米粒还看得出颗粒，裹在一片深色的盐渍樱叶里。配一小杯煎茶，茶色像刚冒头的青草。',
          },
          note: {
            en: 'This is the Kansai kind, made of cracked steamed rice; Tokyo’s is a thin pancake. Whether you eat the leaf is a question that has divided families. It is edible, salty, and smells of spring.',
            zh: '这是关西的做法，用蒸过再碾碎的糯米“道明寺粉”；东京那边是薄薄的一张饼皮。叶子吃不吃，是个能让一家人吵起来的问题。它能吃，咸的，有春天的香气。',
          },
        },
        {
          id: 'warabimochi',
          name: { en: 'Warabi mochi', zh: '蕨饼' },
          native: 'わらび餅',
          price: 950,
          photo: 'dish-warabimochi',
          desc: {
            en: 'Soft, cool, trembling pieces buried in toasted soybean flour, with a tiny jug of black sugar syrup. They barely survive the journey from dish to mouth.',
            zh: '软软凉凉、颤巍巍的几块，埋在炒香的黄豆粉里，旁边一小壶黑糖蜜。从碟子到嘴边的这段路，它们差点撑不过去。',
          },
          note: {
            en: 'Made from starch dug out of bracken roots, which is scarce and dear; the real thing is greyish, not clear. Try not to breathe in as you bite, or you will cough soybean flour over your host.',
            zh: '原料是从蕨根里洗出来的淀粉，量少价高。真正的蕨饼颜色发灰，并不透明。咬的时候尽量别吸气，不然会把黄豆粉咳到主人身上。',
          },
        },
        {
          id: 'dango',
          name: { en: 'Hanami dango with roasted tea', zh: '花见团子配焙茶' },
          native: '花見団子とほうじ茶',
          price: 800,
          photo: 'dish-dango',
          desc: {
            en: 'Three rice dumplings on a skewer, pink, white and green, with a cup of roasted tea that smells faintly of caramel and campfire.',
            zh: '一根竹签上串着三个米团子，粉、白、绿各一个。配一杯焙茶，闻着有淡淡的焦糖和柴火味。',
          },
          note: {
            en: 'The picnic sweet of blossom season. One reading of the colours: pink for the buds, white for the open flowers, green for the leaves that come after. There is a proverb, “dumplings over flowers”, for people who came mainly to eat.',
            zh: '赏花季节的野餐点心。三种颜色有一种说法：粉色是花苞，白色是盛开的花，绿色是花谢后的新叶。俗话说“团子胜于花”，讲的就是那些主要为了吃才来赏花的人。',
          },
        },
      ],
    },
    {
      id: 'onishi',
      name: { en: 'Onishi Shokudo', zh: '大西食堂' },
      loc: 'shokudo',
      host: 'cook',
      intro: {
        en: 'You duck under the curtain. Onishi-san nods at an empty stool without stopping what his hands are doing, and a cup of tea arrives before you have worked out where to put your bag.',
        zh: '低头钻过暖帘。大西老板手上的活没停，朝一张空凳子抬了抬下巴。你还没想好包该放哪儿，一杯茶已经摆到了面前。',
      },
      seats: [
        {
          id: 'counter',
          label: { en: 'At the counter', zh: '吧台' },
          line: { en: 'The big bowls are at eye level and the stove is an arm’s length away. You can see every dish being made, including the next person’s, which is how you decide what to order next time.', zh: '几只大钵就在眼前，炉子只有一臂之遥。每道菜怎么做的都看得见，包括邻座的那份，下回点什么也就这么定了。' },
        },
        {
          id: 'window',
          label: { en: 'The table by the window', zh: '靠窗的桌子' },
          line: { en: 'Through the steamed glass, the arcade goes by: a schoolboy on a bicycle, a woman with leeks sticking out of her bag, the tofu seller’s van playing its two-note horn.', zh: '隔着蒙了水汽的玻璃，看得见商店街上来来往往：骑车的小学生，包里探出大葱的太太，还有豆腐车那两个音的喇叭声。' },
        },
      ],
      minutes: 45,
      menu: [
        {
          id: 'obanzai-set',
          name: { en: 'Obanzai set meal', zh: '京都家常菜套餐' },
          native: 'おばんざい定食',
          price: 1300,
          photo: 'dish-obanzai',
          desc: {
            en: 'Five small dishes from the counter bowls: bamboo shoots with seaweed, hijiki, rape blossoms in mustard, fried tofu lees and a square of simmered aubergine, with rice, miso soup and pickles.',
            zh: '从吧台大钵里盛出的五小碟：裙带菜煮笋、羊栖菜、芥末拌油菜花、炒豆腐渣，还有一块煮茄子。配米饭、味噌汤和腌菜。',
          },
          note: {
            en: 'Obanzai is Kyoto’s everyday home cooking, built on vegetables, tofu and dried goods, seasoned lightly and wasting nothing. The selection changes with whatever was good at the market that morning.',
            zh: '“おばんざい”是京都的日常家庭料理，以蔬菜、豆腐和干货为主，调味清淡，讲究不浪费。每天有哪几样，全看早上市场里什么好。',
          },
        },
        {
          id: 'nishin-soba',
          name: { en: 'Herring soba', zh: '鲱鱼荞麦面' },
          native: 'にしんそば',
          price: 1100,
          photo: 'dish-nishin-soba',
          desc: {
            en: 'Buckwheat noodles in a clear, smoky broth, and lying across the bowl a whole fillet of herring simmered so long in soy and sugar that it is nearly black and breaks at a touch.',
            zh: '清澈而带烟熏香的汤里卧着荞麦面，碗上横着一整片鲱鱼，用酱油和糖炖了很久，颜色近乎发黑，筷子一碰就散。',
          },
          note: {
            en: 'A Kyoto invention of 1882. The city is far from the sea, so its fish arrived dried: herring came by ship from Hokkaido, hard as wood, and cooks learned to bring it back. Push the fish under the broth for a minute before you start.',
            zh: '这是1882年在京都发明的吃法。京都离海远，鱼都是晒干了运来的：鲱鱼从北海道走海路过来，硬得像木头，厨师们学会了怎么让它“活”过来。开吃前，先把鱼按进汤里泡上一分钟。',
          },
        },
        {
          id: 'kitsune-udon',
          name: { en: 'Kitsune udon, Kyoto style', zh: '京都风狐狸乌冬' },
          native: 'きざみきつねうどん',
          price: 750,
          photo: 'dish-kitsune-udon',
          desc: {
            en: 'Soft white noodles in a pale golden broth, covered with ribbons of fried tofu and a heap of sliced green onion. The steam smells of kelp.',
            zh: '柔软的白乌冬泡在淡金色的汤里，上面铺满切成细条的油豆腐和一大把葱花。热气里是昆布的香味。',
          },
          note: {
            en: '“Kitsune” means fox: fried tofu is said to be the fox’s favourite food. Osaka serves it as one large sweet piece. Kyoto cuts it unsweetened into strips, so that nothing gets in the way of the dashi.',
            zh: '“きつね”是狐狸的意思，传说狐狸最爱吃油豆腐。大阪的做法是放一整片煮甜的；京都则不加甜味，切成细条，为的是不抢高汤的味道。',
          },
        },
        {
          id: 'oyakodon',
          name: { en: 'Oyakodon', zh: '亲子丼' },
          native: '親子丼',
          price: 950,
          photo: 'dish-oyakodon',
          desc: {
            en: 'A lidded bowl. Under the lid: chicken and onion bound in egg that is only just set, still glossy, sliding into the rice beneath. A pinch of sansho pepper on top makes your tongue hum.',
            zh: '一只带盖的碗。掀开盖子，鸡肉和洋葱裹在刚刚凝住、还泛着光的蛋液里，正往底下的米饭里渗。面上撒一撮山椒粉，吃得舌尖微微发麻。',
          },
          note: {
            en: 'The name means “parent and child bowl”, chicken and egg, which is either poetic or alarming. In Kyoto it is finished with sansho, the citrusy local pepper, not with the seven-spice of Tokyo.',
            zh: '名字的意思是“亲子盖饭”，鸡肉和鸡蛋，说它有诗意也行，说它吓人也行。在京都，最后撒的是带柑橘香的山椒，不是东京那种七味粉。',
          },
        },
        {
          id: 'takenoko-gohan',
          name: { en: 'Bamboo shoot rice', zh: '竹笋饭' },
          native: '筍ご飯',
          price: 600,
          photo: 'dish-takenoko-gohan',
          desc: {
            en: 'A bowl of rice cooked in dashi with thin slices of this morning’s bamboo shoot and slivers of fried tofu, topped with one bright green sansho leaf.',
            zh: '用高汤焖的米饭，里面拌着今早现挖的笋片和油豆腐丝，顶上放一片嫩绿的山椒叶。',
          },
          note: {
            en: 'Only in April and early May, when shoots come in from the hills west of the city. Before you eat, the sansho leaf is clapped once between the palms to wake its scent. The cook will show you if you ask.',
            zh: '只有四月和五月初才有，那时笋从城西的丘陵运来。吃之前，把那片山椒叶放在掌心“啪”地拍一下，香气就醒了。开口问一声，老板会示范给你看。',
          },
        },
      ],
    },
  ],

  /* ───────────────────────── rides ───────────────────────── */

  rides: [
    {
      id: 'haruka',
      name: { en: 'Haruka express from Kansai Airport', zh: '关西机场特急“遥”号' },
      frames: [
        {
          photo: 'ride-kix',
          ambience: 'airport',
          caption: {
            en: 'The airport is an island. The train leaves it by a bridge nearly four kilometres long, low over a flat grey sea.',
            zh: '机场是一座岛。列车从一座将近四公里长的桥上离开它，贴着平静的灰色海面。',
          },
        },
        {
          photo: 'ride-haruka',
          ambience: 'train',
          caption: {
            en: 'The Haruka runs through the back of Osaka: laundry on balconies, baseball grounds, a driving school, rooftops close enough to read the names on the water tanks.',
            zh: '“遥”号从大阪的背面穿过：阳台上晾的衣服、棒球场、驾校，屋顶近得能看清水塔上的字。',
          },
        },
        {
          photo: 'ride-toji',
          ambience: 'train',
          caption: {
            en: 'After seventy minutes the hills close in on three sides. On the right a dark five-storey pagoda stands up out of the roofs: To-ji, which has told travellers they are in Kyoto for a very long time.',
            zh: '七十分钟后，三面的山围了上来。右手边，一座深色的五重塔从屋顶间拔起。那是东寺，很久以来，旅人看见它就知道京都到了。',
          },
        },
        {
          photo: 'ride-kyoto-platform',
          ambience: 'station',
          caption: {
            en: 'Kyoto. The doors open onto cool air, a station melody, and a platform where everyone seems to know exactly where to stand.',
            zh: '京都到了。车门打开，迎面是微凉的空气和一段到站音乐，月台上的每个人似乎都清楚自己该站在哪儿。',
          },
        },
      ],
    },
    {
      id: 'randen',
      name: { en: 'The Randen tram', zh: '岚电' },
      frames: [
        {
          photo: 'ride-randen-omiya',
          ambience: 'station',
          caption: {
            en: 'A single purple car waits at the little terminus at Shijo-Omiya. The driver points at the signal, says something to it, and rings the bell twice.',
            zh: '四条大宫的小小起点站里，停着一节紫色的电车。司机指着信号灯，对它说了句什么，然后拉了两下铃。',
          },
        },
        {
          photo: 'ride-randen-street',
          ambience: 'train',
          caption: {
            en: 'For a while the rails run down the middle of the road. The tram waits at red lights with the cars, and rumbles past the gate of Koryu-ji so close you could read the notice board.',
            zh: '有一段铁轨就铺在马路中央。电车和汽车一起等红灯，轰隆隆地从广隆寺门前擦过，近得能看清告示牌上的字。',
          },
        },
        {
          photo: 'ride-randen-arashiyama',
          ambience: 'station',
          caption: {
            en: 'At the Arashiyama end the platforms stand in a grove of tall clear poles, each one wrapped round a roll of dyed kimono cloth.',
            zh: '岚山这一头，月台被一片高高的透明柱子围着，每根柱子里都卷着一匹染好的和服布料。',
          },
        },
      ],
    },
    {
      id: 'keihan',
      name: { en: 'Keihan line along the river', zh: '沿河而行的京阪电车' },
      frames: [
        {
          photo: 'ride-keihan-gion',
          ambience: 'street-busy',
          caption: {
            en: 'Gion-Shijo station is a stairway in the pavement at the east end of the bridge, beside the old kabuki theatre. The line itself runs unseen under the river bank.',
            zh: '祇园四条站只是桥东头人行道上的一段楼梯，旁边就是老歌舞伎剧场南座。铁路本身藏在河岸底下，看不见。',
          },
        },
        {
          photo: 'ride-keihan-train',
          ambience: 'train',
          caption: {
            en: 'A green local train, a handful of stops. South of Shichijo it comes up into daylight among back gardens and bicycle sheds.',
            zh: '一列绿色的普通车，只坐几站。过了七条，电车钻出地面，在人家的后院和自行车棚之间穿行。',
          },
        },
        {
          photo: 'ride-keihan-inari',
          ambience: 'station',
          caption: {
            en: 'At Fushimi-Inari even the station is painted vermilion, with fox crests on the pillars. The shrine is five minutes’ walk away, along a street that smells of grilling.',
            zh: '伏见稻荷站连车站都漆成了朱红色，柱子上还有狐狸的纹样。到神社要走五分钟，一路都是烤东西的香味。',
          },
        },
      ],
    },
  ],

  /* ───────────────────────── events ───────────────────────── */

  events: [
    {
      id: 'maiko-passing',
      if: { locs: ['hanamikoji'], slots: ['sunset', 'evening'] },
      chance: 0.4,
      once: true,
      text: {
        en: 'A door slides open ahead of you and a maiko steps out: white face, long sleeves, a sash that hangs almost to her heels. She walks fast, eyes down, wooden clogs knocking on the stone. Two tourists run after her with their phones held out.',
        zh: '前面一扇门拉开，走出一位舞伎：雪白的脸，长长的振袖，腰带几乎垂到脚后跟。她低着眼走得很快，木屐敲在石板上嗒嗒作响。两个游客举着手机追了上去。',
      },
      choices: [
        {
          label: { en: 'Step back against the wall and let her pass', zh: '退到墙边，给她让路' },
          result: {
            en: 'She passes close enough for you to hear the silk. For a moment she glances up, and there is the smallest nod. Then she turns into an alley and is gone. She is on her way to work, and she is late.',
            zh: '她从你身边经过，近得听得见绸子的窸窣声。她抬了一下眼，极轻地点了点头，随即拐进一条小巷，不见了。她是去上班的，而且快迟到了。',
          },
          effects: [
            { t: 'culture', id: 'maiko' },
            { t: 'note', text: { en: 'A maiko passed me on Hanamikoji at dusk. I stepped aside. She nodded.', zh: '黄昏的花见小路上，一位舞伎从我身边走过。我让了路，她点了点头。' } },
          ],
        },
        {
          label: { en: 'Stay where you are and only watch', zh: '站在原地，只是看着' },
          result: {
            en: 'The clogs fade round the corner. The two tourists come back looking at their screens, where there is a blur and part of a lantern.',
            zh: '木屐声在拐角处远去。那两个游客走回来，低头看着屏幕，上面只有一团模糊的影子和半只灯笼。',
          },
          effects: [{ t: 'culture', id: 'maiko' }],
        },
      ],
    },
    {
      id: 'petal-storm',
      if: { locs: ['lane', 'kamo', 'togetsukyo'], weather: ['clear', 'cloudy'], slots: ['morning', 'afternoon', 'sunset'] },
      chance: 0.3,
      once: true,
      text: {
        en: 'A gust comes down the water and every tree lets go at once. For ten seconds the air is thick with petals, turning as they fall. A child near you opens her mouth to catch one. The word for this is hanafubuki: a blizzard of flowers.',
        zh: '一阵风顺着水面吹来，所有的树同时松了手。有十秒钟，空中全是打着旋往下落的花瓣。旁边一个小女孩张开嘴想接一片。这景象有个名字，叫“花吹雪”。',
      },
      effects: [{ t: 'note', text: { en: 'Hanafubuki, a blizzard of flowers. Ten seconds of it by the water. I found petals in my collar hours later.', zh: '花吹雪。在水边遇上了十秒钟。过了几个小时，我还在衣领里摸到花瓣。' } }],
    },
    {
      id: 'rain-eaves',
      if: { locs: ['yasaka'], weather: ['rain'], slots: ['morning', 'afternoon', 'sunset'] },
      chance: 0.45,
      once: true,
      text: {
        en: 'The rain comes on harder and you stop under the eaves of a pottery shop. The owner, an old man in an apron, looks at you through the glass, disappears, and comes back holding a cup of roasted tea in both hands.',
        zh: '雨下大了，你躲到一家陶器店的屋檐下。店主是位系着围裙的老先生，隔着玻璃看了你一眼，转身不见了，再出来时双手捧着一杯焙茶。',
      },
      choices: [
        {
          label: { en: 'Accept the tea and wait out the rain', zh: '接过茶，等雨小一点' },
          result: {
            en: 'You drink it standing in the doorway while water pours off the tiles in a curtain. He says nothing about buying anything. When you hand the cup back he says only, “Kyoto rain is short-tempered. It will be over soon.”',
            zh: '你站在门口喝茶，雨水从瓦檐上挂成一道帘子。他一个字也没提买东西的事。你把杯子还回去时，他只说了一句：“京都的雨性子急，一会儿就过去了。”',
          },
          effects: [{ t: 'time', minutes: 15 }],
        },
        {
          label: { en: 'Thank him and walk on', zh: '道谢，继续往前走' },
          result: {
            en: 'He bows a little and points you at the next awning down the slope, and the next one after that. It is possible to cross most of this hillside without getting wet, if you know the eaves.',
            zh: '他微微欠身，给你指了坡下的下一处雨棚，还有再下一处。只要认得这些屋檐，这片山坡的大半都可以不淋雨走完。',
          },
        },
      ],
    },
    {
      id: 'school-interview',
      if: { locs: ['inari', 'yasaka', 'arashiyama'], slots: ['morning', 'afternoon'], weather: ['clear', 'cloudy'] },
      chance: 0.3,
      once: true,
      text: {
        en: 'Four schoolchildren in yellow caps approach you in formation. The smallest holds a clipboard. “Excuse me,” she reads, very carefully. “We are from Nagano. May we ask you three questions for our English study?”',
        zh: '四个戴小黄帽的小学生排着队形朝你走来。个子最小的那个拿着写字板，一字一顿地用英语念道：“打扰了。我们来自长野。为了英语学习，可以问您三个问题吗？”',
      },
      choices: [
        {
          label: { en: 'Answer their questions', zh: '回答他们的问题' },
          result: {
            en: 'Where are you from? What Japanese food do you like? What is your dream? They write down every word. Then all four bow, and the smallest gives you a paper crane folded from a sweet wrapper, and they run back to their teacher shrieking.',
            zh: '您从哪里来？您喜欢什么日本食物？您的梦想是什么？他们把你说的每个字都记了下来。然后四个人一起鞠躬，最小的那个递给你一只用糖纸折的千纸鹤，接着他们尖叫着跑回老师身边。',
          },
          effects: [
            { t: 'time', minutes: 10 },
            { t: 'note', text: { en: 'Interviewed by four schoolchildren from Nagano. Third question: “What is your dream?” I was not ready. Payment: one paper crane.', zh: '被四个长野来的小学生采访了。第三个问题是：“您的梦想是什么？”我毫无准备。报酬：千纸鹤一只。' } },
          ],
        },
        {
          label: { en: 'Smile, apologise, and keep walking', zh: '笑着道歉，继续走' },
          result: {
            en: 'They bow anyway and regroup. Behind you the clipboard begins again: “Excuse me. We are from Nagano.”',
            zh: '他们照样鞠了躬，重新整队。身后，写字板又开始了：“打扰了。我们来自长野。”',
          },
        },
      ],
    },
    {
      id: 'nishiki-sample',
      if: { locs: ['nishiki'], slots: ['morning', 'afternoon'] },
      chance: 0.35,
      once: true,
      text: {
        en: 'A man in a white cap holds out a tiny wooden spoon across his counter. On it are a dozen fish no longer than a grain of rice, with a few dark green peppercorns. “Chirimen sansho,” he says. “On rice. Try.”',
        zh: '一位戴白帽的大叔隔着柜台递来一把小木勺，上面有十来条比米粒长不了多少的小鱼，夹着几粒深绿色的山椒。“ちりめん山椒，”他说，“拌饭吃的。尝尝。”',
      },
      choices: [
        {
          label: { en: 'Taste it, and buy a small bag (¥650)', zh: '尝一口，买一小袋（650日元）' },
          result: {
            en: 'Salt, sea, and then the pepper arrives and your lips go pleasantly numb, as if someone had rung a very small bell in your mouth. He wraps the bag in paper as carefully as if it were a watch.',
            zh: '先是咸味和海的味道，接着山椒上来了，嘴唇舒服地麻了一下，像有人在你嘴里敲了一只很小的铃。他用纸把袋子包好，仔细得像在包一块手表。',
          },
          effects: [{ t: 'spend', amount: 650 }],
        },
        {
          label: { en: 'Taste it and thank him', zh: '尝一口，道谢' },
          result: {
            en: '“Ookini,” he says, entirely unbothered, and is already holding the spoon out to the next person.',
            zh: '“おおきに。”他毫不在意地说了一声，勺子已经递向了下一个人。',
          },
        },
      ],
    },
    {
      id: 'mountain-teashop',
      if: { locs: ['yotsutsuji'], slots: ['morning', 'afternoon', 'sunset'] },
      chance: 0.45,
      once: true,
      text: {
        en: 'The woman at the old tea shop on the ridge watches you arrive, out of breath. “Gokuro-san,” she says. Well climbed. “Everyone who gets here has earned something sweet. Warm ginger syrup, ¥400.”',
        zh: '山脊上那家老茶店的女主人看着你气喘吁吁地爬上来。“ご苦労さん，”她说，辛苦了。“能爬到这儿的人，都配得上喝点甜的。热的姜汁麦芽糖水，400日元。”',
      },
      choices: [
        {
          label: { en: 'Sit down and have one (¥400)', zh: '坐下来喝一杯（400日元）' },
          result: {
            en: 'It comes in a thick glass, amber, with a heap of grated ginger that burns all the way down. You sit on the bench with the city below your shoes. She tells you her family has kept this shop for generations, and that nobody has ever worked out how to deliver the beer except on someone’s back.',
            zh: '厚玻璃杯里是琥珀色的糖水，上面堆着姜泥，一路辣到胃里。你坐在长凳上，整座城市就在鞋尖底下。她说这家店她家已经守了好几代，啤酒到现在也没想出别的办法运上来，只能靠人背。',
          },
          effects: [{ t: 'spend', amount: 400 }, { t: 'time', minutes: 15 }],
        },
        {
          label: { en: 'Just rest on the bench a while', zh: '只在长凳上歇一会儿' },
          result: {
            en: 'She brings you a cup of water without being asked and goes back to her radio. The wind smells of cedar and, faintly, of someone’s incense further up.',
            zh: '没等你开口，她就端来一杯水，然后回去听她的收音机。风里有杉树的气味，还有一点更高处不知谁点的香。',
          },
          effects: [{ t: 'time', minutes: 10 }],
        },
      ],
    },
    {
      id: 'rickshaw',
      if: { locs: ['arashiyama'], slots: ['morning', 'afternoon', 'sunset'] },
      chance: 0.3,
      once: true,
      text: {
        en: '“Sumimasen, coming through!” A rickshaw puller in a black tunic and split-toed shoes jogs up the path behind you, hauling a couple in rented kimono. He is talking the whole time without losing his breath: “In spring a new shoot can grow a metre in a single day. If you stand still long enough, you can almost watch it.”',
        zh: '“すみません，借过借过！”身后的小径上跑来一位人力车夫，黑色短褂，脚穿分趾鞋，拉着一对穿租赁和服的情侣。他一路说个不停，气都不喘：“春天的新笋，一天能长一米。站着不动看久了，差不多能看见它在长。”',
      },
      effects: [{ t: 'note', text: { en: 'A rickshaw puller in the bamboo grove: “In spring a new shoot can grow a metre in a single day.”', zh: '竹林里的人力车夫说：“春天的新笋，一天能长一米。”' } }],
    },
    {
      id: 'asked-directions',
      if: { locs: ['station'], minDay: 2 },
      chance: 0.3,
      once: true,
      text: {
        en: 'An elderly couple with matching hats and a paper map stop in front of you. The husband bows. “Excuse us. Is this the right queue for the bus to Gion?” They have taken you for someone who knows.',
        zh: '一对戴着同款帽子、手拿纸质地图的老夫妇在你面前停下。老先生欠了欠身：“打扰了，去祇园的公交车是在这儿排队吗？”他们把你当成了认路的人。',
      },
      choices: [
        {
          label: { en: 'Point them to the 206 and tell them to board at the back', zh: '指给他们206路，并提醒从后门上车' },
          result: {
            en: 'They thank you three times. “We are from Hokkaido,” the wife says. “It is our first time since our honeymoon. Everything has moved.” You watch them join the queue, and realise you answered without looking at the map.',
            zh: '他们连着道了三声谢。“我们是北海道来的，”老太太说，“蜜月以后头一回再来，什么都挪了地方。”你看着他们排进队伍，这才发觉自己刚才回答时连地图都没看。',
          },
          effects: [{ t: 'note', text: { en: 'At Kyoto Station a couple from Hokkaido asked me the way to Gion, and I knew it.', zh: '在京都站，一对北海道来的老夫妇向我打听去祇园怎么走，而我居然知道。' } }],
        },
        {
          label: { en: 'Admit you are a visitor too', zh: '坦白说自己也是游客' },
          result: {
            en: 'All three of you study the map together, upside down at first. A station attendant in white gloves appears from nowhere and solves it in four seconds.',
            zh: '你们三个人凑在一起研究地图，一开始还拿倒了。一位戴白手套的站务员不知从哪儿冒了出来，四秒钟就把问题解决了。',
          },
        },
      ],
    },
  ],

  /* ───────────────────────── culture cards ───────────────────────── */

  culture: {
    machiya: {
      title: { en: 'Machiya: the eel’s bed', zh: '町屋：鳗鱼的睡床' },
      text: {
        en: 'Kyoto’s traditional townhouses are narrow on the street and very deep, often five metres wide and thirty long, which earned them the nickname unagi no nedoko, “eel’s bed”. A shop room faces the street, living rooms lie behind, and one or two tiny inner gardens bring in light and move air through the house. Thousands have been demolished since the war; many of those that remain now survive as inns, cafés and workshops.',
        zh: '京都的传统町屋临街的一面很窄，进深却很长，常常是宽五米、长三十米，因此得了个外号叫“鳗鱼的睡床”。临街是店面，后面是起居的房间，中间夹着一两个小小的坪庭，用来采光和通风。战后有成千上万栋町屋被拆掉，留下来的不少靠改成旅馆、咖啡馆和工坊才得以保存。',
      },
    },
    kyokotoba: {
      title: { en: 'Kyoto words', zh: '京都话' },
      text: {
        en: 'Kyoto has its own soft dialect. Thank you is ookini; a shop greets you with oideyasu, or the warmer okoshiyasu for a guest who has made a journey. Speech here is famously indirect: criticism tends to arrive dressed as a compliment, and a refusal as “I will think about it”. Visitors are not expected to decode it all, only to be gentle in return.',
        zh: '京都有自己一套柔和的方言。谢谢说“おおきに”；店家迎客说“おいでやす”，对远道而来的客人则用更亲切的“おこしやす”。这里的人说话出了名的委婉：批评往往打扮成夸奖，拒绝则是一句“我考虑考虑”。没人指望游客全听得懂，只要同样温和地回应就好。',
      },
    },
    hanami: {
      title: { en: 'Hanami: looking at flowers', zh: '花见：赏花' },
      text: {
        en: 'Most of Japan’s cherry trees are one variety, Somei-yoshino, and every tree is a graft of the same original, which is why a whole city blooms and falls together. The flowers last about a week. The weather service tracks the “cherry blossom front” as it moves north, and people plan picnics, days off and evening walks under lit trees (yozakura) around it. In Kyoto the peak usually falls in the first days of April.',
        zh: '日本的樱花树大多是同一个品种“染井吉野”，而且每一棵都是由同一株原木嫁接繁殖的，所以整座城市的花会一齐开、一齐落。花期只有一个星期左右。气象部门会追踪一路北上的“樱前线”，人们据此安排野餐、请假，以及夜里去看打了灯的“夜樱”。京都的盛花期通常在四月的头几天。',
      },
    },
    maiko: {
      title: { en: 'Maiko and geiko', zh: '舞伎与艺伎' },
      text: {
        en: 'In Kyoto a geisha is called a geiko, “a woman of the arts”, and an apprentice is a maiko. A maiko is usually between about fifteen and twenty; you can tell her by the long trailing sash, the tall wooden clogs and the ornaments in her own hair, where a geiko wears a wig. They are entertainers trained for years in dance, music and conversation, and when you see one in the street she is walking to work. The city asks visitors not to stop, touch or chase them, and not to photograph in the private lanes.',
        zh: '在京都，艺伎被称为“艺妓（げいこ）”，见习期的叫“舞伎（まいこ）”。舞伎一般在十五岁到二十岁上下，认她看三样：长长垂下的腰带、高高的木屐，以及用自己真发梳成的发髻和头饰（艺伎戴的是假发）。她们是受过多年舞蹈、音乐和谈吐训练的表演者，你在街上遇见她时，她正走在上班的路上。京都市请游客不要拦路、触碰或追拍，也不要在私人巷道里拍照。',
      },
    },
    matcha: {
      title: { en: 'A bowl of matcha', zh: '一碗抹茶' },
      text: {
        en: 'Matcha is made from tea leaves shaded from the sun for the last weeks before picking, then steamed, dried and ground to powder between stones; the best comes from Uji, just south of Kyoto. It is whisked with hot water, not steeped, so you drink the leaf itself. A sweet is always eaten first. You take the bowl in both hands, turn it slightly to avoid drinking from its front, and finish it in a few sips.',
        zh: '抹茶用的茶叶在采摘前几个星期要搭棚遮光，采下后蒸青、烘干，再用石磨碾成粉。最好的抹茶产自京都南边的宇治。它不是泡出来的，而是加热水用茶筅打出来的，所以你喝下去的是茶叶本身。喝之前一定先吃点心。双手捧碗，稍微转一下避开正面，几口喝完。',
      },
    },
    noren: {
      title: { en: 'Noren', zh: '暖帘' },
      text: {
        en: 'The split cloth curtain in a shop doorway is a noren. Hung outside, it means the shop is open; taken in, it means closed, whatever the lights are doing. It carries the shop’s name or crest, and “to protect the noren” means to uphold the reputation of the house. You pass through by parting it lightly with one hand.',
        zh: '店门口那幅从中间开衩的布帘叫暖帘。挂在外面表示营业，收进去就是打烊，不管店里的灯是不是还亮着。帘子上印着店名或家纹，日语里“守住暖帘”说的就是守住一家店的信誉。进门时，用一只手轻轻拨开它就行。',
      },
    },
    obanzai: {
      title: { en: 'Obanzai', zh: '京都家常菜“おばんざい”' },
      text: {
        en: 'Obanzai is the everyday cooking of Kyoto households: several small dishes of seasonal vegetables, tofu and dried foods, simmered in good dashi and seasoned lightly. Behind it is a thrifty principle called shimatsu, using every ingredient completely, peel and stalk and leftovers included. It is the opposite of the city’s elaborate kaiseki cuisine, and many people who live here would say it is the better meal.',
        zh: '“おばんざい”是京都普通人家的日常饭菜：用时令蔬菜、豆腐和干货做成几样小菜，拿好高汤煮，调味清淡。它背后有一条节俭的原则叫“始末”，食材要用到一点不剩，皮、茎、剩料都算上。它和这座城市精致繁复的怀石料理正好相反，而不少本地人会说，还是这个更好吃。',
      },
    },
    tsukemono: {
      title: { en: 'Kyoto pickles', zh: '京渍物' },
      text: {
        en: 'Far from the sea and blessed with good vegetables, Kyoto became a city of pickles. The three classics are shibazuke (aubergine and red shiso, purple and sharp), senmaizuke (paper-thin slices of winter turnip, sweet with kombu) and suguki (a sour fermented turnip). Others are buried overnight in a bed of salted rice bran that some shops have kept alive for generations. Pickles are eaten with plain rice at the end of a meal.',
        zh: '离海远，蔬菜又好，京都就成了一座腌菜之城。最有名的三种是：柴渍（茄子加红紫苏，色紫味酸）、千枚渍（冬天的芜菁刨成薄如纸的片，带昆布的甜味）和酸茎（发酵出酸味的芜菁）。还有一些是埋在加盐的米糠床里腌一夜的，有的店家的糠床已经养了好几代人。腌菜通常在一餐的最后配着白饭吃。',
      },
    },
    kitsune: {
      title: { en: 'The foxes of Inari', zh: '稻荷的狐狸' },
      text: {
        en: 'Inari is the deity of rice, and by extension of business and good harvests of every kind; there are some thirty thousand Inari shrines in Japan, and Fushimi is the head of them all. The foxes are not the god but the god’s messengers. They hold a key to the granary, a jewel, a scroll or a sheaf of rice in their mouths. Foxes are said to love fried tofu, which is why tofu-topped noodles are “fox udon” and rice in a fried-tofu pouch is inari sushi.',
        zh: '稻荷是掌管稻米的神明，后来也管生意兴隆和各种意义上的丰收。日本全国约有三万座稻荷神社，伏见是它们的总本宫。狐狸并不是神，而是神的使者，嘴里衔着粮仓的钥匙、宝珠、卷轴或者稻穗。传说狐狸爱吃油豆腐，所以盖着油豆腐的面叫“狐狸乌冬”，油豆腐皮包的饭团叫“稻荷寿司”。',
      },
    },
    torii: {
      title: { en: 'Ten thousand gates', zh: '千本鸟居' },
      text: {
        en: 'A torii marks the entrance to sacred ground. At Fushimi Inari the gates are gifts: for some four hundred years, people and companies whose wishes “came through” have donated one in thanks, with their name and the date carved on the back. A small gate costs about as much as a used car, a large one considerably more. The vermilion paint helps preserve the wood, but each gate still rots within a few decades and is replaced, so the tunnel is always being rebuilt.',
        zh: '鸟居标示着神域的入口。伏见稻荷的鸟居都是奉纳的：大约四百年来，愿望“通了”的个人和商家会捐一座鸟居还愿，背面刻着名字和日期。小号的一座差不多是一辆二手车的价钱，大号的要贵得多。朱红色的漆有助于防腐，但每座鸟居几十年后仍会朽坏，需要换新，所以这条隧道其实一直在重建。',
      },
    },
  },

  /* ───────────────────────── photographs ───────────────────────── */

  photos: {
    // locations
    'inn-room': 'Traditional Japanese ryokan or machiya guest room in Kyoto, tatami floor, low table, shoji paper screens, soft daylight, no people, landscape',
    'inn-window': 'Small tsuboniwa courtyard garden of a Kyoto machiya seen from inside, stone lantern, water basin, moss, camellia or small maple, landscape',
    'shirakawa': 'Gion Shirakawa canal in Kyoto in spring, cherry blossoms and willows over the stream, wooden teahouses with bamboo blinds, Tatsumi bridge area, daytime, landscape',
    'shirakawa-night': 'Gion Shirakawa canal in Kyoto at night with illuminated cherry blossoms (yozakura), reflections in the water, wooden houses, landscape',
    'hanamikoji': 'Hanamikoji street in Gion, Kyoto, daytime, stone paving, dark wooden machiya teahouses with lattice fronts and red lanterns, few people, landscape',
    'hanamikoji-night': 'Hanamikoji street in Gion, Kyoto at night, red paper lanterns lit, wet stone pavement, few people, landscape',
    'yasaka-pagoda': 'Yasaka Pagoda (Hokan-ji) seen up the sloping lane of Yasaka-dori in Higashiyama, Kyoto, wooden shopfronts on both sides, daytime, landscape',
    'yasaka-dusk': 'Yasaka Pagoda (Hokan-ji), Kyoto, at dusk or blue hour, silhouette of the five-storey pagoda above the lane with street lamps on, landscape',
    'teahouse': 'Japanese tea room interior in Kyoto opening onto a moss garden, tatami, open shoji, engawa veranda, no people, landscape',
    'kamogawa': 'Kamo River (Kamogawa) in Kyoto near Sanjo or Shijo bridge, riverside path, low weirs, cherry trees in bloom, Higashiyama hills behind, daytime, landscape',
    'kamogawa-dusk': 'Kamo River in Kyoto at dusk, people sitting along the bank near Sanjo bridge, restaurant lights on the west bank reflected in the water, landscape',
    'nishiki': 'Nishiki Market covered arcade in Kyoto, narrow lane with red yellow and green glass roof, food stalls on both sides, landscape',
    'shokudo': 'Interior of a small traditional Japanese shokudo or obanzai restaurant, wooden counter with stools and large bowls of side dishes, handwritten menu strips on the wall, landscape',
    'kyoto-station': 'Kyoto Station main concourse interior, vast glass and steel atrium roof by Hiroshi Hara, daytime, landscape',
    'kyoto-tower-night': 'Kyoto Tower illuminated at night seen from the Karasuma exit of Kyoto Station, bus terminal in foreground, landscape',
    'inari-torii': 'Senbon Torii at Fushimi Inari Taisha, Kyoto, tunnel of vermilion torii gates with light between them, no or few people, landscape',
    'inari-night': 'Fushimi Inari Taisha torii gate tunnel at night lit by hanging lanterns, Kyoto, empty path, landscape',
    'inari-yotsutsuji': 'View over southern Kyoto from the Yotsutsuji intersection on Mount Inari, Fushimi Inari, torii gates or trees in foreground, city below, landscape',
    'bamboo': 'Arashiyama bamboo grove path (Sagano), Kyoto, tall green bamboo on both sides with brushwood fence, sunlight filtering down, no or few people, landscape',
    'togetsukyo': 'Togetsukyo Bridge over the Katsura River in Arashiyama, Kyoto, in spring with cherry blossoms on the mountainside behind, daytime, landscape',
    'togetsukyo-dusk': 'Togetsukyo Bridge, Arashiyama, Kyoto at sunset or dusk, bridge lamps on, dark mountain behind, calm river, landscape',
    // dishes
    'dish-asagohan': 'Traditional Japanese breakfast tray at a ryokan: rice, miso soup, grilled salmon, tamagoyaki, pickles, small side dishes, overhead or three-quarter view, landscape',
    'dish-okayu': 'Japanese rice porridge (okayu / asagayu) in a bowl with umeboshi pickled plum and small side dishes, landscape',
    'dish-yudofu': 'Yudofu, Kyoto simmered tofu in a clay pot with kombu, dipping sauce and condiments beside it, landscape',
    'dish-dashimaki': 'Dashimaki tamago, Kyoto-style rolled omelette sliced on a plate with grated daikon, landscape',
    'dish-matcha': 'Bowl of whisked matcha green tea with a seasonal namagashi wagashi sweet on a small plate, on tatami or a wooden tray, landscape',
    'dish-sakuramochi': 'Kansai-style sakuramochi (Domyoji) pink rice cake wrapped in a salted cherry leaf, on a small plate, with green tea, landscape',
    'dish-warabimochi': 'Warabimochi dusted with kinako roasted soybean flour on a dish, with kuromitsu syrup, landscape',
    'dish-dango': 'Hanami dango, three-colour pink white green rice dumplings on skewers, on a plate, landscape',
    'dish-obanzai': 'Kyoto obanzai set meal: several small dishes of simmered vegetables, hijiki, tofu, with rice and miso soup on a tray, landscape',
    'dish-nishin-soba': 'Nishin soba, Kyoto buckwheat noodles in broth topped with a simmered herring fillet and green onion, landscape',
    'dish-kitsune-udon': 'Kitsune udon with sliced fried tofu (kizami kitsune) and green onion in pale broth, Kyoto style, landscape',
    'dish-oyakodon': 'Oyakodon, Japanese chicken and egg rice bowl with soft-set egg, in a lidded donburi bowl, landscape',
    'dish-takenoko-gohan': 'Takenoko gohan, Japanese bamboo shoot rice in a bowl topped with a kinome (sansho) leaf, landscape',
    // rides
    'ride-kix': 'Sky Gate Bridge (Kansai Airport access bridge) over Osaka Bay with a train or seen from a train, grey sea, landscape',
    'ride-haruka': 'JR West Haruka limited express train (281 or 271 series) running or at a platform, exterior view, landscape',
    'ride-toji': 'To-ji temple five-storey pagoda in Kyoto rising above rooftops, seen from a distance or from the railway side, landscape',
    'ride-kyoto-platform': 'JR Kyoto Station platform with a train standing and station signs reading Kyoto, landscape',
    'ride-randen-omiya': 'Randen (Keifuku Electric Railroad) purple tram at Shijo-Omiya terminus station, Kyoto, landscape',
    'ride-randen-street': 'Randen (Keifuku) tram running on the street section in Kyoto, near Uzumasa-Koryuji or Sanjoguchi, cars alongside, landscape',
    'ride-randen-arashiyama': 'Randen Arashiyama Station with the Kimono Forest poles of Kyo-yuzen fabric and a tram at the platform, Kyoto, landscape',
    'ride-keihan-gion': 'Shijo Bridge and Minamiza kabuki theatre in Kyoto with the entrance to Keihan Gion-Shijo station, daytime, landscape',
    'ride-keihan-train': 'Keihan Electric Railway local train in two-tone green livery on the Keihan Main Line in Kyoto, landscape',
    'ride-keihan-inari': 'Keihan Fushimi-Inari Station platform with vermilion painted pillars and fox motifs, Kyoto, landscape',
  },
};

export default city;
