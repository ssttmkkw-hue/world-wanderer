import type { CityDef, LocationDef, NpcDef, VenueDef, RideDef, EventDef, CultureCard } from '../../core/types';

/* ───────────────────────── locations ───────────────────────── */

const locations: LocationDef[] = [
  {
    id: 'sirkeci',
    name: { en: 'Sirkeci Station', zh: '锡尔凯吉车站' },
    kind: 'transit',
    photo: 'sirkeci',
    desc: {
      en: 'You come up from the deep Marmaray platforms into a pink brick station from 1890, built as the last stop of the Orient Express. Outside, a tram rings its bell and the air smells of the sea and roasting chestnuts.',
      zh: '你从很深的马尔马雷站台坐扶梯上来，眼前是一座1890年的粉红砖车站，当年东方快车的终点。门外有轨电车叮地响了一声，空气里是海水和烤栗子的味道。',
    },
    descBy: {
      evening: {
        en: 'The round stained-glass windows of the old station glow from inside. Commuters hurry down to the Marmaray; nobody looks up at them.',
        zh: '老车站的圆形彩色玻璃窗从里面透出光来。赶路的人匆匆走向马尔马雷地铁，没有谁抬头看一眼。',
      },
      night: {
        en: 'The last trams slide past almost empty. A night watchman drinks tea on the station steps with a dog asleep at his feet.',
        zh: '末班电车空荡荡地滑过。守夜人坐在车站台阶上喝茶，脚边睡着一条狗。',
      },
    },
    descWeather: {
      rain: {
        en: 'Rain drums on the station canopy. The tram tracks shine, and everyone waits under the eaves holding a simit.',
        zh: '雨点敲着车站的雨棚。电车轨道亮晶晶的，人们挤在屋檐下等车，手里都拿着一个芝麻圈。',
      },
    },
    ambience: 'station',
    ambienceBy: { night: 'night-quiet' },
    map: { x: 50, y: 38 },
    links: [
      { to: 'eminonu', mode: 'walk', minutes: 5 },
      { to: 'sultanahmet', mode: 'tram', minutes: 7, fare: 27, ride: 'tram-t1' },
      { to: 'gulhane', mode: 'walk', minutes: 8 },
      { to: 'hotel', mode: 'taxi', minutes: 10, fare: 160 },
      { to: 'kadikoy', mode: 'metro', minutes: 25, fare: 35 },
    ],
    hotspots: [
      {
        id: 'windows', x: 34, y: 30,
        label: { en: 'Stained-glass windows', zh: '彩色玻璃窗' },
        text: {
          en: 'The architect was a Prussian, August Jasmund, asked to design something “Oriental” for travellers arriving from Paris. He gave them horseshoe arches and rose windows. It is a European idea of the East, and Istanbul has grown fond of it anyway.',
          zh: '设计师是普鲁士人奥古斯特·雅斯蒙德，任务是给从巴黎来的旅客造一座“有东方味”的车站。于是有了马蹄形拱门和玫瑰窗。这是欧洲人想象里的东方，伊斯坦布尔后来倒也喜欢上了它。',
        },
      },
      {
        id: 'platform', x: 62, y: 54,
        label: { en: 'The old platform', zh: '老站台' },
        text: {
          en: 'Platform one, where the Orient Express pulled in after three nights from Paris. Now the long-distance trains leave from elsewhere and the platform belongs to a few benches, some pigeons and a small railway museum that keeps short hours.',
          zh: '一号站台。东方快车从巴黎开三夜，最后停在这里。如今长途列车改到别处发车，站台上只剩几张长椅、几只鸽子，还有一间开放时间很短的小铁路博物馆。',
        },
      },
      {
        id: 'kart', x: 80, y: 44,
        label: { en: 'Yellow ticket machine', zh: '黄色售票机' },
        text: {
          en: 'You buy an İstanbulkart from the machine. One card for trams, metro, ferries and buses; the locals tap it without breaking stride. You hold up the queue only briefly.',
          zh: '你在机器上买了一张伊斯坦布尔卡。电车、地铁、渡轮、公交都刷这一张，本地人刷卡连脚步都不停。你只让后面的人等了一小会儿。',
        },
      },
    ],
  },
  {
    id: 'hotel',
    name: { en: 'Hotel Erguvan, Sultanahmet', zh: '紫荆旅馆（苏丹艾哈迈德）' },
    kind: 'lodging',
    photo: 'hotel-terrace',
    desc: {
      en: 'A narrow wooden house of four floors on a lane behind the Blue Mosque, with nine rooms and a roof terrace. From up here the Sea of Marmara is a flat grey-blue sheet with ships parked on it, waiting their turn for the Bosphorus.',
      zh: '蓝色清真寺后面的小巷里，一栋四层的窄木楼，九个房间，顶上一个露台。从这里望出去，马尔马拉海像一块灰蓝色的平板，上面停着一艘艘船，排队等着进博斯普鲁斯海峡。',
    },
    descBy: {
      dawn: {
        en: 'The first call to prayer has just finished and the gulls have taken over. The terrace tiles are cold under your feet; somebody below is already slicing tomatoes.',
        zh: '第一遍宣礼刚结束，海鸥接着叫。露台的地砖踩上去冰凉，楼下已经有人在切番茄了。',
      },
      sunset: {
        en: 'The domes go from grey to rose to something like copper. Swifts scream in circles over the roofs, and the ships at anchor switch on their lights one by one.',
        zh: '那些圆顶从灰色变成玫瑰色，又变成接近铜的颜色。雨燕尖叫着在屋顶上方打转，锚地里的船一艘接一艘亮起灯。',
      },
      night: {
        en: 'The minarets are floodlit and the gulls circling them look like slow sparks. The house creaks the way old wood does when the day’s heat leaves it.',
        zh: '宣礼塔打着灯，绕塔盘旋的海鸥像缓慢的火星。老木头散尽白天的热气，整栋楼吱呀作响。',
      },
    },
    descWeather: {
      rain: {
        en: 'Rain runs off the awning in strings. The sea and the sky are the same colour, and the terrace smells of wet wood and tea.',
        zh: '雨水顺着遮阳篷成串地往下淌。海和天是一个颜色，露台上是湿木头和茶的气味。',
      },
    },
    ambience: 'rooftop',
    ambienceBy: { night: 'night-quiet', dawn: 'night-quiet' },
    map: { x: 54, y: 70 },
    links: [
      { to: 'sultanahmet', mode: 'walk', minutes: 6 },
      { to: 'gulhane', mode: 'walk', minutes: 11 },
      { to: 'sirkeci', mode: 'taxi', minutes: 10, fare: 160 },
      { to: 'galata', mode: 'taxi', minutes: 20, fare: 280 },
    ],
    hotspots: [
      {
        id: 'window', x: 30, y: 50, photo: 'window',
        label: { en: 'Look out from your room', zh: '从房间窗口望出去' },
        text: {
          en: 'You push open the wooden shutters. Tiled roofs step down towards the sea, with a satellite dish on every one. Six minarets stand to the right, and a gull on the nearest chimney looks at you as if you were late.',
          zh: '你推开木百叶窗。瓦屋顶一层层朝海边矮下去，每家顶上都有个卫星锅。右边立着六座宣礼塔，最近的烟囱上站着一只海鸥，看你的眼神像在说你来晚了。',
        },
      },
      {
        id: 'pasa', x: 14, y: 62, culture: 'cats',
        label: { en: 'The cat on the cushion', zh: '垫子上的猫' },
        text: {
          en: 'A large ginger cat is asleep on the best chair, the one with the sea view. A brass tag on the chair back reads “Paşa”. It is not clear whether that is the cat’s name or his rank.',
          zh: '一只很大的橘猫睡在最好的那把椅子上，就是正对着海的那把。椅背上挂着一块铜牌，写着“Paşa”（帕夏）。不知道这是猫的名字，还是它的官衔。',
        },
      },
      {
        id: 'bookshelf', x: 84, y: 58,
        label: { en: 'Shelf by the stairs', zh: '楼梯旁的书架' },
        text: {
          en: 'Turkish poetry, a row of Agatha Christie in four languages left behind by guests, and a framed class photograph: thirty teenagers in uniform and a young teacher who is trying not to smile.',
          zh: '土耳其诗集，一排客人留下的四种语言的阿加莎·克里斯蒂，还有一张装了框的班级合影：三十个穿校服的少年，和一位努力忍住不笑的年轻女老师。',
        },
      },
    ],
  },
  {
    id: 'sultanahmet',
    name: { en: 'Sultanahmet Square', zh: '苏丹艾哈迈德广场' },
    kind: 'landmark',
    photo: 'sultanahmet',
    photoBy: { evening: 'sultanahmet-night', night: 'sultanahmet-night' },
    desc: {
      en: 'Two enormous buildings face each other across a fountain and beds of tulips: Hagia Sophia, heavy and rust-red, and the Blue Mosque, grey and light with its six minarets. Between them people eat corn on the cob and photograph each other.',
      zh: '隔着一座喷泉和几畦郁金香，两座庞然大物面对面站着：圣索菲亚厚重、锈红；蓝色清真寺灰白、轻盈，带着六座宣礼塔。两者之间，人们啃着玉米，互相拍照。',
    },
    descBy: {
      dawn: {
        en: 'The square is nearly empty. A man hoses down the paving, the fountain is switched off, and the two domes face each other in silence like old rivals before breakfast.',
        zh: '广场上几乎没有人。一个男人拿水管冲着地面，喷泉还没开，两座圆顶默默相对，像两位还没吃早饭的老对手。',
      },
      sunset: {
        en: 'The light comes in low from the Marmara side and Hagia Sophia turns the colour of a ripe apricot. The benches fill with families waiting for the call to prayer.',
        zh: '阳光从马尔马拉海那边斜斜照过来，圣索菲亚变成熟杏子的颜色。长椅上坐满了一家一家的人，等着宣礼声响起。',
      },
      night: {
        en: 'Both buildings are lit from below and the fountain changes colour every few seconds, which nobody asked for. The tour groups have gone; the cats have the lawns.',
        zh: '两座建筑都从底下打着光，喷泉每隔几秒换一种颜色，其实没人要求它这样。旅行团走了，草坪归了猫。',
      },
    },
    descWeather: {
      rain: {
        en: 'Rain darkens the old stone and the tulips bow. The domes shed water in sheets, as they have done through fifteen centuries of bad weather.',
        zh: '雨把老石头淋成深色，郁金香都低了头。水从圆顶上成片地流下来，一千五百年的坏天气里它们一直是这样。',
      },
      fog: {
        en: 'Fog has come up from the sea and taken the tops of the minarets. Hagia Sophia is only a large shape, and the square is quiet enough to hear the fountain.',
        zh: '雾从海上漫上来，吞掉了宣礼塔的尖顶。圣索菲亚只剩一个巨大的轮廓，广场静得听得见喷泉。',
      },
    },
    ambience: 'street-quiet',
    ambienceBy: { morning: 'street-busy', afternoon: 'street-busy', night: 'night-quiet' },
    map: { x: 50, y: 58 },
    links: [
      { to: 'hotel', mode: 'walk', minutes: 6 },
      { to: 'gulhane', mode: 'walk', minutes: 7 },
      { to: 'bazaar', mode: 'walk', minutes: 12 },
      { to: 'sirkeci', mode: 'tram', minutes: 7, fare: 27, ride: 'tram-t1' },
      { to: 'eminonu', mode: 'tram', minutes: 9, fare: 27, ride: 'tram-t1' },
    ],
    hotspots: [
      {
        id: 'ayasofya', x: 88, y: 40, photo: 'hagia-sophia',
        label: { en: 'Hagia Sophia', zh: '圣索菲亚' },
        text: {
          en: 'Finished in 537 as the cathedral of Constantinople, a mosque from 1453, a museum from 1934, a mosque again since 2020. The buttresses were added over the centuries to stop the walls leaning. It looks less like one building than like a long argument that nobody has won.',
          zh: '公元537年落成，是君士坦丁堡的大教堂；1453年起是清真寺，1934年起是博物馆，2020年又成了清真寺。那些扶壁是几百年里陆续加上去的，为了不让墙往外倒。它不太像一座建筑，更像一场争了很久、谁也没赢的辩论。',
        },
      },
      {
        id: 'bluemosque', x: 20, y: 40,
        label: { en: 'The Blue Mosque', zh: '蓝色清真寺' },
        text: {
          en: 'Sultan Ahmed was nineteen when he ordered it and it was finished in 1616, a thousand years after its neighbour. Outside it is not blue at all; the name comes from the İznik tiles inside. Visitors are welcome between prayers, with shoes off and shoulders covered.',
          zh: '苏丹艾哈迈德下令修建时才十九岁，1616年完工，比对面的邻居晚了一千多年。从外面看它一点也不蓝，名字来自里面的伊兹尼克瓷砖。礼拜时间之外欢迎参观，要脱鞋，遮住肩膀。',
        },
      },
      {
        id: 'obelisk', x: 56, y: 50,
        label: { en: 'The obelisk', zh: '方尖碑' },
        text: {
          en: 'This long park was the Hippodrome, where Constantinople raced chariots and occasionally rioted. The pink granite obelisk was already about eighteen hundred years old when an emperor shipped it from Egypt in 390. The hieroglyphs are still sharper than the Roman carving on its base.',
          zh: '这片狭长的公园原是赛马场，君士坦丁堡人在这里赛战车，偶尔也在这里暴动。那根粉色花岗岩方尖碑，公元390年被皇帝从埃及运来时，就已经有一千八百岁上下了。碑身的象形文字，到今天还比罗马人刻的底座清楚。',
        },
      },
      {
        id: 'tulips', x: 14, y: 62, culture: 'lale',
        label: { en: 'Tulip beds', zh: '郁金香花坛' },
        text: {
          en: 'Red, yellow and a purple so dark it is almost black, planted in tight municipal blocks. A gardener is replacing the ones the tourists stepped on, without visible resentment.',
          zh: '红的、黄的，还有紫得发黑的，被市政栽成整整齐齐的方阵。一位园丁正在补种被游客踩坏的那几株，脸上看不出怨气。',
        },
      },
    ],
  },
  {
    id: 'gulhane',
    name: { en: 'Gülhane Park and the Tea Garden', zh: '居尔哈内公园与茶园' },
    kind: 'nature',
    photo: 'gulhane',
    desc: {
      en: 'Below the walls of Topkapı Palace, an avenue of old plane trees runs downhill between ribbons of tulips. At the far end the park stops at a terrace of plastic tables, where tea arrives in a double pot and the Bosphorus is spread out below.',
      zh: '托普卡帕宫的宫墙下，一条老悬铃木大道顺坡而下，两边是成带的郁金香。走到尽头是一片摆着塑料桌的露台，茶用双层壶端上来，博斯普鲁斯海峡就铺在脚下。',
    },
    descBy: {
      dawn: {
        en: 'Joggers, crows, and gardeners with wheelbarrows. The herons that nest in the plane trees are making a noise like a door being forced.',
        zh: '晨跑的人、乌鸦、推着小车的园丁。在悬铃木上筑巢的苍鹭叫起来，像有人在撬一扇门。',
      },
      sunset: {
        en: 'The tea garden faces east, so sunset here happens on the far shore: the windows of Üsküdar catch fire one after another while your side slips into shade.',
        zh: '茶园朝东，所以这里的日落发生在对岸：于斯屈达尔的窗户一扇接一扇烧起来，而你这一侧慢慢落进阴影里。',
      },
      evening: {
        en: 'The lamps come on under the planes. Couples walk slowly, and the park guard is already looking at his watch.',
        zh: '悬铃木下的灯亮了。情侣们走得很慢，公园管理员已经在看表了。',
      },
    },
    descWeather: {
      rain: {
        en: 'The plane trees keep most of the rain off the avenue. The tea garden waiter has stacked the chairs and stands under the awning, watching a tanker go by.',
        zh: '悬铃木替大道挡去了大半的雨。茶园的服务员已经把椅子叠了起来，站在遮阳篷下，看一艘油轮经过。',
      },
    },
    ambience: 'forest',
    ambienceBy: { night: 'night-quiet' },
    fx: ['petals'],
    map: { x: 58, y: 46 },
    links: [
      { to: 'sirkeci', mode: 'walk', minutes: 8 },
      { to: 'sultanahmet', mode: 'walk', minutes: 7 },
      { to: 'hotel', mode: 'walk', minutes: 11 },
    ],
    hotspots: [
      {
        id: 'teagarden', x: 70, y: 58, photo: 'setustu', culture: 'cay',
        label: { en: 'Sit down for tea', zh: '坐下喝杯茶' },
        text: {
          en: 'The waiter brings two stacked pots: strong tea on top, hot water below, and you mix your own. From this table you can see where the Golden Horn, the Bosphorus and the Marmara meet, and count the ferries crossing between two continents as if it were nothing.',
          zh: '服务员端来叠在一起的两只壶：上面是浓茶，下面是开水，浓淡自己兑。从这张桌子望出去，金角湾、博斯普鲁斯和马尔马拉海在眼前汇合，渡轮在两大洲之间来来回回，好像这事稀松平常。',
        },
        effects: [{ t: 'spend', amount: 120 }, { t: 'time', minutes: 30 }],
      },
      {
        id: 'erguvan', x: 43, y: 42,
        label: { en: 'Judas tree', zh: '紫荆树' },
        text: {
          en: 'A tree with no leaves yet, only flowers, and the flowers grow straight out of the bark in a pink that is nearly purple. This is erguvan. For two or three weeks at the end of April it stains both shores of the Bosphorus, and people here plan boat trips around it.',
          zh: '一棵还没长叶子的树，只有花，花直接从树皮上冒出来，粉得接近紫。这就是 erguvan，南欧紫荆。四月底的两三个星期里，它把海峡两岸都染上颜色，本地人会专门挑这个时候坐船去看。',
        },
      },
      {
        id: 'herons', x: 58, y: 24,
        label: { en: 'Nests in the plane trees', zh: '悬铃木上的鸟巢' },
        text: {
          en: 'Grey herons, dozens of them, in untidy nests high in the trees of what was once the sultan’s private garden. They fish the Bosphorus by day and come back here to quarrel.',
          zh: '几十只苍鹭，在这片从前只属于苏丹的花园里，把乱糟糟的巢筑在高高的树上。它们白天去海峡里捕鱼，晚上回这里吵架。',
        },
      },
    ],
  },
  {
    id: 'bazaar',
    name: { en: 'The Grand Bazaar', zh: '大巴扎' },
    kind: 'market',
    photo: 'bazaar',
    desc: {
      en: 'You step through a stone gate and the city goes indoors: more than sixty vaulted streets under painted ceilings, lit by lamps and by small high windows. It smells of leather, apple tea and brass polish, and within two turns you have no idea where north is.',
      zh: '跨过一道石门，整座城市搬进了室内：六十多条带拱顶的街，天花板上画着花纹，光来自吊灯和高处的小窗。空气里是皮革、苹果茶和擦铜油的气味，拐过两个弯，你就分不清北在哪边了。',
    },
    descBy: {
      morning: {
        en: 'Shutters are still rattling up. Shopkeepers sweep their own thresholds and call greetings across the lane, and a boy runs past with a tray of tea glasses, not spilling one.',
        zh: '卷帘门还在哗啦啦地往上拉。店主们各扫各的门槛，隔着巷子互相问好。一个男孩托着一盘茶杯跑过去，一滴没洒。',
      },
      sunset: {
        en: 'Closing time is near. Carpets are being folded, gold is going back into safes, and the light from the high windows has turned the vaults amber.',
        zh: '快打烊了。地毯在一张张叠起来，金子收回保险柜，高窗里照进来的光把拱顶染成了琥珀色。',
      },
    },
    descWeather: {
      rain: {
        en: 'It is raining outside, so half of Istanbul has had the same idea. Under the vaults it is dry and loud, and the rain is only a hiss at the high windows.',
        zh: '外面在下雨，于是半个伊斯坦布尔都想到一块儿去了。拱顶下面干燥又喧闹，雨只是高窗上的一片沙沙声。',
      },
    },
    ambience: 'market',
    open: {
      from: 8.5, to: 19,
      closedNote: {
        en: 'The great iron-studded gates are shut for the night. A watchman behind them is listening to a football match on the radio.',
        zh: '钉着铁钉的大门已经关了。门后的守夜人正用收音机听一场球赛。',
      },
    },
    map: { x: 28, y: 52 },
    links: [
      { to: 'sultanahmet', mode: 'walk', minutes: 12 },
      { to: 'eminonu', mode: 'walk', minutes: 15 },
      { to: 'zincirli', mode: 'walk', minutes: 4 },
    ],
    hotspots: [
      {
        id: 'vaults', x: 56, y: 24,
        label: { en: 'Painted vaults', zh: '彩绘拱顶' },
        text: {
          en: 'The bazaar began in the 1460s as two stone strongrooms for valuable goods, and the streets between them were roofed over as the trade grew. Fires and earthquakes have rebuilt it several times. The layout still makes sense only to those who work here.',
          zh: '大巴扎始于15世纪60年代，起初只是两座存放贵重货物的石头库房，生意越做越大，库房之间的街道才陆续加了顶。火灾和地震让它重建过好几回。它的布局至今只有在这里干活的人才弄得明白。',
        },
      },
      {
        id: 'lamps', x: 86, y: 28,
        label: { en: 'Mosaic lamp shop', zh: '马赛克灯铺' },
        text: {
          en: 'Hundreds of glass lamps hang at different heights, all lit, so the shop looks like the inside of a kaleidoscope. The owner says, kindly, that looking costs nothing, and that this is his best joke.',
          zh: '几百盏玻璃灯高高低低地挂着，全都亮着，整间铺子像万花筒的内部。店主和气地说，看看不要钱，这是他最拿手的笑话。',
        },
      },
      {
        id: 'nazar', x: 80, y: 52, culture: 'nazar',
        label: { en: 'Blue glass eyes', zh: '蓝色玻璃眼' },
        text: {
          en: 'A wall of blue glass discs, each with a white and black pupil, from the size of a button to the size of a dinner plate. Every taxi, newborn and new shopfront in the country has one somewhere.',
          zh: '一整面墙的蓝玻璃圆片，每片中间一只黑白分明的瞳孔，小的像纽扣，大的像餐盘。这个国家的每辆出租车、每个新生儿、每家新开的店，身上总有一枚。',
        },
      },
      {
        id: 'cayci', x: 66, y: 56, culture: 'cay',
        label: { en: 'The tea runner', zh: '送茶的人' },
        text: {
          en: 'A man swings past with a hanging brass tray, six full glasses on it, and takes a corner at speed. The tray swings out and comes back level. Each shop keeps a tally with the tea house and settles up at the end of the week.',
          zh: '一个男人提着吊式铜托盘大步走过，盘里六杯满满的茶，拐弯也不减速。托盘荡出去，又平平地荡回来。每家店都在茶铺记着账，一周结一次。',
        },
      },
    ],
  },
  {
    id: 'zincirli',
    name: { en: 'Zincirli Han', zh: '链子客栈（Zincirli Han）' },
    kind: 'shop',
    hidden: true,
    photo: 'zincirli',
    desc: {
      en: 'A low archway at the far corner of the bazaar, and the noise drops away behind you. A small cobbled courtyard with rose-pink walls, a tree in the middle, and two storeys of workshops where somebody is tapping at silver.',
      zh: '大巴扎最远的角落有一道矮拱门，穿过去，喧闹一下子落在了身后。一方铺着卵石的小院，玫瑰粉的墙，中间一棵树，上下两层都是作坊，有人正叮叮地敲着银器。',
    },
    descBy: {
      sunset: {
        en: 'The sun has left the courtyard floor and is climbing the pink wall. A jeweller locks his door, tries the handle twice, and nods to you as if you belonged here.',
        zh: '阳光已经离开院子的地面，正顺着粉墙往上爬。一位首饰匠锁上门，又拧了两回把手，朝你点点头，好像你本来就是这里的人。',
      },
    },
    descWeather: {
      rain: {
        en: 'Rain falls into the open courtyard and the cobbles darken. You stand under the arcade with a goldsmith and his apprentice, all three of you watching the tree get wet.',
        zh: '雨落进敞着顶的院子，卵石颜色变深。你和一位金匠、他的学徒一起站在拱廊下，三个人看着那棵树被淋湿。',
      },
    },
    ambience: 'street-quiet',
    open: {
      from: 9, to: 18.5,
      closedNote: {
        en: 'The han closes with the bazaar. Its little courtyard is behind two locked gates now, with only the tree awake.',
        zh: '客栈跟着大巴扎一起关门。这会儿小院锁在两道门后面，只有那棵树还醒着。',
      },
    },
    map: { x: 20, y: 44 },
    links: [{ to: 'bazaar', mode: 'walk', minutes: 4 }],
    hotspots: [
      {
        id: 'courtyard', x: 40, y: 60, culture: 'han',
        label: { en: 'The courtyard', zh: '院子' },
        text: {
          en: 'A han was an inn for merchants: animals and goods below, sleeping rooms above, one gate that was locked at night. Nobody sleeps here now, but the plan is unchanged, and so is the feeling of having come in off the road.',
          zh: '“汗”（han）是给商人住的客栈：楼下拴牲口、堆货，楼上睡人，一道大门夜里上锁。如今没人在这里过夜了，格局却没变，那种“从路上进了屋”的感觉也没变。',
        },
      },
      {
        id: 'workshop', x: 64, y: 44,
        label: { en: 'Upstairs window', zh: '楼上的窗' },
        text: {
          en: 'Through the glass you can see a man bent under a lamp with a jeweller’s loupe in his eye, setting a stone smaller than a lentil. Much of the gold sold in the bright shop windows of the bazaar is made in rooms like this one.',
          zh: '隔着玻璃，你看见一个男人伏在灯下，眼眶里夹着放大镜，正在镶一颗比扁豆还小的石头。大巴扎那些亮堂堂的橱窗里卖的金饰，很多都出自这样的小屋。',
        },
      },
      {
        id: 'hancat', x: 20, y: 62, culture: 'cats',
        label: { en: 'Cat on a carpet pile', zh: '地毯堆上的猫' },
        text: {
          en: 'A tabby is asleep on a stack of folded kilims outside the carpet dealer’s door, about four thousand dollars’ worth, by the look of them. Nobody moves her. A saucer of water has been set down at exactly her height.',
          zh: '地毯商门口叠着一摞基里姆毯，看样子值四千美元上下，一只虎斑猫睡在最上面。没有人赶它。一碟清水，正好摆在它一低头就够得着的地方。',
        },
      },
    ],
  },
  {
    id: 'eminonu',
    name: { en: 'Eminönü Piers and Galata Bridge', zh: '艾米诺努码头与加拉塔大桥' },
    kind: 'transit',
    photo: 'eminonu',
    photoBy: { sunset: 'eminonu-sunset', evening: 'eminonu-night', night: 'eminonu-night' },
    desc: {
      en: 'Everything in the city seems to pass through this one waterfront: ferries shouldering in and out of the piers, trams, pigeons, the New Mosque above it all. On the bridge a row of fishing rods leans over the Golden Horn like a fence.',
      zh: '整座城市好像都要从这片水岸经过：渡轮挤进挤出，电车，鸽子，新清真寺高高在上。桥上一排钓竿探向金角湾，像一道篱笆。',
    },
    descBy: {
      dawn: {
        en: 'The first ferries are warming their engines and the water is the colour of pewter. The fishermen on the bridge have been here for an hour already, with thermoses.',
        zh: '头班渡轮正在热发动机，水面是锡器的颜色。桥上钓鱼的人已经来了一个钟头，人人带着保温壶。',
      },
      sunset: {
        en: 'The sun goes down behind the mosques on the old city’s ridge, one dome after another in outline. Smoke from the grilled-fish stalls drifts across the square and the ferries sound their horns into it.',
        zh: '太阳落到老城山脊上那一排清真寺的后面，圆顶一个接一个只剩剪影。烤鱼摊的烟飘过广场，渡轮朝着烟里拉响汽笛。',
      },
      night: {
        en: 'The restaurants under the bridge are strung with lights and the water repeats them. A few fishermen are still there, as if someone might otherwise take their places.',
        zh: '桥下那层餐馆挂满了灯，水面把灯又照了一遍。还有几个钓鱼的人没走，好像一走位置就会被人占去。',
      },
    },
    descWeather: {
      rain: {
        en: 'The piers are a crowd of umbrellas. The ferries come and go regardless, with their windows steamed up and tea glasses clinking inside.',
        zh: '码头上挤满了伞。渡轮照常来去，窗玻璃蒙着水汽，里面茶杯叮叮当当。',
      },
      fog: {
        en: 'Fog on the water. The ferries feel their way with horns, and Galata Tower across the Horn has disappeared from the waist up.',
        zh: '水上起了雾。渡轮靠汽笛摸索着走，金角湾对面的加拉塔塔，腰部以上都不见了。',
      },
    },
    ambience: 'ferry',
    ambienceBy: { night: 'night-city' },
    map: { x: 40, y: 32 },
    links: [
      { to: 'sirkeci', mode: 'walk', minutes: 5 },
      { to: 'sultanahmet', mode: 'tram', minutes: 9, fare: 27, ride: 'tram-t1' },
      { to: 'bazaar', mode: 'walk', minutes: 15 },
      { to: 'kadikoy', mode: 'ferry', minutes: 22, fare: 38, ride: 'bosphorus-ferry' },
      { to: 'galata', mode: 'walk', minutes: 20 },
      { to: 'galata', mode: 'metro', minutes: 12, fare: 27 },
    ],
    hotspots: [
      {
        id: 'rods', x: 30, y: 50,
        label: { en: 'Fishing rods on the bridge', zh: '桥上的钓竿' },
        text: {
          en: 'Each man has a plastic tub at his feet with a few finger-length fish turning in it. They are istavrit, horse mackerel, and they will be fried tonight. Nobody is talking; this is clearly the point.',
          zh: '每个人脚边一只塑料桶，几条手指长的小鱼在里面打转。这是 istavrit，竹荚鱼，今晚就下锅炸。谁也不说话，看来图的就是这个。',
        },
      },
      {
        id: 'simitci', x: 86, y: 54,
        label: { en: 'Red simit cart', zh: '红色芝麻圈小车' },
        text: {
          en: 'A glass-sided red cart stacked with simit: rings of bread dipped in grape molasses and rolled in sesame before baking. You buy one, still warm. It is chewy, slightly sweet, and gone before you reach the pier.',
          zh: '一辆红色的玻璃小车，里面码满了 simit：面圈先蘸葡萄糖浆，再滚满芝麻，然后进炉烤。你买了一个，还是温的。有嚼劲，带一点甜，没走到码头就吃完了。',
        },
        effects: [{ t: 'spend', amount: 20 }],
      },
      {
        id: 'yenicami', x: 68, y: 30,
        label: { en: 'The New Mosque', zh: '新清真寺' },
        text: {
          en: 'It is called the New Mosque and was finished in 1665. In this city, that is a reasonable use of the word. The Spice Bazaar next door was built to pay for its upkeep, and still smells of cumin and dried mint.',
          zh: '它叫“新清真寺”，1665年落成。在这座城市，这个“新”字用得并不过分。隔壁的香料市场当初是为了供养它才建的，到今天还是一股孜然和干薄荷的气味。',
        },
      },
      {
        id: 'boats', x: 14, y: 44,
        label: { en: 'Ferry boards', zh: '渡轮牌子' },
        text: {
          en: 'Kadıköy, Üsküdar, Karaköy, the Bosphorus line. Each pier has its own turnstiles and a man shouting the destination in case the sign was not enough. The crossing to Asia costs about the same as a simit and a tea.',
          zh: '卡德柯伊、于斯屈达尔、卡拉柯伊、海峡线。每个码头有各自的闸机，还有一个人在喊目的地，怕你没看见牌子。去亚洲那一岸的船票，差不多就是一个芝麻圈加一杯茶的钱。',
        },
      },
    ],
  },
  {
    id: 'kadikoy',
    name: { en: 'Kadıköy Market', zh: '卡德柯伊市场' },
    kind: 'market',
    photo: 'kadikoy',
    photoBy: { evening: 'kadikoy-night', night: 'kadikoy-night' },
    desc: {
      en: 'You are in Asia, and Asia turns out to be a few sloping streets of fishmongers, pickle shops, coffee roasters and bookstalls, without a tour group in sight. The fish are laid out on red trays with their gills turned back to show how fresh they are.',
      zh: '你到亚洲了。原来亚洲是几条斜斜的街，卖鱼的、卖泡菜的、烘咖啡的、摆书摊的，一个旅行团也看不见。鱼摆在红托盘上，鱼鳃翻开着，好让人看清有多新鲜。',
    },
    descBy: {
      morning: {
        en: 'Crushed ice is being shovelled onto the fish counters and the coffee roaster has just opened his door, so the whole street smells of both at once.',
        zh: '碎冰一铲一铲倒上鱼摊，烘咖啡的铺子刚开门，整条街同时飘着这两种气味。',
      },
      evening: {
        en: 'The market has turned into the evening: meyhane tables fill the lanes, glasses of cloudy rakı appear, and someone a street away is playing a bağlama.',
        zh: '市场换上了夜晚的样子：小酒馆的桌子摆满巷子，一杯杯乳白色的拉克酒端了上来，隔一条街有人在弹巴格拉玛琴。',
      },
      night: {
        en: 'The fishmongers are hosing down their trays, but the bars up the hill are only getting started. Students sit on the kerbs with paper cones of fried mussels.',
        zh: '鱼贩们在冲洗托盘，坡上的酒吧却才刚开始热闹。学生们坐在马路牙子上，手里捧着纸筒装的炸贻贝。',
      },
    },
    descWeather: {
      rain: {
        en: 'Awnings have been cranked out over the stalls and rain pours off their edges into the gutter. The fishmongers go on shouting prices at the same volume.',
        zh: '各家摊子都摇出了遮阳篷，雨水顺着篷边泻进水沟。鱼贩们报价的嗓门一点没小。',
      },
    },
    ambience: 'market',
    ambienceBy: { evening: 'night-city', night: 'night-city' },
    map: { x: 84, y: 72 },
    links: [
      { to: 'eminonu', mode: 'ferry', minutes: 22, fare: 38, ride: 'bosphorus-ferry' },
      { to: 'galata', mode: 'ferry', minutes: 28, fare: 38, ride: 'bosphorus-ferry' },
      { to: 'sirkeci', mode: 'metro', minutes: 25, fare: 35 },
      { to: 'lokanta', mode: 'walk', minutes: 4 },
    ],
    hotspots: [
      {
        id: 'fish', x: 52, y: 56,
        label: { en: 'Fish counter', zh: '鱼摊' },
        text: {
          en: 'Sea bass, red mullet, a tray of anchovies like spilled silver, and turbot with their knobbly backs, which the sign says are in season now. The fishmonger keeps everything wet with flicks from a brush.',
          zh: '鲈鱼、红鲻鱼、一盘像打翻了的银子似的鳀鱼，还有背上长着疙瘩的大菱鲆，牌子上写着眼下正当季。鱼贩拿一把刷子不停地往鱼身上甩水。',
        },
      },
      {
        id: 'tursu', x: 70, y: 34,
        label: { en: 'Pickle shop', zh: '泡菜铺' },
        text: {
          en: 'Jars to the ceiling: cucumbers, cabbage, green plums, beetroot, whole garlic, things you cannot name. At the counter people drink a glass of the pickle brine itself, pink and sour and salty. You try it. Your face does something, and the man behind the counter enjoys that very much.',
          zh: '罐子一直摞到天花板：黄瓜、卷心菜、青梅、甜菜根、整头的蒜，还有些你叫不出名字的东西。柜台前有人直接喝泡菜汁，粉红色，又酸又咸。你也来了一杯。你的表情变了一下，柜台后面的人看得很开心。',
        },
        effects: [{ t: 'spend', amount: 40 }],
      },
      {
        id: 'tombili', x: 30, y: 44, culture: 'cats',
        label: { en: 'Shop-window cats', zh: '橱窗里的猫' },
        text: {
          en: 'A bookshop has given up its window display to three cats, who sleep on the new releases. A few streets from here stands a bronze statue of Tombili, a stout neighbourhood cat who used to lean on the kerb like a man at a bar. When she died, the district put up the statue.',
          zh: '一家书店把橱窗让给了三只猫，它们就睡在新书上。离这里几条街，有一座胖猫“汤比利”的铜像。它是这一带的街猫，生前总爱一只胳膊搭在马路牙子上，像靠着吧台的人。它死后，区里给它立了像。',
        },
      },
    ],
  },
  {
    id: 'lokanta',
    name: { en: 'Mengenli Lokantası', zh: '门根人家常菜馆' },
    kind: 'food',
    photo: 'lokanta',
    desc: {
      en: 'A tradesmen’s restaurant off the fish market, with white tiles and paper tablecloths and no menu. The food sits in steel trays behind glass at the front: stews, beans, stuffed vegetables, rice with a sheen of butter. You point at what you want.',
      zh: '鱼市旁边的一家“手艺人饭馆”，白瓷砖，纸桌布，没有菜单。吃的都在门口的玻璃柜里，一格一格的不锈钢盘：炖菜、豆子、酿蔬菜、泛着黄油光的米饭。想吃什么，用手指就行。',
    },
    descBy: {
      afternoon: {
        en: 'The lunch rush has gone through like weather. Half the trays are empty, and the cook is standing in the doorway with a tea, surveying the street.',
        zh: '午饭的高峰像一阵天气似的刮过去了。盘子空了一半，厨子端着茶站在门口，打量着街面。',
      },
      evening: {
        en: 'What is left is what is left. A handwritten card on two of the trays says “bitti”: finished. The regulars at the back are on their third tea.',
        zh: '剩什么就卖什么。有两格盘子上搁着手写的卡片：“bitti”，卖完了。后面那桌熟客已经喝到第三杯茶。',
      },
    },
    ambience: 'restaurant',
    fx: ['steam'],
    open: {
      from: 11, to: 21,
      closedNote: {
        en: 'The shutter is down. A note taped to it says they open at eleven, “or when the beans are ready”.',
        zh: '卷帘门拉下来了。上面贴着一张纸条：十一点开门，“或者豆子炖好的时候”。',
      },
    },
    map: { x: 90, y: 84 },
    links: [{ to: 'kadikoy', mode: 'walk', minutes: 4 }],
    hotspots: [
      {
        id: 'steamtable', x: 44, y: 62, culture: 'lokanta',
        label: { en: 'The steam table', zh: '保温菜柜' },
        text: {
          en: 'Twelve trays over hot water, each one a different shade of red, brown or green. Everything was cooked this morning and will not be cooked again today. A spoon stands ready in each tray.',
          zh: '十二格盘子坐在热水上，红的、褐的、绿的，深浅各不相同。所有的菜都是今天早上做的，今天不会再做第二锅。每格里都插着一把勺。',
        },
      },
      {
        id: 'wallphotos', x: 70, y: 44,
        label: { en: 'Photographs on the wall', zh: '墙上的照片' },
        text: {
          en: 'A black-and-white picture of a village among forested hills, a faded Fenerbahçe team poster, and a certificate from a cooks’ festival in Mengen. Below them, a sign: “Ask for bread as often as you like. Do not ask for ketchup.”',
          zh: '一张黑白照片，林木茂密的山间一座村子；一张褪色的费内巴切队海报；一张门根厨师节的证书。下面一块牌子：“面包随便添。番茄酱请免开尊口。”',
        },
      },
      {
        id: 'tables', x: 20, y: 56,
        label: { en: 'Shared tables', zh: '拼桌' },
        text: {
          en: 'A locksmith, two bank clerks and a woman with paint on her hands are eating at one table without knowing each other. Bread comes in a basket, water in a sealed cup, and nobody stays longer than their plate does.',
          zh: '一个锁匠、两个银行职员、一个手上沾着颜料的女人，互不相识，在同一张桌上吃饭。面包装在篮子里，水是封口的小杯，盘子一空，人就起身。',
        },
      },
    ],
  },
  {
    id: 'galata',
    name: { en: 'Galata and İstiklal', zh: '加拉塔与独立大街' },
    kind: 'street',
    photo: 'galata',
    photoBy: { evening: 'galata-night', night: 'galata-night' },
    desc: {
      en: 'Steep cobbled lanes climb from the waterfront between music shops and stairwells smelling of coffee, and all of them end at the same stone tower. Beyond it the long pedestrian avenue of İstiklal begins, and a small red tram rings its way through the crowd.',
      zh: '陡峭的卵石巷从水边一路爬上来，两旁是乐器行和飘着咖啡味的楼梯间，每条巷子的尽头都是同一座石塔。过了塔，长长的独立大街步行道从这里开始，一辆红色小电车叮叮当当地从人群里挤过去。',
    },
    descBy: {
      morning: {
        en: 'The lanes are in shade and the shopkeepers are putting out their ouds and darbukas. Up in the tower’s gallery the first visitors of the day are already tiny figures going round.',
        zh: '巷子还在阴影里，店主们正把乌德琴和手鼓一件件摆出来。塔顶的回廊上，今天的第一批游客已经成了绕圈的小人影。',
      },
      sunset: {
        en: 'The tower catches the last sun long after the lanes have lost it. People sit on the steps of the little square beneath it with takeaway tea, looking up.',
        zh: '巷子里早就没了阳光，塔身还亮着最后一段。人们端着外带的茶，坐在塔下小广场的台阶上，仰着头看。',
      },
      night: {
        en: 'The tower is lit gold and the lanes are loud with bars and buskers. From an upstairs window someone is practising the clarinet, the same four bars, improving slowly.',
        zh: '塔被打成金色，巷子里满是酒吧和街头艺人的声音。楼上某扇窗里有人在练单簧管，同样的四个小节，一遍比一遍好一点。',
      },
    },
    descWeather: {
      rain: {
        en: 'The cobbles are slick and the water runs downhill in the middle of the lane, towards the Golden Horn, taking the easy way. Everyone walks close to the walls.',
        zh: '卵石路又湿又滑，雨水顺着巷子中间往下流，朝金角湾去，走的是最省力的路。行人都贴着墙根走。',
      },
    },
    ambience: 'street-busy',
    ambienceBy: { dawn: 'street-quiet', night: 'night-city' },
    map: { x: 42, y: 12 },
    links: [
      { to: 'eminonu', mode: 'walk', minutes: 20 },
      { to: 'eminonu', mode: 'metro', minutes: 12, fare: 27 },
      { to: 'kadikoy', mode: 'ferry', minutes: 28, fare: 38, ride: 'bosphorus-ferry' },
      { to: 'hotel', mode: 'taxi', minutes: 20, fare: 280 },
    ],
    hotspots: [
      {
        id: 'tower', x: 46, y: 34,
        label: { en: 'Galata Tower', zh: '加拉塔塔' },
        text: {
          en: 'The Genoese built it in 1348 at the top of their walled trading colony, facing Constantinople across the water. It has been a watchtower, a prison and a fire lookout. A story from the 1600s says a man named Hezarfen jumped from it on home-made wings and glided to Asia. Nobody can prove it, and nobody here wants to disprove it.',
          zh: '1348年，热那亚人在自己带城墙的商埠最高处修了它，隔水正对着君士坦丁堡。它做过瞭望塔、监狱、火警哨。17世纪有个传说：一个叫赫扎芬的人，绑着自制的翅膀从塔上跳下，一路滑翔到了亚洲。没人能证明，这里也没人想去证伪。',
        },
      },
      {
        id: 'tram', x: 82, y: 50, photo: 'istiklal-tram',
        label: { en: 'The red tram', zh: '红色电车' },
        text: {
          en: 'The nostalgic tram runs the length of İstiklal, from Tünel to Taksim, at roughly the speed of a brisk walk. Children hang off the back platform for a free ride, as their grandfathers did, and the driver rings the bell at them without conviction.',
          zh: '这辆怀旧电车在独立大街上从头跑到尾，从隧道站到塔克西姆，速度跟快走差不多。孩子们扒在车尾蹭车，跟他们的爷爷当年一样；司机朝他们摇铃，摇得并不认真。',
        },
      },
      {
        id: 'tunel', x: 30, y: 62,
        label: { en: 'Tünel entrance', zh: '隧道缆车站' },
        text: {
          en: 'A short underground funicular from the waterfront to the top of the hill: one and a half minutes, two stations, opened in 1875. Only London’s Underground is older. It was built because bankers in top hats were tired of the climb.',
          zh: '一条很短的地下缆车，从水边通到坡顶：一分半钟，两站，1875年通车。比它更老的地铁只有伦敦的。当年修它，是因为戴高礼帽的银行家们爬坡爬烦了。',
        },
      },
      {
        id: 'musiccat', x: 46, y: 60, culture: 'cats',
        label: { en: 'Cat in a music shop', zh: '乐器行的猫' },
        text: {
          en: 'A black-and-white cat is asleep inside the open case of a bağlama, curled to fit the curve exactly. The price tag on the instrument has been moved politely to one side.',
          zh: '一只黑白花猫睡在敞开的巴格拉玛琴盒里，蜷得正好贴合琴盒的弧度。琴上的价签被人客气地挪到了一边。',
        },
      },
    ],
  },
];

/* ───────────────────────── people ───────────────────────── */

const nermin: NpcDef = {
  id: 'nermin',
  name: { en: 'Nermin Hanım', zh: '内尔敏女士' },
  role: { en: 'Owner of the Hotel Erguvan, retired literature teacher', zh: '紫荆旅馆主人，退休语文教师' },
  bio: {
    en: 'Taught literature at a state high school for thirty-one years, then turned her grandfather’s wooden house into a nine-room hotel. Corrects everyone’s grammar, including the cat’s.',
    zh: '在公立高中教了三十一年文学，退休后把祖父留下的木楼改成了九个房间的旅馆。谁的语法她都要纠正，连猫也不放过。',
  },
  voice: 'Precise, teacherly, dry; quotes poets, asks questions back, warm underneath a strict surface.',
  where: [{ loc: 'hotel', slots: ['dawn', 'morning', 'sunset', 'evening', 'night'], x: 56, y: 62 }],
  greet: {
    first: {
      en: 'Hoş geldiniz, welcome. You found the lane, so you are already better than most taxi drivers. Sit, please. Nobody is allowed to check in on an empty stomach, or without tea.',
      zh: 'Hoş geldiniz，欢迎。您能找到这条巷子，已经比大多数出租车司机强了。请坐。在我这儿，空着肚子不许办入住，没喝茶也不许。',
    },
    again: [
      { en: 'There you are. I can tell from your shoes that you have been walking on cobbles all day. Tea first, then tell me where.', zh: '回来啦。看您的鞋就知道，今天在卵石路上走了一整天。先喝茶，再告诉我去了哪儿。' },
      { en: 'Welcome back. Paşa kept your chair for you. That is to say, he slept on it and will not be moved.', zh: '您回来了。帕夏替您占着椅子呢。意思是它睡在上面，谁也挪不动。' },
      { en: 'Ah, my guest who asks questions. I had a few students like you. Not many. Sit down.', zh: '啊，我那位爱提问的客人。我以前也有几个您这样的学生，不多。请坐。' },
    ],
    bySlot: {
      dawn: { en: 'The ezan woke you, yes? It wakes everyone on the first morning. By the third you sleep through it and feel a little guilty.', zh: '被宣礼声叫醒了吧？头一个早晨谁都会醒。到第三天您就能睡过去了，心里还会有点过意不去。' },
      night: { en: 'Still awake? Good. The terrace is at its best when everyone else has gone to bed. I will bring one more tea and then I am a pumpkin.', zh: '还没睡？很好。别人都睡了，露台才最好。我再给您端一杯茶，然后我就要变回南瓜了。' },
    },
    rain: { en: 'Leave the umbrella by the door, it will only drip on my grandfather’s floor. Istanbul rain never lasts. It only pretends to.', zh: '伞放门口吧，不然水会滴在我祖父的地板上。伊斯坦布尔的雨下不久，它只是装得像要下很久。' },
  },
  topics: [
    {
      id: 'house',
      ask: { en: 'Is this house very old?', zh: '这栋房子很老了吗？' },
      keywords: ['house', 'old', 'hotel', 'wood', 'history', 'grandfather', '房子', '旅馆', '木', '历史', '祖父'],
      reply: [
        { en: 'My grandfather built it in 1911. He was a clerk at the customs house, and he wanted to see the sea he taxed. So: four floors, each one a little wider than the one below, like a man leaning out to look.', zh: '我祖父1911年盖的。他在海关当文书，想看看自己天天收税的那片海。所以盖了四层，一层比一层往外探一点，像个探着身子张望的人。' },
        { en: 'I was born on the second floor. I do my accounts in the room where I learned to read. Some people would find this sad. I find it efficient.', zh: '我就出生在二楼。现在我算账的那间屋，是我当年学认字的地方。有人会觉得这挺伤感，我觉得这叫省事。' },
      ],
      quote: { en: 'I do my accounts in the room where I learned to read.', zh: '我算账的那间屋，是我当年学认字的地方。' },
      follow: [
        {
          id: 'house-wood',
          ask: { en: 'Were all the houses here wooden?', zh: '这里的房子以前都是木头的吗？' },
          keywords: ['wooden', 'fire', 'burn', '木头', '火灾', '烧'],
          reply: [
            { en: 'Nearly all. Old Istanbul was a city of timber, and so it was also a city of fires. Whole districts went in a night. The watchmen on the towers would shout which quarter was burning, and everyone ran, some to help and some to watch.', zh: '差不多都是。老伊斯坦布尔是一座木头城，所以也是一座火灾城。一夜之间整片街区就没了。塔上的守望人会喊是哪一区着了火，大家都往那边跑，有人去救，有人去看。' },
            { en: 'This one survived by luck and by my grandmother, who did not permit smoking above the ground floor. I continue the policy.', zh: '这一栋能留下来，一靠运气，二靠我祖母：她规定一楼以上不许抽烟。这条规矩我接着执行。' },
          ],
        },
        {
          id: 'house-name',
          ask: { en: 'Why “Erguvan”?', zh: '为什么叫“紫荆”？' },
          keywords: ['erguvan', 'name', 'judas', 'tree', '名字', '紫荆', '树'],
          reply: [
            { en: 'The Judas tree. There was one in the garden next door when I was a girl, and for two weeks every spring my whole room was pink from the reflection. The garden is a car park now. I kept the name so that somebody remembers the tree.', zh: '就是南欧紫荆。我小时候隔壁花园里有一棵，每年春天有两个星期，我整间屋子都被映成粉色。那花园现在是停车场了。我留着这个名字，总得有人记得那棵树。' },
          ],
        },
      ],
    },
    {
      id: 'breakfast',
      ask: { en: 'Tell me about breakfast.', zh: '跟我说说早餐吧。' },
      keywords: ['breakfast', 'kahvalti', 'eat', 'food', 'morning', '早餐', '早饭', '吃', '食物'],
      reply: [
        { en: 'Kahvaltı. The word means “before coffee”, which tells you the order of things. It is not one dish. It is twenty small plates and a conversation, and it should take an hour at least.', zh: 'Kahvaltı。这个词的意思是“咖啡之前”，先后顺序一听就明白了。它不是一道菜，是二十个小碟子加一场聊天，至少得吃一个钟头。' },
        { en: 'The cheese is from Ezine, the olives from my cousin in Gemlik, the honey from a man in Kars who writes to me every autumn. The tomatoes I bought this morning. I do not trust a tomato I have not met.', zh: '奶酪是埃济内的，橄榄是我盖姆利克的表亲种的，蜂蜜来自卡尔斯的一位先生，他每年秋天给我写信。番茄是今天早上现买的。没见过面的番茄，我信不过。' },
      ],
      quote: { en: 'I do not trust a tomato I have not met.', zh: '没见过面的番茄，我信不过。' },
      follow: [
        {
          id: 'breakfast-tea',
          ask: { en: 'How many glasses of tea is normal?', zh: '一般要喝几杯茶？' },
          keywords: ['tea', 'cay', 'glasses', 'many', '茶', '几杯'],
          reply: [
            { en: 'At breakfast, nobody counts below three. I will keep filling your glass until you lay the spoon across the top. That is the signal. Without the spoon I assume you are only resting.', zh: '早餐桌上，三杯以下不算数。我会一直给您续，直到您把小勺横放在杯口上。那是暗号。不放勺子，我就当您只是歇口气。' },
          ],
          effects: [{ t: 'culture', id: 'cay' }],
        },
      ],
    },
    {
      id: 'poem',
      ask: { en: 'You taught literature?', zh: '您以前教文学？' },
      keywords: ['literature', 'teacher', 'poem', 'poetry', 'book', 'school', '文学', '老师', '诗', '书', '学校'],
      reply: [
        { en: 'Thirty-one years, to sixteen-year-olds, which is a form of military service. I made every one of them memorise Orhan Veli. “İstanbul’u dinliyorum, gözlerim kapalı.” I am listening to Istanbul, my eyes closed.', zh: '三十一年，教十六岁的孩子，这差不多算服兵役。我让每个学生都背奥尔罕·韦利。“İstanbul’u dinliyorum, gözlerim kapalı.”我闭着眼睛，倾听伊斯坦布尔。' },
        { en: 'Try it on the terrace. First the gulls, then a ferry horn, then a man selling something from a cart, then far away a hammer. The poem is eighty years old and the sounds are in the same order.', zh: '您上露台试试。先是海鸥，然后是渡轮的汽笛，然后是推车叫卖的人，再远处有一把锤子在敲。这首诗八十岁了，这些声音连先后顺序都没变。' },
      ],
      quote: { en: 'I am listening to Istanbul, my eyes closed.', zh: '我闭着眼睛，倾听伊斯坦布尔。' },
      follow: [
        {
          id: 'poem-students',
          ask: { en: 'Do your students still visit?', zh: '学生们还来看您吗？' },
          keywords: ['students', 'visit', 'class', '学生', '看望', '班'],
          reply: [
            { en: 'One is a surgeon, one drives the T1 tram and rings the bell when he passes my corner. One sends me her novels and I send them back with corrections. She thanks me in the next one. This is the whole of a teacher’s pension, apart from the money, which is not much.', zh: '有一个当了外科医生；有一个开T1电车，经过我这个路口总要摇一下铃；还有一个把她写的小说寄给我，我改完寄回去，她就在下一本的后记里谢我。当老师的养老金就是这些了。钱当然也有，只是不多。' },
          ],
        },
      ],
    },
    {
      id: 'neighbourhood',
      ask: { en: 'What is it like to live in Sultanahmet?', zh: '住在苏丹艾哈迈德是什么感觉？' },
      keywords: ['neighbourhood', 'neighborhood', 'sultanahmet', 'live', 'tourists', 'change', '街区', '邻居', '住', '游客', '变化'],
      reply: [
        { en: 'Lonely, in a crowd. When I was a child this lane had a grocer, a quilt-maker, a man who repaired stoves, and nine families who knew what each other were cooking. Now it has eleven hotels and a shop that sells magnets.', zh: '热闹里的冷清。我小时候，这条巷子里有杂货铺、弹棉被的、修炉子的，还有九户人家，谁家今天做什么菜彼此都知道。现在是十一家旅馆，外加一家卖冰箱贴的。' },
        { en: 'I am not complaining about you. You are my living. But a neighbourhood needs someone to borrow an onion from, and I have to walk ten minutes for that now.', zh: '我不是在抱怨您，我靠你们吃饭。可一个街区总得有个能借洋葱的人。现在我借一个洋葱得走十分钟。' },
      ],
      quote: { en: 'A neighbourhood needs someone to borrow an onion from.', zh: '一个街区总得有个能借洋葱的人。' },
      follow: [
        {
          id: 'neighbourhood-stay',
          ask: { en: 'Did you ever think of leaving?', zh: '您想过搬走吗？' },
          keywords: ['leave', 'move', 'stay', 'sell', '搬', '离开', '留下', '卖'],
          reply: [
            { en: 'Every winter, when the heating bill comes. Men in good suits offer to buy the house about twice a year. I give them tea and say no. Then in April the swifts come back to the eaves, and I remember that I am the one who knows which eaves.', zh: '每年冬天暖气账单一来就想。一年总有两回，穿好西装的先生上门要买这栋楼。我请他们喝茶，然后说不卖。等到四月，雨燕飞回屋檐下，我就想起来：知道是哪几处屋檐的人，只有我。' },
          ],
        },
      ],
    },
    {
      id: 'advice',
      ask: { en: 'Where should I go first?', zh: '我该先去哪儿？' },
      keywords: ['where', 'go', 'first', 'recommend', 'advice', 'see', 'visit', '去哪', '推荐', '建议', '先', '看'],
      reply: [
        { en: 'Not where you think. The mosques have stood for centuries, they will wait until tomorrow. Go down to Eminönü and take the ferry to Kadıköy. Sit outside, on the left. Buy a tea on board.', zh: '不是您以为的地方。清真寺都立了几百年了，等到明天也无妨。先下坡去艾米诺努，坐渡轮去卡德柯伊。坐外面，坐左舷，在船上买一杯茶。' },
        { en: 'For the price of a simit you see the whole silhouette of the old city from the water, which is how it was designed to be seen. Then eat lunch on the other side, where the cooking is for locals.', zh: '花一个芝麻圈的钱，您就能从水上看到老城完整的天际线。这座城本来就是修给水上的人看的。然后在对岸吃午饭，那边的菜是做给本地人吃的。' },
      ],
      follow: [
        {
          id: 'advice-skip',
          ask: { en: 'And what should I skip?', zh: '那有什么可以不去的？' },
          keywords: ['skip', 'avoid', 'trap', '不去', '避开', '坑'],
          reply: [
            { en: 'Any restaurant where a man stands outside holding the menu. A good kitchen has no time to send someone into the street. And do not buy a carpet on your first day. Buy it on your last, if you still dream about it.', zh: '凡是门口站着个人举着菜单招呼的馆子，都别进。好厨房腾不出人手上街拉客。还有，第一天别买地毯。要是到最后一天您还梦见它，那再买。' },
          ],
        },
      ],
    },
    {
      id: 'ezan',
      ask: { en: 'The call to prayer is so close here.', zh: '这里的宣礼声好近。' },
      keywords: ['call', 'prayer', 'ezan', 'mosque', 'muezzin', 'minaret', '宣礼', '清真寺', '祷告', '礼拜'],
      reply: [
        { en: 'We are between two great mosques, so we get it in stereo. Listen at sunset: the muezzin of the Blue Mosque sings a line and stops, and the one at Ayasofya answers. They take turns so as not to drown each other.', zh: '我们夹在两座大清真寺中间，听到的是立体声。您日落时留意：蓝色清真寺的宣礼员唱一句，停下，圣索菲亚那边接一句。两边轮着来，免得谁盖过谁。' },
        { en: 'I am not a very religious woman. But five times a day the city is told to stop for a moment, and I think a city needs that, whoever is asking.', zh: '我不算多虔诚的人。可是一天五次，有个声音叫这座城市停一停。我想一座城市需要这个，不管开口的是谁。' },
      ],
      effects: [{ t: 'culture', id: 'ezan' }],
      quote: { en: 'Five times a day the city is told to stop for a moment.', zh: '一天五次，有个声音叫这座城市停一停。' },
    },
    {
      id: 'pasa',
      ask: { en: 'Is the ginger cat yours?', zh: '那只橘猫是您的吗？' },
      keywords: ['cat', 'pasa', 'ginger', 'pet', 'animal', '猫', '帕夏', '橘猫', '宠物'],
      reply: [
        { en: 'Nobody owns a cat in Istanbul. Paşa arrived six years ago during a storm, inspected the rooms and chose the terrace. I am permitted to feed him. The guests are permitted to admire him.', zh: '在伊斯坦布尔，没有谁“拥有”一只猫。帕夏是六年前一个暴雨天来的，把房间挨个视察了一遍，最后选中了露台。我获准喂它，客人们获准欣赏它。' },
        { en: 'He has more reviews on the internet than my breakfast. I have decided not to mind.', zh: '它在网上得到的评价比我的早餐还多。我决定不跟它计较。' },
      ],
      effects: [{ t: 'culture', id: 'cats' }],
      follow: [
        {
          id: 'pasa-city',
          ask: { en: 'Why are there so many cats in this city?', zh: '这座城市为什么有这么多猫？' },
          keywords: ['many', 'cats', 'why', 'street', '很多', '为什么', '街猫'],
          reply: [
            { en: 'A port city of wooden houses and grain stores: we needed them against the rats, and then we fell in love, which is how most arrangements here begin. Look at any doorstep. There is a bowl of water and somebody’s leftover fish. The cats belong to the street, and so the whole street looks after them.', zh: '一座满是木屋和粮仓的港口城市，起初是要靠它们对付老鼠，后来就爱上了。这里的事情多半都是这么开头的。您随便看哪家门口，都有一碗水，一点吃剩的鱼。猫是街上的猫，所以整条街都在照看它们。' },
          ],
        },
      ],
    },
    {
      id: 'husband',
      ask: { en: 'Who is in the photograph on the shelf?', zh: '书架上那张照片里是谁？' },
      keywords: ['photo', 'photograph', 'husband', 'family', 'young', '照片', '丈夫', '家人', '年轻'],
      if: { minMet: 1 },
      reply: [
        { en: 'The class of 1987, and me, trying to look severe. The photographer was the geography teacher. He kept saying “smile, Nermin Hanım” and I kept refusing, and then I married him, so he won in the end.', zh: '八七届的学生，还有我，正努力板着脸。拍照的是地理老师。他不停地说“笑一笑，内尔敏女士”，我偏不笑。后来我嫁给了他，所以最后还是他赢了。' },
        { en: 'Selim died nine years ago. He drew the little map I give to guests. If the distances on it seem optimistic, that was his character.', zh: '塞利姆九年前走了。我发给客人的那张小地图是他画的。要是您觉得图上的距离标得太乐观，那是他这个人的性格。' },
      ],
      quote: { en: 'If the distances on the map seem optimistic, that was his character.', zh: '要是图上的距离标得太乐观，那是他这个人的性格。' },
    },
  ],
  fallback: [
    { en: 'That is outside my syllabus, I am afraid. Ask me about poems, breakfast or this neighbourhood and I will give you a full lesson.', zh: '这恐怕超出我的教学大纲了。问我诗、早餐或者这片街区，我可以给您上完整的一课。' },
    { en: 'Hm. A teacher should say “I do not know” at least once a day. There, I have said it.', zh: '嗯。当老师的，每天至少该说一次“我不知道”。好了，今天的份我说完了。' },
    { en: 'Ask me again over tea. I think better with a glass in my hand.', zh: '等喝茶的时候再问我吧。手里端着杯子，我脑子才转得动。' },
  ],
  farewell: [
    { en: 'Güle güle. It means “go smiling”. Take that as an instruction.', zh: 'Güle güle，意思是“笑着走”。请您当作一项要求来执行。' },
    { en: 'Walk slowly. The city is older than your schedule.', zh: '慢慢走。这座城市比您的行程表老得多。' },
    { en: 'The door is locked at midnight, but the bell works and I sleep lightly.', zh: '午夜锁门。不过门铃是好的，我睡得也浅。' },
  ],
};

const orhan: NpcDef = {
  id: 'orhan',
  name: { en: 'Orhan Karataş', zh: '奥尔罕·卡拉塔什' },
  role: { en: 'Carpet seller in the Grand Bazaar, Beşiktaş supporter', zh: '大巴扎地毯商，贝西克塔斯球迷' },
  bio: {
    en: 'From Kayseri, thirty-three years in the same shop the width of two doors. Knows knots per square centimetre and league tables back to 1986, and prefers to discuss the second.',
    zh: '开塞利人，在同一间两扇门宽的铺子里做了三十三年。每平方厘米多少个结他清楚，1986年以来的联赛积分榜他也清楚，而且更爱聊后者。',
  },
  voice: 'Fast, teasing, generous; switches from sales patter to football to sudden sincerity; calls the player “my friend”.',
  where: [
    { loc: 'bazaar', slots: ['morning', 'afternoon'], x: 38, y: 48 },
    { loc: 'zincirli', slots: ['sunset'], x: 78, y: 60 },
  ],
  greet: {
    first: {
      en: 'My friend, relax. I can see from your face you have been asked to “just look” forty times since the gate. I am not selling today. Today I am watching the highlights of a terrible match, and I need a witness. Tea?',
      zh: '朋友，放松。看您的脸就知道，从大门口走到这儿，已经有四十个人请您“随便看看”了。我今天不卖东西。我今天在看一场烂比赛的集锦，正缺个见证人。喝茶吗？',
    },
    again: [
      { en: 'My friend who does not buy carpets! Come, sit. You are my favourite kind of customer, the kind with time.', zh: '我那位不买地毯的朋友！来，坐。您是我最喜欢的那种顾客：有时间的那种。' },
      { en: 'You found the shop again without help? Then you are no longer a tourist. I am sorry, it is a great responsibility.', zh: '没人带路，您自己又找到这间铺子了？那您已经不算游客了。很遗憾，这责任可不小。' },
      { en: 'Sit, sit. I told my neighbour about you. He says nobody visits a carpet shop twice for the tea. I said my tea is very good.', zh: '坐，坐。我跟隔壁说起您，他说没人会为了一杯茶第二次进地毯铺。我说，我家的茶是真的好。' },
    ],
    bySlot: {
      sunset: { en: 'Ah, you found my hiding place. I come here after closing to sit ten minutes where nobody asks the price of anything.', zh: '啊，您找到我的藏身处了。每天收了铺子，我都来这儿坐十分钟，这里没人问价钱。' },
    },
  },
  topics: [
    {
      id: 'carpets',
      ask: { en: 'I should say now: I am not buying a carpet.', zh: '我得先说清楚：我不买地毯。' },
      keywords: ['carpet', 'rug', 'buy', 'kilim', 'price', 'shop', '地毯', '毯子', '买', '基里姆', '价格'],
      reply: [
        { en: 'Good. Nobody should buy a carpet. A carpet should happen to you. You see one, you go home, three nights you cannot sleep. Then you come back and we talk.', zh: '很好。地毯不该是“买”的，它应该是自己找上您的。您看见一张，回了家，三个晚上睡不着，这时候再回来，咱们再谈。' },
        { en: 'Until then it is only wool and I am only a man with tea. Sit on that pile, it is the comfortable one. It is also the expensive one, but sitting is free.', zh: '在那之前，它只是羊毛，我只是个有茶的人。坐那一摞上吧，那摞舒服。那摞也最贵，不过坐一坐不要钱。' },
      ],
      quote: { en: 'Nobody should buy a carpet. A carpet should happen to you.', zh: '地毯不该是买的，它应该是自己找上您的。' },
      follow: [
        {
          id: 'carpets-good',
          ask: { en: 'How do you tell a good one?', zh: '怎么看一张地毯好不好？' },
          keywords: ['good', 'quality', 'knot', 'tell', 'real', 'handmade', '好坏', '质量', '结', '手工', '真'],
          reply: [
            { en: 'Turn it over. Everyone looks at the face, but the back does not lie. You see every knot there. Hand-tied knots are a little uneven, like handwriting. A machine makes them perfect, and perfect is cheap.', zh: '翻过来看。人人都看正面，可背面不会骗人，每一个结都在那儿。手工打的结有一点不齐，像人写的字。机器打得完美无缺，完美的东西不值钱。' },
            { en: 'Then the knot itself. Here we tie a double knot, around two threads. Slower, but your grandchildren will still be standing on it and blaming you for the colour.', zh: '再看结本身。我们这儿打的是双结，一个结绕两根经线。慢是慢，可您的孙子辈还会踩在这张毯子上，顺便埋怨您当年挑的颜色。' },
          ],
        },
        {
          id: 'carpets-kilim',
          ask: { en: 'What is the difference between a carpet and a kilim?', zh: '地毯和基里姆有什么不同？' },
          keywords: ['kilim', 'difference', 'flat', 'woven', '区别', '不同', '平织'],
          reply: [
            { en: 'A carpet is knotted, it has a pile, you sink into it. A kilim is woven flat, like a very strong cloth. Nomads made them because you can fold a kilim onto a camel. Try folding a carpet onto a camel. The camel will have an opinion.', zh: '地毯是打结的，有绒，脚踩得进去。基里姆是平织的，像一块特别结实的布。那是游牧人的东西，因为基里姆能叠起来搭在骆驼背上。您叠一张地毯搭上去试试，骆驼会有意见的。' },
          ],
        },
      ],
    },
    {
      id: 'football',
      ask: { en: 'What match are you watching?', zh: '您在看哪场比赛？' },
      keywords: ['football', 'soccer', 'match', 'besiktas', 'team', 'game', 'galatasaray', 'fenerbahce', '足球', '比赛', '球队', '贝西克塔斯', '球'],
      reply: [
        { en: 'Beşiktaş, my friend. The Black Eagles. Last night we had seventy percent of the ball and lost to a goal off somebody’s knee. I have watched it nine times this morning to see if the result changes.', zh: '贝西克塔斯，朋友。黑鹰。昨晚我们控球七成，结果输给一个用膝盖蹭进去的球。今天上午我看了九遍，想看看比分会不会变。' },
        { en: 'Supporting Beşiktaş is not a hobby. It is a medical condition. But it is the people’s club, the one with heart. The other two have more trophies. Money can buy trophies.', zh: '支持贝西克塔斯不是爱好，是一种病。可它是老百姓的球队，是有心的那一支。另外两家奖杯是多些。奖杯嘛，有钱就能买。' },
      ],
      quote: { en: 'Supporting Beşiktaş is not a hobby. It is a medical condition.', zh: '支持贝西克塔斯不是爱好，是一种病。' },
      follow: [
        {
          id: 'football-others',
          ask: { en: 'The other two?', zh: '另外两家是？' },
          keywords: ['other', 'rival', 'derby', 'galatasaray', 'fenerbahce', '对手', '德比', '加拉塔萨雷', '费内巴切'],
          reply: [
            { en: 'Galatasaray and Fenerbahçe. I will say their names once, for your education. In this city you are born into one of the three, like a religion, except that people do sometimes change religion.', zh: '加拉塔萨雷和费内巴切。为了您的教育，这两个名字我只说一遍。在这座城市，人一生下来就属于三家里的一家，像信教一样。只不过改信别的教的人倒还是有的。' },
            { en: 'My neighbour across the lane is Fenerbahçe. Thirty years we drink tea together every day. On derby day we do not speak. On the day after, the winner pays for the tea, which is worse than not speaking.', zh: '巷子对面的邻居是费内巴切的。三十年了，我们天天一起喝茶。德比那天我们互相不说话。第二天，赢的那个请茶，这比不说话还难受。' },
          ],
        },
        {
          id: 'football-stadium',
          ask: { en: 'Do you go to the stadium?', zh: '您去现场看球吗？' },
          keywords: ['stadium', 'go', 'watch', 'ticket', '球场', '现场', '票'],
          reply: [
            { en: 'When my knees allow. The stadium is down by the Bosphorus, next to Dolmabahçe Palace. You can see the water and Asia from the top rows. When we are losing, at least there are ships to look at.', zh: '膝盖答应的时候就去。球场在海峡边上，挨着多尔玛巴赫切宫，坐在高处看得见海水和对岸的亚洲。输球的时候，好歹还有船可以看。' },
          ],
        },
      ],
    },
    {
      id: 'lost',
      ask: { en: 'How does anyone find their way in here?', zh: '在这里面到底怎么认路？' },
      keywords: ['lost', 'way', 'find', 'map', 'direction', 'gate', 'bazaar', '迷路', '认路', '方向', '门', '巴扎'],
      reply: [
        { en: 'You do not. You get lost, and getting lost is the shopping. But I will tell you the secret: the floor. The main street runs downhill from the Beyazıt gate to the Nuruosmaniye gate. If you are walking down on a wide street, you are on the spine.', zh: '认不了。在这儿迷路就等于逛了。不过我告诉您一个诀窍：看地面。主街从贝亚泽特门一路下坡，通到努鲁奥斯玛尼耶门。只要您是在一条宽街上往下走，那就是在主干上。' },
        { en: 'And the trades keep together. Gold with gold, leather with leather, carpets around the old strongroom in the middle. If you smell leather, you have gone too far west. Come back.', zh: '还有，行当是扎堆的。金子挨着金子，皮货挨着皮货，地毯围着正中间那座老库房。闻到皮革味，说明往西走过头了，掉头回来。' },
      ],
      follow: [
        {
          id: 'lost-shop',
          ask: { en: 'How long have you had this shop?', zh: '这间铺子您开了多久？' },
          keywords: ['shop', 'long', 'years', 'start', '铺子', '多久', '年'],
          reply: [
            { en: 'Thirty-three years. I came at nineteen to carry carpets for my uncle. The first year I learned to fold. The second year, to make tea. The third year he let me speak to a customer, and I sold a kilim to a Dutch lady for too little. He did not talk to me for a week.', zh: '三十三年。我十九岁来给舅舅扛地毯。第一年学叠毯子，第二年学泡茶，第三年他才准我跟客人说话。我把一张基里姆卖给一位荷兰太太，卖便宜了，他一个星期没理我。' },
          ],
        },
      ],
    },
    {
      id: 'bargain',
      ask: { en: 'Do I really have to bargain?', zh: '真的非得讲价吗？' },
      keywords: ['bargain', 'haggle', 'price', 'discount', 'negotiate', '讲价', '砍价', '价钱', '便宜', '还价'],
      reply: [
        { en: 'For a carpet, yes. For a simit, please, no. Bargaining is not a fight. It is how two strangers find out what a thing is worth to each of them. It should take a while, there should be tea, and both people should finish a little pleased with themselves.', zh: '买地毯，要讲。买芝麻圈，求您别讲。讲价不是打架，是两个陌生人在弄清楚这件东西对各自值多少。得花点时间，得有茶，末了两个人都该有点小得意。' },
        { en: 'If the seller agrees too fast, you paid too much. If he looks ready to cry, he is from Kayseri and it is a performance.', zh: '卖家要是答应得太快，说明您出高了。他要是一副快哭的样子，那他准是开塞利人，是在演戏。' },
      ],
      follow: [
        {
          id: 'bargain-tea',
          ask: { en: 'If I accept the tea, must I buy?', zh: '喝了茶，是不是就得买？' },
          keywords: ['tea', 'accept', 'must', 'obligation', 'free', '茶', '必须', '免费', '义务'],
          reply: [
            { en: 'Never. Tea is tea. A shopkeeper who makes you feel you owe him for a glass of tea was badly raised. We give tea because a guest is sitting down, and that is the whole reason.', zh: '绝对不用。茶就是茶。为了一杯茶让您觉得欠他的，那是这个店主家教不好。客人坐下了，就该有茶，没有别的原因。' },
          ],
          effects: [{ t: 'culture', id: 'cay' }],
          quote: { en: 'Tea is tea. We give it because a guest is sitting down.', zh: '茶就是茶。客人坐下了，就该有茶。' },
        },
      ],
    },
    {
      id: 'kayseri',
      ask: { en: 'You are from Kayseri?', zh: '您是开塞利人？' },
      keywords: ['kayseri', 'home', 'hometown', 'from', 'born', 'manti', 'anatolia', '开塞利', '老家', '家乡', '哪里人'],
      reply: [
        { en: 'Yes, and you must count your fingers after shaking my hand. That is what the rest of Turkey says about us. A city of merchants in the middle of Anatolia, under a volcano with snow on it.', zh: '是，跟我握完手您最好数数手指头。全土耳其都这么说我们。安纳托利亚正中间的一座商人之城，头顶一座积雪的火山。' },
        { en: 'What I miss is my mother’s mantı. Little dumplings, with yoghurt and garlic and red pepper butter. In Kayseri a girl was judged by how small she could fold them. Forty should fit in one spoon. My mother got to forty-three.', zh: '我想念的是我妈做的 mantı。小小的饺子，浇酸奶、蒜泥和红辣椒黄油。在开塞利，从前看一个姑娘手巧不巧，就看她饺子包得有多小，一勺要盛得下四十个。我妈能包到四十三个。' },
      ],
      quote: { en: 'Forty should fit in one spoon. My mother got to forty-three.', zh: '一勺要盛得下四十个。我妈能包到四十三个。' },
    },
    {
      id: 'quiet',
      ask: { en: 'Is there anywhere quiet in this bazaar?', zh: '这大巴扎里有安静的地方吗？' },
      keywords: ['quiet', 'calm', 'secret', 'hidden', 'han', 'courtyard', 'rest', '安静', '秘密', '隐藏', '院子', '歇'],
      reply: [
        { en: 'One place. Take this lane to the end, left at the man who sells only scales, and look for a low arch that looks like it leads to a storeroom. It leads to Zincirli Han.', zh: '有一处。顺这条巷子走到底，在那个只卖秤的人那儿左拐，找一道矮拱门，看着像是通库房的。其实它通向 Zincirli Han，链子客栈。' },
        { en: 'A small pink courtyard with a tree. Goldsmiths upstairs, one carpet man, and a cat. Nobody will call you “my friend” there. Except me, if I am there, but I mean it.', zh: '一个粉色的小院，一棵树。楼上是金匠，楼下一个卖地毯的，还有一只猫。那里没人会喊您“朋友”。除了我，要是我在的话，不过我是真心的。' },
      ],
      effects: [
        { t: 'reveal', loc: 'zincirli' },
        { t: 'note', text: { en: 'Orhan told me about Zincirli Han: end of the lane, left at the scale-seller, through the low arch.', zh: '奥尔罕告诉我有个链子客栈：巷子走到底，在卖秤的那儿左拐，穿过矮拱门。' } },
      ],
    },
    {
      id: 'change',
      ask: { en: 'Has the bazaar changed much?', zh: '大巴扎变了很多吗？' },
      keywords: ['change', 'changed', 'tourists', 'old', 'before', 'fake', '变化', '以前', '游客', '假货'],
      reply: [
        { en: 'When I came there was a street of quilt-makers and a street of men who made fezzes long after anyone wore one. Now those streets sell handbags with famous names, spelled almost correctly.', zh: '我刚来的时候，有一条街全是做棉被的，还有一条街做菲斯帽，那时候早就没人戴了，他们还在做。现在那两条街卖的是名牌手袋，牌子的拼写差不多都对。' },
        { en: 'But listen. This place burned down, fell in earthquakes, lost an empire. Each time people said the bazaar is finished. And each morning three thousand shutters go up. I do not worry about the bazaar. I worry about Beşiktaş.', zh: '不过您听我说。这地方烧过，地震塌过，连帝国都没了。每一回都有人说大巴扎完了。可每天早上，三千扇卷帘门照样拉起来。我不担心大巴扎，我担心贝西克塔斯。' },
      ],
      quote: { en: 'I do not worry about the bazaar. I worry about Beşiktaş.', zh: '我不担心大巴扎，我担心贝西克塔斯。' },
    },
    {
      id: 'daughter',
      ask: { en: 'Will someone take over the shop after you?', zh: '以后有人接手这间铺子吗？' },
      keywords: ['daughter', 'family', 'children', 'future', 'take over', 'son', '女儿', '家人', '孩子', '将来', '接手'],
      if: { minMet: 1 },
      reply: [
        { en: 'My daughter Elif is studying civil engineering. Bridges. She can tell you the load on the Galata Bridge, but she cannot tell a Hereke from a bath mat, and she is proud of this.', zh: '我女儿埃利芙在读土木工程，造桥的。加拉塔大桥能承多少重她说得出来，可是赫雷凯丝毯和浴室脚垫她分不清，还挺以此为荣。' },
        { en: 'So no. I will be the last Karataş in this lane. I thought that would hurt more. But she came last month and measured my shelves and told me they were unsafe. A person who can see that will be all right.', zh: '所以，没有。我会是这条巷子里最后一个姓卡拉塔什的。我原以为这会更让我难受。可她上个月来，量了量我的货架，说它们不安全。能看出这一点的人，将来差不了。' },
      ],
    },
  ],
  fallback: [
    { en: 'My friend, this I do not know. Ask me about wool or about the 2003 championship and I am a professor.', zh: '朋友，这个我真不知道。您问羊毛，或者问2003年那个冠军，我就是教授。' },
    { en: 'Hm. For that question you need a wiser man. There is one three shops down, but he is Galatasaray, so do not trust him.', zh: '嗯，这个问题得找更有学问的人。往下数第三家有一位，不过他是加拉塔萨雷的，别信他。' },
    { en: 'Let me think about it over another tea. Thinking is slow work.', zh: '容我再喝一杯茶想想。想事情是个慢活。' },
  ],
  farewell: [
    { en: 'Go well, my friend. If you dream of a carpet, you know the lane. If you dream of football, also.', zh: '慢走，朋友。要是梦见了地毯，您认得这条巷子。梦见足球，也一样。' },
    { en: 'Come back for tea. Buying is optional, tea is not.', zh: '再来喝茶。买不买随意，茶是一定要喝的。' },
    { en: 'Downhill on the wide street, remember. Downhill is out.', zh: '记住，顺着宽街往下走。往下就是出口。' },
  ],
};

const yusuf: NpcDef = {
  id: 'yusuf',
  name: { en: 'Captain Yusuf', zh: '优素福船长' },
  role: { en: 'Retired ferry captain, fisherman on Galata Bridge', zh: '退休渡轮船长，加拉塔大桥上的钓鱼人' },
  bio: {
    en: 'Born in a tea village above Rize on the Black Sea. Twenty-six years on cargo ships, then fourteen at the wheel of the city ferries. Now fishes off the bridge every morning, facing the piers he used to dock at.',
    zh: '生在黑海边里泽山上的一个茶村。跑了二十六年货轮，又开了十四年城市渡轮。如今每天早上在桥上钓鱼，脸朝着自己从前靠泊的码头。',
  },
  voice: 'Slow, few words, Black Sea bluntness; speaks of the sea as of a difficult relative; long pauses, sudden dry jokes.',
  where: [
    { loc: 'eminonu', slots: ['dawn', 'morning', 'sunset'], x: 54, y: 54 },
    { loc: 'gulhane', slots: ['afternoon'], x: 48, y: 58 },
  ],
  greet: {
    first: {
      en: 'Mind the line behind you. Good. You can stand there if you do not talk to the fish. To me you can talk. I have had forty years of engines, so speak up.',
      zh: '当心您背后的线。好。只要您不跟鱼说话，就可以站在那儿。跟我说话可以。我听了四十年发动机，您得大点声。',
    },
    again: [
      { en: 'Ah. The traveller. The fish have not improved since you left, but the company has.', zh: '啊，那位旅行的人。您走了以后鱼还是那个样子，不过这下有人作伴了。' },
      { en: 'You again. Good. Hold this rod a minute, I need both hands for the tea.', zh: '又是您。正好，替我扶一下竿子，我得腾出两只手倒茶。' },
      { en: 'I saved you a place at the rail. That is a lie, nobody saves places here. But I thought about it.', zh: '栏杆边我给您留了个位子。这是瞎话，这儿没人给谁留位子。不过我确实动过这个念头。' },
    ],
    bySlot: {
      dawn: { en: 'You are up with the fishermen. Then you are either a serious person or you could not sleep. Both are welcome here.', zh: '跟钓鱼的一个钟点起床。那您要么是个认真的人，要么是睡不着。两种人这儿都欢迎。' },
      afternoon: { en: 'Sit. After noon I leave the bridge to the young ones and come up here, where a man can look at the Bosphorus without having to steer anything across it.', zh: '坐。过了中午我就把桥让给年轻人，上这儿来。在这儿看海峡，手里不用掌舵。' },
      sunset: { en: 'Evening bite. The fish come up when the light goes. People think we stand here for the sunset. We let them think so.', zh: '傍晚咬钩最勤。天一暗鱼就往上浮。人家以为我们站在这儿是为了看日落，我们也不去说破。' },
    },
    rain: { en: 'Rain is good. It thins out the amateurs. Stand under my umbrella; it is big, it was made for a ship.', zh: '下雨好，把外行都赶回家了。到我伞底下来吧，这伞大，原本是给船上用的。' },
  },
  topics: [
    {
      id: 'catch',
      ask: { en: 'What are you catching?', zh: '您钓的是什么鱼？' },
      keywords: ['fish', 'fishing', 'catch', 'istavrit', 'bucket', 'rod', 'bait', '鱼', '钓鱼', '钓', '桶', '鱼饵'],
      reply: [
        { en: 'Istavrit. Horse mackerel. Small, stupid, and delicious. You put ten hooks on one line with a bit of feather on each, and on a good day you pull up six at a time, like washing.', zh: 'Istavrit，竹荚鱼。个头小，脑子笨，味道好。一根线上拴十个钩，每个钩上绑一点羽毛，运气好的时候一提就是六条，像收晾着的衣服。' },
        { en: 'Today is not a good day. But a man with a rod is fishing, and a man without one is just standing on a bridge. My wife prefers to say that I am fishing.', zh: '今天运气一般。不过手里有竿，那叫钓鱼；手里没竿，那叫在桥上干站着。我老伴更愿意跟人说我在钓鱼。' },
      ],
      quote: { en: 'A man with a rod is fishing. A man without one is just standing on a bridge.', zh: '手里有竿，那叫钓鱼；手里没竿，那叫在桥上干站着。' },
      follow: [
        {
          id: 'catch-cook',
          ask: { en: 'How do you cook them?', zh: '这鱼怎么做？' },
          keywords: ['cook', 'fry', 'eat', 'recipe', '做', '炸', '吃', '做法'],
          reply: [
            { en: 'Corn flour, hot oil, two minutes. You eat the whole fish, head and all, with raw onion and lemon and half a loaf of bread. Anything more complicated is an insult to a fish this size.', zh: '裹玉米面，下热油，两分钟。连头带尾整条吃，配生洋葱、柠檬，再来半个面包。再复杂一点，对这么小的鱼就是冒犯了。' },
          ],
        },
        {
          id: 'catch-seasons',
          ask: { en: 'Do the fish change with the seasons?', zh: '不同季节鱼也不一样吗？' },
          keywords: ['season', 'spring', 'autumn', 'bluefish', 'lufer', 'migrate', '季节', '春天', '秋天', '洄游'],
          reply: [
            { en: 'The Bosphorus is a road for fish. In spring they go up to the Black Sea to feed, in autumn they come back down fat, and the whole city waits at the roadside. Autumn is lüfer, bluefish. A man in Istanbul can tell you five different names for a lüfer by its size, and he will argue about each.', zh: '海峡是鱼走的一条路。春天它们往北游去黑海觅食，秋天吃肥了再游回来，全城的人就等在路边。秋天是 lüfer，蓝鱼的季节。伊斯坦布尔人能按大小给蓝鱼报出五个不同的叫法，而且每一个都要争上一番。' },
          ],
        },
      ],
    },
    {
      id: 'career',
      ask: { en: 'You were a ferry captain?', zh: '您以前是渡轮船长？' },
      keywords: ['captain', 'ferry', 'ship', 'work', 'job', 'sea', 'sailor', 'career', '船长', '渡轮', '船', '工作', '海', '水手'],
      reply: [
        { en: 'Fourteen years. Eminönü to Kadıköy, Kadıköy to Eminönü. Twenty minutes each way, maybe eighteen crossings a day. People say, did you not get bored? No. The water was different every single time. The passengers were mostly the same.', zh: '十四年。艾米诺努到卡德柯伊，卡德柯伊到艾米诺努。单程二十分钟，一天大概十八趟。有人问我腻不腻。不腻。水没有一趟是一样的。乘客倒是差不多总是那些人。' },
        { en: 'Before that, cargo ships. Twenty-six years. I have seen a great deal of the world, mostly the part with cranes.', zh: '再往前是货轮，二十六年。这世界我见过不少，主要是有吊车的那一部分。' },
      ],
      quote: { en: 'I have seen a great deal of the world, mostly the part with cranes.', zh: '这世界我见过不少，主要是有吊车的那一部分。' },
      follow: [
        {
          id: 'career-ports',
          ask: { en: 'Which port do you remember best?', zh: '哪个港口您记得最清楚？' },
          keywords: ['port', 'remember', 'world', 'travel', 'favourite', 'favorite', 'bangkok', '港口', '记得', '世界', '最喜欢', '曼谷'],
          reply: [
            { en: 'Bangkok. You do not arrive from the sea there. You go up a brown river for hours, slowly, past temples with gold roofs and children swimming off the pilings. We tied up and the heat came aboard like another crew member.', zh: '曼谷。那地方不是从海上直接到的。得顺着一条黄褐色的河慢慢往上开好几个钟头，两岸是金顶的寺庙，孩子们从木桩上往水里跳。我们一系好缆，热气就上了船，像多了一个船员。' },
            { en: 'I ate noodles at a boat beside the quay, from a woman who cooked them in the boat. Forty years ago. I still know the taste. If you are the kind who goes to places, go there.', zh: '我在码头边一条小船上吃了碗面，做面的女人就在船里煮。四十年前的事了，那个味道我到现在还记得。您要是那种说走就走的人，去那儿看看。' },
          ],
          effects: [{ t: 'suggest', city: 'bangkok' }],
        },
        {
          id: 'career-docking',
          ask: { en: 'Is docking a ferry here difficult?', zh: '在这儿靠码头难吗？' },
          keywords: ['dock', 'docking', 'pier', 'difficult', 'steer', '靠岸', '码头', '难', '掌舵'],
          reply: [
            { en: 'You come in sideways with the current pushing your stern, forty other boats in the way, and three hundred people already standing at the door because they have a bus to catch. Then a deckhand jumps the gap with a rope before you have stopped. Every time I held my breath. Not once did he miss.', zh: '船身横着靠过去，水流顶着船尾，前面挡着四十条别的船，三百个人已经挤在舱门口，因为他们要赶公交。船还没停稳，水手就拎着缆绳跳过那道缝。我每回都屏着气。他一次都没失过脚。' },
          ],
        },
      ],
    },
    {
      id: 'bosphorus',
      ask: { en: 'What is the Bosphorus like to sail?', zh: '在博斯普鲁斯海峡行船是什么感觉？' },
      keywords: ['bosphorus', 'strait', 'current', 'water', 'sail', 'tanker', 'ships', '海峡', '博斯普鲁斯', '水流', '航行', '油轮'],
      reply: [
        { en: 'It is not a sea and it is not a river. It has two currents. On top the water runs south, from the Black Sea down to the Marmara. Underneath, a heavier, saltier current runs the other way. The old fishermen knew: lower a basket of stones deep enough and it will pull your boat north, against everything you can see.', zh: '它不是海，也不是河。它有两股水流。上面那层往南流，从黑海流向马尔马拉海；底下还有一股更重、更咸的水，朝反方向走。老渔民都知道：把一筐石头沉得够深，它就会拖着你的船往北走，跟你眼睛看到的一切都反着来。' },
        { en: 'Thirty kilometres, a dozen sharp turns, a city of sixteen million on both banks. And through the middle, tankers as long as three football pitches. I respect the Bosphorus. I would not say I trust it.', zh: '三十公里长，十几个急弯，两岸是一座一千六百万人的城市。而正中间，走的是三个足球场那么长的油轮。我敬重博斯普鲁斯，说信得过它，那谈不上。' },
      ],
      quote: { en: 'I respect the Bosphorus. I would not say I trust it.', zh: '我敬重博斯普鲁斯，说信得过它，那谈不上。' },
    },
    {
      id: 'lodos',
      ask: { en: 'What will the weather do?', zh: '接下来天气会怎样？' },
      keywords: ['weather', 'wind', 'lodos', 'poyraz', 'storm', 'rain', 'forecast', '天气', '风', '暴风', '雨', '预报'],
      reply: [
        { en: 'Look at the flag on the ferry pier. If it points to the Black Sea, that is lodos, the south-west wind. Warm, wet, it piles the Marmara up against the city. The ferries stop, people get headaches, and everybody is forgiven for a bad temper. In the old days they say a judge would go easier on a crime done in lodos.', zh: '看渡轮码头上那面旗。旗子要是指向黑海方向，那就是 lodos，西南风。又暖又潮，把马尔马拉海的水全推到城根下。渡轮停航，人人头疼，谁发脾气都情有可原。听说从前刮西南风的日子里犯的事，法官都会判得轻些。' },
        { en: 'From the north-east it is poyraz. Cold, clean, good visibility, honest. I am a Black Sea man. I prefer a wind that tells you what it thinks.', zh: '东北来的叫 poyraz。冷，干净，能见度好，是老实风。我是黑海人，我喜欢有话直说的风。' },
      ],
    },
    {
      id: 'tea',
      ask: { en: 'Is that tea from your thermos any good?', zh: '您保温壶里的茶好喝吗？' },
      keywords: ['tea', 'cay', 'rize', 'thermos', 'drink', 'black sea', 'home', 'village', '茶', '里泽', '保温壶', '喝', '黑海', '老家'],
      reply: [
        { en: 'It is from my brother’s garden above Rize. The hills there are so steep that they pick the tea tied to a rope, and it rains two days out of three. Terrible place to be a child. Wonderful place to be a tea bush.', zh: '这是我哥哥家茶园的茶，在里泽的山上。那儿的坡陡得采茶要在腰上拴绳子，三天里有两天下雨。在那儿当小孩很苦，当茶树倒是再好不过。' },
        { en: 'Here. The colour should be what we call rabbit’s blood. If you can read a newspaper through it, it is not tea, it is an apology.', zh: '给。颜色得是我们说的“兔血红”。要是隔着茶能看清报纸，那不叫茶，那叫赔不是。' },
      ],
      effects: [{ t: 'culture', id: 'cay' }],
      quote: { en: 'If you can read a newspaper through it, it is not tea, it is an apology.', zh: '要是隔着茶能看清报纸，那不叫茶，那叫赔不是。' },
      follow: [
        {
          id: 'tea-sugar',
          ask: { en: 'Sugar or no sugar?', zh: '加糖还是不加？' },
          keywords: ['sugar', 'sweet', 'milk', 'how', '糖', '甜', '牛奶'],
          reply: [
            { en: 'One cube, if you must. In the east they hold the sugar between the teeth and drink the tea through it, which takes practice. Milk, never. If you put milk in tea in Rize, they would be polite to your face and talk about it for years.', zh: '实在要加就加一块。东部的人把糖块咬在牙间，让茶从糖上流过去，这得练。牛奶绝对不行。在里泽，您要是往茶里兑牛奶，人家当面客客气气，背后能说上好几年。' },
          ],
        },
      ],
    },
    {
      id: 'gulls',
      ask: { en: 'The gulls follow the ferries everywhere.', zh: '海鸥总是跟着渡轮飞。' },
      keywords: ['gull', 'gulls', 'seagull', 'bird', 'simit', 'feed', '海鸥', '鸟', '芝麻圈', '喂'],
      reply: [
        { en: 'Of course. They know the timetable better than the company. People throw simit from the back deck and the gulls catch it in the air. A gull on the Kadıköy line has never done an honest day’s fishing in its life.', zh: '那当然。时刻表它们比公司记得还熟。乘客在后甲板往外扔芝麻圈，海鸥在半空就接住了。卡德柯伊线上的海鸥，这辈子没正经捕过一天鱼。' },
        { en: 'From the wheelhouse I used to see one that rode on the bow rail every morning, the 7:15, facing forward. Never ate, never begged. Just crossing. I think he had business in Asia.', zh: '以前我在驾驶室里，常看见有一只每天早上蹲在船头栏杆上，七点一刻那班，脸朝前。不吃东西，也不讨食，就是过海。我猜它在亚洲那边有事要办。' },
      ],
      quote: { en: 'Never ate, never begged. Just crossing. I think he had business in Asia.', zh: '不吃东西，也不讨食，就是过海。我猜它在亚洲那边有事要办。' },
    },
    {
      id: 'retire',
      ask: { en: 'Do you miss working?', zh: '您想念工作的日子吗？' },
      keywords: ['retire', 'retired', 'miss', 'wife', 'home', 'pension', 'old', '退休', '想念', '老伴', '妻子', '家'],
      reply: [
        { en: 'I miss the first crossing of the day. Half-dark, the lights still on along both shores, forty sleepy people and the smell of tea coming up from the lower deck. That, yes.', zh: '我想念每天的头一班船。天半亮不亮，两岸的灯还没灭，四十个没睡醒的人，茶的香味从下层甲板飘上来。这个，想。' },
        { en: 'The paperwork, no. And my wife Fatma had forty years of a husband who was at sea. Now she has one who is in the kitchen, asking where things are. She bought me this rod herself. It was not a gift. It was a hint.', zh: '填表格那些，不想。我老伴法特玛，四十年里丈夫都在海上。现在丈夫成天待在厨房，问她东西放哪儿了。这根竿子是她亲自给我买的。那不是礼物，是暗示。' },
      ],
      quote: { en: 'She bought me this rod herself. It was not a gift. It was a hint.', zh: '这根竿子是她亲自给我买的。那不是礼物，是暗示。' },
    },
    {
      id: 'spring',
      ask: { en: 'Is spring the best time here?', zh: '春天是这里最好的季节吗？' },
      keywords: ['spring', 'season', 'erguvan', 'judas', 'tulip', 'flower', 'best time', '春天', '季节', '紫荆', '郁金香', '花'],
      reply: [
        { en: 'For two weeks, yes. When the erguvan opens, the hills along the Bosphorus go purple between the old wooden mansions, and from the wheelhouse it looks as if somebody spilled wine down both continents.', zh: '有那么两个星期，是的。紫荆一开，海峡两岸的山坡在老木宅之间一片紫，从驾驶室望出去，像有人把红酒泼在了两个大洲上。' },
        { en: 'The tulips are the municipality’s. The erguvan is God’s. You can see the difference in how they are arranged.', zh: '郁金香是市政府种的，紫荆是真主种的。从排列的方式上就看得出区别。' },
      ],
      quote: { en: 'The tulips are the municipality’s. The erguvan is God’s.', zh: '郁金香是市政府种的，紫荆是真主种的。' },
    },
    {
      id: 'fog',
      ask: { en: 'What was your worst crossing?', zh: '您遇到过最糟的一趟是什么情况？' },
      keywords: ['worst', 'fog', 'danger', 'story', 'accident', 'scared', '最糟', '雾', '危险', '故事', '害怕'],
      if: { minMet: 1 },
      reply: [
        { en: 'Fog, one February. I could not see my own bow. Radar, yes, but radar does not show you a man in a rowing boat. So we went at walking speed, sounding the horn, and every other captain out there was doing the same, all of us blind and shouting.', zh: '有一年二月，大雾。我连自己的船头都看不见。雷达是有，可雷达照不出一个划小船的人。我们就用走路的速度往前挪，一路拉汽笛。水面上别的船长也都这样，大家都看不见，全靠喊。' },
        { en: 'Fifty minutes for a twenty-minute crossing. When the pier came out of the white, right where it should be, the passengers clapped. Istanbul people do not clap for anything. I went home and slept eleven hours.', zh: '二十分钟的航程走了五十分钟。码头从一片白里冒出来，正好在它该在的位置，乘客们鼓了掌。伊斯坦布尔人平时对什么都不鼓掌。那天我回家睡了十一个钟头。' },
      ],
    },
  ],
  fallback: [
    { en: 'That is a land question. I am not good with land questions.', zh: '这是陆地上的问题。陆地上的事我不在行。' },
    { en: 'Hm. I do not know. Ask me which way the current runs and I will not be wrong.', zh: '嗯，不知道。您问我水往哪边流，那我错不了。' },
    { en: 'Wait. I have a bite. …No. What were you saying?', zh: '等等，有鱼咬钩。……没有。您刚才说什么来着？' },
  ],
  farewell: [
    { en: 'Fair winds. On the ferry, sit outside. Inside is for people who have stopped looking.', zh: '一路顺风。坐渡轮要坐外面。里面是给已经懒得看的人坐的。' },
    { en: 'Go on. The fish and I will be here tomorrow, same rail.', zh: '去吧。我跟鱼明天还在这儿，还是这段栏杆。' },
    { en: 'Selametle. Go safely.', zh: 'Selametle，一路平安。' },
  ],
};

const hasan: NpcDef = {
  id: 'hasan',
  name: { en: 'Hasan Usta', zh: '哈桑师傅' },
  role: { en: 'Cook and owner of the lokanta in Kadıköy', zh: '卡德柯伊家常菜馆的厨师兼老板' },
  bio: {
    en: 'From Mengen, the small town in the hills of Bolu that has supplied Turkey with cooks for generations. In the kitchen since five every morning; believes rice is a moral question.',
    zh: '来自博卢山区的小镇门根，那地方世世代代给全土耳其出厨子。每天清晨五点进厨房，认为米饭做得好不好是个人品问题。',
  },
  voice: 'Gruff, economical, proud of plain food; states opinions as facts, softens when someone eats well.',
  where: [{ loc: 'lokanta', slots: ['morning', 'afternoon', 'sunset', 'evening'], x: 84, y: 52 }],
  greet: {
    first: {
      en: 'Buyurun, come in. There is no menu, so do not look for one. Look at the food. What looks good to you is the right answer. Then sit anywhere that has a chair.',
      zh: 'Buyurun，请进。没有菜单，不用找。看菜就行。您看着哪样顺眼，哪样就是正确答案。然后有椅子的地方随便坐。',
    },
    again: [
      { en: 'You came back. So the beans did their job. Come, look what there is today.', zh: '您又来了。看来那盘豆子没白炖。来，看看今天有什么。' },
      { en: 'Ah, my foreign regular. I told the boy: that one wipes the plate with bread, give them a good table.', zh: '啊，我的外国熟客。我跟伙计说了：这位吃完会拿面包把盘子擦干净，给安排张好桌子。' },
      { en: 'Welcome. Sit. You look like you have been walking. Soup first, we talk after.', zh: '欢迎。坐。看样子您走了不少路。先喝汤，有话后头说。' },
    ],
    bySlot: {
      evening: { en: 'You are late. What is left is what is left. But I kept something back; a cook always keeps something back.', zh: '您来晚了，剩什么就是什么。不过我留了点东西。当厨子的手里总要留一点。' },
    },
    rain: { en: 'Come in out of that. On a wet day the whole street wants soup. I made double.', zh: '快进来，别淋着。下雨天整条街的人都想喝汤，我煮了双份。' },
  },
  topics: [
    {
      id: 'today',
      ask: { en: 'What is good today?', zh: '今天什么好吃？' },
      keywords: ['good', 'today', 'recommend', 'eat', 'food', 'best', 'dish', 'menu', '今天', '推荐', '好吃', '吃', '菜', '菜单'],
      reply: [
        { en: 'Everything is good. I do not put out what is not good. But if you ask what I am pleased with: the hünkar beğendi. The aubergines came this morning from the market next door and I burned them over the flame myself, till the skin was black. The smoke goes into the purée. You cannot fake that.', zh: '样样都好。不好的我不往外端。不过您要问我自己最满意哪样：hünkar beğendi，“苏丹的心头好”。茄子是今早从隔壁市场来的，我亲手架在明火上烧，烧到皮全黑。烟味进了茄泥，这个做不了假。' },
        { en: 'And take the beans. A lokanta is judged by its beans.', zh: '再来一份豆子。看一家饭馆行不行，就看它的豆子。' },
      ],
      follow: [
        {
          id: 'today-self',
          ask: { en: 'What do you eat yourself?', zh: '您自己平时吃什么？' },
          keywords: ['yourself', 'you eat', 'cook eat', 'lunch', '自己', '您吃'],
          reply: [
            { en: 'Standing up, at four in the afternoon: bread, white cheese, a tomato, tea. After cooking forty kilos of food, a man wants something nobody has done anything to.', zh: '下午四点，站着吃：面包、白奶酪、一个番茄、茶。做了四十公斤的菜之后，人就想吃点谁也没动过手脚的东西。' },
          ],
          quote: { en: 'After cooking forty kilos of food, a man wants something nobody has done anything to.', zh: '做了四十公斤的菜之后，人就想吃点谁也没动过手脚的东西。' },
        },
      ],
    },
    {
      id: 'lokanta',
      ask: { en: 'How does a lokanta work?', zh: '这种饭馆是怎么个吃法？' },
      keywords: ['lokanta', 'work', 'how', 'order', 'point', 'tradesmen', 'esnaf', 'restaurant', '饭馆', '怎么点', '点菜', '规矩', '手艺人'],
      reply: [
        { en: 'Esnaf lokantası. A tradesmen’s kitchen. The men in the workshops around here have no wives at their elbow at noon and forty minutes to eat. So we cook what their mothers cooked, in big pots, in the morning. They come, point, eat, pay, go.', zh: 'Esnaf lokantası，手艺人的饭堂。周围作坊里的人，中午身边没有老婆做饭，吃饭的工夫只有四十分钟。所以我们一早用大锅把他们妈妈做的那些菜做出来。人来了，一指，吃，付钱，走。' },
        { en: 'You can ask for half portions and take two things. Most do. Bread and water come on their own. And when a tray is empty it is empty. I do not make more at two o’clock. Food made in a hurry tastes of hurry.', zh: '可以要半份，一次拼两样，大多数人都这么吃。面包和水不用点，自己会来。哪一格空了就是空了，我不会两点钟再补一锅。赶出来的菜，吃得出赶的味道。' },
      ],
      effects: [{ t: 'culture', id: 'lokanta' }],
      quote: { en: 'Food made in a hurry tastes of hurry.', zh: '赶出来的菜，吃得出赶的味道。' },
      follow: [
        {
          id: 'lokanta-nomenu',
          ask: { en: 'Why no menu at all?', zh: '为什么干脆不要菜单？' },
          keywords: ['menu', 'why', 'no menu', 'card', '菜单', '为什么'],
          reply: [
            { en: 'Because I do not know what I am cooking until I have seen the market. If the artichokes are good, there are artichokes. If the fisherman had a bad night, no fish. With a menu you make a promise in the morning and by noon you are a liar.', zh: '因为不去市场看过，我自己也不知道今天做什么。朝鲜蓟好，就有朝鲜蓟。打鱼的昨晚没收成，就没有鱼。有了菜单，早上许下的话，到中午就成了谎话。' },
          ],
        },
      ],
    },
    {
      id: 'mengen',
      ask: { en: 'The sign says “Mengenli”. What does it mean?', zh: '招牌上的“Mengenli”是什么意思？' },
      keywords: ['mengen', 'bolu', 'sign', 'name', 'hometown', 'from', 'born', 'village', '门根', '博卢', '招牌', '名字', '老家', '哪里人'],
      reply: [
        { en: 'It means “the man from Mengen”. It is a small town in the mountains of Bolu, pine forest and snow. For some reason nobody can explain, it produces cooks the way other towns produce hazelnuts. The sultans’ kitchens were full of Mengen men. Half the hotel kitchens in Turkey still are.', zh: '意思是“门根人”。门根是博卢山里的一个小镇，松林，积雪。没人说得清为什么，别的镇子出榛子，它出厨子。当年苏丹的御膳房里尽是门根人，如今土耳其一半的酒店后厨还是。' },
        { en: 'When I was a boy, you did not ask a man from Mengen what his job was. You asked which kitchen.', zh: '我小时候，碰到门根人，没人问他是干哪一行的，只问他在哪家后厨。' },
      ],
      quote: { en: 'You did not ask a man from Mengen what his job was. You asked which kitchen.', zh: '碰到门根人，没人问他是干哪一行的，只问他在哪家后厨。' },
      follow: [
        {
          id: 'mengen-start',
          ask: { en: 'How did you start?', zh: '您是怎么入行的？' },
          keywords: ['start', 'learn', 'young', 'apprentice', 'father', '入行', '学', '学徒', '父亲', '年轻'],
          reply: [
            { en: 'At fourteen my father put me on a bus to Ankara with a note for his cousin, who was the cook at a ministry canteen. For one year I peeled onions. One year. I cried every day, and not because I was homesick.', zh: '十四岁那年，我爸把我送上去安卡拉的大巴，口袋里揣着一张给他堂兄的字条，那人在某个部的食堂掌勺。我剥了一年洋葱，整整一年。我天天哭，倒不是因为想家。' },
            { en: 'Then one day he let me stir the rice. I burned it. He made me eat the burned part, all of it, so I would know the taste. I have not burned rice since 1984.', zh: '后来有一天，他让我搅米饭。我给烧糊了。他叫我把糊的那部分全吃下去，好记住那个味道。从1984年起，我再没糊过一锅饭。' },
          ],
        },
      ],
    },
    {
      id: 'day',
      ask: { en: 'What time does your day begin?', zh: '您一天从几点开始？' },
      keywords: ['day', 'time', 'morning', 'early', 'routine', 'work', 'hours', '一天', '几点', '早上', '作息', '工作'],
      reply: [
        { en: 'Five. The beans have been soaking since last night; they go on first, very low, and are not disturbed. Then stock. Then I walk to the market while it is still being set up, when the sellers are too sleepy to lie.', zh: '五点。豆子从头天晚上泡着，最先上灶，小火，谁也不许去动它。然后熬高汤。然后我走去市场，那时候摊子还在摆，摊主困得没力气说瞎话。' },
        { en: 'By eleven, twelve trays are full. By three, they are empty. Then I clean, and I am home by nine, asleep by ten. My wife says she married a baker’s hours without the fresh bread.', zh: '十一点，十二格盘子全满。三点，全空。然后收拾，九点到家，十点睡下。我老婆说，她嫁了个面包师的作息，却没捞着新鲜面包。' },
      ],
    },
    {
      id: 'beans',
      ask: { en: 'Why is a lokanta judged by its beans?', zh: '为什么说看饭馆要看豆子？' },
      keywords: ['beans', 'kuru', 'fasulye', 'rice', 'pilav', 'judge', 'simple', '豆子', '白豆', '米饭', '抓饭', '简单'],
      reply: [
        { en: 'Because there is nowhere to hide. White beans, onion, tomato, a little meat or none, time. Six hours. If the cook is lazy, the beans are hard. If he is impatient, they break. If he is cheap, you taste the cheapness. Kuru fasulye with rice is what this country eats when nobody is watching.', zh: '因为没处藏拙。白豆、洋葱、番茄，放一点肉或者不放，再加上时间，六个钟头。厨子懒，豆子就硬；厨子急，豆子就碎；厨子抠门，那股抠门味您吃得出来。白豆配米饭，是这个国家没人看着的时候吃的东西。' },
        { en: 'And the rice. Each grain separate, shining, standing up for itself. A man who makes sticky pilav will also cheat you on the bill. I have never seen it fail.', zh: '还有米饭。得粒粒分开，油亮，一粒一粒立得住。把抓饭做成一坨的人，结账时也会坑您。我还没见过例外。' },
      ],
      quote: { en: 'Kuru fasulye with rice is what this country eats when nobody is watching.', zh: '白豆配米饭，是这个国家没人看着的时候吃的东西。' },
      follow: [
        {
          id: 'beans-onion',
          ask: { en: 'May I ask a dangerous question? Menemen: with onion or without?', zh: '能问个危险的问题吗？番茄炒蛋（menemen）放不放洋葱？' },
          keywords: ['menemen', 'onion', 'egg', 'debate', '洋葱', '鸡蛋', '争论', '番茄炒蛋'],
          reply: [
            { en: 'You have been in the country two days and already you are starting a civil war. Families have stopped speaking over this.', zh: '您来这个国家才两天，就要挑起内战了。为了这个，有些人家连话都不说了。' },
            { en: 'With onion. At breakfast, if you insist, without. Anyone who tells you otherwise is entitled to his opinion and to open his own restaurant.', zh: '放。早餐的话，您非要不放也行。谁跟您说别的，那是他的自由，他也可以自己开家馆子去。' },
          ],
        },
      ],
    },
    {
      id: 'regulars',
      ask: { en: 'Who eats here?', zh: '来这儿吃饭的都是些什么人？' },
      keywords: ['regulars', 'customers', 'who', 'people', 'locals', 'neighbours', '熟客', '顾客', '什么人', '本地人', '街坊'],
      reply: [
        { en: 'The fishmongers, early, because they have been up since three. Then the shop people. The locksmith, the tailor, two ladies from the pharmacy who share one dessert and argue over it. A retired judge who has had the same table since before I bought the place.', zh: '卖鱼的来得最早，他们凌晨三点就起了。然后是开铺子的：锁匠，裁缝，药房的两位女士，两个人分一份甜点，还要为它拌嘴。还有一位退休法官，我盘下这家店之前，那张桌子就是他的。' },
        { en: 'I know what each one eats and what each one should not eat. The tailor has sugar. He asks for rice pudding, I tell him it is finished. It is not finished. His wife thanks me at the market.', zh: '谁爱吃什么、谁不该吃什么，我都有数。裁缝血糖高。他要米布丁，我就说卖完了。其实没卖完。他老婆在市场上碰见我，会跟我道谢。' },
      ],
      quote: { en: 'He asks for rice pudding, I tell him it is finished. It is not finished.', zh: '他要米布丁，我就说卖完了。其实没卖完。' },
    },
    {
      id: 'kadikoy-tips',
      ask: { en: 'What should I do in Kadıköy after lunch?', zh: '吃完饭，在卡德柯伊该去哪儿转转？' },
      keywords: ['kadikoy', 'after', 'do', 'see', 'walk', 'moda', 'recommend', 'where', '卡德柯伊', '饭后', '转转', '去哪', '莫达', '推荐'],
      reply: [
        { en: 'First, the pickle shop on the corner. One glass of the juice, for digestion. You will hate it. Drink it anyway.', zh: '先去街角的泡菜铺，来一杯泡菜汁，助消化。您会讨厌它的。照喝。' },
        { en: 'Then walk through the market slowly, the way you walk when you have already eaten and want nothing. That is the only honest way to see a market. And take the evening ferry back. The old city looks best from the water at sunset.', zh: '然后慢慢穿过市场，就用吃饱了、什么也不想买的那种步子。逛市场只有这样才看得真切。再坐傍晚的渡轮回去，日落时分的老城，从水上看最好。' },
      ],
    },
    {
      id: 'fancy',
      ask: { en: 'What do you think of modern restaurants?', zh: '您怎么看那些新派餐厅？' },
      keywords: ['modern', 'fancy', 'fine dining', 'chef', 'instagram', 'phone', 'photo', 'opinion', '新派', '高级', '主厨', '拍照', '手机', '看法'],
      reply: [
        { en: 'A boy from my town works in one across the water. He sent me a picture. One bean, on a black stone, with a flower on it. One. I looked a long time. I thought maybe the others were coming later.', zh: '我老家有个小伙子，在海对面一家这种馆子干活。他给我发了张照片：一块黑石板上摆着一颗豆子，上头放一朵花。就一颗。我看了很久，心想其余的豆子大概过一会儿才上。' },
        { en: 'I do not say it is wrong. I say a person should stand up from the table full, and with money left for the ferry. That is my whole philosophy. It fits on a napkin.', zh: '我不说那不对。我只说，人从桌边站起来的时候肚子该是饱的，兜里还该剩着坐渡轮的钱。我的全部哲学就这些，一张餐巾纸写得下。' },
      ],
      quote: { en: 'A person should stand up from the table full, and with money left for the ferry.', zh: '人从桌边站起来的时候肚子该是饱的，兜里还该剩着坐渡轮的钱。' },
    },
    {
      id: 'pilav-secret',
      ask: { en: 'Will you tell me the secret of your rice?', zh: '能告诉我您做米饭的秘诀吗？' },
      keywords: ['secret', 'rice', 'pilav', 'recipe', 'how', 'teach', '秘诀', '米饭', '抓饭', '做法', '教'],
      if: { minMet: 1 },
      reply: [
        { en: 'You came back, so you have the right to ask. Soak the rice in hot salted water for half an hour and wash it until the water runs clear. Butter, real butter. Turn the rice in it until it sounds like sand.', zh: '您是回头客了，有资格问。米用热盐水泡半个钟头，再淘到水清为止。黄油，要真黄油。把米放进去翻炒，炒到听着像沙子响。' },
        { en: 'Then the stock, the lid, and you do not lift that lid. Not to look, not to stir, not if the house is on fire. At the end, a clean cloth under the lid, ten minutes. The rice is resting. Let it rest. That is the secret. The secret is to leave it alone.', zh: '然后加高汤，盖上锅盖，这个盖子不许掀。不许看，不许搅，房子着火了也不许。最后在锅盖底下垫一块干净的布，焖十分钟。饭在歇着，让它歇。秘诀就这个：别去动它。' },
      ],
      quote: { en: 'The secret is to leave it alone.', zh: '秘诀就这个：别去动它。' },
    },
  ],
  fallback: [
    { en: 'I am a cook. Ask me something I can put on a plate.', zh: '我是个厨子。问点我能盛进盘子里的。' },
    { en: 'That I do not know. The judge at the back table knows everything; ask him, but only after he has finished his soup.', zh: '这个我不知道。后面那桌的法官什么都知道，您问他去，不过得等他把汤喝完。' },
    { en: 'Eat first. Questions are easier on a full stomach.', zh: '先吃。吃饱了问题就好办了。' },
  ],
  farewell: [
    { en: 'Afiyet olsun. May it do you good.', zh: 'Afiyet olsun，愿这顿饭对您有益。' },
    { en: 'Come before one tomorrow if you want the stuffed aubergine. After one I cannot help you.', zh: '明天想吃酿茄子就一点前来。过了一点，我也帮不了您。' },
    { en: 'Go well. And do not eat anywhere that has pictures of the food outside.', zh: '慢走。门口贴着菜品照片的馆子，一家也别进。' },
  ],
};

const defne: NpcDef = {
  id: 'defne',
  name: { en: 'Defne', zh: '德芙内' },
  role: { en: 'Architecture student with a sketchbook', zh: '带着速写本的建筑系学生' },
  bio: {
    en: 'Twenty-three, from İzmir, in her final year of architecture at Mimar Sinan. Shares a flat in Kadıköy with two flatmates and a cat nobody invited; draws buildings on site because photographs, she says, let you stop looking.',
    zh: '二十三岁，伊兹密尔人，在米马尔·希南大学读建筑系最后一年。和两个室友合租在卡德柯伊，外加一只不请自来的猫。她坚持在现场画建筑，说拍了照片人就不再看了。',
  },
  voice: 'Quick, ironic, curious; mixes architectural precision with student slang; laughs at herself; earnest when the subject is the city.',
  where: [
    { loc: 'galata', slots: ['afternoon', 'sunset'], x: 62, y: 62 },
    { loc: 'kadikoy', slots: ['evening'], x: 14, y: 54 },
  ],
  greet: {
    first: {
      en: 'Oh, sorry, am I in your photo? No? You are looking at the drawing. That is fine, people do. It is not finished, so the tower leans a bit. In my defence, the real one leans a bit too.',
      zh: '啊，抱歉，我挡着您拍照了吗？没有？哦，您是在看这张画。没关系，常有人看。还没画完，所以塔有点歪。我得替自己说一句：真塔也有点歪。',
    },
    again: [
      { en: 'Hey, it is you! Good timing, I need someone to tell me honestly whether this arch looks like an arch or a croissant.', zh: '嘿，是您！来得正好，我需要一个人说句实话：这个拱画得像拱，还是像牛角包？' },
      { en: 'You again. Still in the city? That is how it starts. People come for four days and then it is eleven years and they have a cat.', zh: '又是您。还没走？事情就是这么开头的。本来只待四天，一晃十一年过去，还养了只猫。' },
      { en: 'Oh good, the traveller. Sit on the step. I saved the shady bit, by which I mean nobody else wanted it.', zh: '太好了，旅行的人来了。坐台阶上吧，阴凉的那块我给您留着。意思是别人都不要那块。' },
    ],
    bySlot: {
      evening: { en: 'Hey! So you crossed over to our side. Welcome to the right continent. Pull up a stool, the tea is on me. The rakı is not, I am a student.', zh: '嘿！您到我们这边来了。欢迎来到正确的大洲。拉张凳子坐，茶我请。拉克酒不请，我是学生。' },
    },
    rain: { en: 'Get under here, the awning is big enough. I cannot draw in the rain anyway, the ink runs, and it does the building no favours.', zh: '快进来躲躲，这遮阳篷够大。反正下雨我也画不了，墨水一洇，画出来的楼就没法看了。' },
  },
  topics: [
    {
      id: 'drawing',
      ask: { en: 'What are you drawing?', zh: '你在画什么？' },
      keywords: ['draw', 'drawing', 'sketch', 'tower', 'galata', 'art', 'sketchbook', '画', '速写', '塔', '加拉塔', '本子'],
      reply: [
        { en: 'The tower, for about the fortieth time. Everybody thinks it is one thing. It is at least four. The bottom is Genoese, 1348. The upper floors are Ottoman repairs after fires. The windows got changed by whoever was in charge that century.', zh: '画塔，差不多第四十遍了。谁都以为它是一个整体，其实至少有四层来历。底座是1348年热那亚人的。上面几层是奥斯曼人在火灾之后修补的。窗户嘛，哪个世纪谁管事，谁就改一回。' },
        { en: 'And the pointy hat everyone loves was put back in the 1960s, in concrete, copied from old engravings. So the most “medieval” part is younger than my grandmother. I find that very Istanbul.', zh: '至于人人都爱的那顶尖帽子，是20世纪60年代照着老版画用混凝土重新安上去的。所以最有“中世纪味”的那部分，比我奶奶还年轻。我觉得这非常伊斯坦布尔。' },
      ],
      quote: { en: 'The most “medieval” part is younger than my grandmother. I find that very Istanbul.', zh: '最有“中世纪味”的那部分，比我奶奶还年轻。这非常伊斯坦布尔。' },
      follow: [
        {
          id: 'drawing-why',
          ask: { en: 'Why draw instead of taking a photo?', zh: '为什么不直接拍照，而要画呢？' },
          keywords: ['why', 'photo', 'camera', 'instead', 'look', '为什么', '拍照', '相机', '看'],
          reply: [
            { en: 'Because a photo takes a second and then you walk away. To draw a window you have to count the stones in the arch. You notice that one is a different colour because someone replaced it in, I do not know, 1790. Forty-five minutes of staring at one wall. It is the only way I ever really see anything.', zh: '因为拍照只要一秒，拍完人就走了。要画一扇窗，就得数清拱上有几块石头。然后你会发现有一块颜色不一样，那是有人在，不知道，1790年换上去的。盯着一面墙看四十五分钟。我只有这样才算真正看见了一样东西。' },
          ],
          quote: { en: 'A photo takes a second and then you walk away.', zh: '拍照只要一秒，拍完人就走了。' },
        },
      ],
    },
    {
      id: 'layers',
      ask: { en: 'Is the whole city patched together like that?', zh: '整座城市都是这样拼补起来的吗？' },
      keywords: ['layers', 'history', 'old', 'byzantine', 'ottoman', 'roman', 'reuse', 'cistern', 'architecture', '层', '历史', '拜占庭', '奥斯曼', '罗马', '建筑', '地下水宫'],
      reply: [
        { en: 'Completely. Nobody here ever threw away a good column. Go down into the Basilica Cistern near Hagia Sophia: three hundred and thirty-six columns holding up the roof, and they do not match. Different heights, different capitals, all taken from older temples. The short ones are propped up on blocks.', zh: '完全是。在这儿，没人舍得扔掉一根好柱子。你去圣索菲亚旁边的地下水宫看看：三百三十六根柱子撑着顶，却配不成套。高矮不一，柱头各式各样，全是从更老的神庙拆来的。矮的那些，底下垫着石块。' },
        { en: 'Two of the blocks are giant heads of Medusa. One is sideways and one is upside down. There are lovely theories about why. My professor says the builders needed a block that size and did not care which way up the monster went.', zh: '其中两块垫脚石是巨大的美杜莎头像，一个侧着放，一个倒着放。为什么这么放，有很多好听的说法。我教授说：工人正好缺那么大一块石头，至于妖怪哪头朝上，他们才懒得管。' },
      ],
      follow: [
        {
          id: 'layers-sinan',
          ask: { en: 'Your university is named after an architect?', zh: '你们大学是以一位建筑师命名的？' },
          keywords: ['sinan', 'architect', 'university', 'mosque', 'suleymaniye', 'dome', '希南', '建筑师', '大学', '清真寺', '苏莱曼尼耶', '圆顶'],
          reply: [
            { en: 'Mimar Sinan. Chief architect to three sultans, started as a military engineer building bridges, lived to nearly a hundred, built hundreds of things. He spent his whole career looking at Hagia Sophia and trying to answer it.', zh: '米马尔·希南。三任苏丹的首席建筑师，最初是修桥的军事工程师，活到将近一百岁，盖的东西数以百计。他一辈子都盯着圣索菲亚，想给它一个回应。' },
            { en: 'If you only go inside one mosque, skip the queues and climb to his Süleymaniye. It is calm, it is full of light, and his own tomb is a tiny thing on the street corner outside. He built for sultans and left himself a corner.', zh: '如果你只打算进一座清真寺，别去排长队，爬坡上他的苏莱曼尼耶。那里安静，满是光。他自己的墓就在外面的街角，小小的一座。他给苏丹盖了一辈子房子，只给自己留了一个角落。' },
          ],
          quote: { en: 'He built for sultans and left himself a corner.', zh: '他给苏丹盖了一辈子房子，只给自己留了一个角落。' },
        },
      ],
    },
    {
      id: 'cats',
      ask: { en: 'The cats here seem to own the street.', zh: '这里的猫好像才是这条街的主人。' },
      keywords: ['cat', 'cats', 'kitten', 'feed', 'animal', 'street', '猫', '小猫', '喂', '动物', '街猫'],
      reply: [
        { en: 'They do. That grey one is Müdür, “the Manager”. He inspects the music shops every morning and sleeps in the one that is selling worst, which the owners take personally.', zh: '就是它们的。那只灰的叫 Müdür，“经理”。它每天早上把乐器行挨家巡视一遍，然后挑生意最差的那家睡觉，老板们为这个很伤自尊。' },
        { en: 'See the little wooden houses on the pavement? The municipality builds some, people build the rest. I designed one for a studio project. Insulated, sloped roof, raised off the ground. It is the only building of mine that has ever been built, and the client bit me.', zh: '看见人行道上那些小木屋了吗？有些是市政府搭的，其余是居民自己做的。我有一次课程作业就设计了一个：带保温层，斜屋顶，底部架空。那是我至今唯一真正建成的作品，而甲方咬了我一口。' },
      ],
      effects: [{ t: 'culture', id: 'cats' }],
      quote: { en: 'It is the only building of mine that has ever been built, and the client bit me.', zh: '那是我至今唯一建成的作品，而甲方咬了我一口。' },
    },
    {
      id: 'living',
      ask: { en: 'What is it like to be a student here?', zh: '在这里当学生是什么感觉？' },
      keywords: ['student', 'live', 'living', 'rent', 'flat', 'expensive', 'life', 'commute', '学生', '生活', '房租', '合租', '贵', '通勤'],
      reply: [
        { en: 'Expensive and wonderful, in that order. Three of us share a flat in Kadıköy, fourth floor, no lift, and the rent goes up every time the landlord looks at the news. I do model-making for an office two days a week to pay for it.', zh: '又贵又好，先是贵，再是好。我们三个人在卡德柯伊合租，四楼，没电梯，房东每看一次新闻就涨一次房租。我每周去一家事务所做两天模型，挣这份房租。' },
        { en: 'But my commute to school is a ferry. Twenty minutes on the water with a tea and a simit, twice a day, past Topkapı Palace. I know people in other cities who pay a therapist for less.', zh: '可我上学的通勤方式是坐渡轮。每天两趟，每趟二十分钟，在水上喝着茶，啃着芝麻圈，从托普卡帕宫旁边开过去。我认识别的城市的人，花钱看心理医生，效果还不如这个。' },
      ],
      quote: { en: 'My commute is a ferry. I know people in other cities who pay a therapist for less.', zh: '我的通勤是坐渡轮。别的城市有人花钱看心理医生，效果还不如这个。' },
      follow: [
        {
          id: 'living-stay',
          ask: { en: 'Will you stay after you graduate?', zh: '毕业以后你会留下来吗？' },
          keywords: ['stay', 'graduate', 'future', 'leave', 'abroad', '留下', '毕业', '将来', '离开', '出国'],
          reply: [
            { en: 'Ask me on a different day and you get a different answer. Half my class is learning German. On the bad days, with the traffic and the rent and one more nice old building wrapped in scaffolding to become a hotel, I look at flights.', zh: '换一天问我，答案就不一样。我们班一半人在学德语。碰上糟心的日子，堵车，房租，又一栋好看的老楼被脚手架围起来要改成酒店，我就去查机票。' },
            { en: 'Then I take the evening ferry and the whole skyline is sitting there, and I think: who is going to draw all this if I go? It is a ridiculous reason to stay in a city. It is the one I have.', zh: '然后我坐上傍晚的渡轮，整条天际线就摆在那儿。我就想：我要是走了，这些谁来画？为这个留在一座城市，这理由挺可笑的。可我的理由就是这个。' },
          ],
        },
      ],
    },
    {
      id: 'izmir',
      ask: { en: 'You are not from Istanbul?', zh: '你不是伊斯坦布尔人？' },
      keywords: ['izmir', 'from', 'home', 'hometown', 'family', 'born', 'gevrek', '伊兹密尔', '哪里人', '老家', '家乡', '家人'],
      reply: [
        { en: 'İzmir, on the Aegean. Smaller, sunnier, everyone is calmer and a bit smug about it. My mother calls every Sunday to ask if I am eating, and whether Istanbul has made me rude yet.', zh: '伊兹密尔，在爱琴海边。城小一点，太阳多一点，人人都更悠闲，还为此有点得意。我妈每周日打电话来，问我有没有好好吃饭，再问伊斯坦布尔有没有把我变得没礼貌。' },
        { en: 'One warning. In İzmir a simit is called a gevrek. I asked for a gevrek my first week here and the man looked at me as if I had asked for a spaceship. I have adapted. I still think gevrek is the better word.', zh: '提醒你一件事。在伊兹密尔，simit 叫 gevrek。我来这儿的第一个星期跟人要 gevrek，摊主看我的表情，像是我要买一艘宇宙飞船。我已经入乡随俗了，可我还是觉得 gevrek 这个词更好。' },
      ],
    },
    {
      id: 'paris',
      ask: { en: 'Have you studied anywhere else?', zh: '你在别的地方念过书吗？' },
      keywords: ['paris', 'erasmus', 'abroad', 'study', 'france', 'europe', 'travel', '巴黎', '交换', '国外', '留学', '法国', '欧洲'],
      reply: [
        { en: 'One Erasmus semester in Paris. I thought I would be homesick, and instead I walked. Paris is one enormous finished drawing: same stone, same roof line, somebody decided everything. Here nobody decided anything, ever.', zh: '在巴黎做过一学期交换。我本以为会想家，结果光顾着走路了。巴黎是一张巨大的、已经画完的图：同样的石头，同样的屋顶线，一切都有人拿过主意。而这里，从来没人拿过任何主意。' },
        { en: 'I needed both. If you have not been, go and sit by the canal in the evening with a sandwich. Then come back here and tell me which mess you prefer.', zh: '这两样我都需要。你要是还没去过，去吧，傍晚带个三明治坐在运河边。然后回来告诉我，你更喜欢哪一种乱。' },
      ],
      effects: [{ t: 'suggest', city: 'paris' }],
    },
    {
      id: 'tourists',
      ask: { en: 'Where would you send a visitor?', zh: '你会建议游客去哪儿？' },
      keywords: ['where', 'visitor', 'tourist', 'recommend', 'go', 'see', 'local', 'tips', '游客', '推荐', '去哪', '建议', '本地'],
      reply: [
        { en: 'Honestly? See the big things, they are big for a reason. But then pick one ordinary neighbourhood and waste an afternoon in it. Cross to Kadıköy, walk through the market, keep going until the streets get quiet and you hit the sea.', zh: '说实话？大景点都去看，它们出名是有道理的。不过看完之后，挑一个普通的街区，在里面浪费一个下午。坐船去卡德柯伊，穿过市场，一直走，走到街上安静下来，走到海边。' },
        { en: 'There is a tea garden on the cliff there where nobody will try to sell you anything except tea. And look up, always. In this city the ground floor is a phone shop and the third floor is 1890.', zh: '那边悬崖上有个茶园，除了茶，没人会向你推销任何东西。还有，永远记得抬头看。在这座城市，一楼是手机店，三楼是1890年。' },
      ],
      quote: { en: 'In this city the ground floor is a phone shop and the third floor is 1890.', zh: '在这座城市，一楼是手机店，三楼是1890年。' },
    },
    {
      id: 'evening-drink',
      ask: { en: 'Is this where you spend your evenings?', zh: '你晚上都在这儿待着吗？' },
      keywords: ['evening', 'night', 'drink', 'raki', 'bar', 'friends', 'meyhane', '晚上', '喝', '拉克酒', '酒吧', '朋友'],
      if: { slots: ['evening'] },
      reply: [
        { en: 'When there is no deadline, yes. This street is our living room, because nobody’s actual living room fits more than three people. You order one tea, you sit four hours, nobody minds.', zh: '不赶图的时候，是的。这条街就是我们的客厅，因为谁家真正的客厅都坐不下三个人以上。点一杯茶，坐四个钟头，没人管你。' },
        { en: 'On good nights someone’s friend brings a guitar. On great nights the fishmonger’s uncle brings a bağlama and the whole lane sings songs older than the Republic, slightly wrong.', zh: '运气好的晚上，谁的朋友会带把吉他来。运气特别好的晚上，鱼贩的叔叔会抱来一把巴格拉玛琴，整条巷子一起唱比共和国还老的歌，唱得稍微有点走调。' },
      ],
    },
    {
      id: 'portrait',
      ask: { en: 'May I look through the sketchbook?', zh: '我能翻翻你的速写本吗？' },
      keywords: ['sketchbook', 'look', 'show', 'portrait', 'drew me', 'pages', '速写本', '翻', '看看', '画像'],
      if: { minMet: 1 },
      reply: [
        { en: 'Go ahead. Towers, towers, a very bad ferry, my flatmate asleep… ah. Yes. That one is you, from the other day. I draw people who stand still long enough.', zh: '翻吧。塔，塔，一艘画得很糟的渡轮，我室友在睡觉……啊，对。那张是你，前几天画的。站着不动够久的人，我都会画。' },
        { en: 'You were looking up at something with your mouth a little open. I am sorry. It is how everyone looks, the first week. It is why I like drawing visitors: you can still see the city.', zh: '当时你正仰头看着什么，嘴微微张着。对不住啊。头一个星期人人都是这副样子。所以我喜欢画外地人：这座城市，你们还看得见。' },
      ],
      effects: [{ t: 'note', text: { en: 'Defne had drawn me in her sketchbook: head back, looking up at Galata Tower, mouth slightly open.', zh: '德芙内的速写本里有一张我：仰着头看加拉塔塔，嘴微微张着。' } }],
      quote: { en: 'It is why I like drawing visitors: you can still see the city.', zh: '所以我喜欢画外地人：这座城市，你们还看得见。' },
    },
  ],
  fallback: [
    { en: 'No idea, sorry. I can tell you the century of any window on this street, and beyond that I am useless.', zh: '不知道，抱歉。这条街上随便哪扇窗是哪个世纪的我能告诉你，除此之外我一无是处。' },
    { en: 'Good question. I will pretend I am thinking about it while I finish this line.', zh: '好问题。我先把这根线画完，同时假装在思考。' },
    { en: 'Ask my professor. Actually do not, he will talk for two hours and you will miss your ferry.', zh: '问我教授吧。算了，别问，他会讲两个钟头，你会错过渡轮的。' },
  ],
  farewell: [
    { en: 'See you around. Look up!', zh: '回头见。记得抬头看！' },
    { en: 'Görüşürüz. If you see a grey cat who looks like he runs the place, say hello from me.', zh: 'Görüşürüz，再见。要是碰见一只一副当家模样的灰猫，替我问声好。' },
    { en: 'Bye! Mind the cobbles on the way down, they are older than both of us and have no mercy.', zh: '拜拜！下坡当心卵石路，它们比咱俩加起来都老，而且不留情面。' },
  ],
};

const npcs: NpcDef[] = [nermin, orhan, yusuf, hasan, defne];

/* ───────────────────────── food ───────────────────────── */

const venues: VenueDef[] = [
  {
    id: 'kahvalti',
    name: { en: 'Breakfast on the Terrace', zh: '露台早餐' },
    loc: 'hotel',
    host: 'nermin',
    intro: {
      en: 'Five tables under a striped awning, with the sea on one side and the minarets on the other. Nermin Hanım carries everything up three flights herself and will not hear of help.',
      zh: '条纹遮阳篷下摆着五张桌子，一边是海，一边是宣礼塔。所有东西都是内尔敏女士自己端上三层楼的，谁要帮忙她都不答应。',
    },
    seats: [
      {
        id: 'rail',
        label: { en: 'Table by the railing', zh: '栏杆边的桌子' },
        line: {
          en: 'You sit with the Marmara in front of you. A gull lands on the rail, looks at your olives, and is told off in Turkish from the kitchen door.',
          zh: '你面朝马尔马拉海坐下。一只海鸥落在栏杆上，盯着你的橄榄，厨房门口立刻传来一句土耳其语的训斥。',
        },
      },
      {
        id: 'corner',
        label: { en: 'Corner under the vine', zh: '葡萄藤下的角落' },
        line: {
          en: 'The vine is just coming into leaf and the light through it is green. Paşa has the other chair and does not offer it.',
          zh: '葡萄藤刚抽出新叶，透下来的光是绿的。另一把椅子归帕夏，它没有让座的意思。',
        },
      },
    ],
    minutes: 60,
    menu: [
      {
        id: 'serpme',
        name: { en: 'Full Turkish breakfast spread', zh: '土耳其早餐全席' },
        native: 'Serpme kahvaltı',
        price: 480,
        photo: 'serpme',
        slots: ['dawn', 'morning'],
        desc: {
          en: 'The table disappears under small plates: white cheese, aged kaşar, green and black olives, sliced tomato and cucumber, three jams, clotted cream with honey, a fried egg with sucuk still spitting in its little copper pan, and a basket of warm bread and simit.',
          zh: '桌面被小碟子铺满了：白奶酪、陈年卡沙尔奶酪、青橄榄和黑橄榄、番茄黄瓜片、三种果酱、淋了蜂蜜的凝脂奶油，小铜锅里的香肠煎蛋还在滋滋作响，再加一篮温热的面包和芝麻圈。',
        },
        note: {
          en: '“Serpme” means scattered, which is how the plates land. Nothing comes in courses; you take a little of everything, in any order, and the tea is refilled until you surrender.',
          zh: '“Serpme”是“撒开”的意思，碟子就是这么铺上桌的。没有上菜顺序，每样夹一点，先吃什么都行。茶一直续，续到你认输为止。',
        },
      },
      {
        id: 'menemen',
        name: { en: 'Menemen', zh: '土式番茄炒蛋' },
        native: 'Menemen',
        price: 240,
        photo: 'menemen',
        slots: ['dawn', 'morning'],
        desc: {
          en: 'Eggs barely set into soft tomato and long green peppers, brought to the table in the two-handled pan it was cooked in, red and loose and very hot.',
          zh: '鸡蛋半凝在炖软的番茄和细长青椒里，连着那只双耳小锅一起端上桌，红彤彤、软塌塌，烫得很。',
        },
        note: {
          en: 'You eat it with bread, not a fork: tear a piece and scoop. Whether onion belongs in it is a question that divides the nation, and Nermin Hanım’s position is that the guest decides and she judges silently.',
          zh: '吃它用面包，不用叉子：撕一块，直接舀。里面该不该放洋葱，是个分裂全国的问题。内尔敏女士的立场是：客人说了算，她只在心里打分。',
        },
      },
      {
        id: 'bal-kaymak',
        name: { en: 'Clotted cream and honey', zh: '凝脂奶油配蜂蜜' },
        native: 'Bal kaymak',
        price: 260,
        photo: 'bal-kaymak',
        slots: ['dawn', 'morning'],
        desc: {
          en: 'A thick white roll of kaymak, cream so dense it holds its shape, lying in a pool of dark mountain honey, with a warm simit to drag through both.',
          zh: '一卷厚厚的白色 kaymak，稠得能自己立住的奶油，卧在一汪深色的山花蜜里，旁边一个温热的芝麻圈，用来把两样一起刮起来吃。',
        },
        note: {
          en: 'Kaymak is skimmed from slowly heated buffalo milk and keeps for barely a day, so it has to be eaten where it is made. People cross the city for a good one.',
          zh: 'Kaymak 是从慢慢加热的水牛奶上撇下来的，放不过一天，所以只能在产地附近吃。为了一份好的，有人愿意横穿整座城市。',
        },
      },
      {
        id: 'cay',
        name: { en: 'Tea', zh: '红茶' },
        native: 'Çay',
        price: 30,
        photo: 'cay',
        desc: {
          en: 'A small tulip-shaped glass on a red and white saucer, the tea a clear dark red, two sugar cubes and a spoon that rings against the glass.',
          zh: '一只小小的郁金香形玻璃杯，垫着红白相间的小碟。茶色深红透亮，配两块方糖，小勺碰在杯壁上叮当响。',
        },
        note: {
          en: 'Hold the glass by the rim, since the waist is too hot. Say “açık” if you want it weaker, “koyu” for strong, and lay the spoon across the top when you have truly had enough.',
          zh: '捏着杯口拿，杯腰太烫。想喝淡的说“açık”，要浓的说“koyu”。真喝够了，就把小勺横放在杯口上。',
        },
      },
      {
        id: 'kahve',
        name: { en: 'Turkish coffee', zh: '土耳其咖啡' },
        native: 'Türk kahvesi',
        price: 110,
        photo: 'kahve',
        desc: {
          en: 'A tiny cup with a cap of fine foam, a glass of water, and one cube of rose lokum on the saucer. The coffee is thick, strong, and a third of the cup is grounds.',
          zh: '一只小杯，面上一层细密的泡沫，配一杯清水，碟子上一块玫瑰味软糖。咖啡又浓又稠，杯底三分之一是渣。',
        },
        note: {
          en: 'You say how sweet you want it before it is made: sade (none), orta (medium), şekerli (sweet). Sip the water first, stop when you reach the grounds, and if a friend is present, turn the cup over on the saucer to have your fortune read in them.',
          zh: '甜度要在煮之前说好：sade（不加糖）、orta（中等）、şekerli（甜）。先抿一口水，喝到渣就停。要是有朋友在，把杯子倒扣在碟子上，等着人家看渣给你算命。',
        },
      },
    ],
  },
  {
    id: 'mengenli',
    name: { en: 'Mengenli Lokantası', zh: '门根人家常菜馆' },
    loc: 'lokanta',
    host: 'hasan',
    intro: {
      en: 'You stand at the glass and point. A young man in a white jacket fills the plate, hands it over, and nods you towards a table. A basket of bread is already on it.',
      zh: '你站在玻璃柜前用手指。穿白上衣的小伙子把盘子盛满，递过来，朝一张桌子点点头。桌上的面包篮已经摆好了。',
    },
    seats: [
      {
        id: 'window',
        label: { en: 'By the window', zh: '靠窗' },
        line: {
          en: 'The window looks onto the market lane. A fishmonger across the way catches your eye, points at your plate and gives a thumbs up.',
          zh: '窗外就是市场的巷子。对面的鱼贩跟你对上了眼，指指你的盘子，竖了个大拇指。',
        },
      },
      {
        id: 'shared',
        label: { en: 'The long shared table', zh: '长条拼桌' },
        line: {
          en: 'You sit between a man in paint-spattered overalls and an old gentleman reading a newspaper. Both say “afiyet olsun” without looking up.',
          zh: '你坐在一个工装裤上溅满油漆的男人和一位看报的老先生中间。两人头也不抬，都说了一句“afiyet olsun”，祝你好胃口。',
        },
      },
    ],
    minutes: 40,
    menu: [
      {
        id: 'mercimek',
        name: { en: 'Red lentil soup', zh: '红扁豆汤' },
        native: 'Mercimek çorbası',
        price: 110,
        photo: 'mercimek',
        desc: {
          en: 'A steel bowl of smooth ochre soup with a swirl of butter stained red with pepper flakes, and a wedge of lemon on the rim.',
          zh: '一只不锈钢碗，赭黄色的汤细滑浓稠，面上一圈被辣椒碎染红的黄油，碗沿搁着一角柠檬。',
        },
        note: {
          en: 'The lemon is not a garnish; squeeze all of it in. This is the soup of every lokanta, bus station and mother in Turkey, eaten at any hour, including breakfast.',
          zh: '柠檬不是摆设，要整角挤进去。土耳其的每家饭馆、每个长途车站、每位妈妈都煮这道汤，什么钟点都能喝，早餐也行。',
        },
      },
      {
        id: 'kuru-fasulye',
        name: { en: 'White beans with rice', zh: '炖白豆配米饭' },
        native: 'Kuru fasulye, pilav',
        price: 260,
        photo: 'kuru-fasulye',
        desc: {
          en: 'Soft white beans in a brick-red sauce with a few shreds of beef, beside a mound of buttery rice in which every grain is separate. A dish of pickled peppers comes without asking.',
          zh: '砖红色的酱汁里卧着炖得绵软的白豆，夹着几丝牛肉，旁边一小堆黄油米饭，粒粒分明。一碟腌辣椒不用点，自己就来了。',
        },
        note: {
          en: 'Often called the real national dish. The beans go over the rice or beside it according to private conviction, with raw onion and pickles alongside.',
          zh: '常有人说这才是真正的“国菜”。豆子是浇在饭上还是放在旁边，各人有各人的信念，旁边再配生洋葱和泡菜。',
        },
      },
      {
        id: 'hunkar',
        name: { en: 'Lamb on smoked aubergine purée', zh: '茄泥炖羊肉（苏丹的心头好）' },
        native: 'Hünkar beğendi',
        price: 420,
        photo: 'hunkar',
        desc: {
          en: 'Cubes of lamb stewed with tomato until they give way at the touch of a fork, laid on a pale purée of fire-blackened aubergine beaten with milk, butter and cheese. The purée tastes faintly of smoke.',
          zh: '羊肉切块，和番茄一起炖到叉子一碰就散，铺在一层浅色的茄泥上。茄子先在明火上烧到焦黑，再和牛奶、黄油、奶酪一起搅打，吃起来带一点烟熏味。',
        },
        note: {
          en: 'The name means “the sovereign liked it”. Which sovereign, and on what occasion, depends on who is telling the story; it is a dish of the Ottoman palace kitchens that came down into the lokanta.',
          zh: '菜名的意思是“君主很满意”。是哪位君主、在什么场合，要看讲故事的是谁。这道菜出自奥斯曼宫廷的御膳房，后来才走进了街头的家常菜馆。',
        },
      },
      {
        id: 'karniyarik',
        name: { en: 'Stuffed aubergine', zh: '肉末酿茄子' },
        native: 'Karnıyarık',
        price: 290,
        photo: 'karniyarik',
        desc: {
          en: 'A whole aubergine, fried soft, slit down the middle and filled with minced meat, onion and tomato, with one green pepper laid along the top like a signature.',
          zh: '整根茄子先炸软，从中间划开，填进肉末、洋葱和番茄，顶上横着一根青椒，像签了个名。',
        },
        note: {
          en: 'The name means “split belly”. Its meatless cousin, cooked in olive oil and eaten cold, is called imam bayıldı, “the imam fainted”. Turkish cooking names its aubergines with feeling.',
          zh: '菜名直译是“开膛破肚”。它有个不放肉的表亲，用橄榄油烧，放凉了吃，叫 imam bayıldı，“伊玛目晕倒了”。土耳其菜给茄子起名字，向来很动感情。',
        },
      },
      {
        id: 'sutlac',
        name: { en: 'Baked rice pudding', zh: '烤米布丁' },
        native: 'Fırın sütlaç',
        price: 130,
        photo: 'sutlac',
        desc: {
          en: 'A shallow clay dish of cold, milky rice pudding with a dark, blistered skin from the oven, and a dusting of cinnamon if you nod when asked.',
          zh: '浅浅一只陶碟，冰凉的牛奶米布丁，表面烤出一层带焦斑的深色奶皮。问你要不要肉桂粉时点个头，就给你撒上。',
        },
        note: {
          en: 'A milk-pudding shop, the muhallebici, is its own institution in Istanbul. In a lokanta the sütlaç is made in the morning and when the tray is gone, it is gone.',
          zh: '在伊斯坦布尔，专卖奶冻甜品的 muhallebici 自成一个行当。饭馆里的米布丁是早上做的，一盘卖完就真的没有了。',
        },
      },
    ],
  },
];

/* ───────────────────────── rides ───────────────────────── */

const rides: RideDef[] = [
  {
    id: 'airport-metro',
    name: { en: 'From the airport to Sirkeci', zh: '从机场到锡尔凯吉' },
    frames: [
      {
        photo: 'airport',
        ambience: 'airport',
        caption: {
          en: 'Istanbul Airport is a vast curved hall of glass and steel, out among the forests near the Black Sea coast; the walk to the metro alone takes a quarter of an hour.',
          zh: '伊斯坦布尔机场是一座巨大的弧形玻璃钢铁大厅，远在黑海岸边的林地里。光是走到地铁站就要一刻钟。',
        },
      },
      {
        photo: 'metro-m11',
        ambience: 'metro',
        caption: {
          en: 'The M11 runs fast and almost empty under the hills, and around you people are already phoning home to say they have landed and yes, they have eaten.',
          zh: 'M11地铁在山丘底下开得飞快，车厢几乎是空的。周围的人已经在给家里打电话：落地了，对，吃过了。',
        },
      },
      {
        photo: 'halic-bridge',
        ambience: 'metro',
        caption: {
          en: 'You change lines, and without warning the train comes out of the tunnel onto a bridge over the Golden Horn: water on both sides, and a ridge of domes and minarets ahead.',
          zh: '换乘之后，列车毫无预兆地钻出隧道，上了横跨金角湾的桥：两边是水，前方的山脊上是一排圆顶和宣礼塔。',
        },
      },
      {
        photo: 'sirkeci',
        ambience: 'station',
        caption: {
          en: 'One last change, a long escalator up from the Marmaray, and you are standing in front of the old Orient Express terminus with gulls crying overhead.',
          zh: '最后再换一次车，从马尔马雷线坐一段很长的扶梯上来，你就站在了东方快车的老终点站前，头顶是海鸥的叫声。',
        },
      },
    ],
  },
  {
    id: 'bosphorus-ferry',
    name: { en: 'The ferry between Europe and Asia', zh: '往返欧亚之间的渡轮' },
    frames: [
      {
        photo: 'ferry-deck',
        ambience: 'ferry',
        caption: {
          en: 'A deckhand throws off the rope, the engine shudders, and the ferry backs out from the pier, towing a cloud of gulls.',
          zh: '水手解开缆绳，发动机一阵颤动，渡轮退出码头，身后拖着一大群海鸥。',
        },
      },
      {
        photo: 'ferry-tea',
        ambience: 'ferry',
        caption: {
          en: 'A man comes round the benches with a tray, calling “çaaay”; you take a glass and warm your hands on it, while someone at the rail throws pieces of simit for the gulls to catch in mid-air.',
          zh: '一个男人端着托盘在长椅间走过，拖着长音喊“çaaay”。你要了一杯茶，捧在手里取暖。栏杆边有人把芝麻圈掰碎了往外扔，海鸥在半空里接住。',
        },
      },
      {
        photo: 'ferry-skyline',
        ambience: 'sea',
        caption: {
          en: 'In mid-channel the old city lies along the horizon like a line of handwriting: Topkapı Palace on its point, then Hagia Sophia, then the Blue Mosque, with tankers sliding between you and them.',
          zh: '船到海峡中间，老城像一行手写的字横在天边：岬角上的托普卡帕宫，然后是圣索菲亚，然后是蓝色清真寺。油轮从你和它们之间缓缓滑过。',
        },
        seconds: 7,
      },
      {
        photo: 'haydarpasa',
        ambience: 'ferry',
        caption: {
          en: 'On the Asian side, Haydarpaşa station stands with its feet in the water, a German castle of a building from which trains once left for Baghdad.',
          zh: '亚洲一侧，海达尔帕夏火车站的墙脚就泡在水里。这座德国城堡式的建筑，从前有火车从这里开往巴格达。',
        },
      },
    ],
  },
  {
    id: 'tram-t1',
    name: { en: 'The T1 tram through the old city', zh: '穿过老城的T1电车' },
    frames: [
      {
        photo: 'tram-t1',
        ambience: 'station',
        caption: {
          en: 'The tram arrives full and somehow takes everyone anyway; the doors close on a chorus of “pardon”, and the bell rings twice.',
          zh: '电车进站时已经满了，可不知怎么所有人还是挤了上去。车门在一片“pardon”声里合上，铃响了两下。',
        },
      },
      {
        photo: 'tram-gulhane',
        ambience: 'train',
        caption: {
          en: 'It squeals round the long bend beside the wall of Gülhane Park, so close to the shopfronts that you can read the price of baklava through the window.',
          zh: '电车尖叫着拐过居尔哈内公园墙边那道长弯，离店铺近得隔着车窗就能看清果仁蜜饼的价钱。',
        },
      },
    ],
  },
];

/* ───────────────────────── events ───────────────────────── */

const events: EventDef[] = [
  {
    id: 'ist-ezan',
    if: { slots: ['sunset'], locs: ['sultanahmet', 'hotel'] },
    chance: 0.5,
    once: true,
    text: {
      en: 'A loudspeaker crackles, and a man’s voice rises from the Blue Mosque, slow and ornate. He stops. From Hagia Sophia another voice answers with the next line. Then further off a third and a tenth join, a beat behind each other, until the whole evening sky is full of the same words.',
      zh: '扩音器沙沙响了一下，一个男人的嗓音从蓝色清真寺升起来，缓慢而婉转。他停住了。圣索菲亚那边，另一个声音接上了下一句。接着更远的地方，第三个、第十个声音陆续加入，一个比一个慢半拍，整片黄昏的天空里都是同样的词句。',
    },
    choices: [
      {
        label: { en: 'Stand still and listen to the end', zh: '站着不动，听到最后' },
        result: {
          en: 'It lasts about four minutes. Around you a few people walk towards the mosque; most carry on eating corn. A gull lands on the fountain. When the last voice fades the square seems, for a moment, to be holding its breath.',
          zh: '前后大约四分钟。身边有几个人朝清真寺走去，更多的人继续啃玉米。一只海鸥落在喷泉上。最后一个声音消散时，广场仿佛屏住了一瞬的呼吸。',
        },
        effects: [
          { t: 'culture', id: 'ezan' },
          { t: 'time', minutes: 5 },
          { t: 'note', text: { en: 'Sunset call to prayer in Sultanahmet: two muezzins answering each other across the square, then the whole city joining in.', zh: '苏丹艾哈迈德的昏礼宣礼：两位宣礼员隔着广场一唱一和，然后整座城市都加了进来。' } },
        ],
      },
      {
        label: { en: 'Keep walking, with the sound all around', zh: '继续走，让声音包围着你' },
        result: {
          en: 'You walk on through it. The sound follows you down the street and round the corner, the way weather does.',
          zh: '你在这声音里继续往前走。它跟着你走过整条街，拐过街角，像天气一样。',
        },
        effects: [{ t: 'culture', id: 'ezan' }],
      },
    ],
  },
  {
    id: 'ist-bazaar-tea',
    if: { slots: ['morning', 'afternoon'], locs: ['bazaar'] },
    chance: 0.35,
    once: true,
    text: {
      en: 'You stop for a moment too long in front of a shop selling copper pots. The owner, an old man in a cardigan, does not try to sell you anything. He pulls out a stool, says “otur, otur”, sit, and holds up two fingers to a passing boy with a tea tray.',
      zh: '你在一家铜壶铺前多站了一会儿。店主是位穿开衫的老人，他什么也没向你推销，只拉出一张凳子，说“otur, otur”，坐，坐，又朝托着茶盘路过的男孩竖起两根手指。',
    },
    choices: [
      {
        label: { en: 'Sit down and drink the tea', zh: '坐下来喝茶' },
        result: {
          en: 'You have perhaps ten words in common. He shows you a photograph of his grandchildren; you show him a photograph of your street at home. He studies it seriously and says “güzel”, beautiful. When you reach for your wallet he looks genuinely offended.',
          zh: '你们俩能互相听懂的词大概只有十个。他给你看孙辈的照片，你给他看你家那条街的照片。他认真端详了一阵，说“güzel”，好看。你伸手掏钱包时，他是真的不高兴了。',
        },
        effects: [
          { t: 'time', minutes: 15 },
          { t: 'culture', id: 'cay' },
          { t: 'note', text: { en: 'A coppersmith in the Grand Bazaar gave me tea and would not hear of payment. We spoke ten words and understood each other fine.', zh: '大巴扎里一位铜匠请我喝茶，怎么也不肯收钱。我们只说了十个词，却聊得很明白。' } },
        ],
      },
      {
        label: { en: 'Thank him, hand on heart, and move on', zh: '手按胸口道谢，继续往前走' },
        result: {
          en: 'You put your right hand on your chest and bow your head slightly, the way you have seen people do. He does the same, smiling, and waves you on.',
          zh: '你学着别人的样子，右手按在胸口，微微低一下头。他笑着回了同样的礼，挥手让你走。',
        },
      },
    ],
  },
  {
    id: 'ist-cat-lap',
    if: { locs: ['gulhane', 'galata', 'kadikoy', 'zincirli'], weather: ['clear', 'cloudy'] },
    chance: 0.3,
    once: true,
    text: {
      en: 'You sit down on a low wall to rest your feet. A tortoiseshell cat appears from nowhere, walks along the wall, steps onto your lap without asking, turns round once and goes to sleep.',
      zh: '你在一段矮墙上坐下来歇脚。一只玳瑁猫不知从哪儿冒出来，沿着墙走过来，招呼也不打就踩上你的腿，转了一圈，睡了。',
    },
    choices: [
      {
        label: { en: 'Stay exactly where you are', zh: '一动不动地坐着' },
        result: {
          en: 'A passing woman looks at you, looks at the cat, and says something that clearly means “well, you live here now”. Twenty minutes later the cat wakes, stretches, and leaves without a word of thanks.',
          zh: '一位路过的女士看看你，又看看猫，说了句话，意思显然是“行了，你就在这儿住下吧”。二十分钟后猫醒了，伸个懒腰，一声谢也没有就走了。',
        },
        effects: [
          { t: 'time', minutes: 20 },
          { t: 'culture', id: 'cats' },
          { t: 'note', text: { en: 'An Istanbul cat chose my lap for a nap. I did not move for twenty minutes and was glad to be of use.', zh: '一只伊斯坦布尔的猫选中了我的腿打盹。我二十分钟没敢动，并且很高兴自己派上了用场。' } },
        ],
      },
      {
        label: { en: 'Lift the cat gently down', zh: '轻轻把猫抱下去' },
        result: {
          en: 'The cat allows this, with a look. She resettles on the warm patch of wall where you were sitting, which may have been the plan all along.',
          zh: '猫瞥了你一眼，算是准了。它在你刚坐热的那块墙面上重新趴下，也许它打的本来就是这个主意。',
        },
      },
    ],
  },
  {
    id: 'ist-rain-umbrella',
    if: { weather: ['rain'], locs: ['eminonu', 'galata', 'sultanahmet', 'kadikoy'] },
    chance: 0.4,
    once: true,
    text: {
      en: 'The rain gets heavier. Within a minute, as if they had been waiting in the walls, men appear on every corner with armfuls of umbrellas, calling “şemsiye, şemsiye!” Yesterday the same men were selling sunglasses.',
      zh: '雨大了起来。不出一分钟，每个街角都冒出抱着一大捆伞的人，好像他们一直就等在墙里似的，喊着“şemsiye, şemsiye!”雨伞，雨伞！昨天，同样是这些人，卖的还是太阳镜。',
    },
    choices: [
      {
        label: { en: 'Buy an umbrella (₺150)', zh: '买一把伞（₺150）' },
        result: {
          en: 'It is transparent, with a white handle, and one spoke gives up at the first gust. It keeps your head dry, more or less, and you feel like a resident.',
          zh: '透明的伞面，白色的伞柄，第一阵风刮来就有一根伞骨罢了工。它好歹能遮住你的头，你觉得自己像个本地居民了。',
        },
        effects: [{ t: 'spend', amount: 150 }],
      },
      {
        label: { en: 'Wait it out in a doorway', zh: '在门洞里等雨小' },
        result: {
          en: 'You share the doorway with a delivery rider and a wet dog. The rider offers you half his simit. The rain eases after a quarter of an hour, as someone told you it would.',
          zh: '你和一个外卖骑手、一条湿漉漉的狗挤在同一个门洞里。骑手把他的芝麻圈掰了一半给你。过了一刻钟雨小了，果然像有人跟你说过的那样。',
        },
        effects: [{ t: 'time', minutes: 15 }],
      },
    ],
  },
  {
    id: 'ist-balik-ekmek',
    if: { slots: ['sunset', 'evening'], locs: ['eminonu'] },
    chance: 0.4,
    once: true,
    text: {
      en: 'Three gilded boats are tied to the quay, rocking hard in the ferry wash, and on each one men are grilling mackerel fillets over long hotplates, keeping their balance like surfers. They slide the fish into half loaves of bread and pass them up to the crowd.',
      zh: '岸边系着三条描金的船，被渡轮的尾浪颠得直晃。每条船上都有人在长铁板上煎鲭鱼片，像冲浪手一样稳住身子。他们把鱼夹进半条面包里，递给岸上的人群。',
    },
    choices: [
      {
        label: { en: 'Buy a fish sandwich (₺150)', zh: '买一份鱼肉三明治（₺150）' },
        result: {
          en: 'Balık ekmek: hot fish, raw onion, lettuce, a squeeze of lemon from a bottle on the table. You eat it on a stool the height of your shin, watching the bridge lights come on. There are bones. Nobody minds.',
          zh: 'Balık ekmek，鱼夹面包：热鱼、生洋葱、生菜，桌上的瓶子里挤点柠檬汁。你坐在一张只到小腿高的凳子上吃，看桥上的灯亮起来。鱼里有刺，没人在意。',
        },
        effects: [
          { t: 'spend', amount: 150 },
          { t: 'time', minutes: 15 },
          { t: 'note', text: { en: 'Ate balık ekmek at Eminönü, from a boat that would not hold still, as the lights came on along Galata Bridge.', zh: '在艾米诺努吃了鱼夹面包，是从一条晃个不停的船上买的，那时加拉塔大桥的灯正一盏盏亮起来。' } },
        ],
      },
      {
        label: { en: 'Just watch the cooks keep their balance', zh: '只看看厨子们怎么站稳' },
        result: {
          en: 'A ferry passes and the boats heave. Not one fillet leaves the hotplate. The cooks do not even look up.',
          zh: '一艘渡轮开过，三条船猛地一掀。铁板上一片鱼也没滑出去，厨子们连头都没抬。',
        },
      },
    ],
  },
];

/* ───────────────────────── culture ───────────────────────── */

const culture: Record<string, CultureCard> = {
  ezan: {
    title: { en: 'Ezan, the call to prayer', zh: '宣礼（Ezan）' },
    text: {
      en: 'Five times a day, at hours that shift with the sun, a muezzin calls the faithful to prayer from each mosque. It is a live human voice, sung in Arabic, and in the Istanbul tradition each of the five calls has its own musical mode, so that a trained ear can tell the time of day from the melody. Nobody is expected to stop what they are doing, though many lower the radio.',
      zh: '一天五次，时刻随太阳推移，每座清真寺的宣礼员都会召唤信众礼拜。那是真人现场用阿拉伯语吟唱的。按伊斯坦布尔的传统，五次宣礼各用一种不同的调式，内行人光听旋律就知道是什么时辰。没人要求你停下手里的事，不过很多人会把收音机调小。',
    },
  },
  cay: {
    title: { en: 'Çay and the tulip glass', zh: '红茶与郁金香杯' },
    text: {
      en: 'Turkish tea is brewed strong in the top of a double pot and thinned to taste with hot water from the bottom. It is served in a small waisted glass so that you can judge the colour, and held by the rim. Tea became the national drink only in the twentieth century, when it was planted on the rainy Black Sea slopes around Rize; today a shop, a ferry or a conversation without it is hard to imagine.',
      zh: '土耳其红茶用双层壶煮：上层是浓茶，下层是开水，浓淡各人自己兑。茶盛在收腰的小玻璃杯里，为的是看得清茶色，喝的时候捏着杯口。茶成为“国饮”其实是20世纪的事，那时里泽一带多雨的黑海山坡开始种茶。如今没有茶的店铺、渡轮或者聊天，都很难想象。',
    },
  },
  cats: {
    title: { en: 'The cats of Istanbul', zh: '伊斯坦布尔的猫' },
    text: {
      en: 'Hundreds of thousands of cats live on the streets of Istanbul, and they are neither strays nor pets. They belong to a street, a shop or a ferry pier, and the people there feed them, name them and build them small houses against the winter. Shopkeepers let them sleep on the merchandise. To shoo away a cat here would be thought bad manners.',
      zh: '伊斯坦布尔的街头住着几十万只猫，它们既不算流浪猫，也不算家猫。它们属于某条街、某家铺子、某个渡轮码头，那里的人喂它们，给它们起名字，入冬前替它们搭小屋。店主由着它们睡在货品上。在这里赶猫，会被看作没教养。',
    },
  },
  han: {
    title: { en: 'Hans, the merchants’ inns', zh: '汗：商人的客栈' },
    text: {
      en: 'A han is a city caravanserai: a courtyard behind a single gate, with stables and storerooms below and rooms above, where travelling merchants lodged with their goods. Dozens survive in the streets around the Grand Bazaar, most now filled with workshops and wholesalers. Step through an unpromising archway in this district and there is often a courtyard, a tree and a tea-maker behind it.',
      zh: '“汗”（han）是城里的商队客栈：一道大门后面围着一个院子，楼下是马厩和库房，楼上是房间，行商带着货物在这里落脚。大巴扎周围的街巷里还留着几十座，如今大多成了作坊和批发铺。在这一带，钻进一道不起眼的拱门，后面常常就有一个院子、一棵树和一个煮茶的人。',
    },
  },
  lokanta: {
    title: { en: 'The esnaf lokantası', zh: '手艺人饭馆' },
    text: {
      en: 'A lokanta cooks home dishes in quantity each morning and keeps them warm in trays at the front: stews, beans, stuffed vegetables, rice. There is usually no menu. You look, point, and may ask for half portions of two things. Prices are modest, bread is free, and the best dishes are gone by early afternoon, so locals eat lunch on the early side.',
      zh: '这类饭馆每天早上大批量做家常菜，一格一格保温摆在门口：炖菜、豆子、酿蔬菜、米饭。通常没有菜单，看一看，指一指，还可以两样各要半份。价钱实在，面包免费，最好的菜午后不久就卖光，所以本地人午饭吃得偏早。',
    },
  },
  lale: {
    title: { en: 'Lale, the Ottoman tulip', zh: '郁金香（Lale）' },
    text: {
      en: 'The tulip reached Holland from the Ottoman lands in the sixteenth century, and its European name probably comes from “tülbent”, a turban. The flower the Ottomans prized was slender, with petals drawn out into points like daggers; you can see it on İznik tiles and embroidered kaftans. A stretch of the early 1700s is still called the Tulip Era. Each April the city plants millions of bulbs in its parks and on its roundabouts.',
      zh: '郁金香是16世纪从奥斯曼的土地传到荷兰的，它在欧洲语言里的名字，多半来自“tülbent”，也就是缠头巾。奥斯曼人推崇的品种花形细长，花瓣抽成匕首般的尖。伊兹尼克瓷砖和刺绣长袍上的就是它。18世纪初有一段岁月至今还被称作“郁金香时代”。每年四月，全城的公园和环岛都会种下数百万颗球茎。',
    },
  },
  nazar: {
    title: { en: 'Nazar boncuğu, the blue eye', zh: '蓝眼睛（Nazar boncuğu）' },
    text: {
      en: 'The blue glass eye guards against nazar, the harm done by an envious or over-admiring glance. It is pinned to babies’ clothes, hung in doorways and taxis, and set into the walls of new buildings. If one cracks, it is said to have done its work and is replaced. People who praise a child or a new car will add “maşallah” for the same reason.',
      zh: '这只蓝玻璃眼睛是用来挡“nazar”的：别人嫉妒的、或者夸得太过的一瞥所带来的晦气。它被别在婴儿的衣服上，挂在门口和出租车里，嵌进新房子的墙。要是哪一枚裂了，人们就说它尽了职，再换一枚新的。夸孩子或者夸新车的时候，人们会补一句“maşallah”，也是同一个道理。',
    },
  },
};

/* ───────────────────────── photos ───────────────────────── */

const photos: Record<string, string> = {
  'sirkeci': 'Sirkeci railway station Istanbul, historic 1890 facade with brick arches and round stained-glass windows, daytime, landscape',
  'hotel-terrace': 'Rooftop terrace in Sultanahmet Istanbul with tables, view over tiled rooftops to the Sea of Marmara with ships at anchor, landscape',
  'window': 'View over old rooftops of Sultanahmet Istanbul towards the Blue Mosque minarets and the Sea of Marmara, morning light, landscape',
  'sultanahmet': 'Sultanahmet Square Istanbul in spring, fountain and tulip beds with the Blue Mosque (Sultan Ahmed Mosque) behind, daytime, landscape',
  'sultanahmet-night': 'Blue Mosque (Sultan Ahmed Mosque) Istanbul illuminated at night seen from Sultanahmet Square with fountain, landscape',
  'hagia-sophia': 'Hagia Sophia Istanbul exterior, dome, buttresses and minarets, seen from Sultanahmet park, daytime, landscape',
  'gulhane': 'Gülhane Park Istanbul in April, avenue of tall plane trees with beds of tulips in bloom, landscape',
  'setustu': 'View of the Bosphorus and Asian shore from the tea garden terrace at the tip of Gülhane Park (Setüstü Çay Bahçesi) Istanbul, landscape',
  'bazaar': 'Grand Bazaar (Kapalıçarşı) Istanbul interior, vaulted painted ceiling over a main shopping street with hanging lamps, landscape',
  'zincirli': 'Zincirli Han courtyard in the Grand Bazaar Istanbul, pink two-storey arcaded walls, tree and cobblestones, landscape',
  'eminonu': 'Eminönü waterfront Istanbul, passenger ferries at the piers with the New Mosque (Yeni Cami) behind, daytime, landscape',
  'eminonu-sunset': 'Fishermen with rods on Galata Bridge Istanbul at sunset, silhouettes of mosques on the skyline, landscape',
  'eminonu-night': 'Galata Bridge and Golden Horn Istanbul at night, lit restaurants under the bridge, reflections on water, landscape',
  'kadikoy': 'Kadıköy market street (Kadıköy Çarşı) Istanbul, fishmonger stalls with red trays and awnings on a pedestrian lane, daytime, landscape',
  'kadikoy-night': 'Kadıköy Istanbul at night, narrow pedestrian street with restaurant tables, lights and awnings, landscape',
  'lokanta': 'Esnaf lokantası in Turkey, steam table counter with steel trays of stews, beans and rice behind glass, landscape',
  'galata': 'Galata Tower Istanbul seen up a steep cobbled street between old apartment buildings, daytime, landscape',
  'galata-night': 'Galata Tower Istanbul illuminated at night seen from a narrow street, landscape',
  'istiklal-tram': 'Red nostalgic tram on İstiklal Avenue Istanbul, Taksim–Tünel line, pedestrians around, landscape',
  'airport': 'Istanbul Airport (IST) terminal interior, vast vaulted ceiling over the departures hall, landscape',
  'metro-m11': 'Istanbul Metro train at an underground station platform, modern, few passengers, landscape',
  'halic-bridge': 'Golden Horn Metro Bridge (Haliç Metro Köprüsü) Istanbul with Süleymaniye Mosque on the skyline behind, landscape',
  'ferry-deck': 'Istanbul passenger ferry (vapur) leaving the pier with seagulls flying behind the stern, landscape',
  'ferry-tea': 'Glass of Turkish tea on the deck or rail of an Istanbul ferry with the Bosphorus behind, landscape',
  'ferry-skyline': 'Istanbul historic peninsula skyline seen from a ferry on the Bosphorus: Topkapı Palace, Hagia Sophia and Blue Mosque, landscape',
  'haydarpasa': 'Haydarpaşa railway station Istanbul seen from the water, neo-renaissance building on the shore, landscape',
  'tram-t1': 'Istanbul T1 modern tram in Sultanahmet with historic buildings beside the track, landscape',
  'tram-gulhane': 'Istanbul T1 tram on the curved street beside the Gülhane Park wall near Alemdar, old shopfronts, landscape',
  'serpme': 'Turkish breakfast spread (serpme kahvaltı) on a table: cheeses, olives, tomatoes, cucumbers, jams, eggs, simit and tea, overhead or landscape',
  'menemen': 'Menemen, Turkish scrambled eggs with tomato and green pepper in a two-handled copper pan, with bread, landscape',
  'bal-kaymak': 'Bal kaymak, Turkish clotted cream with honey on a plate, with bread or simit, landscape',
  'cay': 'Turkish tea in a tulip-shaped glass on a red and white saucer with sugar cubes, close-up, landscape',
  'kahve': 'Turkish coffee in a small cup with foam, glass of water and a piece of lokum on a tray, landscape',
  'mercimek': 'Mercimek çorbası, Turkish red lentil soup in a bowl with a lemon wedge and red pepper butter, landscape',
  'kuru-fasulye': 'Kuru fasulye with pilav, Turkish white bean stew served beside buttered rice with pickles, landscape',
  'hunkar': 'Hünkar beğendi, lamb stew on smoked aubergine purée, on a plate, landscape',
  'karniyarik': 'Karnıyarık, Turkish aubergine stuffed with minced meat, topped with green pepper and tomato, landscape',
  'sutlac': 'Fırın sütlaç, Turkish baked rice pudding in a clay dish with a browned top, landscape',
};

/* ───────────────────────── city ───────────────────────── */

const city: CityDef = {
  id: 'istanbul',
  name: { en: 'Istanbul', zh: '伊斯坦布尔' },
  country: { en: 'Türkiye', zh: '土耳其' },
  tagline: {
    en: 'Tea on the ferry, gulls overhead, and fifteen centuries along the skyline.',
    zh: '渡轮上一杯茶，头顶是海鸥，天际线上排着一千五百年。',
  },
  intro: {
    en: 'A city built on both shores of a strait, where a Roman column, a Byzantine dome, an Ottoman fountain and a phone shop can share one street corner. In spring the parks fill with tulips and the Bosphorus hills turn purple with Judas trees. Life here runs on small glasses of tea, on ferries, and on a long tradition of feeding whoever sits down, cats included.',
    zh: '一座横跨海峡两岸的城市，罗马石柱、拜占庭圆顶、奥斯曼水泉和手机店可以挤在同一个街角。春天，公园里开满郁金香，海峡两岸的山坡被紫荆染成紫色。这里的日子靠一小杯一小杯的茶和一班一班的渡轮往前走，还有一条老规矩：谁坐下来，就得让谁吃饱，猫也算在内。',
  },
  lat: 41.01,
  lon: 28.97,
  currency: { code: 'TRY', symbol: '₺', perUsd: 34 },
  climate: { cloudy: 0.25, rain: 0.18, fog: 0.05, snow: 0 },
  music: 'oud',
  hub: { en: 'Istanbul Airport (IST)', zh: '伊斯坦布尔机场（IST）' },
  arrivalLoc: 'sirkeci',
  arrivalRide: 'airport-metro',
  lodgingLoc: 'hotel',
  lodgingRate: 2600,
  locations,
  npcs,
  venues,
  rides,
  events,
  culture,
  photos,
};

export default city;
