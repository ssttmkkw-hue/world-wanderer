import type {
  CityDef, CultureCard, EventDef, LocationDef, NpcDef, RideDef, VenueDef,
} from '../../core/types';

/**
 * Reykjavik and the south coast of Iceland, early spring.
 * Long twilight, wind measured in metres per second, snow patches on the lava,
 * and small warm rooms and hot tubs that make the rest of it bearable.
 */

/* ───────────────────────── locations ───────────────────────── */

const locations: LocationDef[] = [
  {
    id: 'guesthouse',
    name: { en: 'Guðrún’s Guesthouse, Óðinsgata', zh: '古德伦的家庭旅馆 · 奥丁街' },
    kind: 'lodging',
    photo: 'guesthouse-room',
    desc: {
      en: 'A small room under the eaves: pine floor, a wool blanket folded at the foot of the bed, a radiator ticking. The window is open a hand’s width, as every window in this town seems to be.',
      zh: '屋檐下的小房间：松木地板，床尾叠着一条羊毛毯，暖气片轻轻作响。窗子开着一掌宽的缝，这座城里好像家家如此。',
    },
    descBy: {
      dawn: {
        en: 'Grey-blue light comes in long before the sun does. Somewhere below, a coffee machine is already working.',
        zh: '太阳还早，灰蓝色的光先进了屋。楼下不知哪里，咖啡机已经开工了。',
      },
      evening: {
        en: 'The twilight outside refuses to finish. You turn on the small lamp anyway, and the room becomes the warmest place in the country.',
        zh: '窗外的暮色迟迟不肯收场。你还是拧亮了小台灯，这间屋子立刻成了全国最暖和的地方。',
      },
      night: {
        en: 'Wind leans on the tin roof and the roof answers with small knocks. Under the duvet, it is none of your business.',
        zh: '风压在铁皮屋顶上，屋顶咯噔咯噔地回话。钻进羽绒被里，这些都与你无关了。',
      },
    },
    descWeather: {
      snow: {
        en: 'Snow is going past the window sideways. The radiator ticks on, unbothered.',
        zh: '雪是横着从窗前飞过去的。暖气片照旧嗒嗒地响，毫不在意。',
      },
      rain: {
        en: 'Rain rattles on the corrugated roof like gravel poured slowly from a bucket. The room smells of wool and coffee.',
        zh: '雨打在波纹铁皮屋顶上，像有人慢慢倒一桶碎石子。屋里是羊毛和咖啡的味道。',
      },
    },
    ambience: 'room',
    map: { x: 44, y: 41 },
    links: [
      { to: 'skolavordustigur', mode: 'walk', minutes: 4 },
      { to: 'bsi', mode: 'walk', minutes: 15 },
      { to: 'bsi', mode: 'taxi', minutes: 5, fare: 2400 },
      { to: 'grotta', mode: 'taxi', minutes: 12, fare: 3900 },
    ],
    hotspots: [
      {
        id: 'window', x: 16, y: 30,
        label: { en: 'Look out of the window', zh: '看看窗外' },
        photo: 'window-esja',
        text: {
          en: 'Tin roofs in red, green and a blue somebody chose on purpose, stepping down towards the bay. Beyond the water lies Esja, long and flat-topped, still streaked with snow. People here check the mountain before they check the forecast.',
          zh: '红的、绿的铁皮屋顶，还有一种明显是有人特意挑的蓝，一层层朝海湾低下去。水的那一边横着埃夏山，山顶平平的，还挂着一道道残雪。这里的人看天气预报之前，先看这座山。',
        },
      },
      {
        id: 'radiator', x: 42, y: 44,
        label: { en: 'The radiator', zh: '暖气片' },
        culture: 'hot-water',
        text: {
          en: 'Too hot to keep a hand on. The water inside came out of the ground that way, which is why nobody here turns the heating down. They open the window instead.',
          zh: '烫得手放不住。里面的水从地底下出来时就是这个温度，所以没人会把暖气关小，嫌热就开窗。',
        },
      },
      {
        id: 'blanket', x: 64, y: 50,
        label: { en: 'The wool blanket', zh: '羊毛毯' },
        text: {
          en: 'Grey and brown, the colours the sheep came in. It is slightly scratchy and smells faintly of lanolin, and it is heavier than it looks.',
          zh: '灰色和棕色，都是羊身上本来的颜色。有点扎手，带一点淡淡的羊毛脂味，拿起来比看上去沉。',
        },
      },
      {
        id: 'thermos', x: 14, y: 58,
        label: { en: 'Thermos on the landing', zh: '楼梯口的保温壶' },
        text: {
          en: 'A steel thermos, a stack of cups and a handwritten card: “Kaffi. Always.” You test the claim at an unreasonable hour and it holds.',
          zh: '一只不锈钢保温壶，一摞杯子，一张手写的卡片：“Kaffi（咖啡）。随时都有。”你挑了个很不合理的钟点去验证，果然有。',
        },
      },
    ],
  },
  {
    id: 'bsi',
    name: { en: 'BSÍ Bus Terminal', zh: 'BSÍ 长途汽车站' },
    kind: 'transit',
    photo: 'bsi-terminal',
    desc: {
      en: 'A low, plain building between the city pond and the domestic airport, with coaches idling in the wind. Every journey out of Reykjavik seems to begin with a paper cup of coffee here.',
      zh: '一栋低矮朴素的房子，夹在市中心的湖和国内机场之间，几辆大巴顶着风怠速等客。离开雷克雅未克的每一趟旅程，好像都是从这里的一纸杯咖啡开始的。',
    },
    descBy: {
      dawn: {
        en: 'The first tour coaches are loading in blue half-light. People in new waterproofs stand very still, saving their warmth.',
        zh: '蓝蒙蒙的晨光里，头一批观光大巴正在上客。穿着崭新冲锋衣的人们一动不动地站着，舍不得浪费一点热气。',
      },
      evening: {
        en: 'Coaches come back salt-streaked from the south coast and let out passengers who walk like people who have seen a lot of weather.',
        zh: '从南岸回来的大巴车身上一道道盐渍，下车的乘客走路的样子，像是一天里把各种天气都经历了一遍。',
      },
      night: {
        en: 'Only the airport bus is still running. The hall hums with vending machines and one floor polisher.',
        zh: '只剩机场大巴还在跑。大厅里嗡嗡响的是自动售货机，还有一台擦地机。',
      },
    },
    descWeather: {
      rain: {
        en: 'Rain crosses the forecourt at an angle. Nobody uses an umbrella; you understand why when a gust turns a tourist’s inside out.',
        zh: '雨斜着扫过站前的空地。没有人打伞，一阵风把某位游客的伞吹翻之后，你就明白为什么了。',
      },
      snow: {
        en: 'Wet snow sticks to the windward side of everything: coaches, signposts, one patient man with a suitcase.',
        zh: '湿雪糊在一切东西迎风的那一面：大巴、路牌，还有一位拖着箱子、很有耐心的先生。',
      },
    },
    ambience: 'station',
    map: { x: 33, y: 44 },
    links: [
      { to: 'guesthouse', mode: 'walk', minutes: 15 },
      { to: 'guesthouse', mode: 'taxi', minutes: 5, fare: 2400 },
      { to: 'skolavordustigur', mode: 'walk', minutes: 16 },
      { to: 'seljalandsfoss', mode: 'bus', minutes: 115, fare: 6500, ride: 'south-coast' },
      { to: 'reynisfjara', mode: 'bus', minutes: 155, fare: 8500, ride: 'south-coast' },
      { to: 'geysir', mode: 'bus', minutes: 105, fare: 5900, ride: 'golden-road' },
    ],
    hotspots: [
      {
        id: 'board', x: 52, y: 33,
        label: { en: 'Departure board', zh: '发车信息牌' },
        text: {
          en: 'Keflavík Airport, Golden Circle, South Coast. Underneath, a strip of paper is taped on by hand: “All departures subject to weather.” It looks as if it has been there for years.',
          zh: '凯夫拉维克机场、黄金圈、南岸。底下用胶带贴着一张手写的纸条：“所有班次视天气而定。”看样子已经贴了好些年。',
        },
      },
      {
        id: 'flag', x: 79, y: 26,
        label: { en: 'The flag outside', zh: '门外的旗子' },
        culture: 'wind-roads',
        text: {
          en: 'The flag stands straight out from its pole and cracks like a whip. The drivers glance at it the way other people glance at a clock.',
          zh: '旗子被吹得笔直，啪啪地抽响。司机们瞄它一眼，就像别人瞄一眼钟。',
        },
      },
      {
        id: 'backpacks', x: 68, y: 58,
        label: { en: 'A row of wet backpacks', zh: '一排湿漉漉的背包' },
        text: {
          en: 'Six rucksacks drying against the radiator, each with a pair of boots tied on. Their owners are asleep across three chairs apiece, fully dressed.',
          zh: '六只登山包靠在暖气片上烘着，每只都拴着一双靴子。它们的主人和衣躺着，一人占三把椅子，睡得正沉。',
        },
      },
    ],
  },
  {
    id: 'skolavordustigur',
    name: { en: 'Skólavörðustígur & Hallgrímskirkja', zh: '教堂街与哈尔格林姆教堂' },
    kind: 'street',
    photo: 'skolavordustigur',
    photoBy: { evening: 'hallgrimskirkja-night', night: 'hallgrimskirkja-night' },
    desc: {
      en: 'The street climbs gently between wool shops and tin-clad houses, and at the top the church stands like a grey rocket on its hill. The air smells of cinnamon from the bakery on the corner and, faintly, of the sea.',
      zh: '街道缓缓上坡，两边是毛线店和包着铁皮的小楼，坡顶的教堂像一枚灰色的火箭立在山丘上。空气里有街角面包房的肉桂味，还有一丝海的气息。',
    },
    descBy: {
      dawn: {
        en: 'The street is empty except for a delivery van and a cat who clearly owns the block. The church tower catches the first pink.',
        zh: '街上空荡荡的，只有一辆送货车，和一只显然是这条街主人的猫。教堂的塔尖最先染上一点粉色。',
      },
      sunset: {
        en: 'Low sun runs straight up the street and turns the concrete tower the colour of apricot. It will stay this way for an hour; evenings here take their time.',
        zh: '斜阳顺着街道一路照上去，把混凝土的塔楼染成杏子色。这光景能维持一个钟头，这里的傍晚从不着急。',
      },
      evening: {
        en: 'The church is lit from below and the sky behind it is a deep, slow blue. Bar doors open and close on short bursts of noise.',
        zh: '教堂从底下打上了灯，背后的天是一种很深、很慢的蓝。酒吧的门一开一关，漏出一小阵一小阵的喧闹。',
      },
      night: {
        en: 'The floodlit tower is visible from every corner, so getting lost takes real effort. Your footsteps are the loudest thing on the hill.',
        zh: '打着灯的塔楼在哪个街角都望得见，想迷路还真得费点劲。整座山丘上，最响的就是你自己的脚步声。',
      },
    },
    descWeather: {
      rain: {
        en: 'Rain comes up the street from the harbour rather than down from the sky. Shop doors have a second door behind them, and now you see the point.',
        zh: '雨不是从天上落下来的，是从港口那头顺着街吹上来的。每家店的门后面还有一道门，现在你知道是干什么用的了。',
      },
      snow: {
        en: 'Snow settles on the statue’s shoulders and on the church steps, and for a few minutes the whole street goes quiet, as if listening.',
        zh: '雪落在雕像的肩上、教堂的台阶上，有那么几分钟，整条街都静了下来，像在听什么。',
      },
      fog: {
        en: 'The tower disappears halfway up. The church seems to go on rising into the cloud for as long as you care to imagine.',
        zh: '塔楼到半截就不见了。教堂仿佛一直往云里长上去，你愿意想象多高就有多高。',
      },
    },
    ambience: 'street-quiet',
    ambienceBy: { night: 'night-quiet', evening: 'night-city' },
    map: { x: 40, y: 30 },
    links: [
      { to: 'guesthouse', mode: 'walk', minutes: 4 },
      { to: 'bsi', mode: 'walk', minutes: 16 },
      { to: 'harbour', mode: 'walk', minutes: 14 },
      { to: 'pool', mode: 'walk', minutes: 24 },
    ],
    hotspots: [
      {
        id: 'church', x: 52, y: 24,
        label: { en: 'Hallgrímskirkja', zh: '哈尔格林姆教堂' },
        text: {
          en: 'Seventy-four metres of pale concrete, stepped like the basalt columns you will meet on the south coast. It took forty-one years to build, from 1945 to 1986. Inside it is almost bare: white vaults, clear glass, and an organ with more than five thousand pipes.',
          zh: '七十四米高的浅色混凝土，一级一级排上去，像你之后会在南岸见到的玄武岩柱。从1945年盖到1986年，花了四十一年。里面几乎什么都没有：白色的拱顶，透明的玻璃，还有一架五千多根音管的管风琴。',
        },
      },
      {
        id: 'leifur', x: 20, y: 44,
        label: { en: 'The statue', zh: '雕像' },
        text: {
          en: 'Leifur Eiríksson, facing west with an axe and a look of mild impatience. The United States gave the statue in 1930, for the thousandth birthday of the Icelandic parliament. He was standing here before the first concrete of the church was poured.',
          zh: '莱夫·埃里克松，手握战斧面朝西方，神情略有些不耐烦。这尊像是1930年美国送的，贺冰岛议会一千岁生日。教堂还没动工的时候，他就已经站在这里了。',
        },
      },
      {
        id: 'tin-houses', x: 86, y: 50,
        label: { en: 'Tin-clad houses', zh: '铁皮房子' },
        text: {
          en: 'Timber houses wrapped in corrugated iron and painted mustard, oxblood, bottle green. There were never enough trees for cladding, and the iron, shipped from Britain since the nineteenth century, turned out to be the one thing the wind could not get through.',
          zh: '木头房子外面包着波纹铁皮，漆成芥末黄、牛血红、酒瓶绿。冰岛向来缺木材，而十九世纪起从英国运来的铁皮，恰好是风唯一钻不透的东西。',
        },
      },
      {
        id: 'wool-shop', x: 30, y: 58,
        label: { en: 'Window of the knitting co-op', zh: '手织合作社的橱窗' },
        culture: 'lopapeysa',
        text: {
          en: 'Sweaters stacked to the ceiling, each with a small paper tag carrying the name of the woman who knitted it. The prices make you blink, until you work out the hours.',
          zh: '毛衣一直码到天花板，每件都挂着一张小纸签，写着织它的那位女士的名字。价钱让人一愣，但算算工时也就不说话了。',
        },
      },
    ],
  },
  {
    id: 'harbour',
    name: { en: 'The Old Harbour', zh: '老港口' },
    kind: 'street',
    photo: 'old-harbour',
    desc: {
      en: 'Trawlers, whale-watching boats and a few small fishing boats share the basin, their rigging ticking in the wind. Across the water, Esja changes colour every time you look up.',
      zh: '拖网渔船、观鲸船和几条小渔船挤在同一个港池里，缆绳被风吹得嗒嗒直响。隔着水，埃夏山每抬头看一次，颜色都不一样。',
    },
    descBy: {
      dawn: {
        en: 'A forklift beeps somewhere among the sheds and gulls stand on the quay, all facing the same way into the wind. The water is the colour of slate.',
        zh: '棚屋之间有辆叉车在滴滴地响，码头上的海鸥全都朝着同一个方向，顶风站着。水是石板的颜色。',
      },
      sunset: {
        en: 'The sun goes down slowly behind the breakwater and the snow on Esja turns pink, then lilac. Even the men coiling rope stop for a moment.',
        zh: '太阳在防波堤后面慢慢沉下去，埃夏山上的雪先变成粉色，又变成淡紫。连盘缆绳的人也停了一会儿手。',
      },
      evening: {
        en: 'The sheds along the quay have lit their windows, and each one smells of something frying in butter. Harpa’s glass flickers at the far end of the harbour.',
        zh: '码头边的棚屋亮起了窗，每一扇窗里都飘出黄油煎东西的香味。港口另一头，哈帕音乐厅的玻璃一闪一闪。',
      },
      night: {
        en: 'Boats nudge their fenders in the dark. A single deck light swings, and beyond the harbour mouth there is nothing at all until Greenland.',
        zh: '黑暗里，船轻轻蹭着防撞垫。一盏甲板灯晃来晃去，出了港口，直到格陵兰，什么都没有。',
      },
    },
    descWeather: {
      rain: {
        en: 'Rain and sea spray arrive together and are hard to tell apart. Everyone on the quay walks at a slight angle.',
        zh: '雨和海水的飞沫一起扑过来，很难分清谁是谁。码头上人人都斜着身子走路。',
      },
      fog: {
        en: 'Esja is gone, and so is the far side of the harbour. A foghorn sounds once, politely.',
        zh: '埃夏山不见了，港口的对岸也不见了。雾笛客客气气地响了一声。',
      },
      snow: {
        en: 'Snow lands on the black water and vanishes without a mark. On the decks it stays, outlining every rope.',
        zh: '雪落在黑色的水面上，转眼不留痕迹。落在甲板上的却留了下来，把每一根缆绳都勾了一道白边。',
      },
    },
    ambience: 'sea',
    map: { x: 30, y: 20 },
    links: [
      { to: 'skolavordustigur', mode: 'walk', minutes: 14 },
      { to: 'pool', mode: 'walk', minutes: 18 },
      { to: 'grotta', mode: 'bike', minutes: 20 },
    ],
    hotspots: [
      {
        id: 'boats', x: 34, y: 62,
        label: { en: 'Two kinds of boat', zh: '两种船' },
        text: {
          en: 'On one pier, white boats sell three-hour trips to look at whales. On the next, the black-hulled whaling ships are tied up. Nobody in the harbour seems to find the arrangement as strange as you do.',
          zh: '这边的码头上，白色的船卖三小时的观鲸行程；隔壁码头，系着黑色船身的捕鲸船。港口里好像只有你一个人觉得这场面有点奇怪。',
        },
      },
      {
        id: 'harpa', x: 86, y: 56,
        label: { en: 'Harpa', zh: '哈帕音乐厅' },
        text: {
          en: 'The concert hall opened in 2011, in the hangover of the financial crash. Its glass honeycomb, designed with the artist Ólafur Elíasson, picks up whatever the sky is doing and repeats it in a hundred panes.',
          zh: '音乐厅2011年启用，正是金融危机余波未平的时候。蜂巢状的玻璃外墙出自艺术家奥拉维尔·埃利亚松的设计，天空在做什么，它就用一百块玻璃重复一遍。',
        },
      },
      {
        id: 'sun-voyager', x: 18, y: 56,
        label: { en: 'Walk east to the Sun Voyager', zh: '往东走去看“太阳航海者”' },
        photo: 'sun-voyager',
        text: {
          en: 'Ten minutes along the seafront, a steel skeleton of a boat points at the horizon. Sólfar, made by Jón Gunnar Árnason in 1990. People call it a Viking ship; he called it a dream boat, an ode to the sun, which is easier to understand after a winter here.',
          zh: '沿着海边走十分钟，一副不锈钢的船骨架指向海平线。这是“太阳航海者”（Sólfar），雕塑家永·贡纳尔·奥尔纳松1990年的作品。大家都叫它维京船，他自己说这是一条梦之船，是献给太阳的颂歌。在这里过完一个冬天，就比较好懂了。',
        },
      },
      {
        id: 'pylsa', x: 62, y: 58,
        label: { en: 'The hot-dog stand', zh: '热狗亭' },
        text: {
          en: 'A red-and-white kiosk two streets back from the water, with a queue in all weathers since 1937. The order is “eina með öllu”, one with everything: raw onion, crisp fried onion, ketchup, sweet brown mustard and remoulade. The sausage is mostly lamb.',
          zh: '离水边两条街，有一间红白相间的小亭子，从1937年起，不管什么天气都有人排队。点单只要一句“eina með öllu”，一个全加：生洋葱、炸脆洋葱、番茄酱、甜口的棕色芥末和蛋黄酱。香肠主要是羊肉做的。',
        },
      },
    ],
  },
  {
    id: 'pool',
    name: { en: 'Vesturbæjarlaug Pool', zh: '西城区露天泳池' },
    kind: 'landmark',
    photo: 'geothermal-pool',
    desc: {
      en: 'A neighbourhood pool from 1961, open to the sky. Steam stands over the hot tubs, and in it sit a dozen heads, talking; the cold air on your face and the heat up to your chin is an arrangement you could get used to.',
      zh: '一座1961年建的街坊泳池，露天的。热水池上立着一团白汽，汽里浮着十来个脑袋，正聊得起劲。脸上是冷风，下巴以下是热水，这种搭配很容易让人上瘾。',
    },
    descBy: {
      dawn: {
        en: 'It is half past six and the regulars are already in their places, as fixed as furniture. Someone swims slow lengths under the floodlights, trailing steam.',
        zh: '清晨六点半，常客们已经各就各位，像家具一样固定。灯光下有人慢慢地游着来回，身后拖着一缕白汽。',
      },
      sunset: {
        en: 'Children come out of school and into the water in one movement. The steam turns gold for a while, then pink.',
        zh: '孩子们放了学，一口气就进了水。水汽先是变成金色，过一会儿又成了粉色。',
      },
      evening: {
        en: 'After work the tubs fill up shoulder to shoulder, and the talk rises with the steam into a sky that is still not quite dark.',
        zh: '下班之后，热水池里肩挨着肩坐满了人，说话声随着水汽一起升上去，天还没全黑。',
      },
    },
    descWeather: {
      snow: {
        en: 'Snow falls onto the hot tub and stops existing a hand’s width above the water. Your hair is freezing into points and you have rarely been so comfortable.',
        zh: '雪落向热水池，在离水面一掌高的地方就没了。你的头发冻成了一撮一撮的，人却很少这么舒服过。',
      },
      rain: {
        en: 'It is raining, which changes nothing: you were going to get wet anyway. The regulars do not even look up.',
        zh: '下雨了，但没有任何影响，反正本来就是要湿的。常客们连头都没抬。',
      },
    },
    ambience: 'geothermal',
    fx: ['steam'],
    open: {
      from: 6.5, to: 22,
      closedNote: {
        en: 'The pool is closed. It opens at 6:30, and the regulars will be at the door at 6:25.',
        zh: '泳池关门了。早上六点半开，常客们六点二十五就会等在门口。',
      },
    },
    map: { x: 20, y: 30 },
    links: [
      { to: 'harbour', mode: 'walk', minutes: 18 },
      { to: 'skolavordustigur', mode: 'walk', minutes: 24 },
      { to: 'grotta', mode: 'bus', minutes: 14, fare: 670 },
      { to: 'grotta', mode: 'walk', minutes: 38 },
    ],
    hotspots: [
      {
        id: 'poster', x: 22, y: 44,
        label: { en: 'The poster in the changing room', zh: '更衣室里的告示' },
        culture: 'pool-rules',
        text: {
          en: 'A cheerful diagram of a human figure with the important zones marked in red: head, armpits, groin, feet. “Wash here, with soap, without swimsuit.” It is translated into six languages so that nobody can claim confusion.',
          zh: '一张画风欢快的人体示意图，红色标出几处：头、腋下、胯部、脚。“请用肥皂清洗这些部位，不穿泳衣。”一共译成六种语言，谁也别想装没看懂。',
        },
      },
      {
        id: 'tubs', x: 62, y: 50,
        label: { en: 'The hot tubs', zh: '热水池' },
        text: {
          en: 'Each tub has its temperature painted on the rim: 38, 40, 42, 44. You try the 44 and get out again with dignity, more or less. An old man watches and nods, as if you had passed some first stage.',
          zh: '每个池子的池沿上都漆着水温：38、40、42、44。你试了试44度的，又尽量体面地爬了出来。一位老先生看着，点点头，好像你通过了某种初试。',
        },
      },
      {
        id: 'cold-tub', x: 84, y: 58,
        label: { en: 'The cold tub', zh: '冷水池' },
        text: {
          en: 'A small round tub at about six degrees. A woman of seventy or so lowers herself in to the neck, counts under her breath to sixty, and climbs out looking ten years younger. You decide to think about it.',
          zh: '一个圆圆的小池子，水温六度上下。一位七十来岁的女士把自己一直浸到脖子，小声数到六十，再爬出来时像年轻了十岁。你决定再考虑考虑。',
        },
      },
    ],
  },
  {
    id: 'grotta',
    name: { en: 'Grótta Lighthouse', zh: '格罗塔灯塔' },
    kind: 'view',
    photo: 'grotta',
    photoBy: { night: 'grotta-aurora' },
    desc: {
      en: 'The city gives out at the tip of the Seltjarnarnes peninsula: a white lighthouse on a tidal island, black rocks, and open sea on three sides. The wind has had the whole Atlantic to practise on.',
      zh: '城市到塞尔蒂亚纳半岛的尖上就算到头了：一座白色的灯塔立在潮汐小岛上，周围是黑色的礁石，三面都是开阔的海。这里的风，在整片大西洋上练过了才来的。',
    },
    descBy: {
      sunset: {
        en: 'The sun slides down sideways, taking most of an hour over it. Far across the bay, on a clear day, the white cone of Snæfellsjökull floats above the water with nothing underneath.',
        zh: '太阳是斜着滑下去的，前前后后要将近一个钟头。天晴的时候，海湾尽头能看见斯奈山冰川白色的锥顶浮在水面上，底下像是什么也没有。',
      },
      evening: {
        en: 'The last light goes green, then blue, and the lighthouse begins its count. A few cars are parked facing north with their lights off. Everyone here is waiting for the same thing.',
        zh: '最后一点光先发绿，再发蓝，灯塔开始一下一下地数数。几辆车熄了灯，车头朝北停着。来这儿的人等的都是同一样东西。',
      },
      night: {
        en: 'It is properly dark at last. Away from the streetlamps the sky is crowded, and in the north something pale is moving that is not cloud.',
        zh: '天终于黑透了。离开路灯，夜空密密麻麻；北边有一片淡淡的东西在动，那不是云。',
      },
    },
    descWeather: {
      cloudy: {
        en: 'Cloud lies low over the bay, a lid. The lighthouse sweeps its beam across the underside and finds nothing to report.',
        zh: '云低低地压在海湾上，像个盖子。灯塔的光在云底下扫来扫去，没什么可报告的。',
      },
      rain: {
        en: 'The rain here is horizontal and salty. You last four minutes in the open and are rather proud of them.',
        zh: '这里的雨是横着下的，还带咸味。你在空地上撑了四分钟，自己还挺得意。',
      },
      snow: {
        en: 'A snow shower crosses the point like a curtain being drawn, and for a while the lighthouse is only a blur that flashes.',
        zh: '一阵雪像拉窗帘似的扫过海岬，有一会儿，灯塔只剩一团会闪的模糊影子。',
      },
      fog: {
        en: 'Fog has taken the island and left only the beam, turning slowly in the white.',
        zh: '雾把小岛收走了，只留下那道光，在一片白里慢慢地转。',
      },
    },
    ambience: 'sea',
    ambienceBy: { night: 'wind-open' },
    fx: ['aurora'],
    map: { x: 8, y: 22 },
    links: [
      { to: 'pool', mode: 'bus', minutes: 14, fare: 670 },
      { to: 'pool', mode: 'walk', minutes: 38 },
      { to: 'harbour', mode: 'bike', minutes: 20 },
      { to: 'guesthouse', mode: 'taxi', minutes: 12, fare: 3900 },
    ],
    hotspots: [
      {
        id: 'causeway', x: 60, y: 48,
        label: { en: 'The causeway', zh: '通往小岛的堤道' },
        text: {
          en: 'A strip of stones leads out to the lighthouse and goes under at high tide. A sign gives today’s safe hours and adds, without drama, that people get stranded every year. From May the island is closed altogether: it belongs to the nesting birds.',
          zh: '一道石堤通到灯塔，涨潮时就没进水里。牌子上写着今天可以通行的钟点，还平平淡淡地补了一句：每年都有人被困在岛上。到了五月，小岛就彻底封闭，让给孵蛋的鸟。',
        },
      },
      {
        id: 'footbath', x: 18, y: 62,
        label: { en: 'A hole in a rock', zh: '石头上的一个坑' },
        culture: 'hot-water',
        text: {
          en: 'A round basin cut into a boulder on the shore and filled with hot water from below: a foot bath, made by the artist Ólöf Nordal. Two strangers sit with their trousers rolled and their boots beside them, staring at the sea. There is room for a third.',
          zh: '岸边一块大石头上凿了个圆坑，灌的是地底下来的热水。这是艺术家奥洛芙·诺达尔做的泡脚池。两个互不相识的人卷着裤腿坐在那儿，靴子摆在一旁，望着海发呆。还坐得下第三个。',
        },
      },
      {
        id: 'north-sky', x: 62, y: 26,
        label: { en: 'The northern sky', zh: '北边的天空' },
        culture: 'aurora',
        if: { slots: ['evening', 'night'] },
        text: {
          en: 'You give your eyes ten minutes without a screen. What looked like a thin grey cloud above the lighthouse has an edge now, and the edge is slowly folding. The camera says green; your eyes say something quieter and stranger.',
          zh: '你让眼睛离开屏幕十分钟。灯塔上方那片原以为是薄云的灰色，现在有了一道边，那道边正慢慢地折起来。相机说它是绿的，眼睛看到的却更淡，也更奇怪。',
        },
      },
    ],
  },
  {
    id: 'seljalandsfoss',
    name: { en: 'Seljalandsfoss', zh: '塞里雅兰瀑布' },
    kind: 'nature',
    photo: 'seljalandsfoss',
    desc: {
      en: 'The water drops sixty metres off what used to be the coastline and lands with a sound you feel in your chest. Spray drifts across the car park; everyone’s hood is already up.',
      zh: '水从六十米高处落下，这道崖壁从前是海岸线，落地的声音闷在你胸口里。水雾飘过整个停车场，人人早就把帽子扣上了。',
    },
    descBy: {
      dawn: {
        en: 'No coaches yet. The fall is a pale column in blue shadow, and the only tracks on the frosted path are a fox’s.',
        zh: '大巴还没来。瀑布是蓝色阴影里一根发白的柱子，结了霜的小路上只有一串狐狸的脚印。',
      },
      sunset: {
        en: 'The cliff faces west, so the evening sun shines straight through the falling water and turns it to copper. If you are behind it, the whole plain is seen through a moving curtain of light.',
        zh: '崖壁朝西，傍晚的太阳正好穿过落水，把它照成铜色。要是站在瀑布后面，整片平原都隔在一道流动的光帘外头。',
      },
      evening: {
        en: 'The coaches have gone and the floodlights have come on. The waterfall carries on exactly as before, for nobody.',
        zh: '大巴都开走了，照明灯亮了起来。瀑布照旧往下落，不为任何人。',
      },
    },
    descWeather: {
      rain: {
        en: 'Rain from above, spray from the side. Past a certain point the difference stops mattering, and that point was about a minute ago.',
        zh: '上面是雨，侧面是水雾。湿到一定程度，两者就没有区别了，而那个程度大约是一分钟前。',
      },
      snow: {
        en: 'The spray has frozen onto the grass in thick white combs, all pointing downwind. The path behind the fall is roped off: sheet ice.',
        zh: '水雾在草上冻成了厚厚的白色梳齿，全都指着下风的方向。通往瀑布后面的小路拉上了绳子，路面是一整块冰。',
      },
      fog: {
        en: 'The top of the cliff is lost, and the water seems to fall straight out of the cloud.',
        zh: '崖顶隐在雾里，水像是直接从云里掉下来的。',
      },
    },
    ambience: 'waterfall',
    fx: ['spray'],
    map: { x: 70, y: 68 },
    links: [
      { to: 'bsi', mode: 'bus', minutes: 115, fare: 6500, ride: 'south-coast' },
      { to: 'reynisfjara', mode: 'bus', minutes: 60, fare: 2500, ride: 'coast-to-vik' },
      { to: 'seljavallalaug', mode: 'bus', minutes: 45, fare: 1500 },
    ],
    hotspots: [
      {
        id: 'behind', x: 36, y: 56,
        label: { en: 'The path behind the water', zh: '瀑布后面的小路' },
        photo: 'seljalandsfoss-behind',
        text: {
          en: 'A muddy path leads into the hollow behind the fall. In there the noise is enormous and the world outside is reduced to a bright, shaking sheet. You come out soaked from the knees down and grinning like everyone else.',
          zh: '一条泥泞的小路通进瀑布背后的凹洞。里面轰鸣声大得惊人，外面的世界只剩一幅发亮的、抖动的水幕。出来的时候膝盖以下全湿了，你和所有人一样咧着嘴笑。',
        },
      },
      {
        id: 'gljufrabui', x: 14, y: 42,
        label: { en: 'A cleft in the cliff, further along', zh: '再往前，崖壁上的一道缝' },
        photo: 'gljufrabui',
        text: {
          en: 'Ten minutes north along the cliff, a stream comes out of a narrow slot in the rock. Step from stone to stone up the stream and you are inside a roofless chamber with a second waterfall, Gljúfrabúi, the one who lives in the gorge. Most of the coaches never come this far.',
          zh: '沿着崖壁往北走十分钟，一条小溪从岩石的窄缝里流出来。踩着石头逆流进去，里面是一间没有屋顶的石室，藏着另一道瀑布，名叫 Gljúfrabúi，“住在峡谷里的那位”。大多数大巴都不会走到这儿。',
        },
      },
      {
        id: 'horses', x: 80, y: 46,
        label: { en: 'Horses by the fence', zh: '围栏边的马' },
        text: {
          en: 'Five Icelandic horses stand with their tails to the wind, still in shaggy winter coats. One comes over, breathes warmly on your hand and establishes that you have brought nothing. Do not call them ponies where a farmer can hear.',
          zh: '五匹冰岛马屁股朝着风站着，身上还是乱蓬蓬的冬毛。有一匹走过来，往你手上呵了口热气，确认你什么吃的也没带。别在农场主听得见的地方管它们叫“小矮马”。',
        },
      },
      {
        id: 'glacier', x: 78, y: 22,
        label: { en: 'The ice above the cliff', zh: '崖顶之上的冰' },
        text: {
          en: 'The water comes from Eyjafjallajökull, the ice cap whose volcano grounded half of Europe’s flights in 2010. From down here it is only a white line above the cliff edge, giving nothing away.',
          zh: '水来自埃亚菲亚德拉冰盖。2010年，冰盖底下的火山让半个欧洲的航班停飞。从底下望上去，它不过是崖顶上的一道白线，不动声色。',
        },
      },
    ],
  },
  {
    id: 'reynisfjara',
    name: { en: 'Reynisfjara Black Sand Beach', zh: '雷尼斯黑沙滩' },
    kind: 'nature',
    photo: 'reynisfjara',
    desc: {
      en: 'Black sand, grey sea, white surf, and a wall of basalt columns like organ pipes. The waves break with a weight that makes you take a step back without deciding to.',
      zh: '黑的沙，灰的海，白的浪，还有一面管风琴似的玄武岩柱墙。浪头砸下来的分量，让你还没来得及想，就先退了一步。',
    },
    descBy: {
      dawn: {
        en: 'The beach is empty and the stacks offshore are black against a sky the colour of pewter. Fulmars are already working the cliff.',
        zh: '沙滩上没有人，海里的几根石柱衬着锡灰色的天，黑得很分明。暴风鹱已经在崖壁上忙开了。',
      },
      sunset: {
        en: 'For a few minutes the wet sand holds the whole orange sky, and people stop photographing and just stand. Then a wave runs much further up than the others, and everyone remembers where they are.',
        zh: '有那么几分钟，湿沙把整片橙色的天都盛住了，人们放下相机，只是站着。然后有一道浪冲得比别的远得多，大家才又想起自己站在什么地方。',
      },
      evening: {
        en: 'The light is going and the surf is the only pale thing left. It sounds closer in the dusk than it did by day.',
        zh: '天色暗下来，只有浪花还是白的。黄昏里，浪声听起来比白天近。',
      },
      night: {
        en: 'In the dark the beach is all sound. You keep to the top of the sand, by the car park lights, and let the sea have the rest.',
        zh: '夜里，这片沙滩只剩下声音。你守在沙滩最高处、停车场灯光能照到的地方，其余的都留给海。',
      },
    },
    descWeather: {
      rain: {
        en: 'Rain drives in off the sea and the columns shine like wet coal. Nobody stays long; the beach gets a rare half hour to itself.',
        zh: '雨从海上横扫过来，石柱亮得像湿煤块。没有人久留，沙滩难得自己清静半个钟头。',
      },
      fog: {
        en: 'The sea stacks come and go in the fog. It is easy to see why people decided they were trolls.',
        zh: '海里的石柱在雾中时隐时现。难怪从前的人认定它们是巨怪。',
      },
      snow: {
        en: 'Snow on black sand: the whole beach has become a photograph of itself, with the colours taken out.',
        zh: '雪落在黑沙上，整片海滩成了一张自己的黑白照片。',
      },
    },
    ambience: 'sea',
    ambienceBy: { night: 'wind-open' },
    fx: ['spray'],
    map: { x: 92, y: 86 },
    links: [
      { to: 'seljalandsfoss', mode: 'bus', minutes: 60, fare: 2500, ride: 'coast-to-vik' },
      { to: 'seljavallalaug', mode: 'bus', minutes: 55, fare: 1500 },
      { to: 'bsi', mode: 'bus', minutes: 155, fare: 8500, ride: 'south-coast' },
    ],
    hotspots: [
      {
        id: 'warning', x: 84, y: 40,
        label: { en: 'The warning light', zh: '警示灯' },
        culture: 'sneaker-waves',
        text: {
          en: 'At the head of the path stands a mast with a light: yellow today. Below it a board explains, with a map of coloured zones, how far up the beach the sea is allowed to surprise you. Most people photograph the sign and then walk past it.',
          zh: '小路尽头立着一根杆子，上面一盏灯，今天是黄色。底下的牌子用分色的区域图说明，海水可能突然冲到沙滩的哪个位置。多数人给牌子拍了张照，然后就走过去了。',
        },
      },
      {
        id: 'columns', x: 12, y: 46,
        label: { en: 'Basalt columns', zh: '玄武岩柱' },
        photo: 'reynisfjara-columns',
        text: {
          en: 'Six-sided columns packed as tightly as pencils in a box. Lava that cools slowly and evenly cracks this way, like drying mud with more discipline. The stone is cold and faintly greasy under your hand.',
          zh: '六边形的石柱挤得像一盒铅笔。熔岩冷却得又慢又均匀，就会这样裂开，像干裂的泥地，只是规矩得多。石头摸上去冰凉，还有一点滑腻。',
        },
      },
      {
        id: 'stacks', x: 44, y: 36,
        label: { en: 'Reynisdrangar', zh: '海中的石柱' },
        text: {
          en: 'Three black spires stand in the surf. The story goes that two trolls were dragging a three-masted ship ashore when the sun came up and turned all of them to stone. From the right angle you can still see the masts.',
          zh: '三根黑色的尖石立在浪里。传说两个巨怪正把一艘三桅船往岸上拖，太阳出来了，连船带怪全变成了石头。换个角度看，桅杆还认得出来。',
        },
      },
      {
        id: 'sand', x: 52, y: 62,
        label: { en: 'The sand', zh: '沙子' },
        text: {
          en: 'Not really sand: tiny rounded pebbles of basalt, lava ground down by the sea. It does not stick to your hands, and it hisses when a wave pulls back through it.',
          zh: '其实不算沙，是磨圆了的玄武岩小石粒，熔岩被海水一点点磨成的。它不沾手，浪退下去的时候，会从石粒间嘶嘶地漏走。',
        },
      },
    ],
  },
  {
    id: 'geysir',
    name: { en: 'Geysir Hot Springs, Haukadalur', zh: '盖歇尔地热区 · 豪卡达鲁尔' },
    kind: 'nature',
    photo: 'strokkur',
    desc: {
      en: 'A hillside that steams from a dozen holes and smells of struck matches. People stand in a ring around one pool with their phones raised, waiting, and the pool takes its time.',
      zh: '一面山坡上十几个洞都在冒汽，空气里是划火柴的味道。人们围着其中一个水池站成一圈，举着手机等，而水池一点也不急。',
    },
    descBy: {
      dawn: {
        en: 'In the cold, each vent has its own tall white plume and the low sun lights them one by one. You have the eruptions nearly to yourself.',
        zh: '天冷，每个喷口上都竖着一根高高的白色汽柱，低低的太阳把它们一根一根照亮。间歇泉的喷发几乎只属于你一个人。',
      },
      sunset: {
        en: 'Steam drifts across the low sun and the whole slope turns amber. When Strokkur goes up, the column of water is lit from behind like glass.',
        zh: '水汽飘过斜阳，整面山坡成了琥珀色。斯特罗库尔喷起来的时候，水柱逆着光，像玻璃做的。',
      },
      evening: {
        en: 'The crowds have left. In the blue dusk you hear it before you see it: a gulp, a rush, and then water pattering down on the gravel.',
        zh: '人群散了。蓝色的暮光里，先听见声音才看见它：咕咚一声，哗的一下，然后是水噼噼啪啪落回砂石地上。',
      },
    },
    descWeather: {
      snow: {
        en: 'Snow lies everywhere except in a ring around each spring, where the ground is bare, warm and the colour of rust.',
        zh: '到处都积着雪，只有每个泉眼周围空出一圈，露着铁锈色的、温热的地面。',
      },
      rain: {
        en: 'Rain and steam mix until the hillside is one moving cloud. The eruption arrives out of it like a bad-tempered ghost.',
        zh: '雨和水汽搅在一起，整面山坡成了一团流动的云。泉水从里面喷出来，像个脾气不好的幽灵。',
      },
      fog: {
        en: 'It is hard to say where the fog ends and the steam begins. You find the pools by the sound of them simmering.',
        zh: '很难说雾到哪里为止、水汽从哪里开始。你是循着咕嘟咕嘟的声音找到水池的。',
      },
    },
    ambience: 'geothermal',
    fx: ['steam'],
    map: { x: 72, y: 22 },
    links: [
      { to: 'bsi', mode: 'bus', minutes: 105, fare: 5900, ride: 'golden-road' },
    ],
    hotspots: [
      {
        id: 'strokkur', x: 60, y: 40,
        label: { en: 'Strokkur', zh: '斯特罗库尔间歇泉' },
        text: {
          en: 'Every five to ten minutes the surface sinks, swells into a clear blue dome for one held breath, and bursts fifteen or twenty metres into the air. The crowd says “oh” in several languages at once. Then everyone resets and waits for the next.',
          zh: '每隔五到十分钟，水面先陷下去，再鼓成一个清蓝色的水泡，停住一口气的工夫，然后炸开，冲上十五到二十米。人群用好几种语言同时“哦”了一声，接着各自归位，等下一次。',
        },
      },
      {
        id: 'great-geysir', x: 18, y: 56,
        label: { en: 'The Great Geysir', zh: '大盖歇尔' },
        text: {
          en: 'The wide, still pool further up is the original: Geysir, the one every other geyser in the world is named after. It has hardly erupted in years. It sits there steaming gently, like a retired opera singer.',
          zh: '再往上那个宽大平静的水池才是正主：Geysir，世界上所有间歇泉的名字都从它来。它已经很多年几乎不喷了，只是坐在那里微微冒着汽，像一位退了休的歌剧演员。',
        },
      },
      {
        id: 'blesi', x: 88, y: 58,
        label: { en: 'Two pools side by side', zh: '并排的两个水池' },
        photo: 'blesi-pool',
        text: {
          en: 'Blesi is two pools joined by a narrow channel. One is clear and close to boiling. The other is cooler and an opaque, milky blue, coloured by silica. They share a source and have nothing else in common.',
          zh: '布莱西是由一道窄沟连着的两个池子。一个清澈见底，接近沸腾；另一个凉一些，是不透明的乳蓝色，那是水里的硅染出来的。它们同出一源，此外毫无相似之处。',
        },
      },
      {
        id: 'downwind', x: 40, y: 62,
        label: { en: 'The wet side of the rope', zh: '绳子湿的那一边' },
        text: {
          en: 'Half the gravel around Strokkur is dark and steaming. A family sets up a tripod precisely there. The wind turns, the geyser goes, and the lesson is delivered all at once. The water has cooled on the way down, which is the only kind thing about it.',
          zh: '斯特罗库尔周围的砂石地有一半是深色的，还冒着热气。一家人偏偏把三脚架支在那儿。风一转，泉一喷，一堂课就上完了。水落下来的时候已经凉了不少，这是整件事里唯一厚道的地方。',
        },
      },
    ],
  },
  {
    id: 'seljavallalaug',
    name: { en: 'Seljavallalaug, the Valley Pool', zh: '山谷里的老泳池' },
    kind: 'nature',
    hidden: true,
    photo: 'seljavallalaug',
    desc: {
      en: 'Twenty minutes on foot up a valley of black gravel and you come round a rock to find a swimming pool, long and green, built against the mountainside in 1923. No ticket desk, no lifeguard, no sound but the river.',
      zh: '沿着铺满黑色砂砾的山谷步行二十分钟，绕过一块岩石，眼前是一座泳池，长长的，绿绿的，1923年贴着山壁修成。没有售票处，没有救生员，只有河水的声音。',
    },
    descBy: {
      dawn: {
        en: 'Mist lies on the water and the slopes above are still white. A single towel hangs on a hook in the changing hut; whoever it belongs to is floating very still at the far end.',
        zh: '水面上浮着一层雾，上面的山坡还是白的。更衣小屋的挂钩上只有一条毛巾，它的主人正一动不动地漂在池子另一头。',
      },
      sunset: {
        en: 'The sun leaves the valley floor early, but the snow up on the ridge stays gold for a long time. The water seems warmer once the light has gone.',
        zh: '太阳很早就离开了谷底，山脊上的雪却亮了很久的金色。光一走，水反倒显得暖了些。',
      },
      evening: {
        en: 'Dusk fills the valley from the bottom up. You should start back while you can still see the stepping stones.',
        zh: '暮色从谷底往上漫。趁还看得清过河的垫脚石，该往回走了。',
      },
    },
    descWeather: {
      rain: {
        en: 'Rain dimples the whole green surface. You are in lukewarm water in a cold valley in the rain, and it is hard to explain to anyone why this is good.',
        zh: '雨把整片绿色的水面打出一个个小坑。你泡在一池温吞水里，外面是冷飕飕的山谷，还下着雨。很难跟别人解释这有什么好。',
      },
      snow: {
        en: 'Snowflakes land on your shoulders and on the water with equal confidence. Getting out is going to be an event.',
        zh: '雪花落在你肩上，也落在水面上，一样地理直气壮。待会儿从水里出来，会是件大事。',
      },
    },
    ambience: 'river',
    map: { x: 80, y: 76 },
    links: [
      { to: 'seljalandsfoss', mode: 'bus', minutes: 45, fare: 1500 },
      { to: 'reynisfjara', mode: 'bus', minutes: 55, fare: 1500 },
    ],
    hotspots: [
      {
        id: 'pipe', x: 84, y: 38,
        label: { en: 'The warm corner', zh: '暖和的那个角落' },
        text: {
          en: 'Hot water trickles in from the hillside at one corner, and that is where everyone ends up, shoulder to shoulder, pretending it is a coincidence. The rest of the pool is the temperature of a bath you have forgotten about.',
          zh: '热水从山坡上细细地流进池子的一角，于是所有人都挤到了那里，肩挨着肩，装作只是碰巧。池子其余的地方，是一缸放忘了的洗澡水的温度。',
        },
      },
      {
        id: 'hut', x: 18, y: 46,
        label: { en: 'The changing hut', zh: '更衣小屋' },
        text: {
          en: 'Bare concrete rooms with a few hooks and a wet floor. The pool was built so that the children of this coast could learn to swim; in a country of fishermen, hardly anyone could. Volunteers still come once a summer to scrub the algae off.',
          zh: '光秃秃的水泥屋子，几只挂钩，地上湿漉漉的。当年修这座泳池，是为了让这一带的孩子学游泳。那时这个靠打鱼为生的国家，几乎没人会水。现在每年夏天，仍有志愿者来刷一次池壁上的青苔。',
        },
      },
      {
        id: 'valley', x: 46, y: 26,
        label: { en: 'The slopes above', zh: '头顶的山坡' },
        text: {
          en: 'The valley runs up towards Eyjafjallajökull. After the 2010 eruption the pool filled with ash, and people from the farms came with shovels and dug it out again. Grey streaks of it still lie in the gullies.',
          zh: '山谷一路通向埃亚菲亚德拉冰盖。2010年火山喷发后，池子里灌满了火山灰，附近农场的人扛着铁锹来，一锹一锹又把它挖了出来。山沟里至今还留着一道道灰色。',
        },
      },
    ],
  },
];

/* ───────────────────────── people ───────────────────────── */

const gudrun: NpcDef = {
  id: 'gudrun',
  name: { en: 'Guðrún Jónsdóttir', zh: '古德伦·永斯多蒂尔' },
  role: { en: 'Guesthouse owner, knitter', zh: '家庭旅馆主人，织毛衣的人' },
  bio: {
    en: 'Grew up in Ísafjörður in the Westfjords, spent thirty years behind a bank counter in Reykjavik, and turned the family house into a guesthouse when the bank fell over in 2008. Knits a lopapeysa a week and has opinions about what tourists wear.',
    zh: '在西峡湾的伊萨菲厄泽长大，在雷克雅未克的银行柜台后面坐了三十年。2008年银行倒了，她把自家的房子改成了旅馆。一星期织一件冰岛毛衣，对游客的穿着很有看法。',
  },
  voice: 'Practical and dry, starts sentences with “Jæja”, treats guests like slightly underdressed nephews and nieces; never gushes.',
  where: [
    { loc: 'guesthouse', slots: ['dawn', 'morning', 'evening', 'night'], x: 30, y: 52 },
  ],
  greet: {
    first: {
      en: 'Jæja, there you are. Velkomin. Shoes off by the door, please, everybody does. Is that your warmest jacket? We will talk about that later. Coffee first.',
      zh: 'Jæja，你可算到了。Velkomin，欢迎。鞋请脱在门口，这里人人都这样。这就是你最厚的外套？这个回头再说，先喝咖啡。',
    },
    again: [
      { en: 'There you are again. Your cheeks have some colour now. The wind does that for free.', zh: '你回来啦。脸上有血色了，风给吹的，不收钱。' },
      { en: 'Jæja. I am four rows further on the sleeve than when you left, so you were out a good while.', zh: 'Jæja。这只袖子比你出门时多织了四圈，看来你在外头待了不短的工夫。' },
      { en: 'I kept the thermos full for you. Sit, tell me where you went. I get my travelling from the guests.', zh: '保温壶我给你灌满了。坐下，说说你去了哪儿。我的旅行都是听客人讲来的。' },
    ],
    bySlot: {
      dawn: { en: 'Up already? Good. The porridge is hot and the mountain is clear. Both are worth getting up for.', zh: '已经起来了？很好。燕麦粥是热的，山也看得清清楚楚，这两样都值得早起。' },
      night: { en: 'Still awake? I am only finishing this row. That is what I said two hours ago.', zh: '还没睡？我织完这一圈就去睡。两个钟头前我也是这么说的。' },
    },
    rain: { en: 'Hang everything on the radiator in the hall. Everything. In this house, wet clothes do not go upstairs.', zh: '东西都挂到门厅的暖气片上，全部。在我这儿，湿衣服不许上楼。' },
  },
  topics: [
    {
      id: 'sweater',
      ask: { en: 'What are you knitting?', zh: '您在织什么？' },
      keywords: ['knit', 'knitting', 'sweater', 'wool', 'lopapeysa', 'jumper', '毛衣', '织', '羊毛', '编织'],
      reply: [
        { en: 'A lopapeysa. You have seen them: the ring of pattern around the shoulders. It is knitted in one piece, round and round, no seams. That is why I can do it while watching the news.', zh: 'Lopapeysa，冰岛毛衣。你肯定见过，肩膀上绕着一圈花纹的那种。它是一圈一圈织成的整片，没有接缝，所以我可以一边看新闻一边织。' },
        { en: 'The wool is lopi. It is not spun, only pulled into a soft rope. Break it with two fingers, but knit it, and it will outlive you.', zh: '毛线叫 lopi，不经纺捻，只是拉成一条松松的毛条。两根手指就能扯断，可一旦织成了，比人还耐用。' },
      ],
      effects: [{ t: 'culture', id: 'lopapeysa' }],
      quote: { en: 'Break it with two fingers, but knit it, and it will outlive you.', zh: '两根手指就能扯断，可一旦织成了，比人还耐用。' },
      follow: [
        {
          id: 'sweater-time',
          ask: { en: 'How long does one take?', zh: '织一件要多久？' },
          keywords: ['long', 'hours', 'time', 'week', 'price', 'cost', '多久', '时间', '价钱'],
          reply: [
            { en: 'A week of evenings, if nobody talks to me too much. The shop up the street sells them for thirty-five thousand krónur and people say it is expensive. Then they try to knit one.', zh: '一个星期的晚上，前提是别有人老找我说话。坡上那家店一件卖三万五千克朗，大家都说贵。等他们自己动手织过一件再说。' },
          ],
        },
        {
          id: 'sweater-old',
          ask: { en: 'Is it an old Viking tradition?', zh: '这是维京时代传下来的吗？' },
          keywords: ['viking', 'old', 'tradition', 'history', 'ancient', '维京', '传统', '历史'],
          reply: [
            { en: 'Ha. No. It is barely older than I am. Nineteen-fifties. The sheep are old, they came with the settlers. The sweater is modern. We just wear it as if it were in the sagas.', zh: '哈，不是。它也就比我大几岁，五十年代才有的。羊倒是老的，跟着最早的移民一起来的。毛衣是新东西，只不过我们穿得像是萨迦里写过似的。' },
            { en: 'And do not wash it. Hang it outside in the wind for a night. The wind here cleans anything.', zh: '还有，别洗它。挂在外头让风吹一夜就行。这里的风，什么都吹得干净。' },
          ],
        },
      ],
    },
    {
      id: 'esja',
      ask: { en: 'How do you tell what the weather will do?', zh: '您怎么判断今天会是什么天气？' },
      keywords: ['weather', 'forecast', 'esja', 'mountain', 'wind', 'cold', '天气', '预报', '山', '风', '冷'],
      reply: [
        { en: 'I look at Esja. If I can see the top, good. If I can see the bottom only, it is coming. If I cannot see Esja, it is here.', zh: '我看埃夏山。看得见山顶，好天。只看得见山脚，快变天了。整座山都看不见，那就是已经变了。' },
        { en: 'Then I look at the app, to see how wrong the app is.', zh: '然后我再看看手机上的预报，看它今天错得有多离谱。' },
      ],
      follow: [
        {
          id: 'gluggavedur',
          ask: { en: 'It looks lovely out there right now.', zh: '可现在外面看着挺好的。' },
          keywords: ['sunny', 'lovely', 'nice', 'window', 'sun', '晴', '太阳', '好天', '窗'],
          reply: [
            { en: 'We have a word for that. Gluggaveður. Window weather. Beautiful through the glass, and then you open the door.', zh: '这个我们有个专门的词：gluggaveður，“窗户天气”。隔着玻璃看美得很，然后你一开门。' },
            { en: 'Take the hat. You can always put a hat in a pocket. You cannot take one out of a pocket it is not in.', zh: '帽子带上。帽子随时可以塞进口袋，可口袋里要是没有，你也掏不出来。' },
          ],
          quote: { en: 'Gluggaveður. Window weather. Beautiful through the glass, and then you open the door.', zh: 'Gluggaveður，“窗户天气”。隔着玻璃看美得很，然后你一开门。' },
        },
      ],
    },
    {
      id: 'breakfast',
      ask: { en: 'What do Icelanders eat for breakfast?', zh: '冰岛人早饭吃什么？' },
      keywords: ['breakfast', 'eat', 'food', 'porridge', 'morning', 'skyr', '早饭', '早餐', '吃', '粥'],
      reply: [
        { en: 'Hafragrautur. Oat porridge, with a little salt, and milk on top. My mother made it, her mother made it, and the oats were just as boring then.', zh: 'Hafragrautur，燕麦粥，放一点盐，上面浇牛奶。我妈妈这么煮，她妈妈也这么煮，燕麦从那时候起就一样没滋味。' },
        { en: 'Then bread, cheese, cucumber, a boiled egg. And skyr, of course. And before all of it, a spoon of lýsi.', zh: '然后是面包、奶酪、黄瓜、一个煮鸡蛋。当然还有 skyr。在这一切之前，先来一勺 lýsi。' },
      ],
      follow: [
        {
          id: 'lysi',
          ask: { en: 'What is lýsi?', zh: 'Lýsi 是什么？' },
          keywords: ['lysi', 'lýsi', 'oil', 'cod', 'liver', 'vitamin', '鱼肝油', '维生素'],
          reply: [
            { en: 'Cod liver oil. Every child in this country gets a spoon in the morning, at home or at nursery school. In winter there is no sun to make vitamin D, so we borrow it from the cod.', zh: '鳕鱼肝油。这个国家的每个孩子早上都要喝一勺，不是在家喝，就是在幼儿园喝。冬天没有太阳，身体造不出维生素D，只好跟鳕鱼借一点。' },
            { en: 'The bottle is in the fridge door. It tastes exactly as you think it does. You are welcome to be brave.', zh: '瓶子在冰箱门上。味道和你想的一模一样。欢迎你勇敢一回。' },
          ],
        },
      ],
    },
    {
      id: 'home',
      ask: { en: 'Are you from Reykjavik?', zh: '您是雷克雅未克本地人吗？' },
      keywords: ['from', 'born', 'home', 'family', 'westfjords', 'isafjordur', 'grew', '老家', '哪里人', '家乡', '西峡湾'],
      reply: [
        { en: 'No, no. Ísafjörður, in the Westfjords. A town at the bottom of a fjord with mountains straight up on both sides. I came south at nineteen for one winter. That was 1978.', zh: '不是不是。我是西峡湾的伊萨菲厄泽人。镇子在峡湾的最里头，两边的山直上直下。十九岁那年我来南边，本打算只待一个冬天。那是1978年。' },
        { en: 'Reykjavik people think this is a small town. Where I come from, this is Paris.', zh: '雷克雅未克人觉得这儿是个小地方。在我老家人眼里，这儿就是巴黎。' },
      ],
      follow: [
        {
          id: 'solarkaffi',
          ask: { en: 'Do you miss it?', zh: '您想家吗？' },
          keywords: ['miss', 'homesick', 'sun', 'winter', 'pancakes', '想家', '想念', '太阳', '煎饼'],
          reply: [
            { en: 'I miss one day. In Ísafjörður the mountains hide the sun for two months in winter. Then one morning at the end of January it comes over the ridge and touches the street again.', zh: '我想的是其中一天。伊萨菲厄泽的冬天，山要把太阳挡住两个月。然后到一月底的某个上午，它翻过山脊，重新照到街上。' },
            { en: 'That day everybody bakes pancakes and drinks coffee. Sólarkaffi, sun coffee. I still make them here, on the right day, for a sun that never left. My husband says nothing and eats six.', zh: '那一天，家家户户都烙薄饼、喝咖啡，叫 sólarkaffi，“太阳咖啡”。我到现在还在那个日子烙饼，虽然这儿的太阳从没走过。我丈夫什么也不说，一口气吃六张。' },
          ],
          quote: { en: 'I still make the pancakes, on the right day, for a sun that never left.', zh: '我到现在还在那个日子烙饼，虽然这儿的太阳从没走过。' },
        },
        {
          id: 'crash',
          ask: { en: 'How did you come to run a guesthouse?', zh: '您是怎么开起旅馆来的？' },
          keywords: ['guesthouse', 'bank', 'crash', '2008', 'job', 'work', 'business', '旅馆', '银行', '危机', '工作'],
          reply: [
            { en: 'I worked in a bank for thirty years. In October 2008 all three big banks fell down in one week. On Monday I had a job and by Friday the country was a joke on the foreign news.', zh: '我在银行干了三十年。2008年10月，三家大银行在一个星期里全倒了。星期一我还有工作，到星期五，这个国家已经成了外国新闻里的笑话。' },
            { en: 'So I had a big house, no work and many needles. Then the volcano went off in 2010 and suddenly everybody wanted to come and look at us. Jæja. You are sleeping in my daughter’s old room.', zh: '于是我有一栋大房子，没有工作，还有好多毛衣针。2010年火山一喷，忽然全世界都想来看看我们。Jæja。你现在睡的，是我女儿从前的房间。' },
          ],
        },
      ],
    },
    {
      id: 'water',
      ask: { en: 'The hot water smells a little… of eggs?', zh: '热水好像有股……鸡蛋味？' },
      keywords: ['water', 'smell', 'egg', 'sulphur', 'sulfur', 'shower', 'tap', 'hot', 'heating', '水', '味道', '鸡蛋', '硫磺', '淋浴', '暖气'],
      reply: [
        { en: 'Sulphur. The hot water comes from the ground and brings the smell with it. After three days you will not notice. After three weeks you will miss it.', zh: '是硫磺。热水是从地底下来的，味道也一并带上来了。过三天你就闻不出来了，过三个星期，你还会想它。' },
        { en: 'It heats the house too. That is why I open the window instead of turning anything down. Downtown they even run it under the pavements so the ice melts.', zh: '房子也是靠它取暖的，所以我嫌热就开窗，从不去拧小什么。市中心有的人行道底下都通着热水，好把冰化掉。' },
      ],
      effects: [{ t: 'culture', id: 'hot-water' }],
      follow: [
        {
          id: 'cold-water',
          ask: { en: 'Is the tap water safe to drink?', zh: '自来水能直接喝吗？' },
          keywords: ['drink', 'tap', 'bottle', 'safe', 'cold', '喝', '自来水', '瓶装水'],
          reply: [
            { en: 'The cold water is the best thing in this country and it is free. Let it run a few seconds, until it is properly cold. If I see you carry a plastic bottle of water into my house, I will charge you double.', zh: '冷水是这个国家最好的东西，还不要钱。放它流几秒钟，等真正凉透了再接。要是让我看见你拎着塑料瓶装水进我的门，房钱加倍。' },
          ],
        },
      ],
    },
    {
      id: 'names',
      ask: { en: 'Should I call you Mrs. Jónsdóttir?', zh: '我该称呼您永斯多蒂尔太太吗？' },
      keywords: ['name', 'names', 'surname', 'call', 'dottir', 'mrs', '名字', '姓', '称呼'],
      reply: [
        { en: 'Please do not, nobody ever has. Guðrún. Jónsdóttir only means my father was Jón. My brother is Jónsson. My daughter is Ólafsdóttir, after her father. Four people at one table, three last names.', zh: '千万别，从来没人这么叫过我。叫古德伦就行。“永斯多蒂尔”只是说我父亲叫永；我弟弟就是“永松”。我女儿随她父亲，是“奥拉夫斯多蒂尔”。一桌四口人，三个姓。' },
        { en: 'We call everybody by the first name. The teacher, the doctor, the president. It keeps people a reasonable size.', zh: '我们对谁都直呼其名，老师、医生、总统，都一样。这样一来，谁也大不到哪里去。' },
      ],
      follow: [
        {
          id: 'names-marriage',
          ask: { en: 'So you didn’t take your husband’s name?', zh: '那您结婚以后也没改姓？' },
          keywords: ['husband', 'marriage', 'married', 'change', '丈夫', '结婚', '改姓'],
          reply: [
            { en: 'Why would I? I am not his father’s daughter. That would be a strange thing to announce.', zh: '为什么要改？我又不是他父亲的女儿。真改了，那才叫奇怪。' },
          ],
        },
      ],
    },
    {
      id: 'light',
      ask: { en: 'It’s so late, and still not dark.', zh: '都这么晚了，天还没黑。' },
      keywords: ['light', 'dark', 'twilight', 'spring', 'evening', 'daylight', 'sunset', '天黑', '天亮', '春天', '白天', '暮色'],
      if: { slots: ['evening', 'night'] },
      reply: [
        { en: 'This is the good time. Every day now is six or seven minutes longer than the one before. You can feel it, like money coming into an account.', zh: '现在正是好时候。每一天都比前一天长六七分钟，你能感觉到，就像钱一笔一笔打进户头。' },
        { en: 'By June it will not get dark at all and nobody will sleep, and we will complain about that instead.', zh: '到六月就整夜不黑了，谁也睡不着，到时候我们就改抱怨那个。' },
      ],
      follow: [
        {
          id: 'winter-dark',
          ask: { en: 'How do you get through the winter?', zh: '冬天你们是怎么熬过来的？' },
          keywords: ['winter', 'darkness', 'december', 'cope', 'depressed', '冬天', '黑暗', '熬'],
          reply: [
            { en: 'In December the sun comes up at eleven and gives up at half past three. So: candles in every window, the swimming pool, books, and knitting. You do not fight the dark. You furnish it.', zh: '十二月，太阳十一点才出来，三点半就收工。所以，每扇窗里点上蜡烛，去泳池泡着，看书，织毛衣。跟黑暗没什么好斗的，把它布置得舒服点就是了。' },
          ],
          quote: { en: 'You do not fight the dark. You furnish it.', zh: '跟黑暗没什么好斗的，把它布置得舒服点就是了。' },
        },
      ],
    },
    {
      id: 'tourists',
      ask: { en: 'Has the city changed, with all the visitors?', zh: '游客这么多，这座城市变了吗？' },
      keywords: ['tourists', 'tourism', 'visitors', 'change', 'changed', 'crowds', 'airbnb', '游客', '旅游', '变化', '变了'],
      if: { minMet: 1 },
      reply: [
        { en: 'We are fewer than four hundred thousand, and two million come each year to look at us. Of course it changed. On Laugavegur every second shop sells a toy puffin. We call them lundabúðir, puffin shops. It is not a compliment.', zh: '我们全国不到四十万人，每年却有两百万人来看我们，怎么可能不变。洛加维格大街上，隔一家店就有一家卖毛绒海鹦。我们管那种店叫 lundabúðir，“海鹦店”。这可不是夸奖。' },
        { en: 'But I should not talk. You are paying for my wool. I only wish people would stay longer in one place and buy a proper hat.', zh: '不过我也没资格说，我的毛线钱还是你们付的。我只希望大家在一个地方多住几天，再买顶像样的帽子。' },
      ],
    },
  ],
  fallback: [
    { en: 'Jæja. That I do not know. Ask the men in the hot tub, they know everything, especially the things they do not know.', zh: 'Jæja，这个我不知道。去问泡在热水池里的那些男人吧，他们什么都知道，不知道的知道得尤其清楚。' },
    { en: 'Hm. I am counting stitches, ask me again in eleven.', zh: '嗯。我正数针数呢，等我再数十一针你再问。' },
    { en: 'I worked in a bank, so I learned not to answer what I am not sure of. Eventually.', zh: '我在银行干过，所以学会了没把握的事不乱说。虽然学得晚了点。' },
  ],
  farewell: [
    { en: 'Take the hat. Bless bless.', zh: '帽子带上。Bless bless，再见。' },
    { en: 'The key is under nothing, the door is simply open. Come back when you are cold.', zh: '钥匙哪儿也没藏，门压根儿不锁。冷了就回来。' },
    { en: 'Go on, the light is good now. It will not ask twice.', zh: '去吧，这会儿光线正好，它可不等人。' },
  ],
};

const siggi: NpcDef = {
  id: 'siggi',
  name: { en: 'Sigurður “Siggi” Einarsson', zh: '西古德·埃纳松（大家叫他“西吉”）' },
  role: { en: 'Fisherman, mostly retired', zh: '渔民，算是退休了' },
  bio: {
    en: 'Born on Heimaey in the Westman Islands and carried off it by fishing boat the night the volcano opened in 1973. Forty-five years at sea. Now keeps a small boat for the summer handline season and a seat on the quay for the rest of the year.',
    zh: '生在韦斯特曼群岛的赫马岛，1973年火山裂开的那一夜，被渔船接出了岛。在海上干了四十五年。如今留着一条小船，夏天出去手钓，其余的日子就坐在码头上。',
  },
  voice: 'Slow, few words, long pauses while he looks at the water; humour so dry it takes a second to arrive. Says “well” a lot.',
  where: [
    { loc: 'harbour', slots: ['dawn', 'morning', 'afternoon', 'sunset'], x: 48, y: 60 },
  ],
  greet: {
    first: {
      en: 'Góðan daginn. You are looking at the boats the way people look at paintings. They are only boats. Sit, if you want. The bench is free and so am I.',
      zh: 'Góðan daginn，日安。你看船的样子，像别人看画。不过是船罢了。想坐就坐吧，长椅闲着，我也闲着。',
    },
    again: [
      { en: 'Well. The one who looks at boats. The wind is from the south-east today, if you wanted to know. You did not, but now you do.', zh: '嗯，看船的那位又来了。今天刮东南风，你要是想知道的话。你并不想知道，不过现在知道了。' },
      { en: 'You came back. Most people photograph the harbour once and consider it finished.', zh: '你又来了。大多数人给港口拍张照，就算把它看完了。' },
      { en: 'Sit. I was just about to say something to the gulls, but you will do.', zh: '坐吧。我正打算跟海鸥说句话呢，跟你说也行。' },
    ],
    bySlot: {
      dawn: { en: 'Early. Good. This is the only hour the harbour tells the truth.', zh: '起得早，好。一天里只有这个钟点，港口说的是实话。' },
      sunset: { en: 'Look at Esja now. Pink. She does that and then pretends nothing happened.', zh: '这会儿看看埃夏山，粉的。它每天来这么一下，然后装作什么都没发生过。' },
    },
    rain: { en: 'This is not rain. This is the sea, visiting. Stand on this side of the shed.', zh: '这不叫雨，这是海过来串门。站到棚子这一边来。' },
  },
  topics: [
    {
      id: 'catch',
      ask: { en: 'What do the boats bring in?', zh: '这些船都打些什么鱼？' },
      keywords: ['fish', 'catch', 'boats', 'cod', 'haddock', 'fishing', 'trawler', '鱼', '船', '捕鱼', '鳕鱼', '打鱼'],
      reply: [
        { en: 'Cod, mostly. Haddock, saithe, redfish. The big trawlers stay out for weeks and freeze it on board. The small ones go out before you are awake and are back for lunch.', zh: '主要是鳕鱼，还有黑线鳕、绿青鳕、红鱼。大拖网船一出去就是几个星期，鱼在船上就冻好了。小船趁你还没醒就出海，回来正好赶上午饭。' },
        { en: 'This country was built on the cod. It is on our coins. Other nations put kings there.', zh: '这个国家是靠鳕鱼立起来的，我们的硬币上印的就是它。别的国家印的是国王。' },
      ],
      follow: [
        {
          id: 'haddock',
          ask: { en: 'Which fish do you eat at home?', zh: '您自己在家吃哪种鱼？' },
          keywords: ['eat', 'home', 'best', 'favourite', 'favorite', 'haddock', '吃', '最好', '喜欢', '黑线鳕'],
          reply: [
            { en: 'Haddock. Ýsa. Boiled, with potatoes and melted butter. An Icelander eats the haddock and sells the cod to the foreigners. It worked for a long time.', zh: '黑线鳕，冰岛话叫 ýsa。白水煮，配土豆和化开的黄油。冰岛人自己吃黑线鳕，把鳕鱼卖给外国人。这一招管用了很多年。' },
          ],
        },
        {
          id: 'own-boat',
          ask: { en: 'Do you still go out yourself?', zh: '您自己现在还出海吗？' },
          keywords: ['boat', 'still', 'retire', 'retired', 'summer', 'yours', '出海', '退休', '您的船', '夏天'],
          reply: [
            { en: 'In summer. The small boats get a season, May to August, handlines only. Mine is the blue one, eight metres. She is called Guðný, after my wife.', zh: '夏天还出。小船有个专门的渔季，五月到八月，只许用手钓。那条蓝的是我的，八米长，叫“古德妮”，是我太太的名字。' },
            { en: 'My wife says the boat gets more paint than the house. This is true. The house does not have to go to sea.', zh: '我太太说，船刷的漆比家里的房子还多。这是事实。可房子又不用出海。' },
          ],
        },
      ],
    },
    {
      id: 'eruption',
      ask: { en: 'Where did you grow up?', zh: '您是在哪儿长大的？' },
      keywords: ['grow', 'born', 'from', 'islands', 'heimaey', 'volcano', 'eruption', '1973', 'westman', '长大', '老家', '火山', '喷发', '群岛'],
      reply: [
        { en: 'Heimaey. The Westman Islands, off the south coast. One night in January 1973 the ground opened at the edge of town. A crack more than a kilometre long, with fire coming out of it. I was a teenager. I thought the neighbours’ barn was burning.', zh: '赫马岛，在南岸外的韦斯特曼群岛。1973年1月的一个夜里，镇子边上的地裂开了，一道一公里多长的缝，往外喷火。我那时还是个半大小子，以为是邻居家的谷仓着了。' },
        { en: 'There had been a storm the day before, so the whole fleet was in harbour. That was the luck. Five thousand people went down to the boats in their coats and were on the mainland by morning. Nobody was lost that night.', zh: '前一天刚刮过风暴，所有的渔船都在港里躲着。这就是运气。五千来人披上外套走到码头上了船，天亮时都到了本岛。那一夜没有丢一个人。' },
      ],
      follow: [
        {
          id: 'went-back',
          ask: { en: 'Did you ever go back?', zh: '后来您回去过吗？' },
          keywords: ['back', 'return', 'house', 'lava', 'harbour', 'after', '回去', '房子', '熔岩', '后来'],
          reply: [
            { en: 'Most of us did. A third of the town was under lava or ash. Our house was standing, with ash up to the kitchen window. We dug.', zh: '多数人都回去了。镇子有三分之一埋在熔岩和火山灰下面。我家房子还立着，灰一直堆到厨房的窗台。我们就挖。' },
            { en: 'The lava was heading for the harbour mouth, and without the harbour there is no town. So for months they pumped the sea onto it, to cool it. It stopped. And the harbour is better sheltered now than it ever was. Well. That is Iceland for you.', zh: '熔岩正朝港口的口子流过去，没了港口，镇子也就没了。于是他们抽海水往熔岩上浇，浇了好几个月，要把它浇凉。它真停了。现在那个港口比从前任何时候都更避风。嗯，冰岛就是这么个地方。' },
          ],
          quote: { en: 'They pumped the sea onto the lava for months. It stopped. And the harbour is better sheltered now than it ever was.', zh: '他们抽海水往熔岩上浇了好几个月，它真停了。现在那个港口比从前任何时候都更避风。' },
        },
      ],
    },
    {
      id: 'cod-wars',
      ask: { en: 'I read there were “Cod Wars” with Britain.', zh: '听说你们和英国打过“鳕鱼战争”？' },
      keywords: ['cod', 'war', 'wars', 'britain', 'british', 'navy', 'england', '战争', '英国', '鳕鱼战争', '海军'],
      reply: [
        { en: 'Three of them, the last one in 1976. We said the fish near Iceland were Icelandic. The British sent the Royal Navy. We sent a few coast guard boats and a tool for cutting trawl wires.', zh: '打过三回，最后一回是1976年。我们说，冰岛附近的鱼是冰岛的。英国人派来了皇家海军。我们派了几条海岸警卫队的船，外加一样专剪拖网钢缆的家伙。' },
        { en: 'My uncle was on one of those boats. He said it was mostly bumping and shouting. In the end we got our two hundred miles. It is the only war we ever fought, and we won it with scissors.', zh: '我舅舅就在其中一条船上。他说主要就是互相撞一撞、喊一喊。最后两百海里归了我们。我们这辈子就打过这一场仗，还是用剪刀打赢的。' },
      ],
      quote: { en: 'It is the only war we ever fought, and we won it with scissors.', zh: '我们这辈子就打过这一场仗，还是用剪刀打赢的。' },
      follow: [
        {
          id: 'grudge',
          ask: { en: 'Any hard feelings?', zh: '现在还记仇吗？' },
          keywords: ['grudge', 'feelings', 'angry', 'forgive', 'chips', '记仇', '生气', '恨'],
          reply: [
            { en: 'No. I have been to Hull. Good people. I had the fish and chips. It was our fish, and I told them so, and they gave me extra vinegar.', zh: '不记。我去过英国的赫尔，那儿的人不错。我还吃了炸鱼薯条。鱼是我们的鱼，我当面跟他们说了，他们多给了我一点醋。' },
          ],
        },
      ],
    },
    {
      id: 'sea-weather',
      ask: { en: 'How do you read the weather out there?', zh: '在海上您怎么看天气？' },
      keywords: ['weather', 'sea', 'storm', 'wind', 'waves', 'sky', 'read', '天气', '海', '风暴', '风', '浪'],
      reply: [
        { en: 'Now there are screens for it. Before, you looked at the birds, the swell, the colour under the cloud. And you asked the oldest man on the quay, and then did what he did, not what he said.', zh: '现在都看屏幕了。从前是看鸟，看涌浪，看云底下的颜色。再去问码头上年纪最大的那个人，然后照他做的做，别照他说的做。' },
        { en: 'I am now the oldest man on the quay. Nobody asks. They have the screens.', zh: '现在码头上年纪最大的就是我了。没人来问，他们有屏幕。' },
      ],
      follow: [
        {
          id: 'afraid',
          ask: { en: 'Were you ever afraid?', zh: '您害怕过吗？' },
          keywords: ['afraid', 'fear', 'scared', 'danger', 'dangerous', '害怕', '危险', '怕'],
          reply: [
            { en: 'Yes. Anyone who says no should not be given a boat. You are afraid, and you check the knots again. That is what it is for.', zh: '怕过。说自己不怕的人，就不该把船交给他。心里怕，就把绳结再检查一遍。害怕就是干这个用的。' },
            { en: 'Every harbour town in Iceland has a stone with names on it. Ours is long. I read it once a year and then I go and have coffee.', zh: '冰岛每个渔港都有一块刻着名字的石碑。我们那块很长。我每年去读一遍，然后去喝杯咖啡。' },
          ],
          quote: { en: 'You are afraid, and you check the knots again. That is what it is for.', zh: '心里怕，就把绳结再检查一遍。害怕就是干这个用的。' },
        },
      ],
    },
    {
      id: 'where-eat',
      ask: { en: 'Where should I eat around here?', zh: '这附近该去哪儿吃？' },
      keywords: ['eat', 'restaurant', 'food', 'recommend', 'soup', 'lunch', 'dinner', 'plokkfiskur', '吃', '餐馆', '推荐', '汤', '午饭', '晚饭'],
      reply: [
        { en: 'The green shed, there. The soup is honest. And have the plokkfiskur, if you want to know what a Monday tasted like when I was a boy.', zh: '那边那间绿棚子。汤做得实在。再点一份 plokkfiskur，你就知道我小时候的星期一是什么味道了。' },
        { en: 'It is yesterday’s fish, yesterday’s potatoes, onion, white sauce, mashed with a fork. My mother made it so nothing was wasted. Now they put it on a hot plate and charge you for the memory.', zh: '就是头天剩的鱼、头天剩的土豆，加洋葱和白酱，拿叉子捣碎。我妈做这个，是为了一点都不糟蹋。现在人家盛在烧热的盘子里端上来，连回忆一起算钱。' },
      ],
      follow: [
        {
          id: 'hardfiskur',
          ask: { en: 'And for something to eat on the road?', zh: '那路上带着吃的呢？' },
          keywords: ['snack', 'road', 'dried', 'hardfiskur', 'harðfiskur', 'butter', '零食', '路上', '鱼干'],
          reply: [
            { en: 'Harðfiskur. Dried fish. Every petrol station has a bag. You tear a piece off and put butter on it, a lot, more than seems reasonable. It smells in the car. The car will forgive you in a week.', zh: 'Harðfiskur，鱼干，每个加油站都有卖。撕下一条，抹黄油，多抹，抹到你觉得过分为止。车里会有味儿，过一个星期车就原谅你了。' },
          ],
        },
      ],
    },
    {
      id: 'hakarl',
      ask: { en: 'Do people really eat fermented shark?', zh: '你们真的吃发酵鲨鱼肉吗？' },
      keywords: ['shark', 'hakarl', 'hákarl', 'fermented', 'rotten', 'brennivin', 'strange', '鲨鱼', '发酵', '臭', '怪'],
      reply: [
        { en: 'Hákarl. Once a year, at Þorrablót, in the middle of winter, with a small glass of brennivín to say sorry to the mouth. It smells like a cleaning cupboard. The taste is not as bad as the smell. That is the best I can say for it.', zh: 'Hákarl。一年吃一回，在隆冬的 Þorrablót 冬宴上，配一小杯 brennivín 烧酒，算是给嘴巴赔个不是。那味儿像放清洁剂的柜子。吃起来没有闻着那么糟，我能替它说的好话就这么一句。' },
        { en: 'The rest of the year we keep it for visitors. We like to watch your faces.', zh: '一年里其余的日子，我们都留着它招待客人。我们爱看你们的表情。' },
      ],
    },
    {
      id: 'whales',
      ask: { en: 'Whale-watching boats next to whaling ships?', zh: '观鲸船和捕鲸船怎么停在一块儿？' },
      keywords: ['whale', 'whales', 'whaling', 'watching', 'hunt', '鲸', '观鲸', '捕鲸', '鲸鱼'],
      reply: [
        { en: 'Yes. Same harbour, same whales. One boat sells tickets to look at them. The other one, well. People here argue about it at every kitchen table, and it gets quieter for the whalers every year.', zh: '是啊。同一个港，同一群鲸。一边卖票带人去看，另一边嘛，嗯。这件事，冰岛家家户户的饭桌上都在吵，捕鲸那一边的声音一年比一年小。' },
        { en: 'I caught fish for a living, so I do not lecture. But I will tell you what I notice. The watching boats go out full. That is also a kind of vote.', zh: '我是靠打鱼吃饭的，不给人上课。我只说我看见的：观鲸船趟趟都坐满。这也算一种投票。' },
      ],
    },
    {
      id: 'quota',
      ask: { en: 'Is fishing still a good life?', zh: '现在打鱼还是个好营生吗？' },
      keywords: ['quota', 'life', 'living', 'money', 'young', 'future', 'village', 'industry', '配额', '营生', '生计', '年轻人', '将来'],
      if: { minMet: 1 },
      reply: [
        { en: 'For those who own quota, very good. Since the eighties, the right to catch a fish is a thing you can buy and sell. It saved the cod. I will say that. There are fish in the sea because of it.', zh: '手里有配额的人，日子好得很。从八十年代起，“可以捕多少鱼”这件事本身就能拿来买卖了。它保住了鳕鱼，这我得承认。海里现在还有鱼，是它的功劳。' },
        { en: 'But the quota moved to a few big companies, and there are villages in the fjords now with a harbour and no boats. A harbour with no boats is just a wall in the water.', zh: '可配额慢慢都到了几家大公司手里。峡湾里有些村子，如今有港口，没有船。没有船的港口，不过是水里的一堵墙。' },
      ],
      quote: { en: 'A harbour with no boats is just a wall in the water.', zh: '没有船的港口，不过是水里的一堵墙。' },
    },
  ],
  fallback: [
    { en: 'Well. That is a land question. I am not very good on land.', zh: '嗯，这是陆地上的问题。陆地上的事我不大在行。' },
    { en: 'I do not know. Ask me about knots or haddock.', zh: '不知道。问我绳结或者黑线鳕吧。' },
    { en: 'Hm. I would have to make something up, and my wife says I do that enough.', zh: '嗯。那我只能现编了，我太太说我编得已经够多了。' },
  ],
  farewell: [
    { en: 'Bless. Keep the wind at your back, if it lets you.', zh: 'Bless，再见。尽量让风从背后吹，如果它肯的话。' },
    { en: 'Go and eat something hot. I will keep an eye on the harbour.', zh: '去吃点热的吧。港口有我看着。' },
    { en: 'Well. Sjáumst. I am here most days. The bench knows me.', zh: '嗯。Sjáumst，回头见。我差不多天天在这儿，这张长椅认得我。' },
  ],
};

const halldor: NpcDef = {
  id: 'halldor',
  name: { en: 'Halldór Kristjánsson', zh: '哈尔多尔·克里斯蒂安松' },
  role: { en: 'Retired history teacher, hot-tub regular', zh: '退休历史教师，热水池常客' },
  bio: {
    en: 'Taught history at a Reykjavik secondary school for thirty-six years and has sat in the same corner of the 40-degree tub nearly every morning since 1989. Settles the nation’s affairs before breakfast and is writing a book that his friends have stopped asking about.',
    zh: '在雷克雅未克的一所中学教了三十六年历史。从1989年起，几乎每天早晨都坐在40度热水池的同一个角落，早饭之前就把国家大事安排妥当。他在写一本书，朋友们已经不再问进度了。',
  },
  voice: 'Lectures cheerfully from the neck up, loves a date and a footnote, laughs at his own jokes a beat before finishing them; generous, nosy, never in a hurry.',
  where: [
    { loc: 'pool', slots: ['dawn', 'morning', 'evening'], x: 42, y: 58 },
  ],
  greet: {
    first: {
      en: 'Come in, come in, there is room. You showered properly? Good. Then you are one of us. I am Halldór. This is the forty-degree tub, also known as the parliament.',
      zh: '进来进来，有地方。澡好好洗过了？很好，那你就是自己人了。我叫哈尔多尔。这是四十度池，又名“议会”。',
    },
    again: [
      { en: 'Ah, our foreign correspondent. Sit. We were just fixing the housing market, and you have missed nothing because we have not fixed it.', zh: '啊，我们的驻外记者来了。坐。我们正在解决房价问题，你什么也没错过，因为还没解决。' },
      { en: 'You came back! I told them you would. Ragnar owes me a coffee.', zh: '你又来了！我就跟他们说你会来。拉格纳欠我一杯咖啡。' },
      { en: 'Good, good. Same corner as last time. You are becoming a regular, and I must warn you there is no cure.', zh: '好，好。还是上回那个角落。你快成常客了，我得提醒你，这个没药可治。' },
    ],
    bySlot: {
      dawn: { en: 'Half past six and a foreigner in the tub. Now that is commitment. Most of you sleep until the bus comes.', zh: '早上六点半，池子里居然有个外国人，这才叫诚意。你们大多数人都是睡到大巴来接。' },
      evening: { en: 'The evening sitting. Rowdier than the morning one. The morning has pensioners, the evening has opinions.', zh: '这是晚场，比早场闹腾。早场来的是退休的，晚场来的是有意见的。' },
    },
  },
  topics: [
    {
      id: 'why-pool',
      ask: { en: 'Is the pool always this sociable?', zh: '泳池一直都这么热闹吗？' },
      keywords: ['pool', 'social', 'why', 'everyone', 'tub', 'culture', 'swim', '泳池', '热闹', '为什么', '泡', '热水池'],
      reply: [
        { en: 'My friend, other nations have the pub, the piazza, the café. We have this. It is too windy for a piazza, and the beer, I will tell you about the beer.', zh: '朋友，别的国家有酒馆，有广场，有咖啡馆，我们有的是这个。广场嘛，风太大；至于啤酒，啤酒的事我待会儿再跟你讲。' },
        { en: 'Every neighbourhood has its pool, every pool has its hot tub, every hot tub has its people. You could map this city by who sits where at seven in the morning.', zh: '每个街区都有自己的泳池，每个泳池都有热水池，每个热水池都有自己的一拨人。光凭早上七点谁坐在哪儿，就能画出这座城市的地图。' },
      ],
      effects: [{ t: 'culture', id: 'pool-rules' }],
      quote: { en: 'You could map this city by who sits where at seven in the morning.', zh: '光凭早上七点谁坐在哪儿，就能画出这座城市的地图。' },
      follow: [
        {
          id: 'shower-rule',
          ask: { en: 'The shower rules are… quite firm.', zh: '淋浴的规矩……还挺严的。' },
          keywords: ['shower', 'naked', 'rule', 'rules', 'wash', 'soap', 'swimsuit', '淋浴', '洗澡', '规矩', '脱', '肥皂'],
          reply: [
            { en: 'They are the only firm thing in Icelandic society. We put very little chlorine in the water, so everybody washes, with soap, with nothing on. The poster shows you where. It is not shy, the poster.', zh: '这是冰岛社会里唯一严格的事。池水里的氯放得很少，所以人人都得先洗，用肥皂，一丝不挂地洗。告示上画着该洗哪儿。那张告示可一点都不害羞。' },
            { en: 'Nobody is looking at you, I promise. We are looking to see that you washed. It is a different kind of looking.', zh: '没人看你，我保证。我们只看你洗了没有。这是两种不同的看法。' },
          ],
        },
        {
          id: 'which-tub',
          ask: { en: 'Why this tub and not the hotter one?', zh: '为什么泡这个池子，不去更热的那个？' },
          keywords: ['hot', 'hotter', 'temperature', 'degrees', 'cold', '44', '42', '温度', '更热', '冷水', '度'],
          reply: [
            { en: 'Thirty-eight is for children and conversations about children. Forty-two is for people with bad backs. Forty-four is for men proving something. Forty is where you can sit for an hour and still think.', zh: '三十八度是给孩子的，还有聊孩子的人。四十二度是给腰不好的人的。四十四度是给想证明点什么的男人的。四十度呢，坐上一个钟头，脑子还转得动。' },
            { en: 'And the cold tub is for my wife, who is braver than all of us, and says so.', zh: '冷水池是我太太的地盘。她比我们所有人都勇敢，而且她自己也这么说。' },
          ],
        },
      ],
    },
    {
      id: 'politics',
      ask: { en: 'What was parliament debating this morning?', zh: '今天“议会”在讨论什么？' },
      keywords: ['politics', 'parliament', 'debate', 'government', 'news', 'talk', 'discuss', '政治', '议会', '讨论', '政府', '新闻'],
      reply: [
        { en: 'This morning: the price of flats, the holes in the road on Hringbraut, and whether the national handball team needs a new goalkeeper. On the first two we were divided. On the goalkeeper, unanimous.', zh: '今天上午的议题：房价，环城路上的坑，还有国家手球队要不要换守门员。前两项意见不一，守门员那项全票通过。' },
        { en: 'We solve everything by eight. Then we go home, and the country carries on as before. But it has been solved, and that is a comfort.', zh: '八点之前，我们把所有问题都解决掉。然后各自回家，国家照旧。但问题毕竟解决过了，想想也是个安慰。' },
      ],
      follow: [
        {
          id: 'ministers',
          ask: { en: 'Do real politicians ever come?', zh: '真正的政客会来吗？' },
          keywords: ['politician', 'minister', 'president', 'famous', 'real', 'equal', '政客', '部长', '总统', '名人'],
          reply: [
            { en: 'Of course. I have sat in this water with two ministers and one man who later became very important and then very unimportant again. Nobody stands up. You cannot have rank in swimming trunks.', zh: '当然来。我在这池水里跟两位部长一起泡过，还有一位，后来变得非常重要，再后来又变得非常不重要。谁来了也没人起身。穿着泳裤，哪儿来的官衔。' },
            { en: 'That is the whole secret of this country, if you ask me. It is very hard to be pompous in forty-degree water.', zh: '要我说，这个国家的全部秘密就在这儿：泡在四十度的水里，人很难摆得起架子。' },
          ],
          quote: { en: 'You cannot have rank in swimming trunks.', zh: '穿着泳裤，哪儿来的官衔。' },
        },
      ],
    },
    {
      id: 'beer',
      ask: { en: 'You were going to tell me about the beer.', zh: '您刚才说要讲讲啤酒的事。' },
      keywords: ['beer', 'alcohol', 'drink', 'ban', 'banned', 'prohibition', 'bar', '1989', '啤酒', '酒', '禁酒', '喝酒'],
      reply: [
        { en: 'Ah! Beer was illegal in Iceland until the first of March, 1989. I am not joking. Wine, yes. Spirits, yes. Beer, no. It was thought that beer would make the workers drink every day.', zh: '啊！在冰岛，啤酒一直到1989年3月1日才合法。我没开玩笑。葡萄酒可以，烈酒可以，啤酒不行。当时的想法是，有了啤酒，工人会天天喝。' },
        { en: 'I was a grown man with a mortgage before I could legally buy a beer in my own country. We still celebrate the first of March. Bjórdagurinn. Beer Day. I started coming to this pool the same year, so in my life the two great pleasures have the same birthday.', zh: '我都成家立业、背上房贷了，才能在自己的国家合法地买一瓶啤酒。到现在每年3月1日我们还要庆祝，叫 Bjórdagurinn，“啤酒日”。我也是那一年开始来这个泳池的，所以我人生的两大乐事是同一年生的。' },
      ],
      follow: [
        {
          id: 'bjorliki',
          ask: { en: 'What did people drink before that?', zh: '那之前大家喝什么？' },
          keywords: ['before', 'drank', 'instead', 'bjorliki', 'vodka', '之前', '以前', '代替'],
          reply: [
            { en: 'Bjórlíki. “Like-beer”. The bars took legal alcohol-free pilsner and poured vodka into it. It tasted like a mistake. We drank it with great seriousness.', zh: 'Bjórlíki，“仿啤酒”。酒吧拿合法的无酒精啤酒，往里头兑伏特加。喝起来像一个错误。我们喝得非常认真。' },
          ],
        },
        {
          id: 'tv-thursday',
          ask: { en: 'Any other rules like that?', zh: '还有别的这类规定吗？' },
          keywords: ['rules', 'other', 'television', 'tv', 'thursday', 'july', 'strange', '规定', '电视', '星期四', '奇怪'],
          reply: [
            { en: 'Television! Until 1987 there was no television on Thursdays. None. And for many years, none in the whole month of July. The people at the station needed a holiday, and it was felt that the rest of us should go outside and talk to our families.', zh: '电视！1987年以前，星期四没有电视节目，一点儿都没有。再早的很多年里，整个七月也没有。电视台的人要休假，而且上头认为，其他人也该出门走走，跟家里人说说话。' },
            { en: 'My students never believed this. A whole generation of Icelanders was, they say, conceived on Thursdays.', zh: '我的学生从来不信。据说，冰岛有整整一代人都是星期四怀上的。' },
          ],
        },
      ],
    },
    {
      id: 'swimming',
      ask: { en: 'Does everyone here swim?', zh: '这里人人都会游泳吗？' },
      keywords: ['swim', 'swimming', 'learn', 'school', 'children', 'lessons', '游泳', '学校', '孩子', '学'],
      reply: [
        { en: 'By law. Every child in Iceland must learn to swim at school, since around 1940. You do not finish school otherwise.', zh: '法律规定的。大约从1940年起，冰岛的每个孩子都必须在学校学会游泳，不然毕不了业。' },
        { en: 'And the reason is a sad one. For centuries we were a nation of fishermen who could not swim. Men drowned in the harbour, twenty metres from their own doorstep. So we dug pools wherever hot water came out of the ground. Now, look at us. Otters.', zh: '原因说来叫人难过。几百年里，我们是一个不会游泳的渔民国家。男人淹死在港里，离自家门口只有二十米。于是哪儿的地里冒热水，我们就在哪儿挖泳池。现在你看看我们，一群水獭。' },
      ],
    },
    {
      id: 'small-country',
      ask: { en: 'Does everyone really know everyone?', zh: '这里真的谁都认识谁吗？' },
      keywords: ['small', 'everyone', 'know', 'population', 'related', 'cousin', 'family', '认识', '人口', '亲戚', '小国'],
      reply: [
        { en: 'We are not four hundred thousand people. That is one medium suburb of a real city, with its own language, a parliament, a football team and a symphony orchestra. So yes. If I do not know a man, I know his aunt.', zh: '我们全国还不到四十万人，放在一座真正的大城市，只够一个中等的郊区。可我们有自己的语言、议会、足球队和交响乐团。所以是的，一个人我要是不认识，那我一定认识他姑妈。' },
        { en: 'It makes us polite in traffic. You never know who you will be sitting next to in the tub tomorrow.', zh: '这让我们开车的时候都很客气。谁知道明天在池子里坐你旁边的是谁呢。' },
      ],
      follow: [
        {
          id: 'genealogy',
          ask: { en: 'Isn’t that awkward for dating?', zh: '那谈恋爱岂不是有点尴尬？' },
          keywords: ['dating', 'date', 'related', 'app', 'cousin', 'genealogy', 'love', '恋爱', '约会', '亲戚', '家谱'],
          reply: [
            { en: 'Ha! There is a database, Íslendingabók, the Book of Icelanders. Nearly everybody who has ever lived here is in it, back to the settlement. You type in two names and it tells you how you are related. Not whether. How.', zh: '哈！我们有个数据库，叫 Íslendingabók，“冰岛人之书”。从最早的定居者算起，在这儿生活过的人几乎都收在里面。输入两个名字，它就告诉你俩是什么亲戚。注意，不是“是不是”，是“是什么”。' },
            { en: 'Some students even made a phone app from it for young people on a Saturday night. My wife and I looked ourselves up. Seventh cousins. In Iceland, that counts as strangers.', zh: '后来还有几个大学生拿它做了个手机应用，给星期六晚上出去玩的年轻人用。我和我太太也查过，我们是第七代的表亲。在冰岛，这就算陌生人了。' },
          ],
        },
      ],
    },
    {
      id: 'books',
      ask: { en: 'What do you do when you’re not in the tub?', zh: '不泡池子的时候，您做什么？' },
      keywords: ['book', 'books', 'write', 'writing', 'read', 'retired', 'hobby', 'sagas', '书', '写', '读', '退休', '萨迦'],
      reply: [
        { en: 'I am writing a book. Do not look impressed, everybody here is. We have a saying, að ganga með bók í maganum: to walk around with a book in your stomach. Every Icelander is pregnant with one.', zh: '我在写一本书。别露出佩服的表情，这儿人人都在写。我们有句俗话，að ganga með bók í maganum，“肚子里揣着一本书走路”。每个冰岛人都怀着一本。' },
        { en: 'And most of them come out in November, in time for Christmas. A book is the proper Christmas present. On the twenty-fourth the whole country is in bed by ten, reading.', zh: '这些书大多赶在十一月出版，好给圣诞节用。书才是正经的圣诞礼物。到了二十四号那天晚上，全国人民十点就上了床，都在读书。' },
      ],
      follow: [
        {
          id: 'his-book',
          ask: { en: 'What is yours about?', zh: '您的书写的是什么？' },
          keywords: ['yours', 'about', 'subject', 'priest', 'history', '您的书', '关于', '内容'],
          reply: [
            { en: 'A country priest in the eighteen-seventies who kept a weather diary for forty-one years and never once wrote down how he felt. I have been working on it for eleven years. I am now at 1874. The priest was faster.', zh: '写的是十九世纪七十年代的一位乡村牧师，他记了四十一年的天气日记，一次也没写过自己心情如何。这本书我写了十一年，现在写到1874年。牧师本人比我快。' },
          ],
        },
      ],
    },
    {
      id: 'tub-weather',
      ask: { en: 'Do you come even in a storm?', zh: '刮风下雪您也来吗？' },
      keywords: ['storm', 'snow', 'weather', 'wind', 'cold', 'winter', 'rain', 'hat', '风暴', '下雪', '天气', '冷', '帽子'],
      reply: [
        { en: 'Especially in a storm. In sunshine the tub is merely pleasant. In a snowstorm it is a philosophical position. Your body is in Italy and your head is in Greenland.', zh: '越是那种天越要来。出太阳的时候，泡池子不过是舒服。暴风雪里泡，那就是一种哲学立场了：身子在意大利，脑袋在格陵兰。' },
        { en: 'The only rule is the hat. A wool hat, in the water. You will see grown men in swimming trunks and bobble hats and after a week it will look entirely correct to you.', zh: '唯一的规矩是帽子。戴着毛线帽下水。你会看见一个个大男人穿着泳裤、顶着带绒球的帽子，过一个星期，你就觉得这再正常不过了。' },
      ],
      quote: { en: 'Your body is in Italy and your head is in Greenland.', zh: '身子在意大利，脑袋在格陵兰。' },
    },
    {
      id: 'advice',
      ask: { en: 'As a teacher: how should I see your country?', zh: '以老师的身份说说，我该怎么看这个国家？' },
      keywords: ['advice', 'see', 'travel', 'recommend', 'ring', 'road', 'how', 'tip', '建议', '怎么玩', '推荐', '环岛'],
      if: { minMet: 1 },
      reply: [
        { en: 'Slowly, and not all of it. People land, drive the whole Ring Road in six days and see Iceland through a windscreen. They can tell you where every petrol station is.', zh: '慢慢看，而且别想着看全。有的人一落地，六天开完整条环岛公路，冰岛全是隔着挡风玻璃看的。每个加油站在哪儿，他们倒是一清二楚。' },
        { en: 'Pick one piece of coast. Stay until you have had three kinds of weather there and have been bored once. Then you will have seen something. And come to the pool. You have already worked that part out.', zh: '挑一段海岸住下来，住到你在那儿赶上过三种天气，还无聊过一回。那时候你才算真看见了点什么。还有，要来泳池。这一条你自己已经悟出来了。' },
      ],
      quote: { en: 'Stay until you have had three kinds of weather there and have been bored once. Then you will have seen something.', zh: '住到你在那儿赶上过三种天气，还无聊过一回。那时候你才算真看见了点什么。' },
    },
  ],
  fallback: [
    { en: 'An excellent question, which I shall refer to committee. The committee sits tomorrow at half past six, in this tub.', zh: '问得好，我提交委员会审议。委员会明早六点半开会，就在这个池子里。' },
    { en: 'That is after 1944, and so, strictly speaking, current affairs. I only do history.', zh: '这是1944年以后的事了，严格说属于时事。我只管历史。' },
    { en: 'I do not know, and I was a teacher, so it hurts me to say so. Ask me something else quickly.', zh: '我不知道。我当过老师，说出这三个字很难受。快问点别的。' },
  ],
  farewell: [
    { en: 'Off you go. Dry your hair, the wind is not sentimental.', zh: '去吧。把头发擦干，这儿的风可不讲情面。' },
    { en: 'Bless bless! Parliament sits again at half past six. Attendance is not compulsory but it is noticed.', zh: 'Bless bless！“议会”明早六点半复会。出席不强制，但缺席会被记住。' },
    { en: 'Go well. And if anyone asks, we solved it.', zh: '慢走。要是有人问起，就说我们已经解决了。' },
  ],
};

const birna: NpcDef = {
  id: 'birna',
  name: { en: 'Birna Ólafsdóttir', zh: '比尔娜·奥拉夫斯多蒂尔' },
  role: { en: 'Coach driver, south coast', zh: '大巴司机，跑南岸线' },
  bio: {
    en: 'Grew up in Vík, under a glacier with a volcano inside it, and has driven Route 1 along the south coast for twenty-four years. Counts her passengers twice at Reynisfjara. Has never been heard to raise her voice or to say anything she did not mean.',
    zh: '在维克长大，头顶上是一座肚子里藏着火山的冰川。在南岸的一号公路上开了二十四年车。到了黑沙滩，她要把乘客清点两遍。没人听她提高过嗓门，也没人听她说过一句不作数的话。',
  },
  voice: 'Completely deadpan; short flat statements, the joke is never signalled; safety instructions and humour delivered in the same tone.',
  where: [
    { loc: 'bsi', slots: ['dawn', 'morning'], x: 44, y: 58 },
    { loc: 'seljalandsfoss', slots: ['afternoon'], x: 60, y: 62 },
    { loc: 'reynisfjara', slots: ['sunset', 'evening'], x: 28, y: 62 },
  ],
  greet: {
    first: {
      en: 'Good day. I am Birna, I drive. The weather today is weather. The seatbelt is the law and also a good idea. Any questions, ask now, while I am still in a good mood.',
      zh: '你好。我叫比尔娜，开车的。今天的天气是“有天气”。系安全带是法律规定，也是个好主意。有问题现在问，趁我心情还不错。',
    },
    again: [
      { en: 'You again. Good. I had you down as a person who comes back to the bus on time. I am rarely wrong.', zh: '又是你。很好。我早看出你是会准时回到车上的那种人。我很少看走眼。' },
      { en: 'Hello. Still dry? No. Nobody ever is. It was a polite question.', zh: '你好。身上还干着吗？没有。从来没人是干的。我就是客气一问。' },
      { en: 'I remember you. You asked sensible questions. It was a nice change.', zh: '我记得你。你问的问题都挺正常，这让我耳目一新。' },
    ],
    bySlot: {
      dawn: { en: 'Good morning. The coffee in there is bad but it is hot. In this country, that is two stars out of two.', zh: '早上好。里头的咖啡不好喝，但是烫。在这个国家，这就算满分两颗星拿了两颗。' },
      sunset: { en: 'There you are. Stay on the dry sand. I am counting heads in twenty minutes and I like my numbers to match.', zh: '你在这儿。待在干沙上。二十分钟后我点人数，我喜欢数字对得上。' },
    },
    rain: { en: 'It is raining sideways. That is fine. It means the bus is still upright.', zh: '雨是横着下的。没事，这说明车还立着。' },
  },
  topics: [
    {
      id: 'road',
      ask: { en: 'How is the road today?', zh: '今天路况怎么样？' },
      keywords: ['road', 'wind', 'closed', 'weather', 'drive', 'driving', 'storm', 'safe', '路况', '公路', '风', '封路', '开车'],
      reply: [
        { en: 'Open. For now. Here we do not ask if it is cold, we ask how many metres per second. Under fifteen, nothing. Twenty, I hold the wheel with both hands. Over twenty-five under the mountains, I stay home and so does everybody with sense.', zh: '通着。暂时通着。在这儿，我们不问冷不冷，只问风速每秒多少米。十五以下，不算事。到了二十，我两只手握方向盘。山脚下超过二十五，我就不出车了，有脑子的人都不出。' },
        { en: 'There is a website with every road in the country on it, green, yellow, red. Icelanders look at it before they look at their children in the morning.', zh: '有个网站，全国每一条路都在上面，绿的、黄的、红的。冰岛人早上先看它，再看自己的孩子。' },
      ],
      effects: [{ t: 'culture', id: 'wind-roads' }],
      follow: [
        {
          id: 'worst-wind',
          ask: { en: 'What is the worst you have driven in?', zh: '您开过最糟的天气是什么样？' },
          keywords: ['worst', 'bad', 'storm', 'sand', 'sandstorm', 'paint', '最糟', '沙暴', '风暴', '油漆'],
          reply: [
            { en: 'East of Vík there is a plain of black sand. When the wind gets hold of it, it takes the paint off a car. One side only. I have seen a rental car come through that was white on the left and bare metal on the right.', zh: '维克往东有一大片黑沙平原。风一旦把沙卷起来，能把车漆打掉，而且只打一边。我见过一辆租来的车开过来，左边是白的，右边是光秃秃的铁皮。' },
            { en: 'The driver wanted to know if this was normal. I said yes.', zh: '司机问我这正常吗。我说正常。' },
          ],
        },
        {
          id: 'car-doors',
          ask: { en: 'Any advice if I rent a car?', zh: '我要是租车，有什么要注意的？' },
          keywords: ['rent', 'car', 'door', 'advice', 'drive', 'park', '租车', '车门', '建议', '停车'],
          reply: [
            { en: 'One thing. The door. Park with the nose into the wind. Open the door with two hands, one on the handle, one on the door itself. Otherwise the wind opens it for you, all the way, and then a little further than it goes.', zh: '就一条：车门。停车时车头顶着风。开门用两只手，一只拉把手，一只扶着门。不然风会替你开，一开到底，然后再比“到底”多开一点。' },
            { en: 'This is the most expensive thing tourists do here, and they do it every day.', zh: '这是游客在这儿干的最费钱的一件事，而且天天有人干。' },
          ],
          quote: { en: 'Otherwise the wind opens it for you, all the way, and then a little further than it goes.', zh: '不然风会替你开，一开到底，然后再比“到底”多开一点。' },
        },
      ],
    },
    {
      id: 'beach',
      ask: { en: 'Is the black beach really dangerous?', zh: '黑沙滩真有那么危险吗？' },
      keywords: ['beach', 'dangerous', 'danger', 'waves', 'sneaker', 'reynisfjara', 'sea', 'safe', '沙滩', '危险', '浪', '海', '安全'],
      reply: [
        { en: 'Yes. It does not look it, that is the problem. Ten waves stop in the same place. People walk down to that line and turn round for a photograph. The eleventh comes thirty metres further up the beach, fast, to the knees, and then it pulls.', zh: '真的。问题就在于它看着不像。十道浪都停在同一条线上，人们就走到那条线，转过身去拍照。第十一道浪要多冲上来三十米，很快，没到膝盖，然后往回拽。' },
        { en: 'The water is about five degrees and there is no land between here and Antarctica to slow anything down. So. Dry sand only. Never turn your back to the sea. And if your hat blows in, it is the sea’s hat now.', zh: '海水只有五度上下，从这儿到南极洲之间没有一块陆地能把浪挡一挡。所以，只站干沙。永远别拿背对着海。帽子要是被吹进去了，那就是海的帽子了。' },
      ],
      effects: [{ t: 'culture', id: 'sneaker-waves' }],
      quote: { en: 'Never turn your back to the sea. And if your hat blows in, it is the sea’s hat now.', zh: '永远别拿背对着海。帽子要是被吹进去了，那就是海的帽子了。' },
      follow: [
        {
          id: 'beach-seen',
          ask: { en: 'Have you seen it happen?', zh: '您亲眼见过出事吗？' },
          keywords: ['seen', 'happen', 'accident', 'died', 'rescue', '见过', '出事', '事故', '救'],
          reply: [
            { en: 'I have seen people knocked down and dragged, and other people run in to hold on to them. I have not lost a passenger. Other people have. That is all I want to say about it.', zh: '我见过人被打倒、被往海里拖，旁边的人冲上去死死拽住。我的乘客一个都没丢过。别人丢过。这事我只想说到这儿。' },
            { en: 'So I count you when you get off and I count you when you get on. If the numbers are different, we do not leave.', zh: '所以你们下车我数一遍，上车我再数一遍。数字要是不一样，车就不走。' },
          ],
        },
      ],
    },
    {
      id: 'vik',
      ask: { en: 'Are you from the south coast?', zh: '您是南岸人吗？' },
      keywords: ['from', 'born', 'vik', 'grew', 'home', 'village', 'katla', 'volcano', '哪里人', '老家', '维克', '火山', '卡特拉'],
      reply: [
        { en: 'Vík. A few hundred people, one church on a hill, rain. Above the village is a glacier and under the glacier is a volcano called Katla. When she goes, the ice melts and comes down as a flood.', zh: '维克人。几百口人，山坡上一座教堂，老下雨。村子上头是冰川，冰川底下有座火山，叫卡特拉。它要是喷了，冰一化，洪水就冲下来。' },
        { en: 'So in school we practised. The siren goes, everybody walks up to the church. It is the highest building. I have been to that church more often for Katla than for God.', zh: '所以我们上学的时候就得演习。警报一响，全村人走上山去教堂，那是村里地势最高的房子。我为了卡特拉上那座教堂的次数，比为了上帝还多。' },
      ],
      follow: [
        {
          id: 'katla-afraid',
          ask: { en: 'Doesn’t that frighten you?', zh: '您不害怕吗？' },
          keywords: ['afraid', 'frighten', 'scared', 'fear', 'overdue', 'erupt', '害怕', '怕', '喷发'],
          reply: [
            { en: 'The last big one was 1918. They say she is overdue. She has been overdue my whole life. So am I, for most things.', zh: '上一次大喷发是1918年。都说它早该喷了。我活了多久，它就“早该喷了”多久。我自己也是，大多数事情都早该办了。' },
            { en: 'You cannot be afraid for fifty years. You get tired. You keep petrol in the car and you know where the church is.', zh: '人没法连着害怕五十年，会累的。油箱里留着油，知道教堂在哪儿，就够了。' },
          ],
          quote: { en: 'You cannot be afraid for fifty years. You keep petrol in the car and you know where the church is.', zh: '人没法连着害怕五十年。油箱里留着油，知道教堂在哪儿，就够了。' },
        },
        {
          id: 'before-driving',
          ask: { en: 'Have you always driven?', zh: '您一直是开车的吗？' },
          keywords: ['always', 'job', 'before', 'work', 'driver', 'years', '一直', '以前', '工作', '司机'],
          reply: [
            { en: 'Before this I worked at the wool factory in Vík, on the knitting machines. Eight hours inside, looking at sweaters. Now I am eight hours inside looking at glaciers. The pay is about the same. The view is better.', zh: '之前我在维克的毛纺厂看针织机，一天八小时待在屋里，盯着毛衣。现在一天八小时待在车里，盯着冰川。工资差不多，风景好一些。' },
          ],
        },
      ],
    },
    {
      id: 'eyjafjallajokull',
      ask: { en: 'How do you say the name of that volcano?', zh: '那座火山的名字到底怎么念？' },
      keywords: ['volcano', 'eyjafjallajokull', 'pronounce', 'name', 'say', '2010', 'ash', 'eruption', '火山', '怎么念', '发音', '火山灰', '名字'],
      reply: [
        { en: 'Eyjafjallajökull. AY-ya-fyat-la-yuh-kutl. It is three small words. Eyja, islands. Fjalla, mountains. Jökull, glacier. The glacier of the mountains that look at the islands. See, now it is easy.', zh: 'Eyjafjallajökull。“埃亚—菲亚德拉—约库德尔”。其实是三个小词：eyja，岛；fjalla，山；jökull，冰川。望着群岛的那些山上的冰川。你看，这不就简单了。' },
        { en: 'No. Again. No. It is fine. In 2010 I listened to every newsreader in the world try. It was the best month of my life.', zh: '不对，再来。不对。算了，没关系。2010年，全世界的新闻主播轮着念这个词，我一个不落都听了。那是我这辈子最开心的一个月。' },
      ],
      follow: [
        {
          id: 'ash',
          ask: { en: 'What was the eruption like down here?', zh: '喷发的时候，这一带是什么样子？' },
          keywords: ['ash', 'eruption', 'like', 'farms', 'dark', '2010', '火山灰', '喷发', '农场', '天黑'],
          reply: [
            { en: 'Europe lost its flights for a week. The farms under the mountain lost the daylight. Ash came down like grey snow that does not melt. At noon it was dark, and the horses stood in it and did not know which way to face.', zh: '欧洲停了一个星期的航班。山脚下的农场丢的是白天。火山灰落下来，像不会化的灰色的雪。大中午天是黑的，马站在灰里，不知道该把头朝哪边。' },
            { en: 'The farmers washed everything, ploughed the ash in and went on. Some of them say the grass has never been better. That is as close as a farmer here comes to being pleased.', zh: '农场的人把所有东西冲洗一遍，把灰犁进地里，日子接着过。有几位说草从来没长得这么好过。这儿的农民说出这种话，就算是相当高兴了。' },
          ],
        },
      ],
    },
    {
      id: 'tourists',
      ask: { en: 'What is the strangest thing a passenger has asked?', zh: '乘客问过您最离谱的问题是什么？' },
      keywords: ['tourists', 'passengers', 'strange', 'funny', 'question', 'asked', 'stupid', '游客', '乘客', '离谱', '好笑', '问题'],
      reply: [
        { en: '“What time do you turn on the northern lights?” I said nine. He set an alarm.', zh: '“你们几点开北极光？”我说九点。他定了个闹钟。' },
        { en: 'Also: “Where do you keep the puffins in winter?” and “Is the island there all year?” I answer everything. It is in my contract.', zh: '还有：“冬天你们把海鹦收在哪儿？”以及“这个岛一年四季都在这儿吗？”我有问必答，合同里写着的。' },
      ],
      follow: [
        {
          id: 'worst-habit',
          ask: { en: 'And what annoys you most?', zh: '那最让您头疼的是什么？' },
          keywords: ['annoy', 'worst', 'habit', 'hate', 'stop', 'photo', '头疼', '讨厌', '停车', '拍照'],
          reply: [
            { en: 'Stopping on the road. Route 1 has one lane each way and no shoulder. Someone sees a horse, a rainbow, a nice cloud, and stops. In the lane. Gets out. Leaves the door open.', zh: '在路中间停车。一号公路一边只有一条车道，没有路肩。有人看见一匹马、一道彩虹、一朵好看的云，就停下了。停在车道上。人下去了，车门还敞着。' },
            { en: 'I am driving fourteen tonnes. It does not stop like a hire car. Please find a lay-by. The horse will still be there. They do not have appointments.', zh: '我开的这辆车十四吨重，不像租来的小车说停就停。请找个停车带再停。马不会跑的，它们又没有约。' },
          ],
        },
      ],
    },
    {
      id: 'horses',
      ask: { en: 'Tell me about the horses along the road.', zh: '路边那些马，能给我讲讲吗？' },
      keywords: ['horse', 'horses', 'pony', 'ponies', 'ride', 'riding', 'tolt', '马', '小马', '骑马'],
      reply: [
        { en: 'First: horse. Not pony. They are small, yes. Do not mention it. They came on the settlers’ ships eleven hundred years ago and no other horse has been allowed in since.', zh: '第一，那是马，不是矮种马。个头是小，但别提这个。一千一百年前它们坐着定居者的船来的，从那以后，别的马一匹也不许进来。' },
        { en: 'They have a gait other horses do not have. Tölt. Very fast, very smooth. The farmers show it by riding with a full glass of beer. They do not spill. I have seen farmers spill more standing still.', zh: '它们会一种别的马不会的步法，叫 tölt，又快又稳。农场主演示的时候，端着一满杯啤酒骑，一滴不洒。我见过这些农场主站着不动时洒得还多些。' },
      ],
      follow: [
        {
          id: 'horses-return',
          ask: { en: 'No horse allowed in at all?', zh: '一匹都不许进来？' },
          keywords: ['allowed', 'import', 'return', 'export', 'abroad', 'law', '进口', '回来', '出国', '法律'],
          reply: [
            { en: 'None. And if an Icelandic horse leaves, for a competition, for a buyer in Germany, it can never come back. They have no defence against the diseases out there. So when a rider takes his best horse abroad to the championships, he says goodbye at the airport. Properly.', zh: '一匹都不行。冰岛马要是出了国，不管是去比赛，还是卖给德国的买主，就永远不能回来了。外面的那些马病，它们一点抵抗力都没有。所以骑手带着自己最好的马出国参加锦标赛，是要在机场告别的，认认真真地告别。' },
          ],
        },
      ],
    },
    {
      id: 'elves',
      ask: { en: 'Do you believe in elves?', zh: '您相信有精灵吗？' },
      keywords: ['elves', 'elf', 'hidden', 'people', 'believe', 'trolls', 'folklore', 'huldufolk', '精灵', '隐形人', '相信', '巨怪', '传说'],
      reply: [
        { en: 'No.', zh: '不信。' },
        { en: 'But I would not move their rock either. Some years ago they built a road through a lava field near Reykjavik and there was a rock in the way that people said was an elf church. They did not blast it. They lifted it with a crane and put it down nicely to one side.', zh: '不过他们的石头我也不会去动。前些年，雷克雅未克附近修一条穿过熔岩地的路，路中间挡着一块石头，有人说那是精灵的教堂。施工队没有炸它，用吊车把它吊起来，好好地放到了一边。' },
        { en: 'Nobody on that site believed in elves. They just did not want to be the one who found out.', zh: '那个工地上没有一个人信精灵。只是谁也不想当那个验证的人。' },
      ],
      quote: { en: 'Nobody on that site believed in elves. They just did not want to be the one who found out.', zh: '那个工地上没有一个人信精灵。只是谁也不想当那个验证的人。' },
    },
    {
      id: 'secret',
      ask: { en: 'Is there anywhere the coaches don’t stop?', zh: '有没有大巴不停的地方？' },
      keywords: ['secret', 'hidden', 'quiet', 'coaches', 'crowds', 'recommend', 'hot', 'spring', 'pool', 'local', '秘密', '清静', '人少', '推荐', '温泉', '泳池'],
      reply: [
        { en: 'Hm. You came back to the bus on time. All right.', zh: '嗯。你是准时回到车上的。行吧。' },
        { en: 'Between the waterfall and Vík there is a farm road into a valley. You walk twenty minutes up the river, over stones, and there is a swimming pool. Built in 1923, against the mountain. Seljavallalaug. No ticket, no shop, nobody selling you a puffin.', zh: '从瀑布到维克的半路上，有条农场的小路拐进一个山谷。你沿着河往上走二十分钟，踩着石头过去，那儿有一座泳池，1923年贴着山修的，叫 Seljavallalaug。不收票，没有商店，没人向你兜售海鹦。' },
        { en: 'I will mark it on your map. Take a towel, and do not tell the whole internet.', zh: '我给你在地图上标出来。带条毛巾，别告诉全互联网。' },
      ],
      effects: [
        { t: 'reveal', loc: 'seljavallalaug' },
        { t: 'note', text: { en: 'Birna marked a place on my map: Seljavallalaug, a 1923 swimming pool up a valley between the waterfall and Vík. Twenty minutes on foot along the river. Bring a towel.', zh: '比尔娜在我的地图上标了一个地方：Seljavallalaug，一座1923年修的泳池，藏在瀑布和维克之间的山谷里。沿着河步行二十分钟。记得带毛巾。' } },
      ],
      follow: [
        {
          id: 'secret-warm',
          ask: { en: 'Is the water warm?', zh: '水是热的吗？' },
          keywords: ['warm', 'hot', 'water', 'temperature', 'cold', '热', '暖', '水温', '凉'],
          reply: [
            { en: 'Warm is a strong word. It is warmer than the air. There is one corner where the hot water comes in. You will find it, because everybody else is already standing in it.', zh: '“热”这个词用得有点重。它比空气暖和。有一个角是热水流进来的地方。你一找就找得到，因为所有人都已经站在那儿了。' },
            { en: 'And it is green. That is algae. It is slippery and it is harmless. This is not a spa. This is a pool that some farmers built so their children would not drown.', zh: '还有，水是绿的，那是青苔，滑，但没有害处。这不是什么水疗中心，这是几个农民为了不让自家孩子淹死而修的泳池。' },
          ],
        },
      ],
    },
  ],
  fallback: [
    { en: 'I do not know. I drive the bus. The bus does not know either.', zh: '不知道。我是开车的。车也不知道。' },
    { en: 'That is not on my route.', zh: '这个不在我的线路上。' },
    { en: 'Ask me again at the next stop. I will not know then either, but you will have seen a waterfall.', zh: '到下一站再问我吧。到时候我还是不知道，但你至少看过一道瀑布了。' },
  ],
  farewell: [
    { en: 'Fine. Hold the door with two hands.', zh: '好。开车门记得用两只手。' },
    { en: 'Bless. Be back at the time I said. Not the time you think I said.', zh: 'Bless。按我说的时间回来，不是按你以为我说的时间。' },
    { en: 'Go and look. I will be here. The bus and I do not wander off.', zh: '去看吧。我就在这儿。我和车都不乱跑。' },
  ],
};

const kenji: NpcDef = {
  id: 'kenji',
  name: { en: 'Kenji Mori', zh: '森健二' },
  role: { en: 'Fellow traveller, aurora chaser', zh: '同路的旅人，追极光的人' },
  bio: {
    en: 'A retired railway timetable planner from Kyoto on his fourth trip to Iceland. For thirty-eight years he made trains arrive on the second; now he waits, with a tripod and a thermos of roasted tea, for the one thing he has met that keeps no timetable.',
    zh: '从京都来的退休铁路运行图编制员，这是他第四次来冰岛。三十八年里，他让列车分秒不差地进站。现在他带着三脚架和一壶焙茶，等待他这辈子遇到的唯一一样没有时刻表的东西。',
  },
  voice: 'Gentle, precise English with careful pauses; states numbers exactly; self-mocking, quietly delighted; apologises before disagreeing.',
  where: [
    { loc: 'grotta', slots: ['sunset', 'evening', 'night'], x: 30, y: 58 },
    { loc: 'skolavordustigur', slots: ['morning', 'afternoon'], x: 70, y: 60 },
  ],
  greet: {
    first: {
      en: 'Ah, hello. Excuse me, you also have the face of someone who checked the cloud forecast this morning. I am Mori. Kenji. I am, I am afraid, a little obsessed with the sky here.',
      zh: '啊，你好。恕我冒昧，你这神情，也像是今天早上查过云量预报的人。我姓森，森健二。说来惭愧，我对这里的天空有点着迷。',
    },
    again: [
      { en: 'Ah, my colleague in waiting. Good. Two people waiting is called company. One person is only an old man with a tripod.', zh: '啊，我的“等待同事”来了。太好了。两个人一起等，叫作伴；一个人等，只是个带着三脚架的老头子。' },
      { en: 'Hello again. I wrote you in my notebook: “met a traveller, sensible shoes.” It is a high compliment in my notebook.', zh: '又见面了。我在本子上记了你一笔：“遇一旅人，鞋子很实用。”在我的本子里，这是相当高的评价。' },
      { en: 'You came. I saved a little tea, in case. It is still hot. This thermos is the most reliable thing I own.', zh: '你来了。我特意留了一点茶，以防万一。还是烫的。这只保温壶是我所有东西里最靠得住的。' },
    ],
    bySlot: {
      morning: { en: 'Good morning. I am doing my paperwork: last night’s sky, written down. The cinnamon roll is for morale.', zh: '早上好。我正在做案头工作，把昨晚的天空记下来。这个肉桂卷是用来鼓舞士气的。' },
      night: { en: 'Shh. Not because of noise. I just feel one should be quiet at this hour. Welcome. North is that way.', zh: '嘘。倒不是怕吵，只是觉得这个钟点应该安静一点。欢迎。北边在那头。' },
    },
    rain: { en: 'Ah. Cloud cover one hundred percent. Tonight I am only a man standing in the rain. Still, one must attend.', zh: '啊，云量百分之百。今晚我只是一个站在雨里的人。不过，到还是要到的。' },
  },
  topics: [
    {
      id: 'why',
      ask: { en: 'What brings you to Iceland?', zh: '您为什么来冰岛？' },
      keywords: ['why', 'iceland', 'here', 'trip', 'aurora', 'northern', 'lights', 'come', '为什么', '冰岛', '极光', '北极光', '旅行'],
      reply: [
        { en: 'The aurora. This is my fourth visit. On the first three I spent nineteen nights outdoors in total and saw cloud, snow, cloud, and one very fine lighthouse.', zh: '为了极光。这是我第四次来。前三次，我在户外一共守了十九个晚上，看到的是云、雪、云，还有一座非常不错的灯塔。' },
        { en: 'My friends ask why I do not give up. I tell them: for thirty-eight years everything I waited for arrived exactly on time. It is interesting, at my age, to wait for something that owes me nothing.', zh: '朋友们问我怎么还不死心。我说，三十八年里，我等的每一样东西都分秒不差地到了。到了这把年纪，等一样什么都不欠我的东西，倒很有意思。' },
      ],
      quote: { en: 'It is interesting, at my age, to wait for something that owes me nothing.', zh: '到了这把年纪，等一样什么都不欠我的东西，倒很有意思。' },
    },
    {
      id: 'forecast',
      ask: { en: 'How do you read the aurora forecast?', zh: '极光预报要怎么看？' },
      keywords: ['forecast', 'kp', 'predict', 'cloud', 'tonight', 'chance', 'when', 'app', '预报', '云量', '今晚', '几率', '什么时候'],
      reply: [
        { en: 'There are two questions, and people only ask the first one. First: is the aurora active? That is the number from zero to nine. Here, even a two or a three is enough, because Iceland sits directly under the ring.', zh: '其实是两个问题，大家往往只问头一个。第一：极光活跃吗？那是一个从0到9的数字。在这里，哪怕是2或者3也够了，因为冰岛正好坐在极光带的底下。' },
        { en: 'Second: can you see the sky at all? The Icelandic weather office has a cloud map. Green is cloud. White is clear sky. You are looking for a white hole, and then you go and stand under the hole.', zh: '第二：到底看不看得见天？冰岛气象局有一张云量图，绿色是云，白色是晴空。你要找的是一个白色的窟窿，然后去站在那个窟窿底下。' },
        { en: 'The second question is the one that has defeated me nineteen times.', zh: '打败了我十九次的，是第二个问题。' },
      ],
      effects: [{ t: 'culture', id: 'aurora' }],
      follow: [
        {
          id: 'naked-eye',
          ask: { en: 'Does it really look like the photographs?', zh: '真的和照片上一样吗？' },
          keywords: ['look', 'photographs', 'photos', 'real', 'eye', 'colour', 'color', 'green', '照片', '肉眼', '颜色', '绿色', '真的'],
          reply: [
            { en: 'I must be honest. Often, no. A quiet aurora looks to the eye like a thin grey cloud that should not be there. Then it moves, in a way cloud does not move, and you know.', zh: '得说实话，很多时候不一样。安静的极光，肉眼看上去像一片不该在那儿的灰色薄云。然后它动了，云是不会那样动的，于是你就明白了。' },
            { en: 'The camera collects light for ten seconds and shows green. Our eyes at night see mostly in grey. When it is strong, then yes, green, and the lower edge sometimes pink. But I think the grey one is the more mysterious.', zh: '相机攒上十秒钟的光，拍出来是绿的。人的眼睛在夜里看到的大多是灰色。极光强的时候，是的，绿色，下边缘有时还带一点粉。不过我倒觉得，灰色的那种更神秘。' },
          ],
          quote: { en: 'A quiet aurora looks like a thin grey cloud that should not be there. Then it moves, in a way cloud does not move, and you know.', zh: '安静的极光像一片不该在那儿的灰色薄云。然后它动了，云是不会那样动的，于是你就明白了。' },
        },
        {
          id: 'camera',
          ask: { en: 'How should I photograph it?', zh: '该怎么拍？' },
          keywords: ['camera', 'photograph', 'photo', 'settings', 'tripod', 'phone', 'iso', 'shoot', '相机', '拍', '参数', '三脚架', '手机'],
          reply: [
            { en: 'Something steady: a tripod, or a rock. Widest lens, widest aperture. ISO about 1600. Five to ten seconds. Focus by hand on a star, because the camera will hunt in the dark and find nothing. A phone in night mode, leaned on a stone, does surprisingly well.', zh: '先要稳：三脚架，或者一块石头。用最广的镜头，最大的光圈，感光度1600上下，曝光五到十秒。对焦要手动对着一颗星星，不然相机在黑暗里找来找去，什么也找不到。手机开夜景模式，靠在石头上，效果意外地不错。' },
            { en: 'And then, please, take three pictures and stop. I have watched people see the whole aurora through a screen the size of a business card.', zh: '然后，拜托，拍三张就停手。我见过有人从头到尾都是隔着一块名片大小的屏幕看完极光的。' },
          ],
        },
      ],
    },
    {
      id: 'timetable',
      ask: { en: 'What did you do before you retired?', zh: '您退休前是做什么的？' },
      keywords: ['work', 'job', 'retired', 'before', 'railway', 'train', 'trains', 'timetable', '工作', '退休', '铁路', '火车', '时刻表'],
      reply: [
        { en: 'I drew railway timetables, for a private line in Kansai. In Japanese we say daiya, from “diagram”. It is a sheet of slanted lines: every train a line, every crossing of lines a decision.', zh: '我是画列车运行图的，在关西的一家私营铁路。日语里叫ダイヤ，是从英文 diagram 来的。那是一张画满斜线的图，每趟车是一条线，线和线每相交一次，就是一个决定。' },
        { en: 'If a train was more than one minute late, we wrote a report. I wrote very few reports. I am proud of this, and also I think it did something to my character.', zh: '列车晚点超过一分钟，就要写报告。我写过的报告很少。这是我引以为傲的事，不过我想，它对我的性格也造成了一些影响。' },
      ],
      follow: [
        {
          id: 'wife',
          ask: { en: 'What does your family think of all this?', zh: '家里人怎么看您这个爱好？' },
          keywords: ['family', 'wife', 'married', 'home', 'alone', 'think', '家人', '太太', '妻子', '一个人'],
          reply: [
            { en: 'My wife, Sachiko, stays in Kyoto. She says Iceland is my affair and she does not wish to meet her. Every night I send one photograph. Mostly it has been a photograph of cloud.', zh: '我太太幸子留在京都。她说冰岛是我的“外遇”，她不想见这位。我每晚给她发一张照片，绝大多数时候拍的都是云。' },
            { en: 'She replies each time with the same message: “Very nice cloud. Is your neck warm?” Thirty-nine years married. I think this is what love looks like in text.', zh: '她每次都回同一句话：“云很好看。脖子暖和吗？”结婚三十九年了。我想，爱写成文字大概就是这个样子。' },
          ],
          quote: { en: '“Very nice cloud. Is your neck warm?” I think this is what love looks like in text.', zh: '“云很好看。脖子暖和吗？”我想，爱写成文字大概就是这个样子。' },
        },
      ],
    },
    {
      id: 'kyoto',
      ask: { en: 'What is Kyoto like, compared to this?', zh: '跟这里比，京都是什么样的？' },
      keywords: ['kyoto', 'japan', 'home', 'compare', 'city', 'where', 'from', '京都', '日本', '家乡', '比较'],
      reply: [
        { en: 'The opposite, in every way. Kyoto is a bowl. Mountains on three sides, no wind, everything close and arranged and very old. Here there are no walls at all. I think that is why I keep coming. One needs both.', zh: '处处相反。京都是一只碗，三面环山，没有风，一切都近，都安排得妥妥帖帖，都很老。这里呢，一堵墙也没有。大概这就是我一来再来的原因。人两样都需要。' },
        { en: 'If you go, walk along the Kamo river early, before the city wakes. It is the one place in Kyoto with a wide sky. I planned my best timetables there, in my head.', zh: '你要是去，清早趁城市还没醒，沿着鸭川走一走。那是京都唯一能看到开阔天空的地方。我最得意的几张运行图，都是在那儿打的腹稿。' },
      ],
      effects: [{ t: 'suggest', city: 'kyoto' }],
      follow: [
        {
          id: 'bath',
          ask: { en: 'Have you tried the pools here?', zh: '这里的泳池您去过吗？' },
          keywords: ['pool', 'bath', 'onsen', 'sento', 'hot', 'tub', 'swim', '泳池', '温泉', '澡堂', '泡'],
          reply: [
            { en: 'Every day, before dinner. I thought: hot water, outdoors, I understand this, I am Japanese. I was wrong. In a Japanese bath you are silent and you look at a rock. Here a retired teacher explained the whole history of Icelandic beer to me before I had sat down.', zh: '每天晚饭前都去。我原以为，露天的热水嘛，我懂，我是日本人。结果我错了。在日本泡澡，是不出声地盯着一块石头看。在这儿，我还没坐稳，一位退休老师已经把冰岛啤酒的全部历史给我讲了一遍。' },
            { en: 'I enjoyed it very much. Please do not tell anyone in Kyoto.', zh: '我听得非常开心。请千万别告诉京都的任何人。' },
          ],
        },
      ],
    },
    {
      id: 'waiting',
      ask: { en: 'How do you pass all the hours of waiting?', zh: '等那么久，您是怎么打发时间的？' },
      keywords: ['wait', 'waiting', 'hours', 'bored', 'patience', 'time', 'tea', 'pass', '等', '等待', '无聊', '耐心', '茶', '打发'],
      reply: [
        { en: 'I count the lighthouse. I listen to the birds settle. I drink tea. This is hōjicha, roasted, almost no caffeine, so I can still sleep at three in the morning when I give up. Please, have a cup. It is better shared.', zh: '数灯塔闪了几下，听鸟一只只安顿下来，喝茶。这是焙茶，烘焙过的，几乎不含咖啡因，凌晨三点放弃的时候我还睡得着。请喝一杯吧，茶要分着喝才好。' },
        { en: 'I used to think waiting was the empty part before the thing. Now I think this may be the thing. The aurora would be, how do you say, the bonus.', zh: '从前我以为，等待是正事之前那段空白。现在我想，也许等待本身就是正事。至于极光，怎么说呢，算是奖金。' },
      ],
      quote: { en: 'I used to think waiting was the empty part before the thing. Now I think this may be the thing.', zh: '从前我以为，等待是正事之前那段空白。现在我想，也许等待本身就是正事。' },
    },
    {
      id: 'cold',
      ask: { en: 'Aren’t you frozen, standing out here?', zh: '在外面站这么久，您不冷吗？' },
      keywords: ['cold', 'frozen', 'freezing', 'warm', 'clothes', 'dress', 'layers', 'gloves', '冷', '冻', '保暖', '衣服', '穿', '手套'],
      reply: [
        { en: 'I have a system. Three layers below, four above. Two pairs of gloves, the thin ones for the camera. And these: kairo. Small paper packets, you shake them and they are warm for twelve hours. One in each pocket, one at the back of the belt.', zh: '我有一套办法。下身三层，上身四层。手套两副，薄的那副用来摆弄相机。还有这个，暖宝宝。一小包纸袋，摇一摇，能热十二个钟头。左右口袋各一个，后腰再贴一个。' },
        { en: 'Please, take one. I brought sixty. My suitcase is mostly kairo and optimism.', zh: '来，拿一个。我带了六十个。我的行李箱里装的主要是暖宝宝和乐观。' },
      ],
    },
    {
      id: 'others',
      ask: { en: 'Why here, and not a northern-lights tour?', zh: '为什么在这儿等，不去参加极光团？' },
      keywords: ['tour', 'bus', 'group', 'here', 'lighthouse', 'spot', 'place', 'where', '极光团', '大巴', '团', '灯塔', '地点'],
      reply: [
        { en: 'I tried the bus, the first year. Fifty people in a car park, and each time someone checked a phone, everybody’s eyes had to begin again. It takes ten minutes for eyes to learn the dark, and one second to forget.', zh: '第一年我坐过极光团的大巴。五十个人站在一个停车场上，每有一个人看一眼手机，所有人的眼睛都得从头适应。眼睛学会看黑暗要十分钟，忘掉只要一秒。' },
        { en: 'Here it is the end of a city bus line. The town lights are behind you, the north is open sea. It is not the darkest place in Iceland. But I can walk home, and there is a hot foot bath in a rock. I have become practical.', zh: '这儿是一路市内公交的终点。城里的灯光在背后，北面是开阔的海。它不是冰岛最黑的地方，但我走得回住处，石头上还有个热水泡脚池。我现在变得很务实了。' },
      ],
    },
    {
      id: 'last-night',
      ask: { en: 'Any luck since we last spoke?', zh: '上次聊过之后，有收获吗？' },
      keywords: ['luck', 'seen', 'saw', 'last', 'night', 'yesterday', 'success', 'finally', '收获', '看到', '昨晚', '运气', '终于'],
      if: { minMet: 1 },
      reply: [
        { en: 'I will give you the full report. At 23:40, a pale arc in the north, low, like a breath on a window. It lasted twelve minutes. At 23:52, cloud.', zh: '我向你作个完整汇报。23点40分，北边低空出现一道淡淡的弧，像窗玻璃上的一口呵气。持续了十二分钟。23点52分，云来了。' },
        { en: 'I have decided to count it as one half. So the record now stands at nineteen and a half nights without. It is the first time the number has had a fraction. I sent the photograph to Sachiko. She wrote: “Very nice cloud.” She may be right.', zh: '我决定把它算作半次。所以目前的纪录是“十九个半晚上没看到”。这个数字头一回带了小数。照片我发给幸子了，她回：“云很好看。”她说的也许没错。' },
      ],
    },
    {
      id: 'is-that-it',
      ask: { en: 'That pale band over there. Is that it?', zh: '那边那条淡淡的带子，是它吗？' },
      keywords: ['band', 'pale', 'grey', 'look', 'sky', 'north', 'lighthouse', '那边', '带子', '是它吗', '天上', '北边'],
      if: { slots: ['night'], weather: ['clear'] },
      reply: [
        { en: 'Where? Ah. Wait. Do not look at your phone. Wait.', zh: '哪儿？啊。等等。别看手机。等一下。' },
        { en: 'Yes. Do you see the edge? Cloud has no edge like this. And now it is bending, there, to the right of the lighthouse. Oh. Oh, that is very good.', zh: '是的。看见那道边了吗？云没有这样的边。现在它弯过去了，那儿，灯塔的右边。哦。哦，这可太好了。' },
        { en: 'Excuse me. I am not going to photograph this one. I am just going to stand here. Thank you for pointing. After nineteen nights, it took someone else’s eyes.', zh: '抱歉，这一回我不拍了，我就站在这儿看。谢谢你指给我。守了十九个晚上，最后还是靠了别人的眼睛。' },
      ],
      effects: [
        { t: 'culture', id: 'aurora' },
        { t: 'note', text: { en: 'At Grótta, past eleven, the grey band over the lighthouse grew an edge and began to fold. Mr. Mori did not take a single photograph. Neither did I.', zh: '在格罗塔，夜里十一点多，灯塔上方那条灰色的带子长出了一道边，开始慢慢折叠。森先生一张照片也没拍。我也没拍。' } },
      ],
    },
  ],
  fallback: [
    { en: 'Ah, I am sorry. That is outside my timetable. I only know trains and, a little, the sky.', zh: '啊，抱歉，这超出我的运行图了。我只懂列车，再加一点点天空。' },
    { en: 'I do not know. I will write the question in my notebook and think about it tonight. I have plenty of time tonight.', zh: '我不知道。我把这个问题记在本子上，今晚想一想。今晚我有的是时间。' },
    { en: 'Hm. I would only be guessing, and I spent thirty-eight years not guessing.', zh: '嗯。那我就只能猜了，而我有三十八年没猜过任何东西。' },
  ],
  farewell: [
    { en: 'Good night, or good day. Here I am never sure. Keep your neck warm.', zh: '晚安，或者日安，在这儿我总分不清。脖子要保暖。' },
    { en: 'Thank you for the company. If the sky opens, I will think of you, and be a little sorry for you.', zh: '谢谢你陪我。要是待会儿天开了，我会想起你，并且替你感到一点可惜。' },
    { en: 'Until next time. I am here every evening the map shows white. And, to be truthful, most evenings it shows green.', zh: '下次见。云量图上只要是白的，我每晚都在。说实话，是绿的那些晚上我多半也在。' },
  ],
};

/* ───────────────────────── food ───────────────────────── */

const venues: VenueDef[] = [
  {
    id: 'green-shed',
    name: { en: 'Græna Verbúðin (The Green Shed)', zh: '绿棚屋海鲜小馆' },
    loc: 'harbour',
    intro: {
      en: 'One of the old fishermen’s sheds on the quay, painted sea-green, with a blackboard by the door and steam on the inside of the windows. You order at the counter, take a number on a wooden block, and find a place at a long table among oilskins and anoraks.',
      zh: '码头上一排旧渔棚中的一间，漆成海绿色，门边立着小黑板，窗玻璃里面蒙着一层水汽。在柜台点菜，领一块写着号码的小木牌，然后在长桌边找个位子，左右不是油布雨衣就是冲锋衣。',
    },
    seats: [
      {
        id: 'window',
        label: { en: 'The bench by the window', zh: '靠窗的长凳' },
        line: {
          en: 'You wipe a porthole in the steamed-up glass with your sleeve. Outside, a man in orange overalls is hosing down a deck three metres from your soup.',
          zh: '你用袖子在起雾的玻璃上擦出一个圆洞。窗外，一个穿橙色连体工装的人正在冲洗甲板，离你的汤只有三米。',
        },
      },
      {
        id: 'long-table',
        label: { en: 'The long shared table', zh: '拼桌的长桌' },
        line: {
          en: 'You sit between two harbour workers on their break and a family still wearing their whale-watching overalls. The butter is passed without anyone being asked.',
          zh: '你一边是两个趁休息来吃饭的码头工人，另一边是一家子还没脱下观鲸连体服的游客。黄油不用开口，自然有人递过来。',
        },
      },
      {
        id: 'counter',
        label: { en: 'A stool at the counter', zh: '柜台边的高凳' },
        line: {
          en: 'From here you can watch the cook slide fish into a pan of foaming butter and hear the day’s catch being discussed in Icelandic, with gestures for size.',
          zh: '坐在这儿，能看见厨师把鱼滑进冒着泡的黄油里，还能听见有人用冰岛语讨论今天的渔获，并且用手比划大小。',
        },
      },
    ],
    menu: [
      {
        id: 'humarsupa',
        name: { en: 'Langoustine soup', zh: '海螯虾浓汤' },
        native: 'Humarsúpa',
        price: 2990,
        photo: 'dish-humarsupa',
        desc: {
          en: 'A deep bowl of rust-coloured soup, creamy, with a few sweet tails of langoustine at the bottom and a basket of bread and whipped butter on the side. It smells of shellfish and a little of paprika, and the bowl warms both hands.',
          zh: '深深的一碗锈红色浓汤，奶油味很足，碗底卧着几只清甜的海螯虾尾，旁边配一小篮面包和打发的黄油。闻着是虾蟹的鲜味，带一点红椒粉的香，碗捧在手里，两只手都暖了。',
        },
        note: {
          en: 'Icelanders call it humar, “lobster”, but it is the small, slender langoustine of the cold south-coast waters. Every harbour restaurant has its own recipe and will not tell you what is in it.',
          zh: '冰岛人叫它 humar，“龙虾”，其实是南岸冷水里那种个头小、身子细的海螯虾。每家港口餐馆都有自己的配方，而且谁也不会告诉你里面放了什么。',
        },
        slots: ['morning', 'afternoon', 'sunset', 'evening'],
      },
      {
        id: 'plokkfiskur',
        name: { en: 'Fish and potato mash with rye bread', zh: '鱼肉土豆泥配黑麦面包' },
        native: 'Plokkfiskur með rúgbrauði',
        price: 3690,
        photo: 'dish-plokkfiskur',
        desc: {
          en: 'A hot iron dish of flaked haddock and potato bound in white sauce, browned on top, pale and plain to look at. Beside it, two slices of dark rye bread, dense as cake, with cold butter cut thick.',
          zh: '一只滚烫的铁盘，黑线鳕鱼肉和土豆拌在白酱里，表面烤得微黄，卖相朴素得很。旁边两片深色的黑麦面包，密实得像蛋糕，上面是切得厚厚的冷黄油。',
        },
        note: {
          en: 'Plokkfiskur means roughly “plucked fish”: yesterday’s boiled fish and potatoes, mashed together so nothing is thrown away. The sweetness of the rye bread against the salt of the fish is the entire point.',
          zh: 'Plokkfiskur 大意是“撕碎的鱼”：把前一天剩下的煮鱼和土豆捣在一起，一点不浪费。黑麦面包的甜对上鱼的咸，这道菜的全部意思就在这里。',
        },
        slots: ['morning', 'afternoon', 'sunset', 'evening'],
      },
      {
        id: 'fiskur-dagsins',
        name: { en: 'Fish of the day', zh: '今日鲜鱼' },
        native: 'Fiskur dagsins',
        price: 4790,
        photo: 'dish-fish-of-day',
        desc: {
          en: 'Whatever is chalked on the board, today a thick piece of wolffish, fried in butter until the edges are crisp, with small boiled potatoes, a spoonful of pickled red cabbage and half a lemon. The flesh comes apart in firm white flakes.',
          zh: '黑板上写什么就是什么，今天是厚厚一块狼鱼，用黄油煎到边缘焦脆，配小个的煮土豆、一勺酸甜的紫甘蓝和半个柠檬。鱼肉一拨就散成紧实的白色大片。',
        },
        note: {
          en: 'The fish was probably landed this morning within sight of your table. Icelandic cooks do very little to it, on the grounds that there is very little that needs doing.',
          zh: '这条鱼多半是今天早上在你这张桌子望得见的地方上的岸。冰岛厨师对它几乎不做什么，理由是确实没什么需要做的。',
        },
        slots: ['afternoon', 'sunset', 'evening'],
      },
      {
        id: 'rugbraud-silungur',
        name: { en: 'Rye bread with smoked trout', zh: '黑麦面包配烟熏鳟鱼' },
        native: 'Rúgbrauð með reyktum silungi',
        price: 1890,
        photo: 'dish-rye-trout',
        desc: {
          en: 'Two squares of dark, moist rye bread, buttered to the edges and covered with thin slices of smoked trout the colour of amber. The smoke is strong and a little sweet; the bread tastes almost of molasses.',
          zh: '两小方深色湿润的黑麦面包，黄油一直抹到边，上面铺着琥珀色的烟熏鳟鱼薄片。烟熏味浓，带一点甜，面包本身几乎是糖蜜的味道。',
        },
        note: {
          en: 'Rúgbrauð is baked slowly for many hours at low heat; in geothermal villages the pot is still buried in hot ground beside a spring and dug up the next day. Its affectionate nickname is þrumari, “thunder bread”. You will find out why.',
          zh: 'Rúgbrauð 要用很低的温度慢慢烤上许多个钟头。在有地热的村子里，至今还有人把面包罐埋进泉边的热土，第二天再挖出来。它有个亲切的外号叫 þrumari，“雷声面包”。至于为什么，吃了你就知道。',
        },
      },
    ],
    minutes: 55,
  },
  {
    id: 'corner-bakery',
    name: { en: 'Bakaríið á horninu (The Corner Bakery)', zh: '街角面包房' },
    loc: 'skolavordustigur',
    intro: {
      en: 'A bakery the size of a living room, halfway up the hill. The oven is in full view, the trays come out every twenty minutes, and the queue is half locals in work clothes, half visitors pointing.',
      zh: '半坡上一间客厅大小的面包房。烤炉就在眼前，每二十分钟出一盘，排队的人一半是穿着工作服的本地人，一半是用手指着点单的游客。',
    },
    seats: [
      {
        id: 'window-stool',
        label: { en: 'A stool at the window shelf', zh: '窗边搁板前的高凳' },
        line: {
          en: 'You sit facing the street with your elbows on a narrow shelf, and watch people walk uphill into the wind with their heads down, like a silent film.',
          zh: '你面朝街坐着，胳膊肘支在一条窄窄的搁板上，看行人低着头顶风上坡，像在看一部默片。',
        },
      },
      {
        id: 'bench-outside',
        label: { en: 'The bench outside, against the wall', zh: '门外靠墙的长凳' },
        line: {
          en: 'The wall behind you is warm from the oven and the bench is out of the wind by exactly its own length. A sparrow waits, professionally, at your feet.',
          zh: '背后的墙被烤炉烘得发暖，这张长凳恰好躲在风够不着的地方，多一寸都没有。一只麻雀很专业地守在你脚边。',
        },
      },
    ],
    menu: [
      {
        id: 'kaffi',
        name: { en: 'Filter coffee', zh: '滴滤咖啡' },
        native: 'Kaffi',
        price: 650,
        photo: 'dish-kaffi',
        desc: {
          en: 'A thick white mug of black filter coffee, strong and very hot, poured from a pump flask on the counter. Nobody asks whether you want milk; it is on the side if you insist.',
          zh: '厚厚的白色马克杯，一杯又浓又烫的黑咖啡，是从柜台上的气压壶里压出来的。没有人问你要不要奶，实在想加，旁边有。',
        },
        note: {
          en: 'Icelanders are among the heaviest coffee drinkers in the world, and a visit to anyone’s home begins with the question “Kaffi?”. In most cafés the refill, ábót, is free: just take your mug back to the flask.',
          zh: '冰岛人是世界上咖啡喝得最凶的几个民族之一，去谁家做客，头一句话都是“Kaffi？”。多数咖啡馆续杯（ábót）不要钱，端着杯子回到壶边自己压就行。',
        },
      },
      {
        id: 'kleina',
        name: { en: 'Twisted doughnut', zh: '麻花甜甜圈' },
        native: 'Kleina',
        price: 420,
        photo: 'dish-kleina',
        desc: {
          en: 'A small diamond of fried dough pulled through itself into a knot, brown and slightly crisp outside, soft and faintly scented with cardamom inside. Not very sweet, which is why the second one seems reasonable.',
          zh: '一小块菱形的面团，从中间的口子里翻过来拧成一个结，炸得外皮棕黄微脆，里面松软，带一点小豆蔻的香气。不太甜，所以再来一个也显得合情合理。',
        },
        note: {
          en: 'Kleinur are what Icelandic grandmothers make by the bucket, and what appears on the table at every coffee break on every farm. They are meant to be dunked.',
          zh: '冰岛的奶奶们做 kleina 是论桶做的，每个农场每一次喝咖啡歇工，桌上都少不了它。正确的吃法是蘸着咖啡吃。',
        },
        slots: ['dawn', 'morning', 'afternoon'],
      },
      {
        id: 'snudur',
        name: { en: 'Cinnamon roll', zh: '肉桂卷' },
        native: 'Snúður',
        price: 790,
        photo: 'dish-snudur',
        desc: {
          en: 'A roll the size of your hand, still warm, its coils dark with cinnamon and brown sugar and sticky at the centre. You pull it apart ring by ring, and the paper bag goes translucent with butter.',
          zh: '一个巴掌大的面包卷，还温着，一圈一圈里裹着深色的肉桂和红糖，中心黏黏的。你一环一环地撕着吃，纸袋被黄油浸得发了透。',
        },
        note: {
          en: 'Snúður simply means “twist”. The old-fashioned bakery kind is big, soft and capped with chocolate or pink icing; the newer kind, like this one, is all butter and cinnamon. Reykjavik has strong feelings about which is correct.',
          zh: 'Snúður 的意思就是“卷”。老派面包房的那种又大又软，顶上浇巧克力或粉色糖霜；新派的像这一个，全靠黄油和肉桂。哪一种才算正宗，雷克雅未克人各有各的坚持。',
        },
        slots: ['dawn', 'morning', 'afternoon'],
      },
      {
        id: 'skyr',
        name: { en: 'Skyr with cream and blueberries', zh: '冰岛酸奶酪配奶油和蓝莓' },
        native: 'Skyr með rjóma og bláberjum',
        price: 1150,
        photo: 'dish-skyr',
        desc: {
          en: 'A glass bowl of thick white skyr, so dense the spoon stands up in it, with a pool of cream poured over and a handful of blueberries. It is sour, cool and clean, and the cream goes round the edges like a moat.',
          zh: '一只玻璃碗，盛着厚厚的白色 skyr，稠得勺子能立住，上面浇了一汪奶油，撒一把蓝莓。入口酸、凉、清爽，奶油沿着碗边围成一圈，像条护城河。',
        },
        note: {
          en: 'Skyr has been made in Iceland since the settlement, more than a thousand years ago. It looks like yoghurt but is strictly speaking a fresh cheese made from skimmed milk, which is why it is so high in protein and so filling.',
          zh: 'Skyr 从一千多年前的定居时代起就在冰岛做了。它看着像酸奶，严格说却是用脱脂牛奶做的新鲜奶酪，所以蛋白质高，也特别顶饱。',
        },
        slots: ['dawn', 'morning', 'afternoon'],
      },
    ],
    minutes: 25,
  },
];

/* ───────────────────────── rides ───────────────────────── */

const rides: RideDef[] = [
  {
    id: 'flybus',
    name: { en: 'Flybus: Keflavík to Reykjavik', zh: '机场大巴：凯夫拉维克—雷克雅未克' },
    frames: [
      {
        photo: 'ride-keflavik-lava',
        caption: {
          en: 'Outside the terminal the land is flat black lava under a skin of grey-green moss, all the way to the horizon, without one tree.',
          zh: '出了航站楼，是平坦的黑色熔岩，上面覆着一层灰绿的苔藓，一直铺到天边，一棵树也没有。',
        },
        ambience: 'airport',
      },
      {
        photo: 'ride-reykjanesbraut',
        caption: {
          en: 'The road runs straight along the coast; the wind pushes at the side of the coach, and far off to the right a column of steam rises from the ground and leans.',
          zh: '公路笔直地沿着海岸走，风从侧面一下一下推着车身。右手边很远的地方，一柱水汽从地里升起来，被吹得歪向一边。',
        },
        ambience: 'wind-open',
      },
      {
        photo: 'ride-reykjavik-skyline',
        caption: {
          en: 'Forty-five minutes later: low coloured roofs, one tall grey church on a hill, and a mountain across the water with snow on it. That is the whole capital.',
          zh: '四十五分钟后：低矮的彩色屋顶，山丘上一座高高的灰色教堂，隔着水一座顶着雪的山。这就是整个首都了。',
        },
        ambience: 'street-quiet',
      },
    ],
  },
  {
    id: 'south-coast',
    name: { en: 'Route 1 along the south coast', zh: '南岸的一号公路' },
    frames: [
      {
        photo: 'ride-hellisheidi',
        caption: {
          en: 'Over the Hellisheiði plateau, snow lies between the lava ridges and white plumes stand up from the geothermal plant, beside a fat pipe carrying hot water to the city.',
          zh: '翻越赫利舍迪高地。熔岩垄之间积着雪，地热电站上竖着一根根白色的汽柱，路边一条粗管子正把热水送往城里。',
        },
        ambience: 'wind-open',
      },
      {
        photo: 'ride-lowland-horses',
        caption: {
          en: 'The lowlands are yellow winter grass, flat as a table, with farms a long way apart and small shaggy horses standing with their backs to the weather.',
          zh: '低地是一片冬天的黄草，平得像桌面，农场和农场隔得老远，毛蓬蓬的、个头不大的马背对着风雪站着。',
        },
        ambience: 'meadow',
      },
      {
        photo: 'ride-eyjafjoll',
        caption: {
          en: 'Under the Eyjafjöll mountains the road squeezes between the cliffs and the sea; thin waterfalls come off the edge, and the wind blows some of them back up.',
          zh: '到了埃亚山脚下，公路挤在崖壁和大海之间。细细的瀑布从崖顶挂下来，其中几道被风吹得往上倒流。',
        },
        ambience: 'wind-open',
      },
    ],
  },
  {
    id: 'coast-to-vik',
    name: { en: 'Between the waterfall and Vík', zh: '瀑布与维克之间' },
    frames: [
      {
        photo: 'ride-skogafoss',
        caption: {
          en: 'Skógafoss shows itself from the road, a white rectangle sixty metres high in a green-black cliff, with gulls turning in its spray.',
          zh: '斯科加瀑布从公路上就看得见，墨绿的崖壁上一块六十米高的白色长方形，海鸥在水雾里打着转。',
        },
        ambience: 'waterfall',
      },
      {
        photo: 'ride-dyrholaey',
        caption: {
          en: 'A grey tongue of glacier comes down on one side; on the other, the black sands run out to the headland of Dyrhólaey and its sea arch.',
          zh: '一边是一条灰色的冰舌从山上垂下来，另一边，黑色的沙原一直延伸到迪霍拉里海岬和它的海蚀拱门。',
        },
        ambience: 'wind-open',
      },
    ],
  },
  {
    id: 'golden-road',
    name: { en: 'The inland road by Þingvellir', zh: '经辛格韦德利的内陆公路' },
    frames: [
      {
        photo: 'ride-thingvellir',
        caption: {
          en: 'At Þingvellir the road drops through a crack between two continents; the plates are moving apart here, about two centimetres a year, and the first Icelandic parliament met in the gap in 930.',
          zh: '在辛格韦德利，公路穿过两块大陆之间的裂缝。两个板块正以每年两厘米左右的速度分开，公元930年，冰岛最早的议会就是在这道裂谷里召开的。',
        },
        ambience: 'wind-open',
      },
      {
        photo: 'ride-laugarvatn',
        caption: {
          en: 'The lake at Laugarvatn steams along its shore. People here bury pots of rye bread in the hot black sand and dig them up a day later.',
          zh: '劳加湖的岸边冒着热气。这里的人把装着黑麦面团的罐子埋进滚烫的黑沙，隔一天再挖出来。',
        },
        ambience: 'geothermal',
      },
      {
        photo: 'ride-haukadalur',
        caption: {
          en: 'A wide valley, a red hill, and at its foot a patch of ground breathing white. Every few minutes something tall and brief stands up out of it.',
          zh: '一片开阔的谷地，一座红色的小山，山脚下有一块地正往外呼着白气。每隔几分钟，就有一样又高又短暂的东西从那里站起来。',
        },
        ambience: 'geothermal',
      },
    ],
  },
];

/* ───────────────────────── events ───────────────────────── */

const events: EventDef[] = [
  {
    id: 'aurora-forecast',
    if: { slots: ['evening'], weather: ['clear'], locs: ['guesthouse', 'skolavordustigur', 'harbour'] },
    chance: 0.45,
    once: true,
    text: {
      en: 'Two people pass you walking fast, one of them holding up a phone: “Four tonight, and the map is white over the whole bay.” They turn towards the taxi rank. Above the rooftops the sky is very clear and still not quite dark.',
      zh: '两个人快步从你身边走过，其中一个举着手机：“今晚是四级，整个海湾的云图都是白的。”他们拐向出租车停靠点。屋顶之上，天空清澈得很，还没有黑透。',
    },
    choices: [
      {
        label: { en: 'Take a taxi out to Grótta lighthouse', zh: '打车去格罗塔灯塔' },
        result: {
          en: 'The driver does not need to ask why. “Grótta? Everybody, tonight.” He turns off the dashboard lights for the last kilometre without being asked.',
          zh: '司机根本不用问为什么。“格罗塔？今晚人人都去。”最后一公里，他不等你开口就关掉了仪表盘的灯。',
        },
        effects: [{ t: 'spend', amount: 3900 }, { t: 'time', minutes: 12 }, { t: 'goto', loc: 'grotta' }],
      },
      {
        label: { en: 'Stay in town and keep an eye on the north', zh: '留在城里，时不时看看北边' },
        result: {
          en: 'Between two streetlamps you find a strip of dark sky. For a moment there may be a pale smear above the roofs, or it may be chimney smoke. In town, you will never be sure.',
          zh: '你在两盏路灯之间找到一条暗一些的天空。有那么一会儿，屋顶上方好像有一抹淡淡的白，也可能只是烟囱里的烟。待在城里，你永远没法确定。',
        },
        effects: [{ t: 'note', text: { en: 'Clear night, aurora forecast at 4. People were heading out to Grótta lighthouse, where the city lights are behind you.', zh: '晴夜，极光预报4级。大家都往格罗塔灯塔去，在那儿，城市的灯光留在背后。' } }],
      },
    ],
  },
  {
    id: 'road-closed-wind',
    if: { slots: ['dawn', 'morning'], weather: ['cloudy', 'rain', 'snow'], locs: ['bsi'] },
    chance: 0.4,
    once: true,
    text: {
      en: 'The departure board blinks, and the south-coast line changes to DELAYED. A driver reads from her phone to nobody in particular: gusts of thirty-two metres per second under the mountains, the road closed at Hvolsvöllur until the wind drops. She shrugs. “Þetta reddast.” It will sort itself out.',
      zh: '信息牌闪了一下，南岸线后面换成了“延误”。一位司机对着手机念给空气听：山脚下阵风每秒三十二米，公路在赫沃尔斯沃德吕尔封闭，等风小了再开。她耸耸肩：“Þetta reddast。”总会有办法的。',
    },
    effects: [{ t: 'culture', id: 'wind-roads' }],
    choices: [
      {
        label: { en: 'Wait it out with a coffee', zh: '买杯咖啡等着' },
        result: {
          en: 'Forty minutes later the red line on the road map turns yellow. The drivers stand up all at once, like birds leaving a wire. Nobody announces anything.',
          zh: '四十分钟后，路况图上那条红线变成了黄色。司机们像电线上的鸟一样同时站了起来。没有任何人广播任何事。',
        },
        effects: [{ t: 'spend', amount: 550 }, { t: 'time', minutes: 40 }],
      },
      {
        label: { en: 'Walk round the city pond while you wait', zh: '趁这工夫去湖边走一圈' },
        result: {
          en: 'Tjörnin is five minutes away. In one corner, warm water keeps the ice open, and there the swans, geese and ducks of the whole city are packed together, complaining. When you get back, the board has changed.',
          zh: '特约宁湖走五分钟就到。湖的一角有温水流进去，冰面化开一块，全城的天鹅、大雁和鸭子都挤在那儿，吵吵嚷嚷地发牢骚。等你回到车站，信息牌已经变了。',
        },
        effects: [{ t: 'time', minutes: 35 }],
      },
    ],
  },
  {
    id: 'pylsa-queue',
    if: { slots: ['afternoon', 'evening', 'night'], locs: ['harbour'] },
    chance: 0.35,
    once: true,
    text: {
      en: 'The queue at the hot-dog stand is eight people long and moving fast. A man in a suit, two teenagers and a woman in a hi-vis jacket all say the same three words at the hatch. The smell of fried onion reaches you downwind.',
      zh: '热狗亭前排着八个人，队伍走得很快。一个穿西装的男人、两个中学生、一位穿反光背心的女士，到了窗口说的都是同样三个词。炸洋葱的香味顺着风飘到你这儿。',
    },
    choices: [
      {
        label: { en: 'Join the queue: “Eina með öllu”', zh: '排队：“Eina með öllu”（一个全加）' },
        result: {
          en: 'It arrives in a paper sleeve within ten seconds: a soft bun, a sausage with some snap to it, raw onion and crunchy fried onion underneath, three sauces on top. You eat it standing, bent forward a little like everyone else, to save your jacket.',
          zh: '十秒钟后，它就裹着纸套递到了你手里：软面包，咬下去有点弹牙的香肠，底下垫着生洋葱和炸脆洋葱，上面挤了三种酱。你和所有人一样站着吃，身子微微前倾，免得弄脏外套。',
        },
        effects: [{ t: 'spend', amount: 850 }, { t: 'time', minutes: 10 }],
      },
      {
        label: { en: 'Walk on, for now', zh: '先不吃，继续走' },
        result: {
          en: 'The smell follows you for half a street. The stand is open late; it knows you will be back.',
          zh: '那股香味跟了你半条街。亭子开到很晚，它知道你还会回来。',
        },
      },
    ],
  },
  {
    id: 'car-door',
    if: { locs: ['seljalandsfoss', 'reynisfjara', 'geysir'] },
    chance: 0.3,
    once: true,
    text: {
      en: 'In the car park a gust takes hold of a hire-car door just as its owner cracks it open. The door swings all the way round with a bang like a dropped skip, and stays there, pointing the wrong way.',
      zh: '停车场上，一位车主刚把租来的车推开一条缝，一阵风就把门夺了过去。车门整个甩到头，哐的一声像扔下一只铁皮垃圾箱，然后就停在那儿，朝着不该朝的方向。',
    },
    effects: [{ t: 'culture', id: 'wind-roads' }],
    choices: [
      {
        label: { en: 'Go and help push it shut', zh: '过去帮忙把门推回去' },
        result: {
          en: 'It takes three of you, leaning. The door closes, more or less. A coach driver watching from her step says only: “Two hands. Nose to the wind.” The owner nods like a man receiving a diagnosis.',
          zh: '三个人一起用身体顶，门总算关上了，差不多吧。一位大巴司机站在车门踏板上看着，只说了一句：“两只手。车头顶风。”车主点点头，像在听医生宣布诊断。',
        },
        effects: [{ t: 'time', minutes: 5 }],
      },
      {
        label: { en: 'Zip up your jacket and take note', zh: '拉紧外套的拉链，记住这一课' },
        result: {
          en: 'You check every zip you own. Your hat goes into an inside pocket, where the wind cannot get at it.',
          zh: '你把身上所有的拉链检查了一遍，帽子塞进了内袋，风够不着的地方。',
        },
      },
    ],
  },
  {
    id: 'four-minute-snow',
    if: { slots: ['morning', 'afternoon'], weather: ['clear', 'cloudy'], locs: ['skolavordustigur', 'harbour', 'grotta'] },
    chance: 0.3,
    once: true,
    text: {
      en: 'The sun is out. Then, with no discussion, it is snowing hard and sideways, small dry pellets that bounce on the pavement. You step into a doorway already occupied by a postman, who makes room without looking up from his phone.',
      zh: '太阳本来好好的。然后招呼都不打一声，就横着下起了大雪，又小又干的雪粒打在人行道上直蹦。你躲进一个门洞，里面已经站着一位邮递员，他头也不抬地盯着手机，给你让出一点地方。',
    },
    choices: [
      {
        label: { en: 'Wait in the doorway', zh: '在门洞里等一等' },
        result: {
          en: 'Four minutes later it stops as if switched off, and the street steams gently in the sun. “If you do not like the weather,” says the postman, stepping out, “wait five minutes.” He has clearly said it before.',
          zh: '四分钟后，雪像被人关了开关一样停了，街面在阳光下微微冒着热气。“要是不喜欢这儿的天气，”邮递员一边迈出门洞一边说，“等五分钟就行。”这话他显然不是头一回说。',
        },
        effects: [{ t: 'time', minutes: 5 }],
      },
      {
        label: { en: 'Keep walking', zh: '接着走' },
        result: {
          en: 'You arrive with snow packed in one ear and none in the other, which tells you exactly which way you were walking.',
          zh: '到地方的时候，你一只耳朵里塞满了雪，另一只干干净净。光凭这个，就知道刚才是朝哪个方向走的。',
        },
      },
    ],
  },
];

/* ───────────────────────── culture cards ───────────────────────── */

const culture: Record<string, CultureCard> = {
  'sneaker-waves': {
    title: { en: 'Sneaker waves at Reynisfjara', zh: '黑沙滩的“偷袭浪”' },
    text: {
      en: 'South of this beach there is open ocean all the way to Antarctica, and the seabed drops away steeply just offshore. Now and then a wave arrives that is far bigger than the ones before it and runs tens of metres further up the sand, without warning, then drags back hard. People have drowned here on calm-looking days. Stay well up on the dry sand, never turn your back on the sea, and obey the warning lights at the head of the path: when a zone is closed, it is closed.',
      zh: '这片沙滩往南是一直通到南极洲的开阔大洋，离岸不远海底就陡然变深。时不时会有一道浪比前面的大得多，毫无预兆地多冲上沙滩几十米，再猛地往回拖。有人就是在看似平静的日子里在这儿溺亡的。请站在高处的干沙上，永远不要背对大海，并且听从小路尽头警示灯的指示：哪一区关闭了，就是真的不能去。',
    },
  },
  'pool-rules': {
    title: { en: 'How to go to an Icelandic pool', zh: '怎样去冰岛的泳池' },
    text: {
      en: 'Shoes come off before the changing room. You shower with soap and without a swimsuit before entering the water, because the pools use very little chlorine; attendants do check, and locals will tell you. Dry off before walking back to your locker. Then choose a tub by its temperature and join the conversation: the neighbourhood pool is where Icelanders meet their friends, argue about politics and bring up their children, in all weathers, all year.',
      zh: '进更衣室之前先脱鞋。下水前要用肥皂洗澡，而且不穿泳衣，因为池水里的氯放得很少；管理员真的会检查，本地人也会当面提醒你。回储物柜之前先把身子擦干。然后按水温挑一个池子，加入聊天。街区的泳池是冰岛人会朋友、吵政治、带孩子的地方，不分天气，一年到头。',
    },
  },
  lopapeysa: {
    title: { en: 'The lopapeysa', zh: '冰岛毛衣 Lopapeysa' },
    text: {
      en: 'The Icelandic sweater with a patterned ring around the yoke looks ancient but dates from about the 1950s. It is knitted in the round from lopi, unspun wool of the Icelandic sheep, whose fleece has a long, water-shedding outer coat and a soft inner one, so the sweater is light, warm and keeps off drizzle. A hand-knitted one carries the knitter’s name on its tag. It is aired rather than washed.',
      zh: '肩部绕着一圈花纹的冰岛毛衣看上去很古老，其实大约是二十世纪五十年代才出现的。它用 lopi 一圈一圈织成。Lopi 是冰岛绵羊未经纺捻的羊毛，这种羊的毛分两层，外层长而防水，内层柔软，所以毛衣又轻又暖，还挡得住毛毛雨。手工织的毛衣，标签上写着织者的名字。它一般不洗，挂出去吹吹风就好。',
    },
  },
  aurora: {
    title: { en: 'Waiting for the northern lights', zh: '等待北极光' },
    text: {
      en: 'The aurora is light given off about a hundred kilometres up, where particles from the sun strike the upper air; the usual green comes from oxygen. In Iceland the season runs from late August to mid-April, simply because the summer nights are too bright. A forecast has two halves: the activity (a scale from 0 to 9) and the cloud cover, and it is nearly always the cloud that decides. Nobody can promise it. Get away from streetlights, let your eyes adjust for ten minutes, and look north.',
      zh: '极光是大约一百公里高空发出的光，来自太阳的粒子撞上了高层大气；常见的绿色来自氧。在冰岛，极光季从八月底到四月中旬，原因很简单，夏天的夜晚太亮了。预报要看两样：活动强度（0到9级）和云量，而最后说了算的几乎总是云。没有人能打包票。远离路灯，让眼睛适应十分钟，然后朝北看。',
    },
  },
  'hot-water': {
    title: { en: 'Hot water from the ground', zh: '从地底下来的热水' },
    text: {
      en: 'About nine homes in ten in Iceland are heated by geothermal water piped straight from the ground, which is why houses are so warm and windows so often open. The hot tap water can smell faintly of sulphur; it is harmless, and you stop noticing within days. The cold water is a different supply, untreated spring water, among the best you will ever drink from a tap. Run it for a few seconds first. Buying bottled water here marks you as a newcomer.',
      zh: '冰岛大约十户人家里有九户靠地热水取暖，热水直接用管道从地下引来，所以屋里总是很暖，窗户也常常开着。热的自来水可能带一点硫磺味，对人无害，过几天你就闻不出来了。冷水是另一套水源，是未经处理的泉水，算得上你这辈子能从水龙头里喝到的最好的水，先放几秒钟再接。在这儿买瓶装水，一看就是初来乍到。',
    },
  },
  'wind-roads': {
    title: { en: 'Wind, roads and “þetta reddast”', zh: '风、公路和“总会有办法的”' },
    text: {
      en: 'In Iceland the wind matters more than the temperature, and it is given in metres per second: above twenty, driving gets difficult, and exposed stretches of Route 1 are closed by barrier when gusts grow dangerous. Everyone checks the road authority’s live map and the weather office’s warnings before setting out, and plans change without fuss. In car parks, face the car into the wind and hold the door with both hands. The national answer to all of this is “þetta reddast”: it will work out somehow.',
      zh: '在冰岛，风比气温要紧，风速用“米每秒”来报：超过二十，开车就吃力了；阵风大到危险的时候，一号公路上没遮没拦的路段会直接落下栏杆封闭。出门前，人人都先查公路局的实时路况图和气象局的预警，计划说改就改，没人大惊小怪。在停车场，车头要顶着风停，开门要用两只手扶住。面对这一切，全国通用的回答是“þetta reddast”：总会有办法的。',
    },
  },
};

/* ───────────────────────── photographs ───────────────────────── */

const photos: Record<string, string> = {
  'guesthouse-room': 'Cosy small guesthouse or attic bedroom in Iceland or Scandinavia, wooden floor, bed with wool blanket, lamp, window with daylight, no people, landscape',
  'window-esja': 'View over the colourful corrugated-iron rooftops of central Reykjavik towards the bay and snow-streaked Mount Esja, as seen from Hallgrímskirkja tower or an upper window, landscape',
  'bsi-terminal': 'BSÍ bus terminal in Reykjavik, exterior with coaches or Flybus parked in front, overcast day, landscape',
  'skolavordustigur': 'Skólavörðustígur street in Reykjavik looking uphill to Hallgrímskirkja church, shops and tin-clad houses on both sides, daytime, landscape',
  'hallgrimskirkja-night': 'Hallgrímskirkja church in Reykjavik floodlit at night or blue hour, Leifur Eiríksson statue in front, dark blue sky, landscape',
  'old-harbour': 'Old harbour of Reykjavik with fishing boats and whale-watching boats moored, Mount Esja with snow across the bay, landscape',
  'sun-voyager': 'Sun Voyager (Sólfar) steel sculpture on the Reykjavik seafront at sunset or twilight, bay and Mount Esja behind, landscape',
  'geothermal-pool': 'Outdoor geothermal public swimming pool in Reykjavik (Vesturbæjarlaug, Laugardalslaug or Sundhöllin), steam rising from hot tubs on a cold day, landscape',
  'grotta': 'Grótta lighthouse on Seltjarnarnes near Reykjavik at dusk, white lighthouse on tidal island, black rocks and sea in the foreground, landscape',
  'grotta-aurora': 'Northern lights (green aurora) over Grótta lighthouse, Seltjarnarnes, Reykjavik, at night, sea in foreground, landscape',
  'seljalandsfoss': 'Seljalandsfoss waterfall, south Iceland, full view from the front with cliff and path, early spring with yellow grass and snow patches, landscape',
  'seljalandsfoss-behind': 'View from behind Seljalandsfoss waterfall looking out through the falling water to the plain, landscape',
  'gljufrabui': 'Gljúfrabúi waterfall inside its narrow rock gorge near Seljalandsfoss, Iceland, mossy walls, stream in foreground, landscape',
  'reynisfjara': 'Reynisfjara black sand beach near Vík, Iceland, surf breaking, Reynisdrangar sea stacks offshore, moody sky, few or no people, landscape',
  'reynisfjara-columns': 'Close view of the hexagonal basalt columns (Hálsanef) at Reynisfjara beach, Iceland, black sand at the base, landscape',
  'strokkur': 'Strokkur geyser erupting in Haukadalur geothermal area, Iceland, tall column of water and steam, landscape',
  'blesi-pool': 'Blesi hot spring at Geysir, Haukadalur, Iceland, opaque milky-blue pool beside a clear one, steam, landscape',
  'seljavallalaug': 'Seljavallalaug outdoor swimming pool in a narrow mountain valley, south Iceland, green water, small white changing hut, landscape',
  'dish-humarsupa': 'Bowl of Icelandic langoustine (lobster) soup, humarsúpa, creamy orange soup with bread and butter on a wooden table, landscape',
  'dish-plokkfiskur': 'Plokkfiskur, Icelandic fish and potato mash, served with dark rye bread (rúgbrauð) and butter, landscape',
  'dish-fish-of-day': 'Pan-fried white fish fillet (wolffish, cod or haddock) with boiled potatoes and lemon on a plate in an Icelandic restaurant, landscape',
  'dish-rye-trout': 'Icelandic dark rye bread (rúgbrauð) slices topped with butter and smoked trout or smoked salmon, close-up, landscape',
  'dish-kaffi': 'White mug of black filter coffee on a café table or window shelf, Nordic café, close-up, landscape',
  'dish-kleina': 'Kleinur, Icelandic twisted fried doughnuts, several on a plate or in a basket, close-up, landscape',
  'dish-snudur': 'Fresh cinnamon roll (Icelandic snúður or Scandinavian kanelbulle) on paper or a plate in a bakery, close-up, landscape',
  'dish-skyr': 'Bowl of Icelandic skyr with cream and blueberries, spoon, close-up, landscape',
  'ride-keflavik-lava': 'Moss-covered black lava field on the Reykjanes peninsula near Keflavík, Iceland, flat treeless horizon, overcast, landscape',
  'ride-reykjanesbraut': 'Road 41 (Reykjanesbraut) or a straight road across the Reykjanes peninsula lava plain, Iceland, sea or distant geothermal steam visible, view along the road, landscape',
  'ride-reykjavik-skyline': 'Reykjavik skyline from a distance with Hallgrímskirkja above low coloured houses and Mount Esja behind, landscape',
  'ride-hellisheidi': 'Hellisheiði geothermal power station or Hellisheiði plateau on Route 1, Iceland, steam plumes and pipelines in a snowy lava landscape, landscape',
  'ride-lowland-horses': 'Icelandic horses in winter coats in a flat field of yellow grass in south Iceland, mountains in the distance, landscape',
  'ride-eyjafjoll': 'Route 1 beneath the Eyjafjöll mountains, south Iceland, farm under steep green cliffs with thin waterfalls, Eyjafjallajökull ice cap above, landscape',
  'ride-skogafoss': 'Skógafoss waterfall, south Iceland, seen from a distance across the flat plain, landscape',
  'ride-dyrholaey': 'Dyrhólaey headland and sea arch seen across black sand, south coast of Iceland, landscape',
  'ride-thingvellir': 'Þingvellir national park, Iceland, Almannagjá rift with the lake Þingvallavatn beyond, early spring or winter, landscape',
  'ride-laugarvatn': 'Lake Laugarvatn, Iceland, with geothermal steam rising along the shore, landscape',
  'ride-haukadalur': 'Haukadalur valley geothermal area (Geysir) seen from a distance, steam rising from the ground below the hill Laugarfjall, landscape',
};

/* ───────────────────────── city ───────────────────────── */

const city: CityDef = {
  id: 'reykjavik',
  name: { en: 'Reykjavik', zh: '雷克雅未克' },
  country: { en: 'Iceland', zh: '冰岛' },
  tagline: {
    en: 'Tin roofs, hot tubs and a road that runs out along the edge of the map.',
    zh: '铁皮屋顶，露天热水池，还有一条一直通到地图边上的公路。',
  },
  intro: {
    en: 'A small, wind-scrubbed capital of coloured tin houses, where the neighbourhood hot tub does the work of a town square. Two hours east along Route 1 the country empties out into waterfalls, black beaches and steaming ground. In early spring the twilight lasts for hours, snow still lies in the lava, and on a clear night the sky may do something you will not be able to describe properly afterwards.',
    zh: '一座被风刮得干干净净的小首都，满城彩色的铁皮房子，街区里的露天热水池就是这里的广场。沿一号公路往东两个小时，人烟稀了，剩下瀑布、黑沙滩和冒着热气的土地。早春的暮色能拖上好几个钟头，熔岩地里还留着残雪；碰上晴夜，天空也许会做一件事，让你事后怎么也讲不清楚。',
  },
  lat: 64.147,
  lon: -21.94,
  currency: { code: 'ISK', symbol: 'kr ', perUsd: 138 },
  climate: { cloudy: 0.3, rain: 0.15, fog: 0.07, snow: 0.15 },
  music: 'nordic',
  hub: { en: 'Keflavík International Airport', zh: '凯夫拉维克国际机场' },
  arrivalLoc: 'bsi',
  arrivalRide: 'flybus',
  lodgingLoc: 'guesthouse',
  lodgingRate: 23500,
  locations,
  npcs: [gudrun, siggi, halldor, birna, kenji],
  venues,
  rides,
  events,
  culture,
  photos,
};

export default city;

