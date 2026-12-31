import type { CityDef, LocationDef, NpcDef, VenueDef, RideDef, EventDef, CultureCard } from '../../core/types';

/**
 * Lauterbrunnen valley, Bernese Oberland, in late spring.
 * Snow still on the peaks, meadows going yellow with dandelions, every waterfall running full.
 */

/* ───────────────────────── locations ───────────────────────── */

const locations: LocationDef[] = [
  {
    id: 'room',
    name: { en: 'Gästehaus Staubbachblick, room 4', zh: '“望瀑”民宿 4 号房' },
    kind: 'lodging',
    photo: 'room',
    desc: {
      en: 'A pine-panelled room under the eaves that smells faintly of wood and laundry soap. Through the open window comes a steady hush you take for wind until you remember the waterfall.',
      zh: '屋檐下的一间松木小房，有淡淡的木头味和肥皂味。开着的窗外传来一阵不停歇的沙沙声，你以为是风，过了一会儿才想起来，那是瀑布。',
    },
    descBy: {
      dawn: {
        en: 'Grey light on the ceiling beams. The valley is still in shadow, but high above it the first sun has reached the snow, and somewhere below a cowbell is already at work.',
        zh: '天花板的木梁上一片灰白。山谷还在阴影里，高处的雪峰却已经照到了第一缕太阳，楼下不知哪里，一只牛铃已经开始上班了。',
      },
      evening: {
        en: 'The bedside lamp makes the pine walls glow the colour of honey. Outside the cliffs have gone dark, and the waterfall is lit like a pale thread hung from the sky.',
        zh: '床头灯把松木墙照成了蜂蜜色。窗外的崖壁已经黑下来，瀑布打着灯，像从天上垂下来的一根白线。',
      },
      night: {
        en: 'The village has gone to bed. With the lamp off you can see stars above the cliff edge, and the fall goes on talking to itself.',
        zh: '村子睡了。关了灯，能看见崖顶上方的星星，瀑布还在自言自语。',
      },
    },
    descWeather: {
      rain: {
        en: 'Rain ticks on the wooden shingles just above your head. The cliffs across the valley have grown a dozen new waterfalls since breakfast.',
        zh: '雨点敲在头顶的木瓦上。从早饭到现在，对面的崖壁上又多出了十几条瀑布。',
      },
    },
    ambience: 'room',
    map: { x: 56, y: 46 },
    links: [
      { to: 'village', mode: 'walk', minutes: 3 },
      { to: 'valley', mode: 'bike', minutes: 15 },
    ],
    hotspots: [
      {
        id: 'window', x: 32, y: 44,
        label: { en: 'Look out of the window', zh: '看看窗外' },
        photo: 'window',
        text: {
          en: 'Dark wooden roofs, the white church spire, and behind them the Staubbach dropping almost three hundred metres off the cliff edge. Halfway down the wind takes it and the water turns to drifting smoke. A neighbour is hanging duvets over a balcony rail.',
          zh: '深色的木屋顶，白色的教堂尖塔，再往后就是施陶巴赫瀑布，从崖顶直落将近三百米。落到一半，风一吹，水就散成了飘着的烟。隔壁邻居正把被子搭到阳台栏杆上晒。',
        },
        culture: 'goethe',
      },
      {
        id: 'duvet', x: 56, y: 60,
        label: { en: 'The bed', zh: '床' },
        text: {
          en: 'Two single duvets, each folded in thirds like a letter, instead of one double. It seems to be the Swiss solution to the oldest argument in marriage.',
          zh: '不是一床双人被，而是两床单人被，各自像信纸一样叠成三折。看来这是瑞士人对婚姻里最古老的那场争执给出的答案。',
        },
      },
      {
        id: 'bikes', x: 76, y: 40,
        label: { en: 'A note on the door', zh: '门上的字条' },
        text: {
          en: 'A handwritten card: “Two bicycles in the shed for guests. The brakes are honest, the bell is not. Please bring them home before dark. U. v. A.”',
          zh: '一张手写卡片：“棚子里有两辆自行车，客人随便骑。刹车靠得住，铃铛靠不住。天黑前请骑回来。U. v. A.”',
        },
      },
    ],
  },
  {
    id: 'village',
    name: { en: 'Village street and church', zh: '村中小街与教堂' },
    kind: 'street',
    photo: 'village',
    photoBy: { evening: 'village-night', night: 'village-night' },
    desc: {
      en: 'One street, running the same way as the valley. Chalets with stacked firewood, a white church on its knoll, and behind the church the waterfall, hanging off the cliff as if someone had left a tap on in the sky.',
      zh: '只有一条街，顺着山谷的方向走。木屋的墙边码着柴火，白色的教堂站在小土丘上，教堂后面是那条瀑布，挂在崖壁上，像天上有人忘了关水龙头。',
    },
    descBy: {
      dawn: {
        en: 'The street is empty and cold, and smells of cut grass and woodsmoke. The bakery light is on. Nothing else is, except the waterfall.',
        zh: '街上空着，凉飕飕的，有新割的草味和柴火烟味。面包店的灯亮着。除此之外，只有瀑布还醒着。',
      },
      sunset: {
        en: 'The valley floor is already in shade, but the cliff tops are still lit, and the last coach is easing its way back down the road towards Interlaken.',
        zh: '谷底已经在阴影里了，崖顶还亮着，最后一辆旅游大巴正慢慢往因特拉肯的方向挪下去。',
      },
      evening: {
        en: 'The day visitors have gone and the street has its own voice back: a door, a dog, cutlery through an open window. The Staubbach is floodlit, white against a cliff you can no longer see.',
        zh: '一日游的人都走了，街道又找回了自己的声音：一声门响，一条狗，从开着的窗里传出来的刀叉声。施陶巴赫瀑布打着灯，白白地挂在一面已经看不见的崖壁上。',
      },
      night: {
        en: 'The floodlights are off. You hear the fall without seeing it, and the church clock counts the quarters for nobody.',
        zh: '瀑布的灯灭了。只听得见水声，看不见水。教堂的钟每一刻钟敲一次，没有人在听。',
      },
    },
    descWeather: {
      rain: {
        en: 'Rain runs down the street in a neat gutter and the cloud sits halfway down the cliffs. The Staubbach appears out of it from nowhere, louder than yesterday.',
        zh: '雨水规规矩矩地顺着路边的水沟流，云压到了崖壁的半腰。施陶巴赫瀑布从云里凭空掉下来，比昨天响。',
      },
      fog: {
        en: 'The cliffs have gone. There is only the street, the church up to its clock, and the sound of a great deal of water falling somewhere above you.',
        zh: '崖壁不见了。只剩下这条街，露到钟面为止的教堂，还有头顶上方不知何处大量的水在往下落的声音。',
      },
    },
    ambience: 'street-quiet',
    ambienceBy: { night: 'night-quiet' },
    map: { x: 46, y: 44 },
    links: [
      { to: 'room', mode: 'walk', minutes: 3 },
      { to: 'stube', mode: 'walk', minutes: 2 },
      { to: 'station', mode: 'walk', minutes: 5 },
      { to: 'staubbach', mode: 'walk', minutes: 12 },
      { to: 'valley', mode: 'walk', minutes: 45 },
      { to: 'wengen', mode: 'walk', minutes: 100 },
    ],
    hotspots: [
      {
        id: 'church', x: 30, y: 60,
        label: { en: 'The church', zh: '教堂' },
        text: {
          en: 'Plain, white, Reformed, with a clock on each face of the tower. Every visitor photographs it with the waterfall behind. The graveyard beside it is planted like a garden, and the same four or five surnames repeat along every row.',
          zh: '朴素的白色新教教堂，钟楼四面各有一只钟。每个游客都要拍一张它和身后瀑布的合影。旁边的墓园打理得像花园，一排排看过去，来来回回就是那四五个姓。',
        },
      },
      {
        id: 'woodpile', x: 58, y: 58,
        label: { en: 'A wall of firewood', zh: '一面柴火墙' },
        text: {
          en: 'Split logs stacked under the eaves to the exact depth of the overhang, ends flush, not one out of line. It is less a woodpile than a statement of character.',
          zh: '劈好的木柴码在屋檐下，深度刚好到檐口，截面齐齐整整，没有一根出列。这已经不算柴火堆了，算一份品行说明。',
        },
      },
      {
        id: 'fountain', x: 86, y: 60,
        label: { en: 'The fountain', zh: '水槽' },
        text: {
          en: 'A trough cut from a single log, fed by a pipe that never stops. The water is drinkable and cold enough to hurt your teeth. A hiker fills two bottles without breaking step.',
          zh: '用一整段原木凿成的水槽，一根水管不停地往里流。水可以直接喝，冰得牙疼。一个徒步的人灌满两只水壶，脚步都没停。',
        },
      },
      {
        id: 'bakery', x: 72, y: 62,
        label: { en: 'The bakery window', zh: '面包店橱窗' },
        if: { slots: ['dawn', 'morning'] },
        text: {
          en: 'Plaited loaves of Zopf, glossy with egg, and a tray of Nussgipfel going fast. A handwritten sign says the bread is from this morning and so is the baker’s mood.',
          zh: '一条条辫子面包（Zopf）刷了蛋液，油亮亮的；一盘坚果牛角包正在迅速变少。手写的牌子上说：面包是今早的，面包师的脾气也是今早的。',
        },
      },
    ],
  },
  {
    id: 'stube',
    name: { en: 'Gasthaus Weisse Lütschine', zh: '白吕奇纳河餐馆' },
    kind: 'food',
    photo: 'stube',
    desc: {
      en: 'A low room panelled in wood gone dark with a century of fondue. Check curtains, a tiled stove in the corner, and a smell of melted cheese and white wine that settles on you like a coat.',
      zh: '一间低矮的木板房，墙面被一百年的奶酪火锅熏成了深色。格子窗帘，角落里一座瓷砖壁炉，融化的奶酪和白葡萄酒的气味像件外套一样落在你身上。',
    },
    descBy: {
      evening: {
        en: 'Every table has a burner going and the windows have steamed over. At the long table by the stove, the locals are playing cards and not looking up.',
        zh: '每张桌上都点着小炉子，窗玻璃蒙了一层雾。壁炉边的长桌上，本地人在打牌，头也不抬。',
      },
    },
    ambience: 'restaurant',
    fx: ['steam'],
    open: {
      from: 11.5, to: 22,
      closedNote: {
        en: 'A card in the door: “Kitchen 11.30 to 21.30. Outside these hours we are also people.”',
        zh: '门上夹着一张卡片：“厨房 11:30 至 21:30。其余时间，我们也是人。”',
      },
    },
    map: { x: 36, y: 40 },
    links: [{ to: 'village', mode: 'walk', minutes: 2 }],
    hotspots: [
      {
        id: 'stammtisch', x: 60, y: 60,
        label: { en: 'The long table', zh: '那张长桌' },
        text: {
          en: 'A brass sign hangs over it: Stammtisch. It is the regulars’ table, and it is not for you, however empty it looks. Nobody will say anything. You will simply be brought to another one.',
          zh: '桌子上方挂着一块铜牌：Stammtisch。这是熟客的专座，看着再空也不是给你的。没人会说什么，只是会把你领到另一张桌子去。',
        },
      },
      {
        id: 'oven', x: 72, y: 40,
        label: { en: 'The tiled stove', zh: '瓷砖壁炉' },
        text: {
          en: 'A green Kachelofen with a bench built around it. The tiles are warm, not hot, and a pair of wet hiking gloves has been laid on top with the air of an old arrangement.',
          zh: '一座绿色的瓷砖壁炉（Kachelofen），四周砌了一圈长凳。瓷砖温而不烫，上面摊着一副湿的登山手套，看样子是老规矩了。',
        },
      },
      {
        id: 'jass', x: 30, y: 52,
        label: { en: 'The card game', zh: '牌局' },
        if: { slots: ['evening', 'night'] },
        text: {
          en: 'They are playing Jass, with Swiss-German cards: bells, shields, roses and acorns instead of hearts and spades. The score is kept in chalk on a small slate, and the arguments are kept short.',
          zh: '他们在打 Jass，用的是瑞士德语区的牌：没有红桃黑桃，只有铃铛、盾牌、玫瑰和橡果。分数用粉笔记在一块小石板上，争执都很短。',
        },
      },
    ],
  },
  {
    id: 'station',
    name: { en: 'Lauterbrunnen station', zh: '劳特布龙嫩火车站' },
    kind: 'transit',
    photo: 'station',
    desc: {
      en: 'Three small railways meet here with the manners of a much bigger station: the blue-and-yellow train from Interlaken, the green-and-yellow rack railway to Wengen, and across the road the cable car to Grütschalp. The clock’s red second hand pauses at the top of each minute, as if checking.',
      zh: '三条小铁路在这里碰头，做派却像个大站：从因特拉肯来的蓝黄色列车，去文根的绿黄色齿轨火车，马路对面是上格吕奇阿尔普的缆车。站钟的红色秒针每走到整分都要顿一下，像在核对。',
    },
    descBy: {
      dawn: {
        en: 'The first rack train stands humming at the platform with its lights on. A man loads milk churns and a pallet of bread into the goods wagon for the villages upstairs.',
        zh: '头班齿轨火车亮着灯，停在站台上嗡嗡作响。一个男人正往货车厢里装牛奶桶和一托盘面包，那是给“楼上”村子的。',
      },
      evening: {
        en: 'The platforms are nearly empty. A late train comes down from Wengen with six people on it and a dog, and they all know each other.',
        zh: '站台上差不多没人了。一班晚车从文根下来，车上六个人一条狗，彼此都认识。',
      },
      night: {
        en: 'The departure board shows tomorrow. A cleaner’s cart rattles somewhere, and beyond the last lamp the valley is completely dark.',
        zh: '发车牌上显示的已经是明天的车次。不知哪里有清洁车咣当咣当地响，最后一盏灯之外，山谷一片漆黑。',
      },
    },
    descWeather: {
      rain: {
        en: 'Rain drums on the platform canopy. Hikers in ponchos study the live webcam screens of the summits, which show a uniform and expensive white.',
        zh: '雨敲着站台的顶棚。披着雨衣的徒步客盯着山顶的实时摄像头屏幕看，屏幕上是一片均匀而昂贵的白。',
      },
    },
    ambience: 'station',
    ambienceBy: { night: 'night-quiet' },
    map: { x: 50, y: 34 },
    links: [
      { to: 'village', mode: 'walk', minutes: 5 },
      { to: 'wengen', mode: 'train', minutes: 14, fare: 7.6, ride: 'wengernalp' },
      { to: 'murren', mode: 'cablecar', minutes: 25, fare: 11.4, ride: 'grutschalp' },
      { to: 'valley', mode: 'bus', minutes: 8, fare: 4 },
      { to: 'iseltwald', mode: 'boat', minutes: 75, fare: 26, ride: 'brienzersee' },
    ],
    hotspots: [
      {
        id: 'clock', x: 76, y: 28,
        label: { en: 'The station clock', zh: '站钟' },
        text: {
          en: 'The Swiss railway clock: white face, black bars, a red second hand shaped like a dispatcher’s signalling disc. It sweeps round in a little under a minute, waits at twelve, and the whole country moves forward together.',
          zh: '瑞士铁路钟：白底，黑色刻度，红色秒针的形状像站务员手里的信号牌。它用不到一分钟转完一圈，在十二点的位置等一下，然后全国一起往前走一分钟。',
        },
      },
      {
        id: 'goods', x: 62, y: 52,
        label: { en: 'The goods wagon', zh: '货车厢' },
        text: {
          en: 'Crates of lettuce, a washing machine, beer kegs, someone’s new mattress, all labelled for Wengen. No road goes up there. Everything the village eats, drinks or sleeps on makes this journey first.',
          zh: '几箱生菜，一台洗衣机，啤酒桶，不知谁家的新床垫，全都贴着“文根”的标签。上面没有公路。那个村子吃的、喝的、睡的，都得先坐一趟这班车。',
        },
        culture: 'carfree',
      },
      {
        id: 'rack', x: 84, y: 62,
        label: { en: 'The track', zh: '铁轨' },
        text: {
          en: 'Between the two rails runs a third: a steel ladder laid flat. A cogwheel under the train climbs it tooth by tooth, which is how a railway gets up a slope you would rather not cycle down.',
          zh: '两条铁轨中间还有第三条：一副平放着的钢梯子。车底的齿轮一齿一齿地咬着它往上爬，一条你连骑车下坡都不大敢的坡，火车就是这样上去的。',
        },
        culture: 'rack',
      },
    ],
  },
  {
    id: 'staubbach',
    name: { en: 'Staubbach Falls, at the foot', zh: '施陶巴赫瀑布脚下' },
    kind: 'landmark',
    photo: 'staubbach',
    desc: {
      en: 'You tip your head back until your neck complains. The stream steps off the cliff 297 metres up and never quite arrives: by the time it reaches you it is a cold breath on your face and a darkening of the rock.',
      zh: '你把头往后仰，仰到脖子抗议为止。溪水在 297 米高的地方迈出崖沿，却始终没有真正落到地上：等它到你这里，只剩脸上一口凉气，和岩石上一片深下去的水色。',
    },
    descBy: {
      morning: {
        en: 'The sun has just cleared the eastern wall and found the fall. For a quarter of an hour there is a small rainbow standing in the spray, at about the height of the church spire.',
        zh: '太阳刚翻过东面的崖壁，照到了瀑布上。有一刻钟的工夫，水雾里立着一道小小的彩虹，大概和教堂尖塔一样高。',
      },
      evening: {
        en: 'The floodlights have come on and the fall is a white ribbon in the dark, swaying. A fox trots along the meadow fence below it, unimpressed.',
        zh: '灯打开了，瀑布成了黑暗里一条晃动的白丝带。一只狐狸沿着底下草地的围栏小跑过去，丝毫不为所动。',
      },
    },
    descWeather: {
      rain: {
        en: 'After a night of rain the fall has stopped being delicate. It comes down brown at the edges and loud, and the path below it is a small stream of its own.',
        zh: '下了一夜雨，瀑布不再秀气了。水的边缘泛着黄，轰轰地砸下来，底下的小路自己也成了一条小溪。',
      },
      fog: {
        en: 'The top two hundred metres are missing. Water simply falls out of the cloud, which is somehow more impressive than seeing where it starts.',
        zh: '上面两百米不见了。水直接从云里掉下来，不知为什么，这比看得见源头更叫人服气。',
      },
    },
    ambience: 'waterfall',
    fx: ['mist', 'spray'],
    map: { x: 34, y: 54 },
    links: [{ to: 'village', mode: 'walk', minutes: 12 }],
    hotspots: [
      {
        id: 'plaque', x: 34, y: 62,
        label: { en: 'A board with a poem', zh: '写着诗的牌子' },
        text: {
          en: '“Des Menschen Seele gleicht dem Wasser…” Goethe stood about here in October 1779, thirty years old, and wrote that the human soul is like water: it comes from heaven, it rises to heaven, and down to earth it must go again.',
          zh: '“人的灵魂，像水一样……”1779 年 10 月，三十岁的歌德差不多就站在这里，写下了这样的句子：人的灵魂像水，从天上来，又升到天上去，然后还得再落回地面。',
        },
        culture: 'goethe',
      },
      {
        id: 'dust', x: 88, y: 36,
        label: { en: 'Where the water gives up', zh: '水“放弃”的地方' },
        text: {
          en: 'About a third of the way down, the column loosens and the wind starts to push it around like a curtain. Staub means dust. The name is a plain description.',
          zh: '落到大约三分之一的地方，水柱就散了，风开始像拨窗帘一样把它推来推去。Staub 的意思是“尘”。这名字只是如实描述。',
        },
      },
      {
        id: 'meadow', x: 72, y: 58,
        label: { en: 'The meadow below', zh: '底下的草地' },
        text: {
          en: 'Dandelions, buttercups and a single strand of electric fence. Four brown-and-white cows lie in the spray zone, chewing, with the calm of creatures who have the best view in Europe and no opinion about it.',
          zh: '蒲公英、毛茛，还有一根细细的电围栏。四头棕白相间的奶牛卧在水雾飘得到的地方反刍，神情安详，坐拥全欧洲最好的景观位，却毫无看法。',
        },
      },
    ],
  },
  {
    id: 'valley',
    name: { en: 'Valley path near Trümmelbach', zh: '谷底小路，近特吕默尔巴赫' },
    kind: 'nature',
    photo: 'valley',
    desc: {
      en: 'A flat path beside the Weisse Lütschine, which is the colour of milk in tea from all the ground rock it carries. Vertical walls on both sides, small dark hay barns scattered across the grass, and a waterfall wherever you happen to look.',
      zh: '一条平坦的小路，挨着白吕奇纳河走。河水带着磨碎的岩粉，是奶茶的颜色。两边是笔直的崖壁，草地上散落着一座座深色的小干草棚，不管往哪儿看，都有一条瀑布。',
    },
    descBy: {
      dawn: {
        en: 'Dew soaks your shoes in ten steps. The cliffs are blue and flat as paper, the sky above them already bright, and the only traffic is a farmer on a quad bike with a dog riding pillion.',
        zh: '走不到十步，露水就把鞋打湿了。崖壁是蓝色的，平得像纸，上方的天已经亮了。路上唯一的车，是一个骑四轮摩托的农夫，后座上蹲着一条狗。',
      },
      sunset: {
        en: 'The valley floor lost the sun an hour ago, but far up at its closed end the snowfields have turned the colour of apricots.',
        zh: '谷底一个钟头前就没太阳了，可山谷尽头的高处，雪原变成了杏子的颜色。',
      },
      evening: {
        en: 'Bats over the river. The barns are black shapes, the path a pale stripe, and the last postbus goes by lit up like a small aquarium.',
        zh: '蝙蝠在河面上飞。干草棚成了一个个黑影，小路是一道浅色的条纹，末班邮政巴士亮着灯开过去，像一只小水族箱。',
      },
    },
    descWeather: {
      rain: {
        en: 'In the rain the walls weep from top to bottom; you stop counting falls at thirty. The river has come up and is rolling stones you can hear knocking under the water.',
        zh: '一下雨，两面崖壁从上到下都在淌水，你数到三十条瀑布就不数了。河水涨了，卷着石头往前滚，听得见它们在水下互相磕碰。',
      },
    },
    ambience: 'meadow',
    ambienceBy: { evening: 'river', night: 'night-quiet' },
    fx: ['sunrays'],
    map: { x: 50, y: 66 },
    links: [
      { to: 'village', mode: 'walk', minutes: 45 },
      { to: 'room', mode: 'bike', minutes: 15 },
      { to: 'station', mode: 'bus', minutes: 8, fare: 4 },
      { to: 'murren', mode: 'cablecar', minutes: 35, fare: 11 },
      { to: 'hut', mode: 'walk', minutes: 20 },
    ],
    hotspots: [
      {
        id: 'trummelbach', x: 22, y: 36,
        label: { en: 'The Trümmelbach gorge', zh: '特吕默尔巴赫峡谷' },
        photo: 'trummelbach',
        text: {
          en: 'A crack in the eastern wall with a ticket booth in front of it. Inside, the meltwater of the Eiger, Mönch and Jungfrau has drilled ten waterfalls down through the dark of the mountain. You feel it in your chest before you hear it; the name means something close to “drum stream”.',
          zh: '东面崖壁上的一道裂缝，前面有个售票亭。艾格峰、僧侣峰和少女峰的融雪水就在里面，在山体的黑暗中钻出了十级瀑布。还没听见声音，胸口先感觉到了震动。这名字的意思差不多就是“擂鼓溪”。',
        },
      },
      {
        id: 'barn', x: 36, y: 62,
        label: { en: 'A hay barn', zh: '干草棚' },
        text: {
          en: 'Sun-blackened larch, a stone on each corner of the roof, no windows. Each meadow has one, so that hay can be stored where it is cut and need not be carried twice. The date over the door reads 1794.',
          zh: '被太阳晒黑的落叶松木板，屋顶四角各压一块石头，没有窗。每片草地都有一座，草在哪儿割就在哪儿存，不用搬两趟。门楣上刻的年份是 1794。',
        },
      },
      {
        id: 'river', x: 56, y: 62,
        label: { en: 'The river', zh: '河' },
        text: {
          en: 'The Weisse Lütschine, white with glacier flour. Put a hand in and count: most people manage to four. At Zweilütschinen it meets its sister from Grindelwald, the Schwarze Lütschine, the black one, and the two go on to Lake Brienz as one river.',
          zh: '白吕奇纳河，带着冰川磨出的岩粉，所以发白。把手伸进去数数看，多数人数到四就撑不住了。到了茨魏吕奇嫩，它和从格林德瓦来的姊妹河“黑吕奇纳河”汇合，两条并作一条，流进布里恩茨湖。',
        },
      },
      {
        id: 'landing', x: 60, y: 24,
        label: { en: 'Something in the sky', zh: '天上有东西' },
        if: { slots: ['morning', 'afternoon'], weather: ['clear', 'cloudy'] },
        text: {
          en: 'Three paragliders are circling down from Mürren, slow as leaves, their shadows sliding across the cliff. One passenger is shrieking steadily. It carries a long way in a valley shaped like this.',
          zh: '三顶滑翔伞正从米伦那边盘旋着降下来，慢得像树叶，影子从崖壁上滑过去。其中一位乘客在持续地尖叫。在这种形状的山谷里，声音传得很远。',
        },
      },
    ],
  },
  {
    id: 'hut',
    name: { en: 'The cheese hut at Sandweidli', zh: '桑德魏德利的奶酪小屋' },
    kind: 'shop',
    hidden: true,
    photo: 'hut',
    desc: {
      en: 'A farm track, a bend, and a shed no bigger than a wardrobe with its door propped open by a milk churn. Inside: a humming fridge, a price list in felt pen, and a biscuit tin with a slot cut in the lid. Nobody is here. That is the arrangement.',
      zh: '一条农用小道，拐个弯，一间比衣柜大不了多少的木棚，门用一只牛奶桶顶着。里面有一台嗡嗡响的冰箱，一张用记号笔写的价目表，一只盖子上开了条缝的饼干铁盒。没有人。本来就是这么安排的。',
    },
    descBy: {
      sunset: {
        en: 'The low sun comes straight down the track and into the hut, and lights the cheeses in the fridge like something in a jeweller’s window. Up the valley the cows are being called in.',
        zh: '斜阳顺着小道一直照进棚子里，把冰箱里的奶酪照得像珠宝店橱窗里的东西。山谷上头，有人在唤牛回家。',
      },
      evening: {
        en: 'A solar lamp over the door has come on by itself. The tin is still there. So is the cheese.',
        zh: '门上的太阳能小灯自己亮了。铁盒还在。奶酪也还在。',
      },
    },
    descWeather: {
      rain: {
        en: 'Rain on a tin roof the size of a tablecloth. You stand in the doorway with a wedge of cheese and wait, in no particular hurry, for it to ease.',
        zh: '雨打在一块桌布大小的铁皮屋顶上。你拿着一角奶酪站在门口等雨小，也不怎么着急。',
      },
    },
    ambience: 'meadow',
    map: { x: 44, y: 82 },
    links: [{ to: 'valley', mode: 'walk', minutes: 20 }],
    hotspots: [
      {
        id: 'tin', x: 34, y: 62,
        label: { en: 'The biscuit tin', zh: '饼干铁盒' },
        text: {
          en: 'A list taped beside it: Mutschli 9.–, Alpkäse per piece as marked, eggs 70 Rappen each, “please do your own arithmetic”. Below, in another hand: “Change is in the tin. So is our trust.”',
          zh: '旁边贴着一张单子：小圆奶酪（Mutschli）9 法郎，高山奶酪按每块标价，鸡蛋每只 70 生丁，“请自己算账”。下面换了个笔迹：“找零在盒子里。我们的信任也在。”',
        },
        culture: 'honesty',
      },
      {
        id: 'cheese', x: 48, y: 56,
        label: { en: 'In the fridge', zh: '冰箱里' },
        text: {
          en: 'Wedges wrapped in paper, each with a weight and a price in pencil, and the year of the summer it was made. The rind smells of cellar and hay. Two years old and it breaks rather than cuts.',
          zh: '一角角用纸包着的奶酪，每块都用铅笔写了重量和价钱，还有它出生的那个夏天的年份。外皮有地窖和干草的气味。放了两年的，已经切不动，只能掰。',
        },
        culture: 'alpkaese',
      },
      {
        id: 'guestbook', x: 20, y: 54,
        label: { en: 'A school exercise book', zh: '一本练习簿' },
        text: {
          en: 'A visitors’ book on a string. Entries in German, Korean, Dutch, Portuguese. Someone from Osaka has drawn the cow. Someone from Leeds has written: “Had no francs. Left a tenner and a Kit Kat. Sorry.”',
          zh: '一本用绳子拴着的留言簿。德语、韩语、荷兰语、葡萄牙语的都有。一位大阪来的客人画了那头牛。一位利兹来的写道：“没带法郎，留了十英镑外加一条奇巧巧克力。抱歉。”',
        },
      },
    ],
  },
  {
    id: 'wengen',
    name: { en: 'Wengen', zh: '文根' },
    kind: 'view',
    photo: 'wengen',
    desc: {
      en: 'A village on a sunny shelf four hundred metres above the valley, with no cars and therefore no car noise: just footsteps, a rack train grinding in, and the whine of a small electric cart delivering suitcases. Straight ahead, filling the end of the street, is the Jungfrau.',
      zh: '村子坐落在一块朝阳的台地上，比谷底高出四百多米。没有汽车，也就没有汽车声：只有脚步声，齿轨火车咬着轨道进站的声音，和一辆送行李的小电动车的嗡嗡声。正前方，把整条街的尽头填满的，是少女峰。',
    },
    descBy: {
      sunset: {
        en: 'From the bench by the church you look straight down into the valley, already blue with shadow, the Staubbach a scratch of white on its far wall. Up here the chalets still have the sun in their windows.',
        zh: '从教堂旁的长椅上，可以一眼望到谷底。那里已经是一片蓝色的阴影，施陶巴赫瀑布成了对面崖壁上的一道白色划痕。而这上面，木屋的窗玻璃里还装着太阳。',
      },
      evening: {
        en: 'The Jungfrau holds a last pink for a few minutes after everything else has gone grey. Then the hotel dining rooms light up one by one, and the street belongs to a cat.',
        zh: '别的都灰下去了，少女峰还把最后一点粉红多留了几分钟。然后各家旅馆的餐厅一间一间亮起来，街道归一只猫所有。',
      },
    },
    descWeather: {
      rain: {
        en: 'Cloud fills the valley to the brim, exactly level with the village, so that Wengen seems to stand on the shore of a white lake. Rain drips off the carved balconies.',
        zh: '云把山谷灌满了，正好齐到村子脚下，文根像是立在一片白色湖泊的岸边。雨水从雕花的阳台上往下滴。',
      },
      snow: {
        en: 'Spring snow, wet and heavy, is settling on the crocuses and nobody up here is surprised. A man sweeps his doorstep with a birch broom and the snow fills it in behind him.',
        zh: '春天的雪又湿又沉，落在番红花上，这里没有人觉得奇怪。一个男人拿桦树枝扫帚扫着门阶，他身后，雪又把扫过的地方填上了。',
      },
    },
    ambience: 'mountain',
    ambienceBy: { evening: 'night-quiet', night: 'night-quiet' },
    map: { x: 74, y: 40 },
    links: [
      { to: 'station', mode: 'train', minutes: 14, fare: 7.6, ride: 'wengernalp' },
      { to: 'village', mode: 'walk', minutes: 60 },
    ],
    hotspots: [
      {
        id: 'cart', x: 14, y: 40,
        label: { en: 'An electric cart', zh: '一辆电动小车' },
        text: {
          en: 'A flatbed the size of a dining table, with a hotel’s name on the side and six suitcases under a net. The driver is doing perhaps eight kilometres an hour and still lifts a finger from the wheel to greet everyone he passes.',
          zh: '一辆餐桌大小的平板小车，车身上印着旅馆的名字，网兜底下压着六只行李箱。司机的时速大概八公里，可每经过一个人，还是要从方向盘上抬一根手指打个招呼。',
        },
        culture: 'carfree',
      },
      {
        id: 'jungfrau', x: 76, y: 22,
        label: { en: 'The Jungfrau', zh: '少女峰' },
        text: {
          en: '4,158 metres, and from here close enough that you can see blue in the ice cliffs. Somewhere up on the saddle to its left is the Jungfraujoch, where a railway ends inside the mountain at 3,454 metres.',
          zh: '海拔 4158 米，从这里看近得能看出冰崖里的蓝色。它左边那道山坳就是少女峰山坳，有一条铁路在海拔 3454 米的山肚子里到头。',
        },
      },
      {
        id: 'lauberhorn', x: 42, y: 52,
        label: { en: 'A finish-line photograph', zh: '一张终点线的照片' },
        text: {
          en: 'In a sports shop window, a framed racer mid-air over the Hundschopf jump. Every January the Lauberhorn downhill, the longest on the World Cup circuit, ends just above the village. The rest of the year the course is a cow pasture.',
          zh: '体育用品店的橱窗里挂着一张装了框的照片，滑雪选手正腾空飞过“狗头”跳台。每年一月，世界杯赛程里最长的劳伯峰速降赛就在村子上方冲线。一年里其余的日子，赛道是牧场。',
        },
      },
    ],
  },
  {
    id: 'murren',
    name: { en: 'Mürren', zh: '米伦' },
    kind: 'view',
    photo: 'murren',
    photoBy: { sunset: 'murren-sunset' },
    desc: {
      en: 'The village sits on the lip of the cliff at 1,638 metres, and across the gulf of air stand the three you came for: Eiger, Mönch and Jungfrau, with their glaciers hanging off them. The lane is the width of one hay cart. A cat is asleep on it.',
      zh: '村子坐在海拔 1638 米的崖沿上，隔着一道空荡荡的深谷，对面站着你为之而来的那三位：艾格峰、僧侣峰、少女峰，身上还挂着冰川。村里的小路只有一辆干草车那么宽，路中间睡着一只猫。',
    },
    descBy: {
      dawn: {
        en: 'It is cold enough to see your breath. The sun comes up behind the Eiger, so the three peaks stand as black cut-outs against a sky the colour of the inside of a shell.',
        zh: '冷得能看见自己呼出的白气。太阳从艾格峰背后升起，三座山成了黑色的剪影，衬着贝壳内壁那种颜色的天。',
      },
      sunset: {
        en: 'The light leaves the valley, then the forest, then the rock, and at last only the snow is lit, pink going to orange. People stop in the lane with their shopping and watch as if it had not happened yesterday.',
        zh: '光先离开山谷，再离开森林，再离开岩壁，最后只剩雪还亮着，从粉红变成橘色。村里人提着买的东西停在路上看，好像昨天没发生过这回事似的。',
      },
      evening: {
        en: 'The peaks are a paler dark against the dark. A few windows, woodsmoke, and the last little train from Grütschalp trundling in with its headlamp on.',
        zh: '夜色里，山峰是一片稍浅的黑。几扇亮着的窗，柴火烟，从格吕奇阿尔普来的末班小火车开着头灯，晃晃悠悠地进站。',
      },
    },
    descWeather: {
      fog: {
        en: 'You are inside the cloud. The lane ends in white five chalets ahead, and where the mountains should be there is nothing at all, very close.',
        zh: '你就在云里面。小路往前数五栋木屋就没入一片白，本该是山的地方什么都没有，而且近在眼前。',
      },
      rain: {
        en: 'Rain streams off the wide eaves and the mountains come and go in the cloud like a slow argument. Each time the Eiger shows, it has more fresh snow on its shoulder.',
        zh: '雨水顺着宽大的屋檐往下淌，山在云里时隐时现，像一场慢吞吞的争论。艾格峰每露一次面，肩膀上的新雪就多一点。',
      },
      snow: {
        en: 'It is snowing on the daffodils in the window boxes. Somewhere behind the white, an avalanche mutters and stops.',
        zh: '雪落在窗台花箱的水仙上。白茫茫的后面某处，一场雪崩咕哝了几声，又停了。',
      },
    },
    ambience: 'mountain',
    ambienceBy: { evening: 'night-quiet', night: 'night-quiet' },
    map: { x: 20, y: 70 },
    links: [
      { to: 'station', mode: 'cablecar', minutes: 25, fare: 11.4, ride: 'grutschalp' },
      { to: 'terrace', mode: 'walk', minutes: 8 },
      { to: 'valley', mode: 'cablecar', minutes: 35, fare: 11 },
    ],
    hotspots: [
      {
        id: 'three', x: 58, y: 28,
        label: { en: 'The three peaks', zh: '三座山' },
        text: {
          en: 'Left to right: the Eiger, 3,967 metres, showing you its narrow west flank; the Mönch, 4,110; the Jungfrau, 4,158. Ogre, monk, maiden. The story goes that the monk stands in the middle to keep the ogre off the girl, and has not had a day’s leave since.',
          zh: '从左到右：艾格峰，3967 米，朝你这边的是它窄窄的西侧；僧侣峰，4110 米；少女峰，4158 米。艾格就是“食人魔”。据说僧侣站在中间，是为了挡着食人魔别去招惹少女，从此一天假也没请过。',
        },
      },
      {
        id: 'cat', x: 36, y: 60,
        label: { en: 'The cat in the lane', zh: '路中间的猫' },
        text: {
          en: 'Tabby, large, lying exactly in the middle. In a village with no cars a cat has no reason to learn about kerbs. A farmer on a hay transporter stops, waits, and finally gets down and moves her, with apologies.',
          zh: '一只大个子的虎斑猫，不偏不倚躺在正中间。村里没有汽车，猫也就没必要学什么叫靠边。一位开着运草车的农夫停下来等了一会儿，最后只好下车把它抱开，还赔了不是。',
        },
        culture: 'carfree',
      },
      {
        id: 'edge', x: 82, y: 60,
        label: { en: 'The railing at the edge', zh: '崖边的栏杆' },
        text: {
          en: 'Beyond the last garden the ground simply stops. Eight hundred metres below, the Lütschine is a pale thread and the postbus a yellow crumb moving along it. A cowbell reaches you from down there, a full second late.',
          zh: '过了最后一家的菜园，地面就这么没有了。八百米之下，吕奇纳河是一根浅色的线，邮政巴士是沿着线移动的一粒黄色面包屑。底下有一声牛铃传上来，足足晚了一秒。',
        },
      },
      {
        id: 'schilthorn', x: 88, y: 30,
        label: { en: 'A cable going higher', zh: '还往上走的缆索' },
        text: {
          en: 'Behind the village the cables run on up to the Schilthorn, 2,970 metres, and its revolving restaurant. In 1969 it played a villain’s lair in a James Bond film, and it has kept the film’s name for it, Piz Gloria, ever since.',
          zh: '村子后面，缆索继续往上，通到 2970 米的雪朗峰和山顶的旋转餐厅。1969 年它在一部 007 电影里演过反派的老巢，电影里给它起的名字“Piz Gloria”就一直用到了今天。',
        },
      },
    ],
  },
  {
    id: 'terrace',
    name: { en: 'Bergbeizli Gämsi, the terrace', zh: '“小羚羊”山间小馆露台' },
    kind: 'food',
    photo: 'terrace',
    desc: {
      en: 'Eight wooden tables on a ledge past the last houses, red blankets folded over the benches, and nothing between your coffee cup and the Jungfrau but air. The menu is on a slate. A flag snaps on its pole.',
      zh: '村子最后几栋房子外面的一块平台上，摆着八张木桌，长凳上搭着叠好的红毯子。你的咖啡杯和少女峰之间，除了空气什么都没有。菜单写在一块石板上。旗杆上的旗子啪啪作响。',
    },
    descBy: {
      morning: {
        en: 'The benches are still damp and the sun has only just reached the first table. The coffee machine hisses indoors; out here a jackdaw is walking the railing, inspecting for crumbs.',
        zh: '长凳还潮着，太阳才刚照到第一张桌子。屋里咖啡机嘶嘶地响；外面，一只黄嘴山鸦沿着栏杆踱步，巡查有没有面包屑。',
      },
      sunset: {
        en: 'Everyone has turned their chair to face the same way. The snow across the valley goes gold, then rose, and for a minute nobody lifts a glass.',
        zh: '所有人都把椅子转向了同一个方向。山谷对面的雪先变成金色，再变成玫瑰色，有那么一分钟，没人端起杯子。',
      },
    },
    descWeather: {
      rain: {
        en: 'The terrace is stacked and dripping, so you are inside by the window, in a room that smells of coffee and wet wool. The mountains are a rumour.',
        zh: '露台上的椅子都摞起来了，滴着水，所以你坐在屋里的窗边，满屋是咖啡和湿羊毛的气味。山成了一则传闻。',
      },
      fog: {
        en: 'The terrace ends in white a metre past the railing. The waitress says the view is still there, she checked this morning.',
        zh: '露台在栏杆外一米的地方就没入了白色。服务员说风景还在，她今天早上确认过。',
      },
    },
    ambience: 'wind-open',
    open: {
      from: 8.5, to: 19.5,
      closedNote: {
        en: 'The chairs are tipped against the tables and a chalk note says: “Open 8.30 to 19.30. The view is self-service.”',
        zh: '椅子都斜靠在桌边，粉笔写的牌子上说：“营业时间 8:30 至 19:30。风景请自助。”',
      },
    },
    map: { x: 10, y: 80 },
    links: [{ to: 'murren', mode: 'walk', minutes: 8 }],
    hotspots: [
      {
        id: 'jackdaw', x: 76, y: 62,
        label: { en: 'A bird on the railing', zh: '栏杆上的鸟' },
        text: {
          en: 'An Alpine chough: black, glossy, yellow bill, red legs, no shame. They live around every summit restaurant in the Alps and can spot an unattended Nussgipfel from a remarkable height.',
          zh: '一只黄嘴山鸦：一身油亮的黑，黄嘴，红腿，毫无廉耻。阿尔卑斯山上每家山顶餐厅周围都住着它们，能从相当高的地方盯上一只没人看管的坚果牛角包。',
        },
      },
      {
        id: 'blankets', x: 60, y: 62,
        label: { en: 'The red blankets', zh: '红毯子' },
        text: {
          en: 'Wool, heavy, with a white cross in one corner. At 1,650 metres the sun burns your nose while the shade freezes your knees, and the blanket is how the Swiss settle the difference.',
          zh: '厚实的羊毛毯，一角有个白十字。在海拔 1650 米，太阳晒得鼻尖发烫，阴影里膝盖却冻得发僵，瑞士人就用这条毯子来摆平两者的分歧。',
        },
      },
      {
        id: 'glacier', x: 56, y: 24,
        label: { en: 'The hanging ice', zh: '悬着的冰' },
        text: {
          en: 'Below the Jungfrau’s summit a glacier ends in mid-wall, a blue-white edge above bare rock. Watch it long enough on a warm afternoon and a piece will let go: a silent puff of white, and then, seconds later, the sound.',
          zh: '少女峰顶下方，一条冰川在崖壁半腰戛然而止，蓝白色的断面下面是光秃秃的岩石。暖和的下午盯着它看得够久，就会有一块松手掉下来：先是无声的一团白雾，过了几秒，声音才到。',
        },
      },
    ],
  },
  {
    id: 'iseltwald',
    name: { en: 'Iseltwald, Lake Brienz', zh: '伊瑟尔特瓦尔德，布里恩茨湖' },
    kind: 'view',
    photo: 'iseltwald',
    desc: {
      en: 'A fishing village on a small peninsula, and around it a lake so turquoise it looks tinted. It is the same glacier flour you saw in the river, settled and lit from above. Boats knock gently against the jetty.',
      zh: '一座小半岛上的渔村，四周的湖水绿松石一样蓝，像是调过色。其实就是你在河里见过的那种冰川岩粉，沉下来，被天光一照。小船轻轻磕着栈桥。',
    },
    descBy: {
      morning: {
        en: 'The lake is flat enough to hold the whole opposite shore upside down. A fisherman is lifting nets from a green boat, and the first steamer of the day is a white dot off Bönigen.',
        zh: '湖面平得能把整个对岸倒着装进去。一个渔夫在一条绿色的小船上收网，今天的头班船还只是伯尼根那边的一个小白点。',
      },
      sunset: {
        en: 'The water goes from turquoise to pewter to something near violet. Swallows are working low over it, and the castle on the point has one lit window.',
        zh: '湖水从绿松石色变成锡灰色，又变成近乎紫的颜色。燕子贴着水面忙活，岬角上的城堡有一扇窗亮了灯。',
      },
      evening: {
        en: 'The last boat has gone. Lamps along the quay draw long yellow lines on the water, and somebody is practising the accordion with the window open, the same eight bars.',
        zh: '末班船已经开走了。码头边的路灯在水面上拉出一道道长长的黄线，有人开着窗练手风琴，来来回回就是那八个小节。',
      },
    },
    descWeather: {
      rain: {
        en: 'Rain pocks the whole lake and the far shore is gone. The colour is still there, oddly: a dull jade, as if the lake were lit from underneath.',
        zh: '雨点打得整片湖面坑坑洼洼，对岸看不见了。奇怪的是那颜色还在：一种暗暗的玉色，仿佛湖是从底下被照亮的。',
      },
    },
    ambience: 'sea',
    map: { x: 74, y: 10 },
    links: [{ to: 'station', mode: 'boat', minutes: 75, fare: 26, ride: 'brienzersee' }],
    hotspots: [
      {
        id: 'pier', x: 24, y: 62,
        label: { en: 'A jetty with a turnstile', zh: '装了闸机的栈桥' },
        text: {
          en: 'An ordinary wooden jetty, except for the turnstile at its landward end: five francs to walk out on it. A piano scene in a Korean television drama was filmed here, and the village, overrun, decided the pier could at least pay for the public toilets.',
          zh: '一座普普通通的木栈桥，只是靠岸的一头装了一道闸机：走上去要五法郎。一部韩剧在这儿拍过一场弹钢琴的戏，村子被游客挤得受不了，于是决定：至少让这座桥把公共厕所的钱挣出来。',
        },
      },
      {
        id: 'seeburg', x: 48, y: 52,
        label: { en: 'The castle on the point', zh: '岬角上的城堡' },
        text: {
          en: 'Seeburg, turreted and a little too pretty, is not medieval at all but a villa of the 1900s. It sits at the tip of the peninsula among its trees like an illustration someone has slipped into the landscape.',
          zh: '湖堡（Seeburg），带着小尖塔，漂亮得有点过分。它根本不是中世纪的，而是二十世纪初建的一座别墅。它立在半岛尖上的树丛里，像是谁往风景里夹了一页插图。',
        },
      },
      {
        id: 'fish', x: 14, y: 50,
        label: { en: 'A chalkboard by a boathouse', zh: '船屋旁的小黑板' },
        text: {
          en: '“Felchen, frisch, heute.” Whitefish, fresh, today. Lake Brienz is cold, deep and so clean that it grows very few fish, and the handful of people still fishing it for a living say so, at length, to anyone who asks.',
          zh: '“Felchen, frisch, heute.”白鲑，新鲜，今日。布里恩茨湖又冷又深，干净到养不出多少鱼。如今还靠打鱼吃饭的没剩几个人，谁要是问起，他们能就这件事讲上很久。',
        },
      },
    ],
  },
];

/* ───────────────────────── people ───────────────────────── */

const npcs: NpcDef[] = [
  {
    id: 'ursi',
    name: { en: 'Ursula “Ursi” von Allmen', zh: '乌尔苏拉·冯·阿尔门（乌尔西）' },
    role: { en: 'Guesthouse owner', zh: '民宿主人' },
    bio: {
      en: 'Born in the house she now runs, which her grandfather built in 1928. Bakes Zopf on Sundays, lends guests her bicycles, and has been asked what time the waterfall is switched off more often than she can count.',
      zh: '就出生在她如今经营的这栋房子里，房子是她祖父 1928 年盖的。每个星期天烤辫子面包，把自行车借给客人骑。被人问过多少次“瀑布几点关”，她自己也数不清了。',
    },
    voice: 'Brisk, warm Bernese German speaker in careful English; ends statements with “gäll?”, teases gently, practical to the bone.',
    where: [{ loc: 'room', slots: ['dawn', 'morning', 'sunset', 'evening', 'night'], x: 44, y: 58 }],
    greet: {
      first: {
        en: 'Grüessech! You found the house, good. Mind your head on the stairs, my grandfather was a short man and built for himself. Breakfast is from seven, and the noise outside is the waterfall. It does not stop.',
        zh: 'Grüessech！你好！找到这儿了，很好。上楼当心碰头，我祖父个子矮，房子是照他自己的身高盖的。早饭七点开始。外头那个声音是瀑布，它不会停的。',
      },
      again: [
        { en: 'Ah, there you are. Your boots are drier than yesterday, so either the weather was kind or you were lazy. Both are allowed.', zh: '啊，回来了。你的鞋比昨天干，要么是天气照顾你，要么是你偷懒了。两样都行。' },
        { en: 'Back again, gäll? I kept you some Zopf. It was either you or my husband, and he has had enough.', zh: '回来啦？我给你留了点辫子面包。不留给你就得给我丈夫，他已经吃得够多了。' },
        { en: 'You are starting to walk like someone from here. Slower. It is a compliment.', zh: '你走路开始像本地人了。慢下来了。这是夸你。' },
      ],
      bySlot: {
        dawn: { en: 'Up already? Good. Go to the window before you do anything else. The sun reaches the top of the Staubbach in about ten minutes and it is the best thing we have.', zh: '起这么早？好。先别忙别的，到窗边去。再过十来分钟，太阳就照到施陶巴赫瀑布的顶上了，那是我们这儿最好的东西。' },
        night: { en: 'Still awake? I am only locking up. If the waterfall keeps you from sleeping, close the window. If it helps you sleep, you are already one of us.', zh: '还没睡？我就是来锁门的。要是瀑布吵得你睡不着，就把窗关上。要是它反倒让你睡得着，那你已经算自己人了。' },
      },
      rain: { en: 'Rain, yes. Do not make that face. Today the valley has two hundred waterfalls instead of seventy-two, and you have paid for none of the extra ones.', zh: '下雨了，是的。别摆那副脸色。今天山谷里的瀑布不是七十二条，是两百条，多出来的那些一分钱都没收你的。' },
    },
    topics: [
      {
        id: 'house',
        ask: { en: 'How old is this house?', zh: '这栋房子有多少年了？' },
        keywords: ['house', 'old', 'chalet', 'history', 'grandfather', 'built', '房子', '历史', '木屋', '祖父'],
        reply: [
          { en: 'My grandfather built it in 1928. He was a carpenter, and he cut the larch himself, up towards Wengen, and brought it down in winter by sledge because that was the only time you could move a tree.', zh: '我祖父 1928 年盖的。他是木匠，落叶松是他自己在文根那边的坡上砍的，等到冬天才用雪橇拉下来。那时候，只有冬天才挪得动一棵树。' },
          { en: 'The wood was almost blond then. Ninety-odd years of sun have made it this colour. People ask what stain we use. We use the sun.', zh: '那时候木头几乎是浅金色的。晒了九十多年太阳，才晒成现在这样。常有人问我们刷的是什么漆。我们刷的是太阳。' },
        ],
        quote: { en: 'People ask what stain we use. We use the sun.', zh: '常有人问我们刷的是什么漆。我们刷的是太阳。' },
        follow: [
          {
            id: 'house-name',
            ask: { en: 'Von Allmen: is that a noble name?', zh: '“冯·阿尔门”，这是贵族的姓吗？' },
            keywords: ['name', 'von', 'allmen', 'noble', 'family', '姓', '名字', '贵族', '家族'],
            reply: [
              { en: 'Ha! No. It means “from the common pasture”. It is about the least noble name you can have. Half the valley is called von Allmen, and the other half is called Feuz, Gertsch or Graf.', zh: '哈！不是。它的意思是“从公共牧场来的”，大概是最不贵族的姓了。山谷里一半人姓冯·阿尔门，另一半姓弗茨、格奇或者格拉夫。' },
              { en: 'The postman has to know first names, nicknames and which house. A letter for “Hans von Allmen, Lauterbrunnen” could spend a week going door to door.', zh: '邮递员得知道每个人的名字、外号，还有住哪栋房子。一封写着“劳特布龙嫩，汉斯·冯·阿尔门收”的信，能挨家挨户转上一个星期。' },
            ],
          },
          {
            id: 'house-floor',
            ask: { en: 'The floor creaks a lot.', zh: '地板响得挺厉害。' },
            keywords: ['floor', 'creak', 'noise', 'stairs', '地板', '响', '楼梯'],
            reply: [
              { en: 'It does. The third stair is the loudest. My father used it to know what time I came home, and I use it now for the guests. I do not say anything. I only know.', zh: '是响。第三级楼梯最响。当年我父亲靠它知道我几点回家，现在我靠它知道客人几点回来。我什么也不说，只是心里有数。' },
            ],
          },
        ],
      },
      {
        id: 'breakfast',
        ask: { en: 'What is for breakfast?', zh: '早饭吃什么？' },
        keywords: ['breakfast', 'food', 'eat', 'bread', 'zopf', 'morning', '早饭', '早餐', '吃', '面包'],
        reply: [
          { en: 'Bread from the village, butter, cheese from the valley, and jam I made in August from apricots I argued over in the market. On Sundays there is Zopf, the plaited loaf. I bake it Saturday night.', zh: '村里的面包，黄油，山谷里的奶酪，还有我八月做的杏子酱，那些杏子是我在集市上讲了半天价买来的。星期天有 Zopf，就是辫子面包，我星期六晚上烤。' },
          { en: 'And Birchermüesli in the big bowl. Take as much as you like. It is better than it looks. Everything Swiss is better than it looks, except the prices.', zh: '大碗里还有比尔歇麦片（Birchermüesli）。随便盛。它比看上去好吃。瑞士的东西都比看上去好，价钱除外。' },
        ],
        follow: [
          {
            id: 'breakfast-zopf',
            ask: { en: 'Why only on Sundays?', zh: '为什么辫子面包只在星期天有？' },
            keywords: ['zopf', 'sunday', 'plait', 'bake', '辫子面包', '星期天', '烤'],
            reply: [
              { en: 'Because it is white flour, butter, milk and an egg to make it shine. For a farm family that was not Tuesday bread. Tuesday bread was dark and three days old.', zh: '因为它用的是白面、黄油、牛奶，还要刷鸡蛋才发亮。对农家来说，那可不是星期二吃的面包。星期二的面包是黑的，而且已经放了三天。' },
              { en: 'Now we could eat Zopf every day. Nobody does. A thing stays good if you wait for it, gäll?', zh: '现在天天吃也吃得起，可没人这么干。一样东西，得等着它，才一直好吃，对吧？' },
            ],
            quote: { en: 'A thing stays good if you wait for it.', zh: '一样东西，得等着它，才一直好吃。' },
          },
          {
            id: 'breakfast-muesli',
            ask: { en: 'Is Birchermüesli really Swiss?', zh: '比尔歇麦片真的是瑞士的吗？' },
            keywords: ['muesli', 'bircher', 'oats', 'swiss', '麦片', '燕麦', '瑞士'],
            reply: [
              { en: 'Very. A doctor in Zürich, Bircher-Benner, gave it to his patients around 1900: oats soaked overnight, grated apple, lemon, nuts. He got the idea from a dairy woman in the mountains who fed him something like it.', zh: '地道得很。苏黎世有位比尔歇-本纳医生，1900 年前后拿它给病人吃：燕麦泡一夜，加擦碎的苹果、柠檬、坚果。这主意是他在山里从一位挤奶的妇人那儿学来的，人家给他吃过差不多的东西。' },
              { en: 'For him it was supper for sick people. Now hotels in Tokyo serve it for breakfast. The dairy woman, nobody wrote down her name.', zh: '在他那儿，这是给病人当晚饭的。现在连东京的酒店都拿它当早餐。至于那位挤奶的妇人，没有人记下她的名字。' },
            ],
          },
        ],
      },
      {
        id: 'waterfall',
        ask: { en: 'Do you still hear the waterfall?', zh: '你现在还听得见瀑布的声音吗？' },
        keywords: ['waterfall', 'staubbach', 'noise', 'sound', 'hear', 'falls', '瀑布', '声音', '听', '施陶巴赫'],
        reply: [
          { en: 'No. I hear it when it changes. In a dry autumn it goes thin and quiet and the whole village sleeps badly without knowing why.', zh: '听不见了。它变了我才听得见。秋天要是旱，水变细变轻，全村人都睡不好，还不知道是为什么。' },
          { en: 'In spring it is like now, full, because the snow above is melting. By noon it is louder than at breakfast. You can tell the time by it if you have lived here sixty years, which I do not recommend only for that.', zh: '春天就像现在这样，水大，因为上面的雪在化。到中午它比早饭时候更响。在这儿住上六十年，你就能听水声知道钟点了。当然，光为这个住六十年，我不推荐。' },
        ],
        quote: { en: 'In a dry autumn it goes quiet and the whole village sleeps badly without knowing why.', zh: '秋天要是旱，水声变轻，全村人都睡不好，还不知道是为什么。' },
        follow: [
          {
            id: 'waterfall-off',
            ask: { en: 'Do guests ask odd questions about it?', zh: '客人会问些关于瀑布的怪问题吗？' },
            keywords: ['question', 'guests', 'funny', 'switch', 'off', '问题', '客人', '好笑', '关'],
            reply: [
              { en: 'What time do we switch it off. Every summer, at least twice. One gentleman was quite serious, he wanted to sleep.', zh: '“你们几点关瀑布？”每年夏天至少两回。有位先生问得很认真，他是真想睡觉。' },
              { en: 'I told him eleven o’clock. At eleven the floodlights go off, and he came down in the morning and thanked me. So now I do not know who was joking with whom.', zh: '我告诉他十一点。十一点灯一灭，第二天早上他下楼来谢我。所以到现在我也没弄明白，到底是谁在跟谁开玩笑。' },
            ],
          },
          {
            id: 'waterfall-goethe',
            ask: { en: 'Is it true Goethe wrote about it?', zh: '歌德真的为它写过诗吗？' },
            keywords: ['goethe', 'poem', 'poet', 'write', '歌德', '诗', '诗人'],
            reply: [
              { en: 'In 1779. He stayed at the pastor’s house, it rained, and he wrote a poem about the soul being like water. We all learned it at school. I remember the first four lines and the feeling of the bench.', zh: '1779 年。他住在牧师家，赶上下雨，写了一首诗，说灵魂像水。我们上学时都背过。我只记得头四行，还有那条板凳硌人的感觉。' },
              { en: 'If you want the rest, find Margrit Brunner. She was the teacher in Wengen. She still knows all of it and she will not need to be asked twice.', zh: '想听全的，去找玛格丽特·布伦纳。她以前是文根的老师，到现在还能从头背到尾，而且用不着你请第二遍。' },
            ],
            effects: [{ t: 'culture', id: 'goethe' }],
          },
        ],
      },
      {
        id: 'spring',
        ask: { en: 'What is spring like here?', zh: '这里的春天是什么样的？' },
        keywords: ['spring', 'season', 'weather', 'snow', 'flowers', 'may', '春天', '季节', '天气', '雪', '花'],
        reply: [
          { en: 'Spring here goes uphill. Down in the valley the dandelions are out and the cows are on the grass. In Wengen it is three weeks earlier in the year, in Mürren a month. If you miss the crocuses, take the train and catch them up.', zh: '我们这儿的春天是往山上走的。谷底的蒲公英开了，牛也上了草地。文根的时令要晚三个星期，米伦晚一个月。要是错过了番红花，坐火车上去，还追得上。' },
          { en: 'And you hear the mountains. On warm afternoons the snow comes off the Jungfrau and it sounds like someone moving furniture in the sky.', zh: '还有，你听得见山的动静。暖和的下午，少女峰上的雪往下掉，听着像有人在天上搬家具。' },
        ],
        quote: { en: 'Spring here goes uphill. If you miss the crocuses, take the train and catch them up.', zh: '我们这儿的春天是往山上走的。错过了番红花，坐火车上去，还追得上。' },
        follow: [
          {
            id: 'spring-wear',
            ask: { en: 'What should I wear?', zh: '我该穿什么？' },
            keywords: ['wear', 'clothes', 'jacket', 'cold', 'shoes', '穿', '衣服', '外套', '冷', '鞋'],
            reply: [
              { en: 'Everything, in layers. In the valley at noon you want a shirt. In Mürren in the shade you want a jacket and you want it quickly. And proper shoes: the paths are wet until June.', zh: '什么都穿上，一层一层地穿。中午在谷底穿件衬衫就够了；到了米伦，站在阴影里，你就想要件外套，而且是马上要。还得有双像样的鞋，小路不到六月都是湿的。' },
              { en: 'And put something on your nose. The sun off the snow burns people who are busy admiring it.', zh: '鼻子上也抹点东西。雪地反过来的太阳，专晒那些忙着看风景的人。' },
            ],
          },
          {
            id: 'spring-rain',
            ask: { en: 'What do people do when it rains?', zh: '下雨天大家都干什么？' },
            keywords: ['rain', 'wet', 'bad', 'weather', 'indoors', '雨', '下雨', '雨天'],
            if: { weather: ['rain', 'fog', 'cloudy'] },
            reply: [
              { en: 'Go to the Trümmelbach. It is inside the mountain, so the weather cannot follow you in, and after rain it is roaring. Or walk the valley floor with a good hood. The falls are never better.', zh: '去特吕默尔巴赫。它在山肚子里，天气跟不进去，下过雨更是吼得厉害。要不就戴好帽兜，在谷底走一走，瀑布再没有比这时候更好看的了。' },
              { en: 'What you do not do is buy a ticket to the top of anything. You will pay a lot of francs to stand inside a cloud.', zh: '就是别买票上任何山顶。花一大把法郎，只为站进一团云里。' },
            ],
          },
        ],
      },
      {
        id: 'where',
        ask: { en: 'Where should I go first?', zh: '我该先去哪儿？' },
        keywords: ['where', 'go', 'recommend', 'first', 'visit', 'walk', 'tip', '去哪', '推荐', '先', '建议'],
        reply: [
          { en: 'Walk up the valley in the morning, on the flat path by the river, before the coaches arrive. It is an hour to the Trümmelbach and you will not want to hurry. Or take one of my bicycles; they are in the shed.', zh: '上午往山谷里面走，沿着河边那条平路，赶在旅游大巴到之前。走到特吕默尔巴赫一个钟头，你不会想赶路的。要不就骑我的自行车，在棚子里。' },
          { en: 'Then go up. People come here and stay on the bottom, looking at the walls. The valley is a corridor. The rooms are upstairs.', zh: '然后再上山。很多人来了就待在谷底，仰头看崖壁。可这山谷只是条走廊，房间都在楼上。' },
        ],
        quote: { en: 'The valley is a corridor. The rooms are upstairs.', zh: '这山谷只是条走廊，房间都在楼上。' },
        follow: [
          {
            id: 'where-which',
            ask: { en: 'Wengen or Mürren?', zh: '文根还是米伦？' },
            keywords: ['wengen', 'murren', 'mürren', 'which', 'better', '文根', '米伦', '哪个'],
            reply: [
              { en: 'Careful, people have stopped speaking over this. Wengen has the sun and the shops. Mürren has the view: the three big ones stand right across from you, like in a theatre.', zh: '当心，有人为这个问题闹到互相不说话。文根有太阳，有商店。米伦有风景：那三座大山就站在你正对面，像在剧院里一样。' },
              { en: 'I married a man from Wengen, so officially I say Wengen. If my husband is not in the room, go to Mürren for the sunset.', zh: '我嫁的是文根人，所以公开场合我说文根。要是我丈夫不在屋里：去米伦看日落。' },
            ],
          },
          {
            id: 'where-lake',
            ask: { en: 'And if I want a change from mountains?', zh: '要是想换换口味，不看山呢？' },
            keywords: ['lake', 'brienz', 'iseltwald', 'boat', 'change', '湖', '布里恩茨', '船'],
            reply: [
              { en: 'Then the lake. Train to Interlaken Ost, and from the quay behind the station the boat goes along Lake Brienz to Iseltwald. Sit outside even if it is cold.', zh: '那就去湖上。坐火车到因特拉肯东站，车站后面的码头有船，沿着布里恩茨湖开到伊瑟尔特瓦尔德。再冷也坐到外面去。' },
              { en: 'The water is a colour you will think is a trick. It is only stone, ground very fine by the glaciers. The same mountains, but as dust.', zh: '那湖水的颜色，你会以为是什么把戏。其实只是石头，被冰川磨得极细。还是那些山，只不过成了粉末。' },
            ],
          },
        ],
      },
      {
        id: 'tourists',
        ask: { en: 'Has the village changed with all the visitors?', zh: '游客这么多，村子变了吗？' },
        keywords: ['tourists', 'visitors', 'crowd', 'change', 'busy', 'instagram', '游客', '人多', '变化', '拥挤'],
        reply: [
          { en: 'Yes. We have always had guests; my grandmother made beds for English ladies with alpenstocks. But they stayed two weeks. Now many stay two hours. They photograph the church and the fall from the same spot on the road and go.', zh: '变了。我们这儿一直有客人，我祖母就给拄着登山杖的英国太太们铺过床。可人家一住两个星期。现在不少人只待两个钟头，站在马路上同一个位置拍一张教堂和瀑布，就走了。' },
          { en: 'There has even been talk of charging the ones who drive in for the day. I do not know. I only think: you cannot be angry at people for wanting to see it. I would want to see it.', zh: '甚至有人提过，要向开车来一日游的人收费。我也说不好。我只是想，人家想来看一眼，你总不能为这个生气。换了我，我也想来看。' },
        ],
        follow: [
          {
            id: 'tourists-good',
            ask: { en: 'What makes a good guest?', zh: '什么样的客人算好客人？' },
            keywords: ['good', 'guest', 'polite', 'manners', 'respect', '好客人', '礼貌', '规矩'],
            reply: [
              { en: 'One who says Grüessech on the path, stays off the hay meadows, and is still here at seven in the evening when the street goes quiet. That is all.', zh: '在小路上碰见人会说一声 Grüessech，不往要割草的草地里踩，晚上七点街上静下来的时候人还在。就这些。' },
              { en: 'The grass is not a lawn, you know. It is the cows’ winter. Every footprint is a mouthful somebody does not get in February.', zh: '你要知道，那片草不是草坪，是牛的冬天。踩一个脚印，二月里就有谁少吃一口。' },
            ],
            quote: { en: 'The grass is not a lawn. It is the cows’ winter.', zh: '那片草不是草坪，是牛的冬天。' },
            effects: [{ t: 'culture', id: 'gruessech' }],
          },
        ],
      },
      {
        id: 'leaving',
        ask: { en: 'Did you ever want to live somewhere else?', zh: '你想过去别的地方生活吗？' },
        keywords: ['leave', 'live', 'elsewhere', 'abroad', 'young', 'life', 'story', '离开', '别处', '年轻', '生活'],
        if: { minMet: 1 },
        reply: [
          { en: 'At nineteen I could not get out fast enough. A valley with walls this high, you understand. I went to London and made beds in a hotel in Bayswater for two years and I was very happy and very badly paid.', zh: '十九岁那年，我恨不得马上走。你想想，四面的墙这么高的一条山谷。我去了伦敦，在贝斯沃特的一家旅馆铺了两年床，过得很开心，工钱很少。' },
          { en: 'Then my father’s back went and somebody had to do the season. I said one summer. That was 1985.', zh: '后来我父亲的腰不行了，旺季总得有人顶上。我说就干一个夏天。那是 1985 年。' },
          { en: 'I am not sorry. But I tell the young ones: go. The valley will keep. It is not going anywhere, it is made of rock.', zh: '我不后悔。不过我跟年轻人说：出去吧。山谷放得住。它哪儿也不去，它是石头做的。' },
        ],
        quote: { en: 'I tell the young ones: go. The valley will keep. It is made of rock.', zh: '我跟年轻人说：出去吧。山谷放得住，它是石头做的。' },
      },
      {
        id: 'evening',
        ask: { en: 'What do you do when the guests are in bed?', zh: '客人都睡了以后，你做些什么？' },
        keywords: ['evening', 'night', 'free', 'time', 'relax', 'husband', '晚上', '空闲', '休息', '丈夫'],
        if: { slots: ['evening', 'night'] },
        reply: [
          { en: 'I sit on the bench outside with Fritz and we say almost nothing. Forty years married, the talking is done. He smokes one cigar that he thinks I do not count.', zh: '我跟弗里茨坐在门外的长凳上，差不多一句话也不说。结婚四十年了，该说的都说完了。他抽一支雪茄，还以为我没在数。' },
          { en: 'When the lights on the fall go out, we go in. It is a good clock.', zh: '瀑布的灯一灭，我们就进屋。这只钟挺好用。' },
        ],
      },
    ],
    fallback: [
      { en: 'That I do not know, and I will not invent it. Ask me about the house, the valley or breakfast and I am an encyclopedia.', zh: '这个我不知道，也不想瞎编。问我房子、山谷或者早饭的事，我就是一本百科全书。' },
      { en: 'Hm. For that you need someone cleverer, or the man at the station. He knows everything that has a timetable.', zh: '嗯。这得问更聪明的人，要不就问车站那位。凡是有时刻表的事，他都知道。' },
      { en: 'My English has run out, gäll. Try me with a simpler question, or in the morning after coffee.', zh: '我的英语用完了。换个简单点的问题，或者等明天早上我喝了咖啡再问。' },
    ],
    farewell: [
      { en: 'Go on then. Take a jacket. Adieu!', zh: '去吧。带件外套。Adieu！' },
      { en: 'The door is open till ten. After ten the key is under the geranium, like in every house here. Do not tell anyone.', zh: '门开到十点。十点以后钥匙在天竺葵花盆底下，这儿家家都这样。别告诉别人。' },
      { en: 'Uf Widerluege. And look up sometimes, not only into the telephone.', zh: 'Uf Widerluege，回头见。偶尔也抬头看看，别光盯着手机。' },
    ],
  },
  {
    id: 'hansruedi',
    name: { en: 'Hansruedi Graf', zh: '汉斯鲁迪·格拉夫' },
    role: { en: 'Conductor, Wengernalp Railway', zh: '文根阿尔卑铁路列车员' },
    bio: {
      en: 'Thirty-one years on the rack railway between Lauterbrunnen and Kleine Scheidegg, like his father before him. Knows the timetable by heart, the weather by the look of the Jungfrau, and spends his holidays riding other people’s trains.',
      zh: '在劳特布龙嫩到小夏戴克的齿轨铁路上干了三十一年，他父亲当年也干这一行。时刻表背得滚瓜烂熟，看一眼少女峰就知道天气，放假的时候去坐别人家的火车。',
    },
    voice: 'Measured and exact, dry railway humour, gives times to the minute and distances to the metre; proud without boasting.',
    where: [
      { loc: 'station', slots: ['dawn', 'morning', 'afternoon'], x: 36, y: 52 },
      { loc: 'wengen', slots: ['sunset'], x: 28, y: 54 },
    ],
    greet: {
      first: {
        en: 'Grüessech. Wengen and Kleine Scheidegg, platform three, leaving in eleven minutes. You have time to look lost for nine of them. Can I help?',
        zh: 'Grüessech。去文根和小夏戴克的在三站台，十一分钟后开。你可以先迷茫九分钟。需要帮忙吗？',
      },
      again: [
        { en: 'Ah, my passenger. You have learned where platform three is. In thirty-one years I have seen it happen to nearly everyone.', zh: '啊，我的乘客。你已经知道三站台在哪儿了。三十一年来，我见过几乎每个人都学会了这件事。' },
        { en: 'You again. Good. Sit on the right going up today, the fall is very full.', zh: '又是你。很好。今天上山坐右边，瀑布水很足。' },
        { en: 'Grüessech. I looked for you on the 9.07. You were not on it. I was not worried, only informed.', zh: 'Grüessech。9 点 07 那班车上我找过你，你不在。我不是担心，只是掌握一下情况。' },
      ],
      bySlot: {
        dawn: { en: 'The first train. Only railwaymen, bakers and people who could not sleep. Which are you?', zh: '头班车。车上只有铁路的人、面包师，还有睡不着的人。你是哪一种？' },
        sunset: { en: 'You find me off duty. I am watching my own trains go by, which my wife says is a sickness.', zh: '你碰上我下班了。我正看着自家的火车开过去，我太太说这是病。' },
      },
      rain: { en: 'Wet today. The train does not mind. Cogwheels work the same in rain; it is one of their better qualities.', zh: '今天湿得很。火车不在乎。齿轮下雨天照样咬得住，这是它的优点之一。' },
    },
    topics: [
      {
        id: 'rack',
        ask: { en: 'How does the train climb something this steep?', zh: '这么陡的坡，火车是怎么爬上去的？' },
        keywords: ['rack', 'cog', 'cogwheel', 'steep', 'climb', 'how', 'railway', '齿轨', '齿轮', '陡', '爬', '铁路'],
        reply: [
          { en: 'It does not rely on friction. Between the rails is a toothed rack, and under the train is a cogwheel that climbs it, tooth by tooth. A normal train gives up at about four percent. We go up at twenty-five.', zh: '它不靠摩擦力。两条轨道中间有一条带齿的轨，车底下有个齿轮，一齿一齿咬着往上爬。普通火车到百分之四的坡度就没辙了，我们爬的是百分之二十五。' },
          { en: 'The line opened in 1893, with steam. My great-grandfather’s generation thought it was madness to run a railway where goats got tired.', zh: '这条线 1893 年通车，那时候烧的是蒸汽。我曾祖父那一辈人觉得，在山羊都嫌累的地方修铁路，是疯了。' },
        ],
        effects: [{ t: 'culture', id: 'rack' }],
        quote: { en: 'They thought it was madness to run a railway where goats got tired.', zh: '他们觉得，在山羊都嫌累的地方修铁路，是疯了。' },
        follow: [
          {
            id: 'rack-long',
            ask: { en: 'How long is the line?', zh: '这条线有多长？' },
            keywords: ['long', 'length', 'kilometres', 'far', 'record', '多长', '公里', '纪录'],
            reply: [
              { en: 'A little over nineteen kilometres, from here over Kleine Scheidegg and down to Grindelwald, rack the whole way. It is the longest continuous rack railway in the world.', zh: '十九公里出头，从这儿翻过小夏戴克，下到格林德瓦，全程都是齿轨。世界上最长的连续齿轨铁路就是它。' },
              { en: 'The track is only eighty centimetres wide. People from abroad look at it and ask if it is the real one. It is the real one.', zh: '轨距只有八十厘米。外国来的客人看了，问这是不是真的铁路。是真的。' },
            ],
          },
          {
            id: 'rack-down',
            ask: { en: 'Is coming down more frightening than going up?', zh: '下山是不是比上山更吓人？' },
            keywords: ['down', 'brake', 'safe', 'slip', 'danger', 'afraid', '下山', '刹车', '安全', '害怕'],
            reply: [
              { en: 'For passengers, a little; they sit facing the valley. For the train, no. The same cogwheel that pulls us up holds us back going down, and the motors turn into generators.', zh: '对乘客来说有一点，因为是面朝山谷坐着。对火车来说不会。拉我们上山的那个齿轮，下山时就拽着我们，电机反过来变成发电机。' },
              { en: 'So a train coming down makes electricity for a train going up. It is a very Swiss arrangement. Nothing is wasted, not even gravity.', zh: '所以下山的车在给上山的车发电。很瑞士的安排：什么都不浪费，连重力也不浪费。' },
            ],
            quote: { en: 'Nothing is wasted, not even gravity.', zh: '什么都不浪费，连重力也不浪费。' },
          },
        ],
      },
      {
        id: 'seat',
        ask: { en: 'Which side has the best view?', zh: '坐哪一边风景最好？' },
        keywords: ['seat', 'side', 'view', 'window', 'best', 'right', 'left', '座位', '哪边', '风景', '窗'],
        reply: [
          { en: 'Up to Wengen: right-hand side, facing forward. After the bridge the line turns and climbs along the slope, and the whole valley opens below you with the Staubbach across it.', zh: '上文根：面朝前，坐右手边。过了桥，线路拐个弯贴着山坡往上爬，整条山谷就在你脚下打开，施陶巴赫瀑布在对面。' },
          { en: 'And open the window. On this railway the windows still open. I consider it our greatest technical achievement.', zh: '还有，把窗打开。我们这条线的车窗还是能开的。我认为这是我们最了不起的技术成就。' },
        ],
        follow: [
          {
            id: 'seat-photo',
            ask: { en: 'Any advice for photographs?', zh: '拍照有什么建议吗？' },
            keywords: ['photo', 'photograph', 'camera', 'picture', '拍照', '照片', '相机'],
            reply: [
              { en: 'Take one. Then put the telephone in your pocket and look with the eyes, they have better resolution.', zh: '拍一张。然后把手机揣进兜里，用眼睛看，眼睛的分辨率更高。' },
              { en: 'I watch people film the entire journey and never once see it. They will watch it at home, they say. They will not.', zh: '我见过有人把整段路都录下来，自己却一眼也没看。他们说回家再看。不会看的。' },
            ],
          },
        ],
      },
      {
        id: 'time',
        ask: { en: 'Are Swiss trains really always on time?', zh: '瑞士的火车真的从不晚点吗？' },
        keywords: ['time', 'punctual', 'late', 'delay', 'clock', 'timetable', '准时', '晚点', '时刻表', '钟'],
        reply: [
          { en: 'Not always. Mostly. Three minutes we already call a delay and we apologise for it over the loudspeaker, in three languages.', zh: '不是从不，是大多数时候。晚三分钟我们就算晚点了，要在广播里用三种语言道歉。' },
          { en: 'It is not about pride. Down in Interlaken the next train is waiting for mine, and in Bern another is waiting for that one. The whole country is one clock. If I am late, a lady in Geneva misses her bus.', zh: '这跟面子没关系。在因特拉肯，下一班车等着接我这班；到了伯尔尼，又有一班等着接那一班。整个国家是一只钟。我晚了，日内瓦就有位太太赶不上她的公交车。' },
        ],
        quote: { en: 'The whole country is one clock. If I am late, a lady in Geneva misses her bus.', zh: '整个国家是一只钟。我晚了，日内瓦就有位太太赶不上她的公交车。' },
        follow: [
          {
            id: 'time-late',
            ask: { en: 'What is the worst delay you remember?', zh: '你记得最严重的一次晚点是什么？' },
            keywords: ['worst', 'delay', 'story', 'remember', 'cow', '最严重', '故事', '记得', '牛'],
            reply: [
              { en: 'Twenty-two minutes, some years ago, above Wengwald. A cow on the line. She had found a place where the grass between the sleepers was excellent and she saw no reason to discuss it.', zh: '二十二分钟，好些年前了，在文根瓦尔德上面。一头牛上了轨道。她发现枕木之间有一块草特别好，觉得这事没什么可商量的。' },
              { en: 'We telephoned the farmer. He came on his moped, said one word to her, and she left. I wrote in the report: “Cause of delay: difference of opinion.”', zh: '我们给农夫打了电话。他骑着轻便摩托来了，对她说了一个词，她就走了。我在报告里写的是：“晚点原因：意见不合。”' },
            ],
          },
        ],
      },
      {
        id: 'freight',
        ask: { en: 'What is in the goods wagon?', zh: '货车厢里装的是什么？' },
        keywords: ['goods', 'freight', 'wagon', 'cargo', 'car-free', 'cars', 'deliver', '货', '货车', '运', '无车', '汽车'],
        reply: [
          { en: 'Wengen. All of it. There is no road, so everything goes up by this train: bread, beer, cement, the post, the doctor’s new X-ray machine. And the rubbish comes down the same way.', zh: '整个文根都在里面。上面没有公路，所以什么都得坐这趟车上去：面包，啤酒，水泥，邮件，医生新买的 X 光机。垃圾也是原路运下来。' },
          { en: 'People say car-free and think it is romantic. It is romantic. It is also a great deal of lifting.', zh: '人们一说“无车村”，就觉得浪漫。是浪漫。同时也是大量的搬运。' },
        ],
        effects: [{ t: 'culture', id: 'carfree' }],
        follow: [
          {
            id: 'freight-odd',
            ask: { en: 'What is the strangest thing you have carried?', zh: '你运过最奇怪的东西是什么？' },
            keywords: ['strange', 'odd', 'unusual', 'carried', 'funny', '奇怪', '特别', '运过'],
            reply: [
              { en: 'A grand piano, for a hotel. Four men and a great deal of language. And once a wedding cake with five floors, which I held on my knees from Lauterbrunnen to Wengen because the bride’s mother did not trust the wagon.', zh: '一架三角钢琴，给一家旅馆的。四个大汉，外加很多不便复述的话。还有一回是个五层的结婚蛋糕，我从劳特布龙嫩一路抱在膝盖上抱到文根，因为新娘的母亲信不过货车厢。' },
              { en: 'Fourteen minutes. I have never been so careful through a curve.', zh: '十四分钟。我这辈子过弯从没那么小心过。' },
            ],
          },
        ],
      },
      {
        id: 'top',
        ask: { en: 'Is the Jungfraujoch worth the price?', zh: '少女峰山坳值那个票价吗？' },
        keywords: ['jungfraujoch', 'top', 'price', 'expensive', 'worth', 'ticket', 'pass', '少女峰', '山顶', '票价', '贵', '值'],
        reply: [
          { en: 'As a railwayman I must say yes. It is a station at 3,454 metres, blasted through the Eiger and the Mönch over sixteen years. Nobody would be allowed to build it today, and nobody would dare.', zh: '作为铁路的人，我必须说值。一座海拔 3454 米的车站，花了十六年，从艾格峰和僧侣峰的肚子里一炮一炮炸出来。放在今天，没人会批准修，也没人敢修。' },
          { en: 'As a man from the valley I say: look at the webcam first. If the top is in cloud, ride only as far as Kleine Scheidegg, sit under the Eiger north wall with a coffee, and keep the difference. The wall is free to look at.', zh: '作为山谷里长大的人，我要说：先看看山顶的摄像头。要是上面罩在云里，就只坐到小夏戴克，在艾格北壁底下喝杯咖啡，把差价省下来。看北壁是不要钱的。' },
        ],
        follow: [
          {
            id: 'top-halfprice',
            ask: { en: 'Any way to make the fares hurt less?', zh: '有什么办法能让车票没那么肉疼？' },
            keywords: ['fare', 'cheap', 'discount', 'half', 'card', 'save', 'money', '便宜', '折扣', '半价', '省钱'],
            reply: [
              { en: 'The Swiss themselves almost all carry a Halbtax, a half-fare card. Half price on nearly every train, boat and cable car in the country. There is one for visitors too. If you stay more than a few days it pays for itself by Wednesday.', zh: '瑞士人自己几乎人手一张 Halbtax，半价卡。全国差不多所有的火车、船和缆车都半价。也有给游客用的。住上几天以上的话，到星期三就回本了。' },
              { en: 'And walk one direction. Up by train, down on foot. Your knees will complain and your wallet will thank you.', zh: '还有，单程走路。坐车上去，走路下来。膝盖会抱怨，钱包会道谢。' },
            ],
          },
        ],
      },
      {
        id: 'race',
        ask: { en: 'What happens here in winter?', zh: '这里冬天是什么样？' },
        keywords: ['winter', 'ski', 'race', 'lauberhorn', 'snow', 'january', '冬天', '滑雪', '比赛', '劳伯峰'],
        reply: [
          { en: 'In January, the Lauberhorn race. The longest downhill in the World Cup, about four and a half kilometres, two and a half minutes of a man’s life at 150 kilometres an hour.', zh: '一月有劳伯峰速降赛。世界杯里最长的速降赛道，四公里半左右，一个人以一百五十公里的时速滑上两分半钟。' },
          { en: 'The course goes through a little tunnel under my railway. And every spectator, thirty thousand of them, comes up on our trains, because how else? Those three days we run everything that has wheels.', zh: '赛道要从我们铁路底下的一个小隧道穿过去。三万名观众，每一个都是坐我们的火车上来的，不然还能怎么上来？那三天，凡是有轮子的车我们全开出去。' },
        ],
        follow: [
          {
            id: 'race-ski',
            ask: { en: 'Do you ski yourself?', zh: '你自己滑雪吗？' },
            keywords: ['ski', 'yourself', 'you', 'sport', '滑雪', '你自己', '运动'],
            reply: [
              { en: 'Of course. Here you ski before you can read. But I ski like a conductor: on time, and I stop at every restaurant.', zh: '当然。在这儿，人是先会滑雪后认字的。不过我滑起来像个列车员：准点，而且每家餐厅都停一站。' },
            ],
          },
        ],
      },
      {
        id: 'holidays',
        ask: { en: 'What does a conductor do on holiday?', zh: '列车员放假都干什么？' },
        keywords: ['holiday', 'vacation', 'free', 'travel', 'hobby', 'wife', '假期', '放假', '旅行', '爱好'],
        if: { minMet: 1 },
        reply: [
          { en: 'You will laugh. I take trains. Last year the West Highland Line in Scotland, to Mallaig. The year before, the Bernina. My wife says I have no imagination. I say I have a very specific one.', zh: '说了你要笑。我去坐火车。去年坐的是苏格兰的西高地线，到马莱格。前年是伯尔尼纳线。我太太说我没有想象力。我说我有，只是非常专一。' },
          { en: 'In Scotland the train was forty minutes late and nobody apologised. Everyone simply had another biscuit. I admired it very much. I could not live like that.', zh: '在苏格兰，火车晚了四十分钟，没有一个人道歉，大家只是又吃了一块饼干。我非常佩服。但我过不了那种日子。' },
        ],
        quote: { en: 'My wife says I have no imagination. I say I have a very specific one.', zh: '我太太说我没有想象力。我说我有，只是非常专一。' },
      },
      {
        id: 'father',
        ask: { en: 'Was the railway always the plan?', zh: '你一直就打算在铁路上干吗？' },
        keywords: ['father', 'family', 'career', 'job', 'why', 'young', 'plan', '父亲', '家', '工作', '为什么'],
        if: { minMet: 1 },
        reply: [
          { en: 'My father was a driver on this line. As a boy I rode in the cab with him on Sundays, which was not permitted then either. I learned every curve by the feeling in my stomach.', zh: '我父亲就是这条线上的司机。小时候，每到星期天我就跟他坐在驾驶室里，那时候这也是不允许的。每一个弯道，我都是靠肚子里的感觉记住的。' },
          { en: 'When he retired they gave him a watch. He never wore it. He said: I have been a watch for forty years, now I would like to be a man.', zh: '他退休的时候，铁路上送了他一块表。他一次也没戴过。他说：我当了四十年的表，现在想当一回人。' },
        ],
        quote: { en: 'I have been a watch for forty years, now I would like to be a man.', zh: '我当了四十年的表，现在想当一回人。' },
      },
      {
        id: 'lastlight',
        ask: { en: 'What are you looking at?', zh: '你在看什么？' },
        keywords: ['look', 'watch', 'sunset', 'light', 'jungfrau', 'evening', '看', '日落', '光', '傍晚'],
        if: { slots: ['sunset'] },
        reply: [
          { en: 'The 18.31 going down. And behind it the Jungfrau, doing her evening colours. I have seen it perhaps eight thousand times. I mention the number so you understand that I am still looking.', zh: '18 点 31 分下山的那班车。还有它后面的少女峰，正在换晚上的颜色。我大概看过八千回了。我说这个数字，是想让你明白：我还在看。' },
        ],
      },
    ],
    fallback: [
      { en: 'That is not in my timetable, I am afraid. Ask me something with a departure time.', zh: '恐怕这个不在我的时刻表上。问我点有发车时间的事吧。' },
      { en: 'I could guess, but a railwayman who guesses is a danger to the public.', zh: '我可以猜一猜，不过一个靠猜的铁路员工，对公众是个危险。' },
      { en: 'For that you want Frau von Allmen at the guesthouse. What she does not know she finds out by supper.', zh: '这个你得去问民宿的冯·阿尔门太太。她不知道的事，到晚饭前也就打听出来了。' },
    ],
    farewell: [
      { en: 'Gueti Fahrt. Have a good journey. Right-hand side, remember.', zh: 'Gueti Fahrt，一路顺利。记住，坐右边。' },
      { en: 'Mind the gap. We do not really have one, but the English like to hear it.', zh: '小心站台间隙。我们这儿其实没什么间隙，不过英国客人爱听这句。' },
      { en: 'Adieu. The last train down is later than you think, but not as late as you hope.', zh: 'Adieu。下山的末班车比你以为的晚，但没有你希望的那么晚。' },
    ],
  },
  {
    id: 'christian',
    name: { en: 'Christian Gertsch', zh: '克里斯蒂安·格奇' },
    role: { en: 'Farmer and summer cheesemaker', zh: '农夫，夏季奶酪匠' },
    bio: {
      en: 'Keeps eighteen Simmental cows on the valley floor and takes them up to the alp each June, where he makes cheese over a wood fire until September. Says little, means all of it. His dog, Bläss, does the public relations.',
      zh: '在谷底养着十八头西门塔尔牛，每年六月赶它们上高山牧场，在那儿烧着柴火做奶酪，一直做到九月。话不多，句句算数。对外联络的事归他的狗“布莱斯”管。',
    },
    voice: 'Few words, long pauses, bone-dry understatement; speaks of cows by name and of weather as a colleague.',
    where: [
      { loc: 'valley', slots: ['dawn', 'morning', 'afternoon'], x: 76, y: 60 },
      { loc: 'stube', slots: ['evening'], x: 44, y: 60 },
    ],
    greet: {
      first: {
        en: 'Grüessech. The dog is friendly. The fence is electric. Now you know the two important things.',
        zh: 'Grüessech。狗不咬人，围栏带电。要紧的两件事，你现在都知道了。',
      },
      again: [
        { en: 'You again. Bläss knew you from the bridge already. He wags for you; he does not wag for the vet.', zh: '又是你。布莱斯在桥那头就认出你了。它冲你摇尾巴，冲兽医可不摇。' },
        { en: 'So. Still here. Most people have seen the valley in one day. You are slower. Good.', zh: '嗯，还在啊。多数人一天就把山谷看完了。你慢一些。挺好。' },
        { en: 'Grüessech. Flora asked about you. That is a joke. But she did look.', zh: 'Grüessech。弗洛拉问起过你。这是玩笑话。不过她确实朝这边看了一眼。' },
      ],
      bySlot: {
        dawn: { en: 'Early. Only the cows and I are usually up for this. You can stay, if you do not talk too much before six.', zh: '真早。平常这个钟点只有牛和我醒着。你可以待着，只要六点以前别说太多话。' },
        evening: { en: 'Sit, if you like. This is the regulars’ table, but you are with me, so tonight you are a regular.', zh: '想坐就坐。这是熟客桌，不过你跟我一起，今晚你也算熟客。' },
      },
      rain: { en: 'Rain. Good for the grass. I have no other opinion about it.', zh: '下雨了。对草好。别的看法我没有。' },
    },
    topics: [
      {
        id: 'cows',
        ask: { en: 'Tell me about your cows.', zh: '说说你的牛吧。' },
        keywords: ['cows', 'cow', 'cattle', 'animals', 'herd', 'names', '牛', '奶牛', '牲口', '名字'],
        reply: [
          { en: 'Eighteen. Simmental, the red-and-white ones with the white faces. That is Flora in front, she is the boss. Behind her Bella, Gemse, Tulpe. Tulpe is not clever, but she is kind.', zh: '十八头。西门塔尔牛，红白花、白脸的那种。前面那头叫弗洛拉，她是头儿。后面是贝拉、盖姆泽、图尔佩。图尔佩不聪明，不过心眼好。' },
          { en: 'They all have names. A number you can only count. A name you can call.', zh: '每头都有名字。编号只能拿来数，名字才能拿来叫。' },
        ],
        quote: { en: 'A number you can only count. A name you can call.', zh: '编号只能拿来数，名字才能拿来叫。' },
        follow: [
          {
            id: 'cows-bells',
            ask: { en: 'Why do they wear bells?', zh: '为什么给牛挂铃铛？' },
            keywords: ['bell', 'bells', 'sound', 'ring', 'why', '铃', '铃铛', '牛铃', '响'],
            reply: [
              { en: 'So I can find them. Up on the alp the fog comes in ten minutes and a brown cow in fog is a rumour. Each bell sounds different. I hear who is where, and who is missing.', zh: '好找到它们。在高山牧场上，十分钟雾就上来了，雾里的一头棕色的牛只能算个传闻。每只铃的声音都不一样，我一听就知道谁在哪儿，谁不见了。' },
              { en: 'Visitors ask if it bothers the cow. I do not know. I asked Flora. She went on eating.', zh: '游客问，牛嫌不嫌吵。我不知道。我问过弗洛拉，她接着吃她的草。' },
            ],
          },
          {
            id: 'cows-boss',
            ask: { en: 'How does a cow become the boss?', zh: '一头牛是怎么当上头儿的？' },
            keywords: ['boss', 'leader', 'flora', 'first', 'queen', '头儿', '领头', '弗洛拉'],
            reply: [
              { en: 'She decides, and the others agree. In spring when they go out the first day, they push each other for an hour and after that it is settled until autumn. No meetings.', zh: '她自己决定，别的牛同意。春天头一回放出去，它们互相顶上一个钟头，之后就定下来了，一直管到秋天。不用开会。' },
              { en: 'When we walk up to the alp in June, Flora goes in front with the biggest bell and flowers on her head. She knows. She walks differently that day.', zh: '六月上高山牧场的时候，弗洛拉走在最前头，挂最大的铃，头上戴着花。她心里明白。那天她走路的样子都不一样。' },
            ],
          },
        ],
      },
      {
        id: 'cheese',
        ask: { en: 'You make cheese in summer?', zh: '你夏天做奶酪？' },
        keywords: ['cheese', 'alp', 'alpkäse', 'make', 'summer', 'dairy', '奶酪', '芝士', '高山', '夏天', '做'],
        reply: [
          { en: 'From June to September, up on the alp. Every morning the milk goes into a copper kettle over a wood fire. Stir, heat, cut the curd, lift it out in a cloth. One wheel a day, sometimes two.', zh: '六月到九月，在高山牧场上。每天早上，牛奶倒进铜锅，底下烧柴火。搅，加热，切凝乳，拿布兜出来。一天做一轮，有时候两轮。' },
          { en: 'It can only be called Alpkäse if it is made up there, from that grass, over that fire. The cows eat a hundred kinds of herbs in a day. You taste it. Valley cheese is good. Alp cheese remembers something.', zh: '只有在上面，用那儿的草、那儿的火做出来的，才能叫高山奶酪（Alpkäse）。牛一天要吃上百种香草，吃得出来的。谷里的奶酪也好，但高山奶酪记着点什么。' },
        ],
        effects: [{ t: 'culture', id: 'alpkaese' }],
        quote: { en: 'Valley cheese is good. Alp cheese remembers something.', zh: '谷里的奶酪也好，但高山奶酪记着点什么。' },
        follow: [
          {
            id: 'cheese-hobel',
            ask: { en: 'What is Hobelkäse?', zh: 'Hobelkäse 是什么？' },
            keywords: ['hobelkäse', 'hobelkase', 'hobel', 'old', 'aged', 'hard', '刨花', '陈年', '硬'],
            reply: [
              { en: 'The same cheese, after two or three years in the cellar. It goes so hard you cannot cut it, so you plane it, like wood, into curls. Hobel is a carpenter’s plane.', zh: '还是同一种奶酪，在地窖里放上两三年，硬到刀切不动，只好像刨木头一样把它刨成卷儿。Hobel 就是木匠的刨子。' },
              { en: 'You eat it with your fingers. With bread if you must. My father ate it with nothing and said the bread was for people who were not sure.', zh: '用手拿着吃。非要配面包也行。我父亲什么都不配，他说面包是给拿不定主意的人准备的。' },
            ],
          },
          {
            id: 'cheese-buy',
            ask: { en: 'Where can I buy some of yours?', zh: '在哪儿能买到你做的奶酪？' },
            keywords: ['buy', 'shop', 'sell', 'where', 'yours', 'taste', '买', '卖', '哪里', '尝'],
            reply: [
              { en: 'Not in a shop. Go on up the valley, past the Trümmelbach, twenty minutes. Where the track bends at Sandweidli there is a small hut with a milk churn in the door. Fridge inside, tin for the money.', zh: '店里没有。接着往山谷里走，过了特吕默尔巴赫，再走二十分钟。小道在桑德魏德利拐弯的地方有个小棚子，门口顶着一只牛奶桶。里面有冰箱，有个放钱的铁盒。' },
              { en: 'Nobody is there. You take what you want and you pay what it says. Take the one marked two years. It is from the summer the marmots ate my boots.', zh: '那儿没人。想要什么自己拿，照标价付钱。拿标着“两年”的那块。那是旱獭把我的靴子啃了的那个夏天做的。' },
            ],
            effects: [
              { t: 'reveal', loc: 'hut' },
              { t: 'note', text: { en: 'Christian Gertsch sells his alp cheese from an unattended hut at Sandweidli, twenty minutes up the valley from the Trümmelbach. “Take the one marked two years.”', zh: '克里斯蒂安·格奇的高山奶酪放在桑德魏德利的一间无人小棚里卖，从特吕默尔巴赫再往山谷里走二十分钟。“拿标着‘两年’的那块。”' } },
            ],
          },
        ],
      },
      {
        id: 'honesty',
        ask: { en: 'Does nobody cheat the honesty box?', zh: '那个自助钱盒，就没人占便宜吗？' },
        keywords: ['honesty', 'box', 'tin', 'cheat', 'steal', 'trust', 'money', 'pay', '诚信', '钱盒', '偷', '信任', '付钱'],
        if: { visited: 'hut' },
        reply: [
          { en: 'In twelve years the tin was short maybe three times. And it was over more often than that. People round up. Somebody once left twenty euros and a letter of apology for not having francs.', zh: '十二年里，铁盒里的钱少过大概三回。多出来的次数比这还多，人们爱凑个整。有一回有人留了二十欧元，外加一封道歉信，说身上没有法郎。' },
          { en: 'That is fine. Euros are also money. The letter I kept.', zh: '没关系，欧元也是钱。那封信我留着了。' },
          { en: 'If I had to sit there and watch the cheese, I could not make the cheese. So I trust. It is cheaper than a salary.', zh: '我要是得坐在那儿守着奶酪，就没工夫做奶酪了。所以我选择信任。这比雇个人便宜。' },
        ],
        effects: [{ t: 'culture', id: 'honesty' }],
        quote: { en: 'So I trust. It is cheaper than a salary.', zh: '所以我选择信任。这比雇个人便宜。' },
      },
      {
        id: 'work',
        ask: { en: 'What does a farmer do in spring?', zh: '农夫春天都忙些什么？' },
        keywords: ['spring', 'work', 'day', 'farm', 'hay', 'fence', 'morning', '春天', '干活', '农活', '干草', '围栏'],
        reply: [
          { en: 'Fences. All winter the snow and the avalanches break them and all spring I mend them. Then muck on the meadows. Then the cows go out and I walk behind them and see what I forgot.', zh: '修围栏。整个冬天，雪和雪崩把它们弄坏，整个春天我来修。然后往草地上撒粪肥。然后把牛放出去，我跟在后面走，看看还落下了什么没干。' },
          { en: 'In June the first hay. The slopes are too steep for big machines, so a lot is still rake and back. My back knows the date better than the calendar.', zh: '六月割头一茬草。坡太陡，大机器上不去，不少活还是靠耙子和腰。什么日子该割草了，我的腰比日历清楚。' },
        ],
        follow: [
          {
            id: 'work-early',
            ask: { en: 'When does your day start?', zh: '你一天几点开始？' },
            keywords: ['early', 'start', 'wake', 'hours', 'time', 'milk', '几点', '起床', '挤奶', '早'],
            reply: [
              { en: 'Five. The cows do not know it is Sunday, and I have never found a way to tell them.', zh: '五点。牛不知道今天是星期天，我也一直没找到办法通知它们。' },
              { en: 'But at five the valley is mine. No buses, no helicopters. Only the water and the bells. I would not sell that hour.', zh: '不过五点钟的山谷是我一个人的。没有大巴，没有直升机，只有水声和铃声。那一个钟头，给多少钱我也不卖。' },
            ],
            quote: { en: 'The cows do not know it is Sunday, and I have never found a way to tell them.', zh: '牛不知道今天是星期天，我也一直没找到办法通知它们。' },
          },
          {
            id: 'work-dandelion',
            ask: { en: 'The meadows are yellow with dandelions.', zh: '草地上一片黄，全是蒲公英。' },
            keywords: ['dandelion', 'flowers', 'yellow', 'meadow', 'grass', '蒲公英', '花', '黄', '草地'],
            reply: [
              { en: 'Yes. Visitors love it. A farmer sees too much dandelion and thinks: too much muck, not enough variety. But I will tell you, when the cows go out into that yellow, the first butter of the year is yellow too.', zh: '是啊，游客喜欢。农夫看见蒲公英太多，想的却是：肥下多了，草的种类不够。不过我跟你说，牛一走进那片黄里，一年里头一批黄油也是黄的。' },
            ],
          },
        ],
      },
      {
        id: 'sky',
        ask: { en: 'What do you think of the jumpers and paragliders?', zh: '你怎么看那些跳伞的和玩滑翔伞的？' },
        keywords: ['base', 'jump', 'jumpers', 'paraglider', 'parachute', 'fly', 'land', 'field', '跳伞', '滑翔伞', '飞', '降落'],
        reply: [
          { en: 'The paragliders are all right. They land where they should, and the pilots are from here. Livia Feuz up in Mürren flies; her grandfather and mine made hay together.', zh: '滑翔伞还行。他们落在该落的地方，飞行员也都是本地人。米伦的莉维亚·弗茨就飞这个，她祖父跟我祖父一块儿割过草。' },
          { en: 'The ones who jump off the cliffs with the suits, that is another matter. They land in my grass, they pay a little to the farmers for it, most are polite. But I have also been the one to make the telephone call, more than once. I do not like that part of my year.', zh: '穿着翼装从崖上往下跳的，是另一回事。他们落在我的草地里，会给农户一点钱，多数人也客气。可那种电话，我也打过，不止一回。一年里头，我不喜欢那一段。' },
          { en: 'It is their life, I say nothing. But the valley was not made for it. The valley was made for grass.', zh: '那是人家的命，我不说什么。可这山谷不是为这个准备的。这山谷是给草准备的。' },
        ],
        quote: { en: 'The valley was not made for it. The valley was made for grass.', zh: '这山谷不是为这个准备的。这山谷是给草准备的。' },
      },
      {
        id: 'weather',
        ask: { en: 'How do you read the weather here?', zh: '这里的天气你是怎么看的？' },
        keywords: ['weather', 'forecast', 'rain', 'wind', 'föhn', 'foehn', 'clouds', '天气', '预报', '风', '焚风', '云'],
        reply: [
          { en: 'I look at the Staubbach. When it falls straight, the day is quiet. When it blows out sideways towards the village, the Föhn is coming, the warm wind from the south. Then the mountains look so near you could count stones, and everyone has a headache.', zh: '我看施陶巴赫瀑布。水直着往下落，这一天就太平。水要是横着往村子那边飘，就是焚风要来了，南边吹过来的暖风。那时候山看着近得能数清石头，人人都头疼。' },
          { en: 'And after the Föhn, rain. Always. The telephone says the same thing, but the waterfall said it first.', zh: '焚风过后就是雨，回回如此。手机上也是这么说的，不过是瀑布先说的。' },
        ],
        follow: [
          {
            id: 'weather-today',
            ask: { en: 'And this rain today?', zh: '那今天这场雨呢？' },
            keywords: ['today', 'rain', 'stop', 'long', '今天', '雨', '停', '多久'],
            if: { weather: ['rain'] },
            reply: [
              { en: 'It stops when the cloud lifts off the Schwarzmönch there, that black wall. Not before. Could be an hour. Could be Thursday.', zh: '等云从那边的黑僧峰，就是那面黑崖壁上抬起来，雨就停。早不了。也许一个钟头，也许到星期四。' },
              { en: 'Go and have a coffee. The rain does not need you to watch it.', zh: '去喝杯咖啡吧。雨用不着你盯着下。' },
            ],
          },
        ],
      },
      {
        id: 'visitors',
        ask: { en: 'Do the visitors bother you?', zh: '游客会打扰到你吗？' },
        keywords: ['tourists', 'visitors', 'bother', 'drone', 'photo', 'crowd', '游客', '打扰', '无人机', '拍照'],
        reply: [
          { en: 'The ones who walk, no. They say Grüessech, they close the gate. The drones, yes. A cow does not understand a drone. She thinks it is the biggest horsefly God ever made.', zh: '走路的不会。他们会打招呼，会随手关栅栏门。无人机会。牛弄不懂无人机是什么，她以为那是上帝造过的最大的一只牛虻。' },
          { en: 'And people who climb the fence for a photograph with Flora. Flora weighs seven hundred kilos and has her own ideas about photographs.', zh: '还有翻围栏进去跟弗洛拉合影的。弗洛拉七百公斤重，对拍照这件事有她自己的想法。' },
        ],
        follow: [
          {
            id: 'visitors-gate',
            ask: { en: 'Any rules I should know on the paths?', zh: '走小路有什么规矩我该知道？' },
            keywords: ['rules', 'path', 'gate', 'fence', 'manners', 'etiquette', '规矩', '小路', '栅栏', '门'],
            reply: [
              { en: 'Leave a gate as you found it. Open stays open, shut stays shut. Stay on the path when the grass is long. Keep your dog on a lead near calves. That is the whole law.', zh: '栅栏门原来什么样就保持什么样：开着的让它开着，关着的让它关着。草长高了就别离开小路。附近有小牛的时候，把狗拴好。全部的规矩就这些。' },
            ],
          },
        ],
      },
      {
        id: 'son',
        ask: { en: 'Will someone take over the farm after you?', zh: '以后有人接手这个农场吗？' },
        keywords: ['son', 'family', 'future', 'farm', 'children', 'take over', 'inherit', '儿子', '孩子', '将来', '接手', '继承'],
        if: { minMet: 1 },
        reply: [
          { en: 'My son is in Zürich. He studies how to do with a computer what I do with a stick. He is good at it.', zh: '我儿子在苏黎世。他学的是怎么用电脑干我拿一根棍子干的活。他学得不错。' },
          { en: 'He comes up to the alp every August, two weeks, and makes the cheese with me. He says he does not know yet. I do not ask. You cannot push someone into eighteen cows.', zh: '每年八月他都上高山牧场来待两个星期，跟我一起做奶酪。他说他还没想好。我不问。你没法把一个人硬推到十八头牛跟前。' },
          { en: 'But last summer he carved his initials in the cheese press, next to mine and my father’s. I have decided that this means something.', zh: '不过去年夏天，他在压奶酪的木架上刻了自己名字的缩写，就在我的和我父亲的旁边。我认定，这是有点意思的。' },
        ],
        quote: { en: 'You cannot push someone into eighteen cows.', zh: '你没法把一个人硬推到十八头牛跟前。' },
      },
      {
        id: 'stammtisch',
        ask: { en: 'What are you all playing?', zh: '你们玩的是什么牌？' },
        keywords: ['cards', 'jass', 'game', 'play', 'table', '牌', '打牌', '游戏', '桌'],
        if: { slots: ['evening'] },
        reply: [
          { en: 'Jass. Thirty-six cards, four men, one slate. Every Swiss can play it and every village plays it a little differently, which is the reason for most of the shouting.', zh: 'Jass。三十六张牌，四个人，一块记分的石板。瑞士人人人会打，每个村的打法又都差那么一点，吵起来多半就是为这个。' },
          { en: 'I would teach you, but it takes one evening to learn and forty years to stop making Ruedi angry.', zh: '我倒是可以教你。学会只要一个晚上，可要学到不惹鲁迪生气，得四十年。' },
        ],
      },
    ],
    fallback: [
      { en: 'Hm. I do not know that. I know grass, milk and weather. The rest I leave to people with time.', zh: '嗯。这个我不懂。我懂草、懂奶、懂天气。其余的留给有工夫的人去操心。' },
      { en: 'You would have to ask the dog. He gets around more than I do.', zh: '这你得问狗。它跑的地方比我多。' },
      { en: 'That is a question for the valley, not for me. Walk a bit further. It usually answers.', zh: '这个问题该问山谷，不该问我。再往前走一段，它一般会回答的。' },
    ],
    farewell: [
      { en: 'So. Adieu. Close the gate.', zh: '好了。Adieu。把栅栏门带上。' },
      { en: 'Go well. If Bläss follows you, send him back. He believes every walker is going somewhere better.', zh: '慢走。布莱斯要是跟着你，就打发它回来。它总觉得每个走路的人都是要去更好的地方。' },
      { en: 'Uf Widerluege. Stay on the path.', zh: 'Uf Widerluege。别离开小路。' },
    ],
  },
  {
    id: 'livia',
    name: { en: 'Livia Feuz', zh: '莉维亚·弗茨' },
    role: { en: 'Tandem paragliding pilot', zh: '双人滑翔伞飞行员' },
    bio: {
      en: 'Grew up in Mürren in a school class of six. Flies visitors off the cliff edge in summer, teaches skiing in winter, and once spent two years in an office in Bern, which she describes as altitude sickness in reverse.',
      zh: '在米伦长大，小学全班六个人。夏天带着游客从崖边起飞，冬天教滑雪。在伯尔尼坐过两年办公室，她管那叫“反过来的高原反应”。',
    },
    voice: 'Quick, sunny and direct, laughs at her own jokes; goes quiet and precise when the subject is risk.',
    where: [
      { loc: 'murren', slots: ['morning', 'afternoon'], x: 56, y: 58 },
      { loc: 'terrace', slots: ['sunset'], x: 44, y: 62 },
    ],
    greet: {
      first: {
        en: 'Hoi! You have the face of someone who just saw the view for the first time. Do not worry, it wears off after about thirty years. I will let you know.',
        zh: 'Hoi！你这副表情，一看就是头一回见到这片风景。别担心，大概三十年以后就习惯了。到时候我通知你。',
      },
      again: [
        { en: 'Hoi, you came back up! The valley is nice but there is too much wall, no? Up here you can breathe.', zh: 'Hoi，你又上来啦！山谷是不错，就是墙太多了，对吧？还是这上面喘得过气。' },
        { en: 'There you are. I waved at you from about six hundred metres above your head yesterday. You did not wave back. Nobody ever does.', zh: '是你啊。昨天我在你头顶六百米左右的地方冲你挥手来着，你没回我。从来没人回。' },
        { en: 'Still on the ground, I see. No pressure. The air is not going anywhere.', zh: '看来你还待在地面上。不催你，空气又不会跑。' },
      ],
      bySlot: {
        sunset: { en: 'Hoi. Sit, sit. I am finished for today, the air goes to sleep when the sun does. This is the hour I would not sell.', zh: 'Hoi。坐，坐。我今天收工了，太阳一落，气流也就睡了。这个钟点，给多少钱我都不卖。' },
      },
      rain: { en: 'No flying today, so I am a normal person. It is terrible. Ask me things, I am bored.', zh: '今天飞不了，所以我只是个普通人。太难熬了。问我点什么吧，我闲得慌。' },
    },
    topics: [
      {
        id: 'fly',
        ask: { en: 'What is it like to fly here?', zh: '在这儿飞是什么感觉？' },
        keywords: ['fly', 'flying', 'paragliding', 'paraglide', 'tandem', 'flight', 'air', '飞', '滑翔伞', '飞行', '双人'],
        reply: [
          { en: 'We walk to the meadow, I lay out the wing, we take maybe six steps and then the ground is simply not there any more. No jump, no drop. You are sitting in a chair in the sky.', zh: '我们走到草坡上，我把伞铺开，跑上六步左右，然后地面就这么没了。不用跳，也不会往下掉。你就坐在天上的一把椅子里。' },
          { en: 'Then we go out over the edge and the valley opens under your boots, eight hundred metres of it. We fly along the wall, past the waterfalls, and land by Stechelberg about twenty minutes later. Most people say nothing for the first minute. It is my favourite minute.', zh: '然后我们飞出崖沿，山谷在你的靴子底下打开，足足八百米深。我们贴着崖壁飞，掠过一条条瀑布，大约二十分钟后落在施特歇尔贝格旁边。头一分钟，多数人一句话都说不出来。那是我最喜欢的一分钟。' },
        ],
        quote: { en: 'No jump, no drop. You are sitting in a chair in the sky.', zh: '不用跳，也不会往下掉。你就坐在天上的一把椅子里。' },
        follow: [
          {
            id: 'fly-fear',
            ask: { en: 'What if your passenger is terrified?', zh: '要是乘客吓坏了怎么办？' },
            keywords: ['afraid', 'scared', 'fear', 'terrified', 'height', 'nervous', '害怕', '恐高', '紧张', '吓'],
            reply: [
              { en: 'Most are. The ones who say they are not, I watch more carefully. I give them a job: “Look at that barn, tell me what colour the door is.” A person who is looking for a door cannot panic properly.', zh: '大多数都怕。嘴上说不怕的，我反倒盯得更紧。我会给他们派个活儿：“看那座干草棚，告诉我门是什么颜色。”一个正在找门的人，是没法好好恐慌的。' },
              { en: 'And the screaming is fine. The valley has heard worse. Christian’s cows do not even look up.', zh: '尖叫也没关系，这山谷听过更厉害的。克里斯蒂安的牛连头都不抬。' },
            ],
          },
          {
            id: 'fly-cost',
            ask: { en: 'What does a flight cost?', zh: '飞一次多少钱？' },
            keywords: ['cost', 'price', 'much', 'money', 'book', '多少钱', '价格', '费用', '预订'],
            reply: [
              { en: 'About a hundred and eighty francs for the flight from here to the valley. Yes, I know. In Switzerland even the air is not cheap.', zh: '从这儿飞到谷底，一百八十法郎上下。是，我知道。在瑞士，连空气都不便宜。' },
              { en: 'But I only go when the conditions are right. If I say “not today”, it is not today, and no amount of francs changes the wind.', zh: '不过只有条件合适我才飞。我说“今天不行”，那就是不行，多少法郎也改不了风向。' },
            ],
          },
        ],
      },
      {
        id: 'peaks',
        ask: { en: 'Which mountain is which?', zh: '哪座山是哪座？' },
        keywords: ['mountain', 'peaks', 'eiger', 'mönch', 'monch', 'jungfrau', 'names', 'which', '山', '艾格', '僧侣', '少女峰', '哪座'],
        reply: [
          { en: 'Left, the sharp one: Eiger. Middle, the broad one with the white hat: Mönch. Right, the big one with all the ice: Jungfrau. Ogre, monk, maiden.', zh: '左边尖的那座：艾格峰。中间宽宽的、戴白帽子的：僧侣峰。右边那座大的、全是冰的：少女峰。食人魔、僧侣、少女。' },
          { en: 'From Grindelwald the Eiger is the star, with the north face. From here he is only a shoulder. This is the Jungfrau’s side of the story.', zh: '从格林德瓦那边看，艾格是主角，亮的是它的北壁。从这儿看，它只是一个肩膀。我们这一侧，讲的是少女峰的故事。' },
        ],
        follow: [
          {
            id: 'peaks-climbed',
            ask: { en: 'Have you been up any of them?', zh: '你爬上去过吗？' },
            keywords: ['climb', 'climbed', 'summit', 'top', 'mountaineer', '爬', '登顶', '登山'],
            reply: [
              { en: 'The Mönch, twice, with my uncle, who is a guide. It is the “easy” four-thousander, which means it only frightens you in the normal amount.', zh: '僧侣峰上去过两回，跟我叔叔，他是向导。它算四千米级里“容易”的，意思是它吓你的程度在正常范围以内。' },
              { en: 'The Jungfrau I look at. I think some mountains you should keep for looking. Otherwise what do you have left on the wall at breakfast?', zh: '少女峰我只看。我觉得有些山就该留着看。不然吃早饭的时候，墙上还剩什么可看的？' },
            ],
            quote: { en: 'Some mountains you should keep for looking.', zh: '有些山就该留着看。' },
          },
          {
            id: 'peaks-schilthorn',
            ask: { en: 'And the one behind us, with the cable car?', zh: '那我们身后通缆车的那座呢？' },
            keywords: ['schilthorn', 'bond', 'piz', 'gloria', 'film', 'behind', '雪朗峰', '邦德', '007', '电影'],
            reply: [
              { en: 'The Schilthorn. In 1968 the cable car company had run out of money with the summit building half finished. Then a film crew arrived looking for a villain’s mountain, and they paid to finish it in exchange for filming there.', zh: '雪朗峰。1968 年，缆车公司的钱花光了，山顶那栋楼才盖了一半。这时候来了个电影剧组，要找一座给反派住的山，他们出钱把楼盖完，换来在这儿拍戏。' },
              { en: 'So we have a revolving restaurant thanks to James Bond. My grandmother was an extra. She is on screen for two seconds, knitting. She says it is the best-paid knitting she ever did.', zh: '所以说，我们这家旋转餐厅是托了詹姆斯·邦德的福。我祖母当过群众演员，出镜两秒钟，在织毛衣。她说那是她这辈子工钱最高的一回毛衣。' },
            ],
          },
        ],
      },
      {
        id: 'village',
        ask: { en: 'What was it like growing up with no cars?', zh: '在一个没有汽车的村子里长大，是什么感觉？' },
        keywords: ['village', 'childhood', 'grow', 'car-free', 'cars', 'school', 'live', 'home', '村子', '童年', '长大', '汽车', '学校'],
        reply: [
          { en: 'Normal, for us! About four hundred people live here all year. In my class we were six. You could not have a secret, and you could not be lonely either.', zh: '对我们来说很正常啊！常年住在这儿的有四百来人。我们班一共六个。你藏不住任何秘密，可也没法孤单。' },
          { en: 'The first time I crossed a real street alone I was twelve, in Interlaken. I stood at the kerb for five minutes. My mother thought I was admiring the shops.', zh: '我头一回自己过一条真正的马路是十二岁，在因特拉肯。我在路边站了五分钟。我妈还以为我在欣赏商店橱窗。' },
        ],
        effects: [{ t: 'culture', id: 'carfree' }],
        follow: [
          {
            id: 'village-winter',
            ask: { en: 'And in winter?', zh: '那冬天呢？' },
            keywords: ['winter', 'snow', 'ski', 'cold', 'sledge', '冬天', '雪', '滑雪', '雪橇'],
            reply: [
              { en: 'We went to school on sledges. Truly. Downhill in the morning, which is the right direction for a child at eight o’clock, and you pulled it home at four.', zh: '我们是坐雪橇上学的。真的。早上一路下坡，对早上八点的小孩来说，方向正合适；下午四点再拖着雪橇回家。' },
              { en: 'And every January the Inferno. Amateurs, eighteen hundred of them, racing from near the Schilthorn all the way down to Lauterbrunnen. It started in 1928 with a few mad Englishmen. My father has done it thirty times and improved in none of them.', zh: '每年一月还有“地狱”滑雪赛（Inferno）。一千八百个业余选手，从雪朗峰附近一路滑到劳特布龙嫩。1928 年由几个疯疯癫癫的英国人开的头。我父亲参加过三十回，一回都没进步。' },
            ],
          },
          {
            id: 'village-shop',
            ask: { en: 'How do you get your shopping?', zh: '你们平时怎么买东西？' },
            keywords: ['shopping', 'shop', 'supermarket', 'deliver', 'goods', '买东西', '超市', '购物', '送货'],
            reply: [
              { en: 'There is a Coop the size of a living room. Everything in it came up by cable car and then on the little train, so nobody complains when the lettuce looks tired. The lettuce has had a journey.', zh: '村里有家客厅那么大的 Coop 超市。里面的东西都是先坐缆车、再坐小火车上来的，所以生菜看着蔫一点也没人抱怨。那棵生菜是出过远门的。' },
            ],
          },
        ],
      },
      {
        id: 'base',
        ask: { en: 'Is paragliding like BASE jumping?', zh: '滑翔伞和定点跳伞（BASE）差不多吗？' },
        keywords: ['base', 'jump', 'jumping', 'wingsuit', 'danger', 'risk', 'safe', '定点跳伞', '翼装', '危险', '风险', '安全'],
        reply: [
          { en: 'No. Please. I take off with an open wing already flying above my head. They step off a cliff with everything still packed and trust the next four seconds. It is another sport and another arithmetic.', zh: '不一样，拜托。我起飞的时候，伞已经张开，在我头顶上飞着了。他们是背着还没打开的伞从崖上迈出去，把命交给接下来的四秒钟。那是另一种运动，算的是另一笔账。' },
          { en: 'I know some of them. Good people, careful people, most of them. But this valley has buried a lot of young men from far away, and those of us who live under the cliffs are tired in a way that is hard to say politely.', zh: '他们当中有我认识的。大多是好人，也是谨慎的人。可这条山谷已经送走了太多远道而来的年轻人。我们这些住在崖底下的人，累了，是那种很难客客气气说出口的累。' },
          { en: 'So when visitors ask me where to watch the jumpers, I tell them where to watch the cows.', zh: '所以游客问我在哪儿能看人跳伞，我就告诉他们在哪儿能看牛。' },
        ],
        quote: { en: 'When visitors ask me where to watch the jumpers, I tell them where to watch the cows.', zh: '游客问我在哪儿能看人跳伞，我就告诉他们在哪儿能看牛。' },
      },
      {
        id: 'wind',
        ask: { en: 'How do you know if you can fly today?', zh: '你怎么判断今天能不能飞？' },
        keywords: ['wind', 'weather', 'föhn', 'foehn', 'thermal', 'conditions', 'forecast', 'avalanche', '风', '天气', '焚风', '气流', '雪崩'],
        reply: [
          { en: 'I read three forecasts and then I look out of the window, and the window wins. In spring the valley breathes: cold air slides down in the morning, warm air climbs the walls after noon. You fly in the breath, not against it.', zh: '我先看三份天气预报，再往窗外看一眼，最后听窗户的。春天，山谷是会呼吸的：早上冷空气往下滑，过了中午暖空气顺着崖壁往上爬。你得顺着这口气飞，不能顶着来。' },
          { en: 'The one I do not argue with is the Föhn. South wind over the top, warm, and the mountains look close and sharp like a cut-out. Beautiful. I stay on the ground and drink coffee.', zh: '唯独焚风，我不跟它讲理。南风翻山过来，暖烘烘的，山看着又近又锋利，像剪出来的一样。很美。我就待在地上喝咖啡。' },
        ],
        follow: [
          {
            id: 'wind-avalanche',
            ask: { en: 'I heard a rumble from the Jungfrau.', zh: '我听见少女峰那边有轰隆声。' },
            keywords: ['rumble', 'avalanche', 'thunder', 'noise', 'ice', 'snow', '轰隆', '雪崩', '雷', '冰'],
            reply: [
              { en: 'Avalanche. In spring, on a warm afternoon, there can be one every half hour off those walls. Snow, or ice breaking off the hanging glaciers. From here they look like waterfalls of flour.', zh: '雪崩。春天暖和的下午，那几面崖壁上可能半个钟头就来一场。有时是雪，有时是悬冰川上掉下来的冰。从这儿看，像一道道面粉瀑布。' },
              { en: 'You see it first and hear it after. Count the seconds between and multiply by three hundred and forty, and you know how many metres away. It is how I learned my multiplication.', zh: '先看见，后听见。数一数中间隔了几秒，乘以三百四十，就是离你多少米。我的乘法就是这么学会的。' },
            ],
          },
        ],
      },
      {
        id: 'walk',
        ask: { en: 'Where would you walk from here?', zh: '从这儿出发，你会去哪儿走走？' },
        keywords: ['walk', 'hike', 'trail', 'path', 'recommend', 'where', 'gimmelwald', '走', '徒步', '路线', '推荐', '吉默尔瓦尔德'],
        reply: [
          { en: 'Easy one: do not take the little train back. Walk to Grütschalp along the railway. A bit over an hour, almost flat, and the three mountains walk beside you the whole way. In spring there are crocuses right up to the rails.', zh: '轻松的：回去的时候别坐小火车，沿着铁路走到格吕奇阿尔普。一个钟头多一点，几乎是平路，三座山一路陪着你走。春天，番红花一直开到铁轨边上。' },
          { en: 'Or half an hour down to Gimmelwald. It is what Mürren was before the hotels: a dozen farms, a lot of cats, one shop where you write down yourself what you took.', zh: '要不就往下走半个钟头，去吉默尔瓦尔德。米伦还没有旅馆之前就是那个样子：十几户农家，很多猫，还有一家小店，拿了什么自己记账。' },
        ],
        follow: [
          {
            id: 'walk-snow',
            ask: { en: 'Are the high trails open yet?', zh: '高处的步道现在通了吗？' },
            keywords: ['snow', 'open', 'closed', 'high', 'trail', 'season', '雪', '开放', '封闭', '高处'],
            reply: [
              { en: 'Not yet. Above about two thousand metres it is still winter until June, old snow on the paths and nothing to hold on to. Every spring someone in running shoes finds this out.', zh: '还没有。两千米往上，六月以前还是冬天，路上压着陈雪，没处可抓。每年春天都有穿着跑鞋的人亲自验证这一点。' },
              { en: 'Stay where the grass is green and you will be fine. The flowers are down here anyway. Up there it is only white and pride.', zh: '待在草已经绿了的地方就没事。反正花都开在下面。上面只有一片白，外加逞强。' },
            ],
          },
        ],
      },
      {
        id: 'stump',
        ask: { en: 'What do visitors ask you most?', zh: '游客问你最多的问题是什么？' },
        keywords: ['tourists', 'visitors', 'ask', 'question', 'instagram', 'photo', 'stump', 'funny', '游客', '问', '拍照', '树桩', '好笑'],
        reply: [
          { en: '“Where is the tree stump?” There is a stump at the edge of the village, with the valley behind it. Somebody stood on it for a photograph, the internet saw it, and now on a fine day there is a queue.', zh: '“那个树桩在哪儿？”村子边上有个树桩，背后就是山谷。有人站在上面拍了张照片，传到了网上，如今天气好的日子，那儿要排队。' },
          { en: 'A queue, for a stump, in front of the Jungfrau. I show them the way. Then I show them the bench twenty metres further on, which has the same view and somewhere to sit.', zh: '在少女峰面前，为一个树桩排队。我给他们指路。然后再指给他们看二十米开外的那条长椅，风景一模一样，还能坐下。' },
        ],
        quote: { en: 'A queue, for a stump, in front of the Jungfrau.', zh: '在少女峰面前，为一个树桩排队。' },
      },
      {
        id: 'office',
        ask: { en: 'Did you ever live down in the lowlands?', zh: '你在山下的平原上生活过吗？' },
        keywords: ['office', 'bern', 'city', 'lowland', 'job', 'life', 'story', 'leave', '办公室', '伯尔尼', '城市', '平原', '工作'],
        if: { minMet: 1 },
        reply: [
          { en: 'Two years in Bern, in an insurance office. Third floor, the window looked at another window. I was good at it, that was the frightening part.', zh: '在伯尔尼待过两年，在一家保险公司的办公室。三楼，窗户对着另一扇窗户。我干得还挺好，可怕就可怕在这儿。' },
          { en: 'On clear days you can see these three from the bridge in Bern, very small, sixty kilometres away. I used to eat my sandwich there at noon. One day I was looking at them and I thought: you are on the wrong side of that picture. I gave notice in the afternoon.', zh: '天晴的时候，从伯尔尼的桥上看得见这三座山，很小，在六十公里之外。那时候我中午常在桥上吃三明治。有一天我望着它们，心想：你站错了画面的那一边。当天下午我就递了辞呈。' },
        ],
        quote: { en: 'I thought: you are on the wrong side of that picture.', zh: '我心想：你站错了画面的那一边。' },
      },
      {
        id: 'glow',
        ask: { en: 'Why does the snow turn pink?', zh: '雪为什么会变成粉红色？' },
        keywords: ['pink', 'glow', 'alpenglow', 'sunset', 'colour', 'color', 'light', '粉红', '晚霞', '日落', '颜色', '光'],
        if: { slots: ['sunset'] },
        reply: [
          { en: 'Alpenglühen. The sun is already below the horizon for us, but its light still reaches the high snow, and it has come the long way through the air so only the red is left.', zh: 'Alpenglühen，高山辉。对我们来说太阳已经落到地平线下面了，可它的光还照得到高处的雪。光在空气里绕了远路，到那儿就只剩下红的了。' },
          { en: 'That is the physics. My grandmother’s version is that the Jungfrau is blushing because the Mönch finally said something. I teach both.', zh: '这是物理上的说法。我祖母的版本是：僧侣终于开口说了句什么，少女脸红了。两种我都教。' },
        ],
        quote: { en: 'The Jungfrau is blushing because the Mönch finally said something.', zh: '僧侣终于开口说了句什么，少女脸红了。' },
      },
    ],
    fallback: [
      { en: 'No idea! I know wind, snow and which bench has the best view. For the rest I am decorative.', zh: '不知道！我懂风，懂雪，懂哪条长椅风景最好。除此之外，我只是个摆设。' },
      { en: 'Ooh, that is a ground question. I am better with air questions.', zh: '哎呀，这是个地面上的问题。我比较擅长回答空中的问题。' },
      { en: 'Ask Hansruedi at the station. If it has ever been written down, he has read it twice.', zh: '去问车站的汉斯鲁迪。只要是白纸黑字写下来过的东西，他都读过两遍。' },
    ],
    farewell: [
      { en: 'Tschüss! Look up now and then. If someone waves, it is me.', zh: 'Tschüss！时不时抬头看看。要是有人挥手，那就是我。' },
      { en: 'Ciao, ciao. Do not rush down. The valley has been there since the glaciers.', zh: 'Ciao，ciao。别急着下去。山谷从冰川那时候起就在那儿了。' },
      { en: 'Go well. And walk one way, at least. Your legs want to know where they have been.', zh: '慢走。至少单程用脚走。你的腿也想知道自己去过哪儿。' },
    ],
  },
  {
    id: 'margrit',
    name: { en: 'Margrit Brunner', zh: '玛格丽特·布伦纳' },
    role: { en: 'Retired village schoolteacher, daily walker', zh: '退休的乡村教师，每日步行者' },
    bio: {
      en: 'Seventy-nine. Taught two generations of Wengen children to read, and made every one of them learn Goethe’s waterfall poem by heart. Walks for three hours every day with two sticks and a thermos, and corrects the botany of strangers.',
      zh: '七十九岁。教过文根两代孩子识字，并且让每一个都把歌德那首瀑布诗背了下来。每天拄着两根手杖、带着保温壶走三个钟头，顺便纠正陌生人的植物学知识。',
    },
    voice: 'Clear, unhurried schoolteacher’s diction; kindly exact, quotes poetry without warning, eyes that miss nothing.',
    where: [
      { loc: 'staubbach', slots: ['morning'], x: 56, y: 62 },
      { loc: 'wengen', slots: ['afternoon', 'sunset'], x: 70, y: 56 },
    ],
    greet: {
      first: {
        en: 'Grüessech. You have stopped walking to look, which is correct. Most people look while walking and see neither the path nor the mountain. Sit, there is room on the bench.',
        zh: 'Grüessech。你停下脚步来看，这就对了。多数人是边走边看，结果路也没看清，山也没看清。坐吧，长椅上还有地方。',
      },
      again: [
        { en: 'Ah, my pupil from the bench. Good. I hoped you would come by; I have nobody to tell about the gentians.', zh: '啊，长椅上的那位学生。很好。我正盼着你来呢，龙胆花的事我还没人可说。' },
        { en: 'Grüessech again. You look rested. The valley does that to people after the third day; before that they are still arriving.', zh: '又见面了，Grüessech。你气色好多了。到第三天，山谷就会把人调理成这样；在那之前，人其实还在路上。' },
        { en: 'There you are. I have saved you the sunny end of the bench, which at my age is a real sacrifice.', zh: '你来了。我把长椅上晒得着太阳的那头给你留着了，到我这个岁数，这可是实打实的牺牲。' },
      ],
      bySlot: {
        morning: { en: 'Good morning. I take the first train down and walk under the falls before the world arrives. At this hour the Staubbach still belongs to those who got up.', zh: '早上好。我坐头班车下来，赶在世人到来之前，到瀑布底下走一走。这个钟点，施陶巴赫瀑布还属于起了床的人。' },
        sunset: { en: 'You are in time. In about ten minutes the Jungfrau does the thing she is famous for. I have brought a second cup, just in case of company.', zh: '你来得正是时候。再过十分钟左右，少女峰就要表演她的成名绝技了。我多带了一只杯子，以防有人做伴。' },
      },
      rain: { en: 'A little rain. There is no bad weather for walking, only people who own one pair of shoes. Come under my umbrella, it is absurdly large.', zh: '下了点雨。对走路的人来说，没有坏天气，只有只备了一双鞋的人。到我伞底下来，它大得不像话。' },
    },
    topics: [
      {
        id: 'walking',
        ask: { en: 'Do you walk here every day?', zh: '你每天都来这儿走路吗？' },
        keywords: ['walk', 'walking', 'every day', 'daily', 'hike', 'routine', 'age', '走路', '每天', '散步', '徒步', '年纪'],
        reply: [
          { en: 'Every day since I retired, and that is nineteen years. Three hours, never less. My doctor says it is why I am alive. I say it is why I am in a good temper, which matters more to the neighbours.', zh: '退休以后天天走，已经十九年了。每天三个钟头，只多不少。我的医生说，我能活到现在全靠这个。我说，我脾气好才是靠这个，对邻居来说这更要紧。' },
          { en: 'I am slow now. But I have noticed that the slower I go, the more there is. At thirty I walked past everything.', zh: '我现在走得慢了。可我发现，走得越慢，看到的东西越多。三十岁那会儿，我是从所有东西旁边一路走过去的。' },
        ],
        quote: { en: 'The slower I go, the more there is. At thirty I walked past everything.', zh: '走得越慢，看到的东西越多。三十岁那会儿，我是从所有东西旁边一路走过去的。' },
        follow: [
          {
            id: 'walking-sticks',
            ask: { en: 'Do the two sticks help?', zh: '两根手杖管用吗？' },
            keywords: ['sticks', 'poles', 'knees', 'help', 'downhill', '手杖', '登山杖', '膝盖'],
            reply: [
              { en: 'Going down, they are my knees. Going up, they are my excuse to stop: one leans on them and pretends to admire something.', zh: '下坡的时候，它们就是我的膝盖。上坡的时候，它们是我停下来的借口：往上面一靠，假装在欣赏什么。' },
              { en: 'It is an old mountain trick. Every guide does it. Nobody on a steep path is ever resting. They are all looking at a flower.', zh: '这是山里的老把戏了，向导个个都这么干。陡坡上从来没有人在歇脚，大家都只是在看一朵花。' },
            ],
          },
          {
            id: 'walking-znuni',
            ask: { en: 'What is in the thermos?', zh: '保温壶里装的是什么？' },
            keywords: ['thermos', 'tea', 'snack', 'znüni', 'znuni', 'eat', 'food', 'drink', '保温壶', '茶', '零食', '吃', '喝'],
            reply: [
              { en: 'Peppermint tea, from my garden. And in the rucksack a piece of bread, a piece of cheese, an apple and two squares of chocolate. That is a Znüni: the nine o’clock meal. The word is just “at nine” said quickly.', zh: '薄荷茶，我自己园子里种的。背包里还有一块面包、一块奶酪、一个苹果、两小块巧克力。这叫 Znüni，九点钟的那一顿。这个词其实就是把“九点的时候”说快了。' },
              { en: 'There is also a Zvieri, at four. We Swiss do not snack. We keep appointments with food.', zh: '下午四点还有一顿，叫 Zvieri。我们瑞士人不吃零食。我们只是跟食物约好了时间。' },
            ],
            quote: { en: 'We Swiss do not snack. We keep appointments with food.', zh: '我们瑞士人不吃零食。我们只是跟食物约好了时间。' },
          },
        ],
      },
      {
        id: 'poem',
        ask: { en: 'I hear you know Goethe’s poem by heart.', zh: '听说你能把歌德那首诗背下来。' },
        keywords: ['goethe', 'poem', 'poetry', 'recite', 'staubbach', 'soul', 'water', '歌德', '诗', '背诵', '灵魂', '水'],
        reply: [
          { en: '“Des Menschen Seele / gleicht dem Wasser: / vom Himmel kommt es, / zum Himmel steigt es, / und wieder nieder / zur Erde muss es, / ewig wechselnd.”', zh: '“Des Menschen Seele / gleicht dem Wasser: / vom Himmel kommt es, / zum Himmel steigt es, / und wieder nieder / zur Erde muss es, / ewig wechselnd.”' },
          { en: 'The soul of man is like water: from heaven it comes, to heaven it rises, and down again to earth it must, forever changing. He wrote it here in October 1779. It is called Song of the Spirits over the Waters, and Schubert later set it for men’s voices.', zh: '人的灵魂像水：从天上来，升到天上去，又必须再落回大地，永远变换不停。1779 年 10 月，他就是在这儿写下的。诗名叫《水上精灵之歌》，后来舒伯特把它谱成了男声合唱。' },
          { en: 'I made every child in Wengen learn it. They hated me at ten and they recite it at their weddings.', zh: '我让文根的每个孩子都背过。十岁的时候他们恨我，等到自己办婚礼，又一个个拿出来朗诵。' },
        ],
        effects: [{ t: 'culture', id: 'goethe' }],
        quote: { en: 'They hated me at ten and they recite it at their weddings.', zh: '十岁的时候他们恨我，等到自己办婚礼，又一个个拿出来朗诵。' },
        follow: [
          {
            id: 'poem-mean',
            ask: { en: 'What do you think he meant?', zh: '你觉得他想说的是什么？' },
            keywords: ['mean', 'meaning', 'understand', 'think', 'life', '意思', '含义', '理解', '人生'],
            reply: [
              { en: 'At twenty I thought it was about death. At fifty, about change. Now I think he simply stood here and saw that the water never arrives. It falls, it becomes mist, the wind lifts it, it falls again.', zh: '二十岁时我以为它写的是死亡。五十岁时以为是无常。现在我觉得，他只不过是站在这儿，看见水始终没有落到地上。它落下来，化成雾，被风托起来，再落下去。' },
              { en: 'It is a comfort, at seventy-nine, a waterfall that does not finish.', zh: '到了七十九岁，一条落不完的瀑布，是一种安慰。' },
            ],
            quote: { en: 'It is a comfort, at seventy-nine, a waterfall that does not finish.', zh: '到了七十九岁，一条落不完的瀑布，是一种安慰。' },
          },
          {
            id: 'poem-tolkien',
            ask: { en: 'Did other writers come here?', zh: '还有别的作家来过这儿吗？' },
            keywords: ['writers', 'tolkien', 'byron', 'famous', 'books', 'rivendell', '作家', '托尔金', '拜伦', '名人', '书'],
            reply: [
              { en: 'Byron, in 1816, who compared the Staubbach to the tail of a white horse in the wind. And in 1911 a nineteen-year-old English student walked up this valley with a rucksack: Tolkien. He said later that the journey stayed in his books.', zh: '拜伦，1816 年来的，他把施陶巴赫瀑布比作风中的一条白马尾巴。1911 年，还有个十九岁的英国学生背着背包走过这条山谷：托尔金。他后来说，那趟旅行一直留在了他的书里。' },
              { en: 'People now say our valley is Rivendell. I taught reading for forty years and I say: a valley can be two things. It can be in a book and still need its hay cut.', zh: '如今人们说，我们这条山谷就是瑞文戴尔。我教了四十年识字，我的看法是：一条山谷可以同时是两样东西。它可以在书里，同时草也还得有人割。' },
            ],
          },
        ],
      },
      {
        id: 'greeting',
        ask: { en: 'Everyone on the path says hello to me.', zh: '小路上每个人都跟我打招呼。' },
        keywords: ['hello', 'greet', 'greeting', 'grüessech', 'gruessech', 'grüezi', 'polite', 'language', '打招呼', '你好', '问候', '礼貌', '方言'],
        reply: [
          { en: 'Of course. On a mountain path you greet. In the village street, no, there are too many of you. But above the last house, every person you meet gets a “Grüessech”. It means, roughly, “I greet you”, in the polite form.', zh: '那当然。在山路上，见人就要问好。村里的街上不用，你们人太多了。可是过了最后一栋房子，碰见的每一个人都该得到一声“Grüessech”。意思大致是“向您问好”，用的是敬称。' },
          { en: 'It is not only manners. It is so that somebody has seen you. If you do not come down, there is a person who can say: yes, a visitor in a blue jacket, at about eleven, going towards the pass.', zh: '这不光是礼数，也是为了让人见过你。万一你没下山，总有个人能说：对，是有位穿蓝外套的游客，十一点左右，往山口那边去了。' },
        ],
        effects: [{ t: 'culture', id: 'gruessech' }],
        quote: { en: 'It is not only manners. It is so that somebody has seen you.', zh: '这不光是礼数，也是为了让人见过你。' },
        follow: [
          {
            id: 'greeting-dialect',
            ask: { en: 'Is that different from “Grüezi”?', zh: '这跟“Grüezi”不一样吗？' },
            keywords: ['grüezi', 'gruezi', 'dialect', 'bernese', 'german', 'zurich', '方言', '伯尔尼', '德语', '苏黎世'],
            reply: [
              { en: 'Grüezi is Zürich. Here we are Bernese, and we say Grüessech, and we say it slowly. The Zürich people tell jokes about how slowly. We let them finish, and then, some time later, we laugh.', zh: 'Grüezi 是苏黎世人说的。我们这儿是伯尔尼州，说 Grüessech，而且说得慢。苏黎世人专门编笑话笑我们慢。我们等他们讲完，再过上一阵子，才笑。' },
              { en: 'And to say thank you: “Merci vilmal.” French word, German ending. That is Switzerland in two words.', zh: '道谢的时候说“Merci vilmal”。法语的词，德语的尾巴。两个词，就是一个瑞士。' },
            ],
          },
        ],
      },
      {
        id: 'flowers',
        ask: { en: 'What is flowering now?', zh: '现在开的都是什么花？' },
        keywords: ['flowers', 'flower', 'crocus', 'gentian', 'bloom', 'spring', 'plants', 'botany', '花', '番红花', '龙胆', '春天', '植物'],
        reply: [
          { en: 'It depends how high you stand. Down here, dandelion, buttercup, cuckoo flower in the wet places. In Wengen the crocuses, white and violet, the first thing through the brown grass when the snow goes.', zh: '那要看你站得多高。谷底这儿是蒲公英、毛茛，潮湿的地方有草甸碎米荠。文根开的是番红花，白的紫的都有，雪一退，它们头一个从枯草里钻出来。' },
          { en: 'And at the edge of the snow, if you look closely, the soldanella: a tiny fringed violet bell that does not wait. It melts its own hole in the snow and flowers inside it.', zh: '再往上，到了雪线边上，仔细找的话，有高山钟花（Soldanella）：一朵小小的、带流苏边的紫色铃铛，它等不及。它自己在雪里化出一个洞，就在洞里开花。' },
        ],
        quote: { en: 'The soldanella does not wait. It melts its own hole in the snow and flowers inside it.', zh: '高山钟花等不及。它自己在雪里化出一个洞，就在洞里开花。' },
        follow: [
          {
            id: 'flowers-pick',
            ask: { en: 'May I pick one to press?', zh: '我可以摘一朵夹在书里吗？' },
            keywords: ['pick', 'press', 'take', 'protected', 'allowed', '摘', '采', '保护', '可以吗'],
            reply: [
              { en: 'A dandelion, as many as you like; the farmers will thank you. A gentian or an edelweiss, no. They are protected, and besides, a gentian in a book is brown in a week. It was only ever blue because it was alive.', zh: '蒲公英随便摘，农夫还得谢你。龙胆和雪绒花不行。它们是受保护的，再说，夹在书里的龙胆一个星期就变成褐色了。它之所以蓝，本来就只因为它活着。' },
              { en: 'Draw it instead. Badly is fine. You will remember a bad drawing longer than a good photograph.', zh: '画下来吧。画得不好也没关系。一张画坏了的画，比一张拍得好的照片记得更久。' },
            ],
            quote: { en: 'You will remember a bad drawing longer than a good photograph.', zh: '一张画坏了的画，比一张拍得好的照片记得更久。' },
          },
        ],
      },
      {
        id: 'english',
        ask: { en: 'Why are there so many British names around Wengen?', zh: '为什么文根到处都是英国人的名字？' },
        keywords: ['british', 'english', 'england', 'ski', 'history', 'club', 'lunn', '英国', '英国人', '滑雪', '历史', '俱乐部'],
        reply: [
          { en: 'Because the English invented our winter. Before them, a sensible person spent January indoors. Then they arrived with long wooden skis and the idea that falling down a mountain was sport.', zh: '因为我们的冬天是英国人发明的。在他们来之前，明白人一月份都待在屋里。后来他们扛着长长的木头滑雪板来了，还带来一个想法：从山上摔下去也算体育运动。' },
          { en: 'In Mürren, in 1922, an Englishman called Arnold Lunn set flags in the snow and held the first modern slalom. And in Wengen they founded a club called “Downhill Only”, because they went up by our railway and only skied down. The village boys, who had to climb, thought this was cheating.', zh: '1922 年，在米伦，一个叫阿诺德·伦恩的英国人往雪里插了些旗子，办了第一场现代回转赛。在文根，他们成立了一个俱乐部，叫“只滑下坡”，因为他们坐我们的火车上山，只管往下滑。村里的男孩子得自己爬上去，觉得这是作弊。' },
        ],
        follow: [
          {
            id: 'english-taught',
            ask: { en: 'Did you teach English children too?', zh: '你也教过英国孩子吗？' },
            keywords: ['teach', 'teacher', 'school', 'children', 'pupils', 'class', '教', '老师', '学校', '孩子', '学生'],
            reply: [
              { en: 'A few, hotel children, for a winter at a time. But mostly ours. One room, four age groups, twenty-two children at the fullest. The big ones taught the small ones while I taught the middle. It works better than people think.', zh: '教过几个，旅馆人家的孩子，一来就是一个冬天。不过主要还是我们自己的孩子。一间教室，四个年级，最多的时候二十二个学生。我教中间的，大的带小的。这办法比人们以为的管用。' },
              { en: 'Hansruedi at the station was one of mine. He could tell the time before he could tie his shoes. Nobody was surprised by his career.', zh: '车站的汉斯鲁迪就是我的学生。他还不会系鞋带的时候就会看钟了。他后来干了哪一行，谁都不意外。' },
            ],
          },
        ],
      },
      {
        id: 'iceland',
        ask: { en: 'Have you seen waterfalls elsewhere?', zh: '你在别处见过瀑布吗？' },
        keywords: ['travel', 'waterfalls', 'elsewhere', 'iceland', 'abroad', 'world', 'trip', '旅行', '别处', '冰岛', '国外', '世界'],
        reply: [
          { en: 'Once. When Walter retired we went to Iceland, because he said a man should see somebody else’s waterfalls before he dies, to be fair to them.', zh: '见过一回。瓦尔特退休那年，我们去了冰岛。他说，人死之前总该去看看别人家的瀑布，这样才对人家公平。' },
          { en: 'We stood at Skógafoss in a wind that took my hat to Greenland. Walter looked for a long time and said: “Ours is higher. Theirs is wider. And nobody has built a car park in front of ours yet.” The last part is no longer true.', zh: '我们站在斯科加瀑布跟前，那风把我的帽子一路吹去了格陵兰。瓦尔特看了很久，说：“我们的高，他们的宽。而且我们那条跟前，还没人修停车场。”最后这一句，如今已经不成立了。' },
          { en: 'If you like falling water, go. Their country is still being made. Ours is finished and only needs dusting.', zh: '你要是喜欢看水往下落，就去吧。他们那个国家还在施工。我们这个已经完工了，只需要掸掸灰。' },
        ],
        effects: [{ t: 'suggest', city: 'reykjavik' }],
        quote: { en: 'Their country is still being made. Ours is finished and only needs dusting.', zh: '他们那个国家还在施工。我们这个已经完工了，只需要掸掸灰。' },
      },
      {
        id: 'walter',
        ask: { en: 'Tell me about Walter.', zh: '跟我说说瓦尔特吧。' },
        keywords: ['walter', 'husband', 'married', 'family', 'love', 'guide', '瓦尔特', '丈夫', '结婚', '家人'],
        if: { minMet: 1 },
        reply: [
          { en: 'He was a mountain guide. Forty summers on the Jungfrau and the Mönch with other people’s lives on his rope. At home he could not find the butter in the refrigerator.', zh: '他是登山向导。四十个夏天，在少女峰和僧侣峰上，绳子那头拴着别人的命。可回到家，他连冰箱里的黄油都找不着。' },
          { en: 'He died six years ago, in his chair, facing the window, which for a guide is a kind of luck. I walk his routes now, the low ones. I tell him what has changed. He would not approve of the new signposts.', zh: '他六年前走的，坐在他那把椅子上，面朝窗户。对一个向导来说，这算是一种福气。现在我走他走过的路，矮处的那些。我把哪里变了讲给他听。新换的路牌，他是不会满意的。' },
          { en: 'Do not look sorry. Fifty-one years. Most people do not get the half.', zh: '别露出那种抱歉的表情。五十一年呢。多数人连一半都得不到。' },
        ],
        quote: { en: 'I walk his routes now, the low ones. I tell him what has changed.', zh: '现在我走他走过的路，矮处的那些。我把哪里变了讲给他听。' },
      },
      {
        id: 'bench',
        ask: { en: 'Is this your usual bench?', zh: '这是你常坐的长椅吗？' },
        keywords: ['bench', 'sit', 'view', 'favourite', 'favorite', 'place', 'sunset', '长椅', '坐', '风景', '最喜欢', '地方'],
        if: { slots: ['afternoon', 'sunset'] },
        reply: [
          { en: 'It is everybody’s bench; the village puts them out and paints them red so that tired people can find them. But I am here at five most days, and the village knows it, and mostly leaves me the left end.', zh: '这是大家的长椅。村里把它们摆出来，漆成红色，好让走累了的人找得到。不过我多半五点钟就在这儿了，村里人都知道，一般会把左边那头给我留着。' },
          { en: 'From here you see where you were this morning, four hundred metres down, very small. I recommend it. It is good to look at where you were from somewhere else.', zh: '从这儿能看见你今天早上待过的地方，往下四百多米，很小很小。我推荐你看一看。换个地方回头看看自己待过的地方，是件好事。' },
        ],
      },
    ],
    fallback: [
      { en: 'That I never learned, and at seventy-nine I have stopped pretending. Ask me a flower, a poem or a child’s name.', zh: '这个我从没学过，到了七十九岁，我也不装了。问我一种花、一首诗，或者哪个孩子的名字吧。' },
      { en: 'A good question, and not one of mine. Write it down and ask the valley tomorrow.', zh: '问得好，可惜不归我答。记下来，明天去问山谷。' },
      { en: 'Hm. My pupils would say: “Frau Brunner does not know!” and be delighted. So, be delighted.', zh: '嗯。我的学生们会说：“布伦纳老师不知道！”然后高兴得不得了。那你也高兴一下吧。' },
    ],
    farewell: [
      { en: 'Adieu. Go slowly. It is the only speed at which anything here can be seen.', zh: 'Adieu。慢慢走。只有这个速度，才看得见这里的东西。' },
      { en: 'Uf Widerluege. And say Grüessech to the next person, even if they look foreign. They probably are, and they will be so pleased.', zh: 'Uf Widerluege。碰见下一个人，记得说声 Grüessech，哪怕对方看着像外国人。多半确实是，他们会高兴坏的。' },
      { en: 'Off you go. Chin up on the uphill, eyes down on the downhill. That is all I know about mountains.', zh: '去吧。上坡抬头，下坡看脚。关于山，我懂的就这么多。' },
    ],
  },
];

/* ───────────────────────── food ───────────────────────── */

const venues: VenueDef[] = [
  {
    id: 'lutschine',
    name: { en: 'Gasthaus Weisse Lütschine', zh: '白吕奇纳河餐馆' },
    loc: 'stube',
    intro: {
      en: 'A waitress in a black apron puts down a basket of bread without being asked and says “Grüessech mitenand” to the table in general. The menu is short, laminated, and has not needed changing since the stove was new.',
      zh: '系着黑围裙的服务员没等你开口就放下一篮面包，对着整张桌子说了声“Grüessech mitenand”，各位好。菜单不长，过了塑，自打那座壁炉还是新的那时候起，就没有改的必要。',
    },
    seats: [
      {
        id: 'stove',
        label: { en: 'The bench by the stove', zh: '壁炉边的长凳' },
        line: {
          en: 'The tiles warm your back through your jumper. From here you can watch the card game without appearing to.',
          zh: '瓷砖的暖意隔着毛衣透到背上。坐在这儿，可以不动声色地看那边打牌。',
        },
      },
      {
        id: 'window',
        label: { en: 'The window table', zh: '靠窗的桌子' },
        line: {
          en: 'Check curtains, a pot of geraniums, and between them a slice of the lit waterfall. The glass is cold where your shoulder touches it.',
          zh: '格子窗帘，一盆天竺葵，两者之间露出一截打着灯的瀑布。肩膀挨着的那块玻璃是凉的。',
        },
      },
    ],
    menu: [
      {
        id: 'fondue',
        name: { en: 'Cheese fondue', zh: '奶酪火锅' },
        native: 'Chäsfondue',
        price: 28.5,
        photo: 'dish-fondue',
        desc: {
          en: 'A red enamel pot set on a burner, the cheese inside moving slowly like something geological. A basket of bread cubes, a long fork, and a smell of white wine, garlic and a little kirsch.',
          zh: '一只红色搪瓷锅坐在小炉子上，锅里的奶酪缓缓涌动，像某种地质现象。一篮切成方块的面包，一把长叉子，还有白葡萄酒、大蒜和一点樱桃酒的气味。',
        },
        note: {
          en: 'Stir in a figure of eight, down to the bottom, so it does not catch. Whoever loses a piece of bread in the pot buys the next round. The crust left at the end is called the Grossmutter, the grandmother, and people fight over it. Drink white wine or black tea with it; locals will tell you cold water turns the cheese to a stone in your stomach.',
          zh: '搅的时候画“8”字，要搅到锅底，免得糊。谁的面包掉进锅里，下一轮酒就归谁请。最后锅底结的那层焦壳叫 Grossmutter，“祖母”，大家会抢着吃。配白葡萄酒或者红茶；本地人会告诉你，喝冰水的话，奶酪会在胃里结成一块石头。',
        },
        slots: ['afternoon', 'sunset', 'evening', 'night'],
      },
      {
        id: 'raclette',
        name: { en: 'Raclette, per portion', zh: '烤奶酪（按份）' },
        native: 'Raclette',
        price: 9.5,
        photo: 'dish-raclette',
        desc: {
          en: 'A plate arrives hot with one scrape of melted cheese across it, blistered brown at the edge. Beside it three small potatoes in their skins, two gherkins and a few pickled onions.',
          zh: '端上来一只烫手的盘子，上面刮着一摊融化的奶酪，边缘烤出了焦黄的泡。旁边是三只带皮的小土豆，两根酸黄瓜，几粒腌小洋葱。',
        },
        note: {
          en: 'The dish is from the Valais, over the mountains to the south: herdsmen held half a wheel to the fire and scraped off the melting face. Racler means to scrape. You order it a portion at a time and stop when honesty requires.',
          zh: '这道菜来自山那边南面的瓦莱州：牧人把半轮奶酪凑到火边，把融化的那一面刮下来。Racler 就是“刮”的意思。一份一份地点，点到良心过不去为止。',
        },
      },
      {
        id: 'rosti',
        name: { en: 'Bernese rösti with bacon and a fried egg', zh: '伯尔尼式土豆饼配培根煎蛋' },
        native: 'Bärner Röschti mit Späck u Spiegelei',
        price: 24.5,
        photo: 'dish-rosti',
        desc: {
          en: 'A golden cake of grated potato the size of the plate, crisp outside, soft and buttery within, with bacon fried into it and an egg on top whose yolk you get to break yourself.',
          zh: '一整张跟盘子一样大的金黄土豆丝饼，外壳酥脆，里面软而带着黄油香，培根煎在饼里，顶上卧一只煎蛋，蛋黄留给你自己戳破。',
        },
        note: {
          en: 'Once a farmer’s breakfast, eaten from the pan before a day on the slopes. The Swiss call the language border between the German- and French-speaking parts the Röstigraben, the rösti ditch, although both sides eat it happily.',
          zh: '原本是农家的早饭，上坡干活之前直接就着平底锅吃。瑞士人把德语区和法语区之间的那条语言分界线叫作 Röstigraben，“土豆饼沟”，尽管沟两边的人都吃得很开心。',
        },
      },
      {
        id: 'meringue',
        name: { en: 'Meringues with whipped cream', zh: '蛋白酥配鲜奶油' },
        native: 'Meringues mit Nidle',
        price: 12.5,
        photo: 'dish-meringue',
        desc: {
          en: 'Two pale meringue shells, dry and light as pumice, held together by a quantity of thick whipped cream that the kitchen clearly considers a main ingredient and not a garnish.',
          zh: '两片颜色浅浅的蛋白酥，又干又轻，像浮石，中间靠大量浓稠的打发奶油粘在一起。看得出来，厨房认为奶油是主料，不是点缀。',
        },
        note: {
          en: 'Meiringen, an hour east of here, claims to have invented the meringue and given it its name; historians are unsure, and the town is not. Nidle is the Bernese word for cream.',
          zh: '往东一个钟头车程的迈林根自称是蛋白酥的发明地，连这名字都是从它那儿来的。历史学家拿不准，镇上的人倒很笃定。Nidle 是伯尔尼方言里的“奶油”。',
        },
      },
      {
        id: 'beer',
        name: { en: 'Rugenbräu lager, small', zh: '鲁根啤酒（小杯）' },
        native: 'e Stange Rugenbräu',
        price: 5.5,
        photo: 'dish-beer',
        desc: {
          en: 'A tall narrow glass, three decilitres, cold enough to bead, with a firm white head. It comes on a paper mat on which the waitress makes a pencil stroke.',
          zh: '一只细高的玻璃杯，三分升，凉得杯壁挂了水珠，顶着一层结实的白沫。杯子底下垫着纸杯垫，服务员在上面用铅笔划了一道。',
        },
        note: {
          en: 'Brewed in Interlaken, twelve kilometres down the valley, since the 1860s. A Stange, a “rod”, is the standard small draught beer. The pencil strokes on your beer mat are your bill.',
          zh: '在山谷下游十二公里的因特拉肯酿造，从十九世纪六十年代酿到现在。Stange 意思是“杆子”，是标准的小杯生啤。杯垫上的铅笔道道，就是你的账单。',
        },
      },
    ],
    minutes: 70,
  },
  {
    id: 'gamsi',
    name: { en: 'Bergbeizli Gämsi', zh: '“小羚羊”山间小馆' },
    loc: 'terrace',
    intro: {
      en: 'You pick a table and a girl in a fleece comes out, wipes it with one pass of a cloth and asks what you would like, already looking at the mountain herself. Orders are written on a pad and pegged to a wire that runs through the kitchen window.',
      zh: '你挑了张桌子，一个穿抓绒衣的姑娘走出来，拿抹布一把擦过桌面，问你要点什么，她自己的眼睛已经先看向了山。点的单写在小本上，用夹子夹到一根铁丝上，从厨房的窗口滑进去。',
    },
    seats: [
      {
        id: 'rail',
        label: { en: 'A table at the railing', zh: '栏杆边的桌子' },
        line: {
          en: 'Nothing in front of you but a geranium box and eight hundred metres of air. You keep a hand on your napkin.',
          zh: '面前只有一只天竺葵花箱和八百米的空气。你一直用手按着餐巾纸。',
        },
      },
      {
        id: 'wall',
        label: { en: 'The bench against the wall', zh: '靠墙的长凳' },
        line: {
          en: 'Out of the wind, with the sun-warmed timber of the hut at your back and a red blanket over your knees. People who sit here tend to order a second coffee.',
          zh: '这里吹不到风，背后是被太阳晒暖的木屋墙板，膝盖上搭着一条红毯子。坐在这儿的人往往会再点一杯咖啡。',
        },
      },
    ],
    menu: [
      {
        id: 'aelplermagronen',
        name: { en: 'Herdsman’s macaroni', zh: '牧人通心粉' },
        native: 'Älplermagronen',
        price: 23.5,
        photo: 'dish-aelplermagronen',
        desc: {
          en: 'A deep bowl of short macaroni and potato cubes bound in cream and melted mountain cheese, with a thatch of dark fried onions on top. A small dish of cold apple sauce sits beside it.',
          zh: '一只深碗，短通心粉和土豆丁裹在奶油与融化的高山奶酪里，上面盖着一层炸成深褐色的洋葱。旁边配一小碟凉的苹果泥。',
        },
        note: {
          en: 'Alp food: everything in it either keeps all summer in a hut or comes out of the cow that morning. The apple sauce is not a mistake. You take some with each forkful, and after the third you stop finding it strange.',
          zh: '这是高山牧场的吃食：用的东西，要么能在山上的小屋里放一整个夏天，要么是当天早上从牛身上来的。苹果泥没有上错。每一叉都配上一点，吃到第三口，你就不觉得奇怪了。',
        },
        slots: ['morning', 'afternoon', 'sunset'],
      },
      {
        id: 'hobelkaese',
        name: { en: 'Planed cheese plate', zh: '刨花奶酪拼盘' },
        native: 'Hobelchäs-Plättli',
        price: 18,
        photo: 'dish-hobelkaese',
        desc: {
          en: 'A wooden board of pale gold curls, thin as wood shavings, rolled into loose tubes, with dark bread, a knob of butter and a few gherkins. The cheese snaps, then melts.',
          zh: '一块木板上，摆着卷成松松的小筒的淡金色奶酪卷儿，薄得像刨花，配黑面包、一小块黄油和几根酸黄瓜。奶酪入口先是脆的，然后才化开。',
        },
        note: {
          en: 'Bernese alp cheese aged two years or more, until it is too hard to slice and has to be planed. A Plättli, a little board, is what you order when it is too late for lunch and too early to admit it is dinner.',
          zh: '伯尔尼高山奶酪存上两年以上，硬到切不动，只能用刨子刨。Plättli 是“小拼盘”，吃午饭嫌晚、承认是晚饭又嫌早的时候，点它正合适。',
        },
      },
      {
        id: 'nussgipfel',
        name: { en: 'Nut crescent', zh: '坚果牛角包' },
        native: 'Nussgipfel',
        price: 4.2,
        photo: 'dish-nussgipfel',
        desc: {
          en: 'A fat glazed crescent, heavier than it looks. Inside the pastry is a dark, damp seam of ground hazelnuts and sugar, still faintly warm.',
          zh: '一只胖胖的、刷了糖浆的牛角包，比看上去沉。酥皮里面裹着一道深色、湿润的榛子碎加糖的馅，还带着一点余温。',
        },
        note: {
          en: 'The standard companion to a morning coffee from Geneva to St. Gallen; every Swiss has an opinion on whose is best. Gipfel means both “croissant” and “summit”, which up here seems reasonable.',
          zh: '从日内瓦到圣加仑，它都是上午那杯咖啡的标准搭档，哪一家的最好吃，每个瑞士人都有自己的看法。Gipfel 既是“牛角包”也是“山顶”，在这上面，倒也说得通。',
        },
        slots: ['morning', 'afternoon'],
      },
      {
        id: 'rivella',
        name: { en: 'Rivella, red label', zh: '利维拉汽水（红标）' },
        native: 'Rivella Rot',
        price: 5.2,
        photo: 'dish-rivella',
        desc: {
          en: 'A brown bottle and a glass with ice. The drink is the colour of weak tea, fizzy, and tastes of herbs and something you cannot place, slightly sweet, slightly sharp.',
          zh: '一只棕色瓶子，一只加了冰的玻璃杯。饮料是淡茶的颜色，带气，喝起来有草本味，还有一种说不上来的味道，微甜，微酸。',
        },
        note: {
          en: 'What you cannot place is milk whey. Rivella has been made from it since 1952 and is close to a national drink: the Swiss grow up on it and are quietly pleased when a foreigner finishes the bottle.',
          zh: '那个说不上来的味道是乳清。利维拉从 1952 年起就用它来做，差不多算是国民饮料：瑞士人从小喝到大，看到外国人把一瓶喝完，会暗暗高兴。',
        },
      },
      {
        id: 'schale',
        name: { en: 'Milky coffee in a bowl-cup', zh: '大杯牛奶咖啡' },
        native: 'e Schale',
        price: 5.4,
        photo: 'dish-schale',
        desc: {
          en: 'A wide cup of coffee with plenty of hot milk, a wrapped biscuit and a tiny lidded pot of cream on the saucer, which nobody needs and everybody opens.',
          zh: '一只敞口大杯，咖啡里兑了很多热牛奶，碟子上放着一块独立包装的小饼干和一小盒带盖的奶油。这盒奶油没人用得着，可人人都会打开。',
        },
        note: {
          en: 'A Schale, a “bowl”, is the Swiss-German café au lait. The little cream pots have illustrated foil lids, and for decades the Swiss collected and traded them as seriously as stamps.',
          zh: 'Schale 意思是“碗”，就是瑞士德语区的牛奶咖啡。小奶油盒的铝箔盖上印着图案，有好几十年，瑞士人像集邮一样认真地收藏和交换它们。',
        },
      },
    ],
    minutes: 45,
  },
];

/* ───────────────────────── rides ───────────────────────── */

const rides: RideDef[] = [
  {
    id: 'arrival',
    name: { en: 'Zürich Airport to Lauterbrunnen by train', zh: '苏黎世机场至劳特布龙嫩（火车）' },
    frames: [
      {
        photo: 'ride-zrh',
        caption: {
          en: 'The station is directly under the airport, and the train for Bern leaves on the minute, with your suitcase barely through the door.',
          zh: '火车站就在机场正下方。开往伯尔尼的列车分秒不差地发车，你的行李箱才刚拖进车门。',
        },
        ambience: 'station',
        seconds: 6,
      },
      {
        photo: 'ride-thunersee',
        caption: {
          en: 'After Thun the line runs along the lake, and across the water the first white wall of the Alps stands up all at once.',
          zh: '过了图恩，铁路贴着湖边走。隔着湖水，阿尔卑斯的第一道白墙一下子立了起来。',
        },
        ambience: 'train',
        seconds: 8,
      },
      {
        photo: 'ride-bob',
        caption: {
          en: 'At Interlaken Ost you change to a small blue-and-yellow train, which divides at Zweilütschinen: one half for Grindelwald, yours for Lauterbrunnen.',
          zh: '在因特拉肯东站换乘一列蓝黄相间的小火车。它到茨魏吕奇嫩一分为二：一半去格林德瓦，你坐的这一半去劳特布龙嫩。',
        },
        ambience: 'train',
        seconds: 7,
      },
      {
        photo: 'ride-valley',
        caption: {
          en: 'The valley narrows, the walls go vertical, and round the last bend a waterfall is hanging in the air above the station roofs.',
          zh: '山谷越来越窄，两边的山壁直立起来。拐过最后一个弯，一条瀑布就悬在车站屋顶上方的半空中。',
        },
        ambience: 'train',
        seconds: 8,
      },
    ],
  },
  {
    id: 'wengernalp',
    name: { en: 'Wengernalp rack railway', zh: '文根阿尔卑齿轨铁路' },
    frames: [
      {
        photo: 'ride-wab-station',
        caption: {
          en: 'The green-and-yellow train leaves with a growl as the cogwheel finds the rack, crosses the river, and begins to climb at once.',
          zh: '绿黄色的列车启动了，齿轮咬上齿轨时低吼了一声。它跨过河，立刻就开始往上爬。',
        },
        ambience: 'station',
        seconds: 6,
      },
      {
        photo: 'ride-wab-valley',
        caption: {
          en: 'Through the open window the whole valley tilts into view: the village, the church, and the Staubbach now level with your eyes.',
          zh: '从开着的车窗望出去，整条山谷倾斜着进入视野：村子，教堂，还有此刻已经与你视线齐平的施陶巴赫瀑布。',
        },
        ambience: 'train',
        seconds: 8,
      },
      {
        photo: 'ride-wab-wengen',
        caption: {
          en: 'The train eases into Wengen under the Jungfrau, and the first sound on the platform is the absence of traffic.',
          zh: '列车在少女峰底下缓缓驶进文根。站台上你听到的第一种声音，是没有车声。',
        },
        ambience: 'mountain',
        seconds: 7,
      },
    ],
  },
  {
    id: 'grutschalp',
    name: { en: 'Cable car to Grütschalp and the Mürren railway', zh: '格吕奇阿尔普缆车与米伦小火车' },
    frames: [
      {
        photo: 'ride-cabin',
        caption: {
          en: 'The cabin lifts off across the road from the station and goes straight up the forest, the valley floor dropping away beneath the glass in four minutes.',
          zh: '缆车从车站对面的马路边起步，贴着森林笔直往上，四分钟里，谷底就在玻璃脚下沉了下去。',
        },
        ambience: 'cablecar',
        seconds: 7,
      },
      {
        photo: 'ride-blm',
        caption: {
          en: 'At Grütschalp a single-car train is waiting, and it sets off along the cliff top with the Eiger, Mönch and Jungfrau keeping pace on the left.',
          zh: '格吕奇阿尔普站上，一节车厢的小火车正等着。它沿着崖顶出发，艾格峰、僧侣峰和少女峰在左手边一路跟着。',
        },
        ambience: 'train',
        seconds: 8,
      },
      {
        photo: 'ride-winteregg',
        caption: {
          en: 'Past Winteregg the track runs between meadows where crocuses come right up to the rails, and then the first chalets of Mürren appear.',
          zh: '过了温特埃格，铁轨从草地中间穿过，番红花一直开到轨道边上。接着，米伦的头几栋木屋出现了。',
        },
        ambience: 'meadow',
        seconds: 7,
      },
    ],
  },
  {
    id: 'brienzersee',
    name: { en: 'Train to Interlaken Ost and the Lake Brienz boat', zh: '火车至因特拉肯东站，转布里恩茨湖游船' },
    frames: [
      {
        photo: 'ride-ship',
        caption: {
          en: 'Twenty minutes down the valley by train, then a short walk behind Interlaken Ost station to the quay, where the boat is already taking on bicycles.',
          zh: '坐火车沿山谷下行二十分钟，从因特拉肯东站后面走几步就是码头，船已经在往上装自行车了。',
        },
        ambience: 'ferry',
        seconds: 6,
      },
      {
        photo: 'ride-lake',
        caption: {
          en: 'Out of the river mouth the water changes to a turquoise that does not seem possible, and the wind on the open deck smells of snow.',
          zh: '一驶出河口，湖水就变成了一种不像是真的绿松石色，露天甲板上的风里有雪的气味。',
        },
        ambience: 'ferry',
        seconds: 8,
      },
      {
        photo: 'ride-iseltwald',
        caption: {
          en: 'The boat rounds a wooded point and Iseltwald appears on its peninsula: a small castle, a row of boathouses, and a landing stage with a man waiting to catch the rope.',
          zh: '船绕过一处长满树的岬角，半岛上的伊瑟尔特瓦尔德露了出来：一座小城堡，一排船屋，还有一个栈台，上面站着个等着接缆绳的人。',
        },
        ambience: 'sea',
        seconds: 7,
      },
    ],
  },
];

/* ───────────────────────── events ───────────────────────── */

const events: EventDef[] = [
  {
    id: 'lb-avalanche',
    if: { locs: ['murren', 'terrace', 'wengen'], slots: ['morning', 'afternoon'], weather: ['clear', 'cloudy'] },
    chance: 0.35,
    once: true,
    text: {
      en: 'A long, low roll of thunder under a blue sky. Heads turn to the Jungfrau. High on the wall a white plume is pouring over a ledge, slow as cream, and has almost finished falling by the time its sound reaches you.',
      zh: '蓝天底下，传来一阵又长又低的雷声。人们都扭头去看少女峰。崖壁高处，一股白色的雪流正漫过一道岩阶，慢得像奶油，等它的声音传到你这里，它差不多已经落完了。',
    },
    choices: [
      {
        label: { en: 'Keep watching the wall', zh: '继续盯着那面崖壁' },
        result: {
          en: 'You wait a quarter of an hour. A second one goes, smaller, further left. A man at the next bench says “Früelig”, spring, in the tone of someone naming a neighbour, and goes back to his newspaper.',
          zh: '你等了一刻钟。第二场来了，小一些，靠左一些。旁边长椅上的一个男人说了句“Früelig”，春天嘛，那口气像在说一位邻居的名字，然后接着看他的报纸。',
        },
        effects: [
          { t: 'time', minutes: 15 },
          { t: 'note', text: { en: 'Watched spring avalanches come off the Jungfrau: you see them first, and the thunder arrives seconds later.', zh: '看见少女峰上春天的雪崩：先看到，过了几秒雷声才到。' } },
        ],
      },
      {
        label: { en: 'Carry on', zh: '继续走' },
        result: {
          en: 'Nobody local has so much as put down a cup. You take your cue from them.',
          zh: '本地人连杯子都没放下。你也就照他们的样子办。',
        },
      },
    ],
  },
  {
    id: 'lb-cows',
    if: { locs: ['valley'], slots: ['morning', 'afternoon', 'sunset'] },
    chance: 0.35,
    once: true,
    text: {
      en: 'The path ahead fills with cows. Eighteen of them, changing meadows, at the speed of cows, with bells of every pitch. A black-and-white dog works the edges. The lead cow stops in front of you and considers your jacket.',
      zh: '前面的小路被牛占满了。十八头，正在换草地，用的是牛的速度，脖子上的铃铛高高低低什么音都有。一条黑白花的狗在队伍两侧来回张罗。领头的那头牛在你面前站住，打量起你的外套来。',
    },
    choices: [
      {
        label: { en: 'Stand aside and wait', zh: '让到一边等着' },
        result: {
          en: 'You step onto the verge and they file past close enough to feel the warmth off their flanks, smelling of hay and milk. The farmer, last, lifts one finger from his stick. It takes ten minutes and you would not have missed it.',
          zh: '你退到路边，牛一头接一头从身边走过去，近得能感觉到它们身上的热气，一股干草和牛奶的味道。农夫走在最后，从棍子上抬起一根手指算是致意。前后花了十分钟，你一点也不觉得可惜。',
        },
        effects: [
          { t: 'time', minutes: 10 },
          { t: 'note', text: { en: 'Gave way to eighteen cows on the valley path. Each bell had a different note.', zh: '在谷底小路上给十八头牛让了路。每只铃铛的音都不一样。' } },
        ],
      },
      {
        label: { en: 'Edge past along the fence', zh: '贴着围栏挤过去' },
        result: {
          en: 'You squeeze by. A tail catches you across the ear, without malice, and you discover with your hand which strand of the fence is the electric one.',
          zh: '你挤过去了。一条尾巴扫了你耳朵一下，并无恶意。同时你的手替你弄清了围栏上哪一根线是带电的。',
        },
      },
    ],
  },
  {
    id: 'lb-spray',
    if: { locs: ['staubbach'], slots: ['morning', 'afternoon', 'sunset'], weather: ['clear', 'cloudy'] },
    chance: 0.4,
    once: true,
    text: {
      en: 'A gust comes down the valley and the whole lower half of the fall swings out from the cliff like a curtain in a draught. It is heading, quite slowly, for where you are standing.',
      zh: '一阵风顺着山谷吹下来，瀑布的整个下半截像穿堂风里的窗帘一样从崖壁上荡了出来。它正不紧不慢地朝你站的地方飘过来。',
    },
    choices: [
      {
        label: { en: 'Stay where you are', zh: '站着不动' },
        result: {
          en: 'It arrives as a cold fine rain out of a clear sky, on your face, in your hair, down your collar. For a few seconds there is a rainbow so close you are standing in one end of it. Then the wind lets go and the fall hangs straight again.',
          zh: '它到了，成了晴空里一阵冰凉的细雨，落在脸上、头发上，钻进领口。有那么几秒钟，彩虹近得你就站在它的一头里。然后风一松手，瀑布又垂直地挂了回去。',
        },
        effects: [{ t: 'note', text: { en: 'Stood in the spray of the Staubbach when the wind swung it. It lives up to its name: dust, not water.', zh: '风把施陶巴赫瀑布吹歪的时候，我就站在水雾里。果然名副其实：是尘，不是水。' } }],
      },
      {
        label: { en: 'Step back under the trees', zh: '退到树底下' },
        result: {
          en: 'You watch from the dry side as the veil crosses the meadow. The cows in its path do not move a centimetre.',
          zh: '你站在干的这一边，看那层水幕扫过草地。挡在它路上的几头牛一厘米也没挪。',
        },
      },
    ],
  },
  {
    id: 'lb-goods',
    if: { locs: ['station'], slots: ['dawn', 'morning'] },
    chance: 0.35,
    once: true,
    text: {
      en: 'On the Wengen platform two railwaymen are loading the goods wagon: bread crates, a child’s bicycle with a bow on it, a double bass in its case, and a cardboard box with air holes that is cheeping. One of them signs for the chicks with great seriousness.',
      zh: '去文根的站台上，两个铁路工人正在装货车厢：几筐面包，一辆系着蝴蝶结的儿童自行车，一把装在琴盒里的低音提琴，还有一只扎了透气孔、叽叽叫着的纸箱。其中一位极其郑重地为那箱小鸡签了收。',
    },
    effects: [{ t: 'culture', id: 'carfree' }],
  },
  {
    id: 'lb-fogbreak',
    if: { locs: ['murren', 'terrace'], weather: ['fog'] },
    chance: 0.45,
    once: true,
    text: {
      en: 'The cloud thins without warning. A patch of blue, then a ridge of rock where no rock should be, absurdly high. For one minute the whole of the Jungfrau stands in a torn window of cloud, sunlit, and everyone in the lane has stopped walking.',
      zh: '云毫无征兆地薄了。先是一小块蓝，接着是一道岩脊，出现在本不该有岩石的高处，高得离谱。有一分钟的工夫，整座少女峰立在云上撕开的一扇窗里，阳光照着，路上所有人都停住了脚。',
    },
    choices: [
      {
        label: { en: 'Stand and look', zh: '站着看' },
        result: {
          en: 'The window drifts, closes, opens somewhere else on the Mönch. The fog is lifting after all, in its own time.',
          zh: '那扇窗飘走了，合上了，又在僧侣峰的某处重新打开。雾到底是在散，只是照它自己的节奏。',
        },
        effects: [
          { t: 'weather', w: 'cloudy' },
          { t: 'note', text: { en: 'In Mürren the fog tore open for a minute and the Jungfrau was simply there, far higher than I had been looking.', zh: '在米伦，雾撕开了一分钟，少女峰就这么出现了，比我一直望着的地方高得多。' } },
        ],
      },
    ],
  },
];

/* ───────────────────────── culture ───────────────────────── */

const culture: Record<string, CultureCard> = {
  goethe: {
    title: { en: 'Goethe at the Staubbach', zh: '歌德与施陶巴赫瀑布' },
    text: {
      en: 'In October 1779 the thirty-year-old Goethe came to Lauterbrunnen and watched the Staubbach dissolve into spray before it reached the ground. It gave him the poem “Gesang der Geister über den Wassern”, Song of the Spirits over the Waters, which compares the human soul to water forever rising and falling. Swiss schoolchildren still learn it, and Schubert set it to music more than once.',
      zh: '1779 年 10 月，三十岁的歌德来到劳特布龙嫩，看着施陶巴赫瀑布还没落地就散成了水雾。他由此写下《水上精灵之歌》，把人的灵魂比作永远升起又落下的水。瑞士的学生至今还要学这首诗，舒伯特也不止一次为它谱过曲。',
    },
  },
  carfree: {
    title: { en: 'Villages without cars', zh: '没有汽车的村子' },
    text: {
      en: 'No road reaches Wengen or Mürren. People, post, groceries and building materials all go up by rack railway or cable car, and rubbish comes down the same way. Inside the villages only small electric carts and farm vehicles move about, so the loudest sounds are footsteps, cowbells and the train.',
      zh: '文根和米伦都不通公路。人、邮件、食品杂货和建筑材料，全靠齿轨火车或缆车运上去，垃圾也是原路运下来。村子里只有小型电动车和农用车在跑，所以最响的声音是脚步声、牛铃声和火车声。',
    },
  },
  alpkaese: {
    title: { en: 'Alp cheese and the summer move', zh: '高山奶酪与夏季上山' },
    text: {
      en: 'In June farmers walk their cows up to the high pastures, the alps, and stay there until September. The milk is made into cheese on the spot, in a copper kettle over a wood fire, and only cheese made this way may be called Berner Alpkäse. Aged for two years or more it becomes Hobelkäse, too hard to cut and served planed into curls.',
      zh: '每年六月，农户把牛赶上高处的牧场，也就是“阿尔卑”（Alp），一直待到九月。挤出的牛奶就地在柴火上的铜锅里做成奶酪，只有这样做出来的才能叫伯尔尼高山奶酪（Berner Alpkäse）。存放两年以上，它就成了 Hobelkäse：硬得切不动，要刨成卷儿吃。',
    },
  },
  gruessech: {
    title: { en: 'Grüessech on the path', zh: '山路上的一声 Grüessech' },
    text: {
      en: 'In the Bernese Oberland the greeting is “Grüessech”, not the “Grüezi” of Zürich. On a mountain path you say it to everyone you meet, and they say it back. It is courtesy, and it is also quiet safety: it means that someone has seen you and knows which way you were going. Thank-you is “Merci vilmal”, goodbye “Uf Widerluege” or simply “Adieu”.',
      zh: '在伯尔尼高地，问候语是“Grüessech”，而不是苏黎世的“Grüezi”。走在山路上，碰见谁都要说一声，对方也会回一声。这是礼貌，也是一种不声不响的安全措施：这意味着有人见过你，知道你往哪个方向去了。道谢说“Merci vilmal”，道别说“Uf Widerluege”，或者干脆一句“Adieu”。',
    },
  },
  honesty: {
    title: { en: 'The honesty box', zh: '自助钱盒' },
    text: {
      en: 'Many Swiss farms sell cheese, eggs, milk or flowers from an unattended hut or fridge by the road, the Hofladen. Prices are written up, you add your own bill and put the money in a tin, or these days scan a code with your phone. The farmer is in the fields. The system works because almost nobody wants to be the reason it stops.',
      zh: '瑞士许多农家在路边设一间无人看管的小棚或一台冰箱，卖奶酪、鸡蛋、牛奶或者鲜花，这叫 Hofladen，农家小铺。价钱写在那儿，自己算账，把钱放进铁盒，如今也可以用手机扫码付。农夫人在地里。这套办法行得通，是因为几乎没有人愿意成为它行不通的原因。',
    },
  },
  rack: {
    title: { en: 'Rack railways', zh: '齿轨铁路' },
    text: {
      en: 'Ordinary trains rely on the grip of steel wheels on steel rails and give up on slopes of a few percent. A rack railway adds a toothed rail between the running rails and a cogwheel under the train that climbs it. The Wengernalp Railway, opened in 1893, climbs gradients of up to 25 percent on track only 80 centimetres wide, and at just over 19 kilometres is the longest continuous rack railway in the world.',
      zh: '普通火车靠钢轮和钢轨之间的摩擦力前进，坡度到了百分之几就爬不动了。齿轨铁路在两条轨道中间加了一条带齿的轨，车底的齿轮咬着它往上爬。1893 年通车的文根阿尔卑铁路轨距只有 80 厘米，最大坡度达 25%，全长 19 公里出头，是世界上最长的连续齿轨铁路。',
    },
  },
};

/* ───────────────────────── photos ───────────────────────── */

const photos: Record<string, string> = {
  room: 'Interior of a traditional Swiss chalet guest room, pine-panelled walls and ceiling, simple wooden bed with white duvet, small window with daylight, landscape',
  window: 'View over the rooftops of Lauterbrunnen village to Staubbach Falls and the cliff, church spire visible, spring, green meadows, landscape',
  village: 'Lauterbrunnen village main street with the white church and Staubbach Falls behind, chalets, spring daylight, landscape',
  'village-night': 'Lauterbrunnen at night or blue hour with Staubbach Falls illuminated by floodlights, village lights and church, landscape',
  stube: 'Interior of a traditional Swiss wood-panelled restaurant (Gaststube) with wooden tables, check curtains and a tiled stove, landscape',
  station: 'Lauterbrunnen railway station platforms with green-and-yellow Wengernalpbahn train, cliffs of the valley behind, landscape',
  staubbach: 'Staubbach Falls seen from the meadow at its foot, full height of the free-falling waterfall against the cliff, spring, landscape',
  valley: 'Lauterbrunnen valley floor in spring looking south: flat green meadows with dandelions, dark wooden hay barns, vertical cliffs with waterfalls, snowy peaks at the end, landscape',
  trummelbach: 'Trümmelbach Falls inside the mountain, glacial water corkscrewing through a lit rock gorge, landscape',
  hut: 'Small old wooden alpine hut or hay barn beside a farm track in a green meadow in the Lauterbrunnen valley near Stechelberg, cliffs behind, landscape',
  wengen: 'Wengen village, Switzerland, in spring: chalets and church with the Jungfrau massif behind and the Lauterbrunnen valley below, landscape',
  murren: 'Mürren village chalets on the cliff edge with Eiger, Mönch and Jungfrau across the valley, clear day, landscape',
  'murren-sunset': 'Alpenglow at sunset on Eiger, Mönch and Jungfrau seen from Mürren, pink-orange snow, dark valley, landscape',
  terrace: 'Mountain restaurant terrace with wooden tables in Mürren or the Bernese Oberland, panoramic view of the Jungfrau massif, sunny, no people in foreground, landscape',
  iseltwald: 'Iseltwald village on its peninsula on turquoise Lake Brienz with Seeburg castle, boats and jetty, mountains behind, landscape',
  'dish-fondue': 'Swiss cheese fondue in a red caquelon pot on a burner with bread cubes and long forks on a wooden table, landscape',
  'dish-raclette': 'Plate of Swiss raclette: melted scraped cheese with small boiled potatoes, gherkins and pickled onions, landscape',
  'dish-rosti': 'Bernese rösti, golden grated potato cake with bacon and a fried egg on top, on a plate or in a pan, landscape',
  'dish-meringue': 'Swiss meringues with whipped double cream on a plate (Meringues mit Rahm), landscape',
  'dish-beer': 'Small glass of Swiss lager beer (Stange) with foam on a beer mat on a wooden pub table, landscape',
  'dish-aelplermagronen': 'Älplermagronen: Swiss alpine macaroni with potatoes, cheese and fried onions in a bowl, apple sauce on the side, landscape',
  'dish-hobelkaese': 'Hobelkäse: thin rolled curls of planed Bernese alp cheese on a wooden board with bread, landscape',
  'dish-nussgipfel': 'Nussgipfel, Swiss nut-filled crescent pastry with glaze, on a plate beside a coffee cup, landscape',
  'dish-rivella': 'Bottle of Rivella (red label) with a glass on an outdoor table in the Swiss mountains, landscape',
  'dish-schale': 'Swiss milk coffee (Schale / café crème) in a wide cup with a small cream portion pot and biscuit on the saucer, landscape',
  'ride-zrh': 'SBB InterCity train at the platform of Zürich Flughafen underground railway station, landscape',
  'ride-thunersee': 'View of Lake Thun and the Bernese Alps (Niesen or Eiger Mönch Jungfrau) from the railway line near Spiez, landscape',
  'ride-bob': 'Berner Oberland-Bahn blue-and-yellow train at Interlaken Ost or Zweilütschinen station, landscape',
  'ride-valley': 'Entering the Lauterbrunnen valley: railway or road view with steep cliffs on both sides and Staubbach Falls ahead, landscape',
  'ride-wab-station': 'Wengernalpbahn green-and-yellow rack railway train leaving Lauterbrunnen, rack rail visible on the track, landscape',
  'ride-wab-valley': 'View down into the Lauterbrunnen valley and Staubbach Falls from the Wengernalp railway line above the village, landscape',
  'ride-wab-wengen': 'Wengernalpbahn train at Wengen station with the Jungfrau behind, landscape',
  'ride-cabin': 'Grütschalp aerial cable car cabin above the forest with the Lauterbrunnen valley below, landscape',
  'ride-blm': 'Bergbahn Lauterbrunnen–Mürren railcar between Grütschalp and Mürren with Eiger, Mönch and Jungfrau in the background, landscape',
  'ride-winteregg': 'Alpine meadow with spring crocuses near Winteregg or Mürren beside the narrow-gauge railway track, snowy Jungfrau massif behind, landscape',
  'ride-ship': 'Lake Brienz passenger ship (BLS Schifffahrt) at the Interlaken Ost landing stage, landscape',
  'ride-lake': 'Turquoise Lake Brienz seen from the deck of a passenger boat, mountains on both shores, landscape',
  'ride-iseltwald': 'Iseltwald and Seeburg castle seen from the water of Lake Brienz, approaching by boat, landscape',
};

/* ───────────────────────── city ───────────────────────── */

const city: CityDef = {
  id: 'lauterbrunnen',
  name: { en: 'Lauterbrunnen', zh: '劳特布龙嫩' },
  country: { en: 'Switzerland', zh: '瑞士' },
  tagline: {
    en: 'A valley with walls, seventy-two waterfalls, and villages on the roof.',
    zh: '一条有墙的山谷，七十二条瀑布，村子都住在屋顶上。',
  },
  intro: {
    en: 'A glacier-cut trench in the Bernese Oberland, a kilometre wide and walled by cliffs that waterfalls step off into the air. On the valley floor, hay barns and a milk-white river; on the ledges above, the car-free villages of Wengen and Mürren, reached by rack railway and cable car, facing the Eiger, Mönch and Jungfrau. In spring the snow is still on the peaks, the meadows are yellow, and everything that can melt is on its way down.',
    zh: '伯尔尼高地上一道被冰川切出来的深槽，宽约一公里，两侧是直上直下的崖壁，瀑布就从崖沿上一步迈进半空。谷底是干草棚和一条乳白色的河；高处的台地上，是坐齿轨火车和缆车才到得了的无车村文根与米伦，正对着艾格峰、僧侣峰和少女峰。春天，山顶的雪还在，草地一片黄，凡是能融化的，都正在往下流。',
  },
  lat: 46.593,
  lon: 7.909,
  currency: { code: 'CHF', symbol: 'CHF ', perUsd: 0.88 },
  climate: { cloudy: 0.25, rain: 0.18, fog: 0.1, snow: 0.05 },
  music: 'alpine',
  hub: { en: 'Zürich Airport', zh: '苏黎世机场' },
  arrivalLoc: 'station',
  arrivalRide: 'arrival',
  lodgingLoc: 'room',
  lodgingRate: 145,
  locations,
  npcs,
  venues,
  rides,
  events,
  culture,
  photos,
};

export default city;
