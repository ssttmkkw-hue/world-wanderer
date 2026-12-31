/**
 * Paris in early April. Base camp is a small hotel behind the Panthéon in the 5th;
 * the city is walked outward from there: market street, garden, river, island, Louvre, the hill.
 */
import type {
  CityDef, CultureCard, EventDef, L, LocationDef, NpcDef, RideDef, VenueDef,
} from '../../core/types';

const t = (en: string, zh: string): L => ({ en, zh });

/* ───────────────────────── locations ───────────────────────── */

const locations: LocationDef[] = [
  {
    id: 'hotel',
    name: t('Hôtel Lhomond, Room 52', '洛蒙旅馆 52 号房'),
    kind: 'lodging',
    photo: 'hotel-room',
    desc: t(
      'A fifth-floor room barely wider than its bed, with a tall French window and a radiator that ticks as it warms. The street below is quiet enough that you can hear one pair of heels cross it.',
      '六楼的小房间，比床宽不了多少，一扇落地长窗，暖气片热起来时嗒嗒作响。楼下的街很静，有人穿着高跟鞋走过，你能一步一步听清。',
    ),
    descBy: {
      dawn: t(
        'Grey light comes in around the shutters. Somewhere below, a metal blind goes up and a delivery van idles, then nothing again.',
        '灰白的光从百叶窗的缝里渗进来。楼下不知哪家店拉起了铁卷帘，一辆送货车停了一会儿，然后又静下来。',
      ),
      sunset: t(
        'The low sun has found the room at last and lies across the bed in one orange stripe. The roofs outside have turned the colour of pewter.',
        '西斜的太阳总算照进了房间，在床上横着一道橘色。窗外的屋顶成了锡器的颜色。',
      ),
      night: t(
        'The lamp makes a small yellow room inside the dark one. Through the wall, very faintly, someone is running a bath.',
        '台灯在黑暗里圈出一小块黄色的房间。隔着墙，隐约听见有人在放洗澡水。',
      ),
    },
    descWeather: {
      rain: t(
        'Rain is drumming on the zinc just above your ceiling, a sound like dried peas poured slowly into a pan. It is a very good room to be inside.',
        '雨点打在头顶的锌皮屋顶上，像有人把干豌豆慢慢倒进锅里。这种时候，待在这间屋里再好不过。',
      ),
    },
    ambience: 'room',
    map: { x: 44, y: 84 },
    links: [
      { to: 'place', mode: 'walk', minutes: 4 },
      { to: 'luxembourg', mode: 'walk', minutes: 11 },
    ],
    hotspots: [
      {
        id: 'window', x: 12, y: 40, photo: 'window-rooftops', culture: 'zinc',
        label: t('Open the window', '推开窗'),
        text: t(
          'Grey zinc roofs fold away in every direction, studded with rows of little clay chimney pots like organ pipes. The dome of the Panthéon stands over them, closer than you expected, and a pigeon is walking the gutter opposite with great seriousness.',
          '灰色的锌皮屋顶一层叠一层向四面铺开，上面立着一排排陶土小烟囱，像管风琴的音管。先贤祠的圆顶就在屋顶后面，比你想的近得多。对面的檐沟上，一只鸽子正一本正经地踱步。',
        ),
      },
      {
        id: 'floor', x: 62, y: 60,
        label: t('The floor', '地板'),
        text: t(
          'Old hexagonal terracotta tiles, worn into shallow dips where a century of guests have stepped out of bed. They are cold. The hotel has thoughtfully provided a rug the size of a tea towel.',
          '老式的六角红陶砖，床边下脚的地方被一百年来的住客踩出了浅浅的凹坑。砖很凉。旅馆贴心地铺了一块地毯，跟擦碗布差不多大。',
        ),
      },
      {
        id: 'key', x: 53, y: 48,
        label: t('The room key', '房间钥匙'),
        text: t(
          'A real key, on a brass fob heavy enough to sink a small boat, stamped 52. A card on the desk asks you, in three languages, to leave it at reception when you go out.',
          '一把真正的钥匙，拴着一块沉得能压沉小船的黄铜牌，上面刻着 52。桌上的卡片用三种语言写着：外出时请把钥匙交给前台。',
        ),
      },
    ],
  },
  {
    id: 'place',
    name: t('Place de la Contrescarpe', '护墙广场'),
    kind: 'street',
    photo: 'contrescarpe',
    desc: t(
      'A small round square with a fountain in the middle and café chairs all facing inward, as if the square were a stage. The trees are just coming into leaf, and rue Mouffetard tips away downhill to the south.',
      '一个圆圆的小广场，中间一座喷泉，四周咖啡馆的椅子全朝里摆着，好像广场是个戏台。树刚冒新叶，穆浮塔街从这里向南一路下坡。',
    ),
    descBy: {
      dawn: t(
        'The chairs are still stacked and chained. Water is running along the gutter, and a man in green is steering it with a broom toward the drain.',
        '椅子还摞着、锁着。水沿着街边的排水沟流，一个穿绿制服的人拿扫帚把它往下水口引。',
      ),
      sunset: t(
        'Every terrace chair is taken and every face is turned to the last of the sun. Glasses of something orange catch the light on all the tables at once.',
        '露台的椅子坐满了，所有的脸都朝着最后那点太阳。每张桌上都有一杯橙色的什么酒，同时亮了起来。',
      ),
      evening: t(
        'The square is loud in a friendly way: cutlery, a burst of laughing, a scooter that somebody is told off for. The terrace heaters glow red under the awnings.',
        '广场吵得很可亲：刀叉声，一阵大笑，一辆小摩托被人数落了几句。遮阳棚下，取暖灯烧得通红。',
      ),
      night: t(
        'The waiters are stacking chairs again. The fountain, which nobody heard all day, has the square to itself.',
        '服务生又在摞椅子了。白天谁也没听见的喷泉，这会儿独占了整个广场。',
      ),
    },
    descWeather: {
      rain: t(
        'The terraces have emptied under their awnings in about a minute. The paving shines, and the only person still crossing the square is doing so with a baguette held under his coat.',
        '不到一分钟，露台上的人全缩进了遮阳棚底下。石板路亮晶晶的，还在穿过广场的只剩一个人，把长棍面包护在大衣里面。',
      ),
    },
    ambience: 'street-quiet',
    ambienceBy: { sunset: 'street-busy', evening: 'street-busy', night: 'night-quiet' },
    map: { x: 54, y: 76 },
    links: [
      { to: 'hotel', mode: 'walk', minutes: 4 },
      { to: 'cafe', mode: 'walk', minutes: 1 },
      { to: 'boulangerie', mode: 'walk', minutes: 3 },
      { to: 'metro', mode: 'walk', minutes: 4 },
      { to: 'luxembourg', mode: 'walk', minutes: 12 },
      { to: 'arenes', mode: 'walk', minutes: 6 },
      { to: 'bistro', mode: 'walk', minutes: 16, ride: 'evening-walk', if: { slots: ['sunset', 'evening', 'night'] } },
      { to: 'garedunord', mode: 'taxi', minutes: 22, fare: 19 },
    ],
    hotspots: [
      {
        id: 'fountain', x: 50, y: 60,
        label: t('The fountain', '喷泉'),
        text: t(
          'A low stone basin with a modest jet, ringed by a railing that three bicycles are locked to. A sparrow is taking a bath in the overflow and making a great deal of it.',
          '一个矮矮的石头水池，喷着不高的水柱，围栏上锁着三辆自行车。一只麻雀在溢出来的水里洗澡，洗得声势浩大。',
        ),
      },
      {
        id: 'plaque', x: 54, y: 38,
        label: t('A plaque round the corner', '拐角处的铭牌'),
        text: t(
          'A few doors down rue du Cardinal Lemoine, at number 74, a plaque says that Ernest Hemingway lived on the third floor from 1922 to 1923. The ground floor is now an ordinary doorway with a digicode, and someone’s shopping trolley is waiting outside it.',
          '沿勒穆瓦纳枢机主教街往下走几个门牌，74 号的墙上有块铭牌：1922 至 1923 年，海明威住在这里的四楼。如今楼下只是一扇装着密码锁的普通大门，门口停着谁家的买菜小拖车。',
        ),
      },
      {
        id: 'ardoise', x: 78, y: 46,
        label: t('A chalkboard', '小黑板'),
        text: t(
          'The day’s lunch is written in the looping hand every French waiter seems to learn at school: entrée + plat, or plat + dessert, one price. Half of it is legible. The half you can read sounds good.',
          '今天的午餐写在小黑板上，那种圈圈绕绕的字体，好像法国服务生在学校里都练过。“前菜加主菜”或“主菜加甜点”，一个价。字只认得出一半，认得出的那一半看着都不错。',
        ),
      },
    ],
  },
  {
    id: 'cafe',
    name: t('Café de la Fontaine', '喷泉咖啡馆'),
    kind: 'food',
    photo: 'cafe-interior',
    desc: t(
      'A corner café with a zinc-topped bar, a brass rail, mirrors gone soft at the edges and a floor of small cracked tiles. The coffee machine shrieks, a saucer lands on the counter, and nobody looks up.',
      '街角的咖啡馆：锌皮吧台，黄铜栏杆，边缘已经发乌的镜子，地上是裂了纹的小瓷砖。咖啡机尖叫一声，小碟子“当”地落在吧台上，没人抬头。',
    ),
    descBy: {
      dawn: t(
        'The first customers stand at the bar in work jackets, each with a coffee and a newspaper folded to the sports page. The chairs are still upside down on half the tables.',
        '头一拨客人穿着工作服站在吧台边，一人一杯咖啡，报纸折在体育版。一半的桌子上，椅子还倒扣着。',
      ),
      evening: t(
        'The lights are low and yellow and the mirrors double the room. Someone at the bar is explaining football to someone who did not ask.',
        '灯光调得又低又黄，镜子把屋子照成了两间。吧台边有人在给另一个人讲足球，而对方并没有问。',
      ),
    },
    descWeather: {
      rain: t(
        'The windows have steamed over and the door lets in a gust and a wet umbrella every few minutes. It smells of coffee and damp wool.',
        '玻璃窗蒙了一层水汽，每隔几分钟，门口就灌进一阵风和一把湿伞。屋里是咖啡和湿羊毛的味道。',
      ),
    },
    ambience: 'cafe',
    open: {
      from: 7, to: 23.5,
      closedNote: t(
        'The café is dark, chairs on the tables. A handwritten card in the door says it opens at seven.',
        '咖啡馆黑着灯，椅子都架在桌上。门上一张手写的卡片说，早上七点开门。',
      ),
    },
    map: { x: 64, y: 80 },
    links: [{ to: 'place', mode: 'walk', minutes: 1 }],
    hotspots: [
      {
        id: 'zinc-bar', x: 30, y: 60, culture: 'comptoir',
        label: t('The zinc bar', '锌皮吧台'),
        text: t(
          'The counter is dull silver, dented, and warm where the cups have stood. A small notice above the till lists three prices for the same coffee: at the bar, in the room, on the terrace.',
          '吧台是暗银色的，坑坑洼洼，放过杯子的地方还留着余温。收银机上方的小牌子给同一杯咖啡标了三个价：吧台、堂内、露台。',
        ),
      },
      {
        id: 'eggs', x: 86, y: 62,
        label: t('A stand of boiled eggs', '一架白煮蛋'),
        text: t(
          'A wire stand of hard-boiled eggs sits on the bar beside a salt shaker, as it has in cafés like this for a hundred years. You take one, crack it on the zinc, and tell the owner afterwards.',
          '吧台上摆着一个铁丝架，插着白煮蛋，旁边一瓶盐。这种咖啡馆一百年来都这么放。想吃自己拿，在锌台上磕开，吃完再跟老板说一声。',
        ),
      },
      {
        id: 'dog', x: 62, y: 62,
        label: t('Under the corner table', '角落的桌子底下'),
        text: t(
          'A wire-haired dachshund lies under a table with its chin on its owner’s shoe, watching every plate that goes past. It has clearly been coming here longer than you have been alive, in dog years.',
          '一条硬毛腊肠犬趴在桌下，下巴搁在主人的鞋面上，盯着每一只经过的盘子。按狗的年纪算，它来这儿的资历显然比你的岁数还长。',
        ),
      },
    ],
  },
  {
    id: 'boulangerie',
    name: t('Le Fournil de la Mouffe', '穆浮塔街的面包房'),
    kind: 'shop',
    photo: 'boulangerie',
    desc: t(
      'A narrow bakery at the top of rue Mouffetard, warm as a held breath. Baguettes stand upright in a wicker basket behind the counter, and the queue moves quickly because everyone already knows what they want.',
      '穆浮塔街上坡这头一家窄窄的面包店，暖得像憋着的一口气。柜台后面，长棍面包竖在柳条筐里。队伍走得很快，因为人人都早想好了要什么。',
    ),
    descBy: {
      dawn: t(
        'The window is fogged from inside and the door is propped open to let the heat out. The smell reaches you a good twenty metres before the shop does.',
        '橱窗从里面蒙着雾气，店门敞着好散热。离店还有二十来米，香味就先到了。',
      ),
      sunset: t(
        'The evening batch is just out. People leave with a baguette under one arm and the end already torn off.',
        '傍晚这一炉刚出来。人们夹着一根长棍走出门，面包头已经被掰掉了。',
      ),
    },
    descWeather: {
      rain: t(
        'The queue has pressed itself inside out of the rain, and the shop is all wet coats and warm bread. The woman at the till wraps each baguette in an extra twist of paper.',
        '排队的人为了躲雨全挤进了店里，满屋子都是湿大衣和热面包。收银的女士给每根长棍多裹了一圈纸。',
      ),
    },
    ambience: 'cafe',
    open: {
      from: 6.5, to: 20,
      closedNote: t(
        'The iron shutter is down. From behind it, though, comes the hum of a mixer: somebody is already at work on tomorrow.',
        '铁卷帘拉着。不过帘子后面传来和面机的嗡嗡声，有人已经在准备明天的面包了。',
      ),
    },
    map: { x: 56, y: 88 },
    links: [
      { to: 'place', mode: 'walk', minutes: 3 },
      { to: 'mouffetard', mode: 'walk', minutes: 5 },
    ],
    hotspots: [
      {
        id: 'basket', x: 88, y: 34, culture: 'baguette',
        label: t('The baguette basket', '长棍面包筐'),
        text: t(
          'Two kinds stand side by side: the plain baguette, pale and even, and the “tradition”, darker, pointed at both ends and dusted with flour. Nearly everyone asks for the second, and half of them add “pas trop cuite”, not too baked.',
          '筐里并排插着两种：普通长棍，颜色浅而匀；还有“传统长棍”，颜色深些，两头尖，沾着面粉。几乎人人都要后一种，其中一半还会补一句 pas trop cuite，别烤太焦。',
        ),
      },
      {
        id: 'coins', x: 52, y: 60,
        label: t('The coin tray', '零钱碟'),
        text: t(
          'Nobody hands money to anybody. Coins go into a little grooved dish on the counter, and the change comes back the same way, with a “merci, bonne journée” that is sung more than spoken.',
          '这里没人把钱直接递到别人手上。硬币放进柜台上带凹槽的小碟里，找零也从碟里回来，外加一句 merci, bonne journée，与其说是说的，不如说是唱出来的。',
        ),
      },
      {
        id: 'window-cakes', x: 20, y: 50,
        label: t('The pastry window', '糕点橱窗'),
        text: t(
          'Éclairs lined up like parked cars, lemon tarts, a tray of flan cut into fat wedges. A small boy outside has his forehead against the glass and is not going anywhere.',
          '闪电泡芙排得像一溜停好的车，旁边是柠檬挞，还有一盘切成厚块的布丁挞。橱窗外一个小男孩把额头贴在玻璃上，一步也不肯挪。',
        ),
      },
    ],
  },
  {
    id: 'mouffetard',
    name: t('Rue Mouffetard market', '穆浮塔街市集'),
    kind: 'market',
    photo: 'mouffetard',
    desc: t(
      'The street narrows and drops toward the church of Saint-Médard, and the shops spill onto the cobbles: crates of white asparagus, a cheesemonger’s marble slab, oysters on crushed ice. The first strawberries are in, and priced accordingly.',
      '街越走越窄，朝圣梅达教堂一路下坡，店铺都把货摆到了石子路上：一箱箱白芦笋，奶酪铺的大理石台面，碎冰上的生蚝。今年头一批草莓上市了，价钱也是头一批的价钱。',
    ),
    descBy: {
      dawn: t(
        'Vans are parked half on the pavement and men carry crates past you without a glance. The fishmonger is shovelling ice with the sound of a spade in gravel.',
        '货车半边轮子压在人行道上，搬箱子的人从你身边过，看都不看你一眼。鱼贩在铲冰，声音像铁锹插进碎石堆。',
      ),
      afternoon: t(
        'Half the stalls have closed for the long lunch and the street has gone drowsy. A rotisserie is still turning, dripping chicken fat onto a tray of potatoes below.',
        '一半的摊子歇了漫长的午休，整条街昏昏欲睡。烤鸡架还在慢慢转，鸡油滴进底下那盘土豆里。',
      ),
      evening: t(
        'The stalls are shuttered and the street belongs to the crêpe window and the small restaurants. Somebody hoses down the cobbles outside the fish shop.',
        '摊子都收了，街上只剩可丽饼窗口和小饭馆还亮着。鱼店门口有人拿水管冲石子路。',
      ),
      night: t(
        'The cobbles are wet and empty and the old painted shop signs show up better than they do by day. A cat crosses from one doorway to another, unhurried.',
        '石子路湿漉漉的，空无一人，那些旧的彩绘店招反倒比白天看得清楚。一只猫从这个门洞走到那个门洞，不慌不忙。',
      ),
    },
    descWeather: {
      rain: t(
        'Awnings sag and drip, and the stallholders have pulled clear plastic over the fruit. Business goes on exactly as before, only closer together.',
        '遮阳棚被雨压得往下坠，滴滴答答。摊主们给水果罩上了透明塑料布。生意照做，只是大家挤得更近了些。',
      ),
    },
    ambience: 'market',
    ambienceBy: { afternoon: 'street-quiet', evening: 'street-quiet', night: 'night-quiet' },
    map: { x: 62, y: 97 },
    links: [
      { to: 'boulangerie', mode: 'walk', minutes: 5 },
      { to: 'quais', mode: 'bike', minutes: 12, fare: 3 },
    ],
    hotspots: [
      {
        id: 'cheese', x: 28, y: 50,
        label: t('The cheesemonger', '奶酪铺'),
        text: t(
          'Each cheese has a little slate with its name, its region and its milk. A goat’s cheese the size of a coin is rolled in ash; a wheel of Comté is stamped with the month it was made, nearly two years ago.',
          '每块奶酪前插着一块小石板，写着名字、产地和奶源。一枚硬币大的山羊奶酪裹着炭灰；一整轮孔泰奶酪上印着出品的月份，那已经是快两年前的事了。',
        ),
      },
      {
        id: 'cobbles', x: 56, y: 62, culture: 'mouffetard',
        label: t('The slope of the street', '街的坡度'),
        text: t(
          'The street does not run straight for more than a few houses at a time, and it is far too narrow to be anything Haussmann planned. It is simply where people have always walked.',
          '这条街每隔几栋房子就要拐一下，窄得绝不可能出自奥斯曼的规划。它只是人们一直以来走出来的路。',
        ),
      },
      {
        id: 'sign', x: 74, y: 30,
        label: t('A painted façade', '彩绘的门面'),
        text: t(
          'Above a shopfront at number 134, the whole wall is painted with deer, wild boar and twining leaves in brown and gold. It was done for a charcuterie about a century ago, and it has outlived the charcuterie.',
          '134 号的店面上方，整面墙画满了鹿、野猪和缠绕的枝叶，棕色配金色。这是大约一百年前为一家熟肉铺画的，如今画还在，熟肉铺早没了。',
        ),
      },
    ],
  },
  {
    id: 'arenes',
    name: t('Arènes de Lutèce', '吕特斯竞技场'),
    kind: 'landmark',
    photo: 'arenes',
    hidden: true,
    desc: t(
      'You go through an ordinary doorway between two apartment buildings on rue Monge, and a Roman amphitheatre opens in front of you. Men are playing pétanque on the sand where the gladiators stood, and the stone tiers are dotted with people eating sandwiches.',
      '蒙日街上两栋公寓楼之间，有一扇毫不起眼的门。穿过去，一座罗马圆形剧场就在眼前摊开。当年角斗士站的沙地上，几个男人在打法式滚球，石阶看台上零零星星坐着吃三明治的人。',
    ),
    descBy: {
      morning: t(
        'A school class is being taught about the Romans on the top tier while a five-a-side football game goes on in the arena below. Neither group takes any notice of the other.',
        '最高一层石阶上，老师在给一班小学生讲罗马人；底下的场子里，有人在踢五人足球。两边谁也不理谁。',
      ),
      sunset: t(
        'The tiers on the east side hold the last of the sun and the pétanque players have moved their game to follow it. The click of steel on steel carries right across the arena.',
        '东侧的石阶上还留着最后一点太阳，打滚球的人把场子也跟着挪了过去。钢球相碰的脆响传遍整个场地。',
      ),
      evening: t(
        'The lamps have come on among the trees above the tiers. Windows are lighting up in the apartment blocks that look straight down into the ring.',
        '看台上方的树丛里亮起了路灯。四周公寓楼的窗户一扇扇亮了，那些窗子正对着场子中央。',
      ),
    },
    descWeather: {
      rain: t(
        'The sand has gone dark and pocked and the players have retreated under the arch of the old animal cages. They are arguing about the last point to pass the time.',
        '沙地被雨淋得发暗，尽是小坑。打球的人退到了当年关野兽的拱洞底下，为了打发时间，正在争刚才那一分。',
      ),
    },
    ambience: 'street-quiet',
    open: {
      from: 8, to: 21,
      closedNote: t(
        'The iron gate on rue Monge is locked for the night. Through the bars you can see only a dark passage and, at the end of it, a paler patch of sand.',
        '蒙日街上的铁门夜里锁了。隔着栏杆，只看得见一条黑黑的过道，过道尽头有一小片颜色浅些的沙地。',
      ),
    },
    map: { x: 75, y: 72 },
    links: [
      { to: 'place', mode: 'walk', minutes: 6 },
      { to: 'metro', mode: 'walk', minutes: 5 },
    ],
    hotspots: [
      {
        id: 'tiers', x: 16, y: 42, culture: 'arenes',
        label: t('The stone tiers', '石阶看台'),
        text: t(
          'The lower rows are Roman, the upper ones a tidy nineteenth-century reconstruction, and it takes a moment to see where one stops and the other begins. A woman is doing her crossword on a seat that once held someone watching a bear.',
          '下面几排是罗马时代的，上面几排是十九世纪规规矩矩补建的，要看一会儿才分得出哪里是交界。一位女士坐在石阶上填字谜，当年坐这个位置的人，看的是斗熊。',
        ),
      },
      {
        id: 'boules', x: 58, y: 58,
        label: t('The pétanque game', '滚球局'),
        text: t(
          'Six men, one measuring tape, and a small wooden ball called the cochonnet, the piglet. Each throw is followed by a silence, a slow walk, and a debate.',
          '六个男人，一卷皮尺，还有一颗叫 cochonnet（小猪）的木头小球。每掷一球，先是一阵沉默，然后有人慢慢走过去看，接着就是一场辩论。',
        ),
      },
      {
        id: 'cages', x: 80, y: 46,
        label: t('The low arches', '低矮的拱洞'),
        text: t(
          'At arena level, barred openings lead into small stone cells where the animals were kept. One of them now stores the gardeners’ wheelbarrow.',
          '贴着沙地的高度，有几个装着栅栏的洞口，里面是关野兽的小石室。其中一间现在放着园丁的独轮车。',
        ),
      },
    ],
  },
  {
    id: 'metro',
    name: t('Métro Cardinal Lemoine', '勒穆瓦纳枢机主教地铁站'),
    kind: 'transit',
    photo: 'metro-station',
    desc: t(
      'Down the steps, the air turns warm and smells faintly of hot rubber and dust, the smell of every Métro station and no other place on earth. White bevelled tiles curve up over the platform, and a board counts the minutes to the next train: 2, then 6.',
      '走下台阶，空气暖了起来，带着一点热橡胶和灰尘的气味，巴黎每个地铁站都是这个味道，世上别处闻不到。白色的斜边瓷砖顺着拱顶弯上去，电子牌上数着下一班车的分钟：2，然后是 6。',
    ),
    descBy: {
      morning: t(
        'The platform is full of people who are each alone with a phone or a paperback. When the train comes, everyone steps aside for those getting off, then closes in.',
        '站台上站满了人，各自守着一部手机或者一本口袋书。车一来，大家先让到两边等人下车，再合拢上去。',
      ),
      night: t(
        'There are four people on the whole platform and the board says 9 minutes. An accordion, somewhere down a corridor, is practising the same eight bars.',
        '整个站台只有四个人，电子牌上写着 9 分钟。通道深处不知哪里有架手风琴，翻来覆去练着同样的八小节。',
      ),
    },
    ambience: 'metro',
    map: { x: 63, y: 66 },
    links: [
      { to: 'place', mode: 'walk', minutes: 4 },
      { to: 'arenes', mode: 'walk', minutes: 5 },
      { to: 'quais', mode: 'walk', minutes: 8 },
      { to: 'montmartre', mode: 'metro', minutes: 30, fare: 2.5, ride: 'metro-montmartre' },
    ],
    hotspots: [
      {
        id: 'tiles', x: 26, y: 32,
        label: t('The station name', '站名牌'),
        text: t(
          'CARDINAL LEMOINE in white capitals on dark blue enamel, repeated all down the platform so that you can read it from any window of a moving train. The tiles around it are bevelled, to throw the light of the old weak lamps a little further.',
          '深蓝色搪瓷底上，白色大写字母拼着 CARDINAL LEMOINE，沿站台一路重复过去，这样无论从行驶中列车的哪扇窗，都能看见站名。周围的瓷砖都带斜边，是为了把当年昏暗的灯光多反射出去一点。',
        ),
      },
      {
        id: 'handle', x: 70, y: 50,
        label: t('The door latch', '车门把手'),
        text: t(
          'On the older trains the doors do not open by themselves. You lift a small metal latch, and regulars do it a second before the train has stopped, with one finger, without looking.',
          '老式列车的门不会自己开，要把一个金属小搭扣往上一抬。常坐的人在车停稳前一秒就抬了，用一根手指，眼睛都不看。',
        ),
      },
      {
        id: 'plan', x: 14, y: 42,
        label: t('The network map', '线路图'),
        text: t(
          'Sixteen coloured lines knotted together like wool. To reach Montmartre from here you take line 10 west to Sèvres-Babylone and change to the 12, direction Mairie d’Aubervilliers, as far as Abbesses.',
          '十六条彩色的线，像毛线一样缠在一起。从这里去蒙马特，先坐 10 号线往西到 Sèvres-Babylone，换 12 号线，往 Mairie d’Aubervilliers 方向，坐到 Abbesses。',
        ),
      },
    ],
  },
  {
    id: 'luxembourg',
    name: t('Jardin du Luxembourg', '卢森堡公园'),
    kind: 'nature',
    photo: 'luxembourg',
    desc: t(
      'Gravel paths, clipped lawns you are not allowed to walk on, and hundreds of green metal chairs that you are allowed to drag anywhere you like. The horse chestnuts are unfolding their first leaves, small and limp as wet gloves.',
      '碎石小径，修剪整齐、不许踩踏的草坪，还有几百把绿色的铁椅子，随你拖到哪儿去坐。七叶树正展开头一批叶子，又小又软，像湿了的手套。',
    ),
    descBy: {
      morning: t(
        'Joggers go round the outer path, all in the same direction, as if it had been agreed. By the big pond a man is setting out a rack of toy sailing boats for hire.',
        '跑步的人沿着外圈的小路绕，全朝一个方向，好像事先商量过。大水池边，一个男人正把一架出租的玩具帆船摆出来。',
      ),
      afternoon: t(
        'Every chair facing the sun is taken, by students with highlighters, by an old couple sharing one newspaper, by a man asleep with his hat over his face. Children push their boats across the pond with long sticks.',
        '朝阳的椅子全有人了：拿着荧光笔的学生，合看一份报纸的老夫妻，帽子盖在脸上睡着了的男人。孩子们拿长竿把小帆船推过水池。',
      ),
      sunset: t(
        'A guard walks the paths blowing a whistle, unhurriedly, which means the garden is closing soon. People fold their books and carry on sitting for exactly five more minutes.',
        '管理员吹着哨子沿小路走，不紧不慢，意思是公园快关门了。人们合上书，然后不多不少，再坐五分钟。',
      ),
    },
    descWeather: {
      rain: t(
        'The chairs stand empty in their odd little groups, exactly as the last people left them. Rain ticks on the new leaves, and the pond has gone the colour of slate.',
        '椅子空着，东一堆西一堆，还是上一拨人离开时的样子。雨点打在新叶上，水池成了石板的颜色。',
      ),
    },
    ambience: 'meadow',
    fx: ['sunrays'],
    open: {
      from: 7.5, to: 20,
      closedNote: t(
        'The tall gilded gates are shut. Through the railings the garden is dark and perfectly empty, the chairs left out like an abandoned conversation.',
        '高高的镀金铁门关着。隔着栏杆望进去，公园里黑漆漆的，一个人也没有，椅子还留在原地，像一场说到一半的谈话。',
      ),
    },
    map: { x: 31, y: 72 },
    links: [
      { to: 'hotel', mode: 'walk', minutes: 11 },
      { to: 'place', mode: 'walk', minutes: 12 },
      { to: 'bistro', mode: 'walk', minutes: 8 },
      { to: 'louvre', mode: 'bus', minutes: 16, fare: 2 },
      { to: 'garedunord', mode: 'train', minutes: 14, fare: 2.5 },
    ],
    hotspots: [
      {
        id: 'chairs', x: 30, y: 52, culture: 'chaises',
        label: t('The green chairs', '绿椅子'),
        text: t(
          'There are two kinds: an upright one for reading and a low, tilted one for doing nothing at all. Regulars take one of each, the second for their feet.',
          '椅子有两种：一种靠背直的，适合看书；一种又矮又向后仰的，适合什么也不干。老手一次拿两把，另一把搁脚。',
        ),
      },
      {
        id: 'bassin', x: 50, y: 62,
        label: t('The Grand Bassin', '大水池'),
        text: t(
          'Wooden sailing boats with numbered sails drift across the octagonal pond, each flying a different flag. When one runs aground against the rim, a child sprints round with a stick to shove it off again.',
          '八角形的水池上漂着木头小帆船，帆上写着编号，各挂一面不同的旗。哪条船在池边搁浅了，就有个孩子拿着竿子飞奔过去，把它重新推开。',
        ),
      },
      {
        id: 'medicis', x: 86, y: 44,
        label: t('The Medici Fountain', '美第奇喷泉'),
        text: t(
          'At the end of a long dark pool under plane trees, a bronze giant leans over a rock to spy on two marble lovers. The water looks as if it slopes uphill; it is a trick of the stonework, and it works every time.',
          '梧桐树下一条幽暗的长水池，尽头的岩石上探出一个青铜巨人，正偷看两个大理石的恋人。池水看上去像在往上坡流，那是石砌的边沿造成的错觉，可每次看都还是会上当。',
        ),
      },
      {
        id: 'chess', x: 14, y: 46,
        label: t('The chess tables', '棋桌'),
        text: t(
          'Under the trees near the orangery, men play blitz chess on stone tables, slapping the clocks. A ring of spectators stands around the best game in complete, critical silence.',
          '橘园附近的树下，几个男人在石桌上下快棋，把棋钟拍得啪啪响。下得最好的那一桌围了一圈人，鸦雀无声，目光挑剔。',
        ),
      },
    ],
  },
  {
    id: 'bistro',
    name: t('Chez Odile', '奥迪尔小馆'),
    kind: 'food',
    photo: 'bistro',
    desc: t(
      'A dining room of fourteen tables on a side street near the Odéon: red banquettes, paper over the tablecloths, coats on hooks, the menu on a slate that is carried from table to table. It smells of butter and shallots.',
      '奥德翁附近一条小街上的馆子，统共十四张桌：红色的长条软座，桌布上再铺一层纸，大衣挂在墙钩上，菜单写在一块石板上，一桌一桌地搬着给人看。屋里是黄油和红葱头的香气。',
    ),
    descBy: {
      afternoon: t(
        'Lunch is winding down. Two men in suits are finishing a carafe with the slow contentment of people who are not going back to the office just yet.',
        '午餐快散了。两个穿西装的男人正慢悠悠地喝完一壶酒，一副暂时还不打算回办公室的心满意足。',
      ),
      evening: t(
        'Every table is full and so close to the next that you could read your neighbour’s bill. The room is loud and warm, and the kitchen door swings without ever quite closing.',
        '每张桌都坐满了，桌挨着桌，近得能看清邻座的账单。屋里又吵又暖，厨房的门来回晃，从没真正关上过。',
      ),
      night: t(
        'Two tables are left, lingering over coffee. In the kitchen someone is scrubbing a pan and singing along, badly, to the radio.',
        '只剩两桌客人，守着咖啡不肯走。厨房里有人一边刷锅，一边跟着收音机唱，唱得不怎么样。',
      ),
    },
    ambience: 'restaurant',
    open: {
      from: 12, to: 23,
      closedNote: t(
        'The curtain is drawn across the lower half of the window and the slate by the door has been wiped clean. Service is from noon.',
        '窗户下半截拉着帘子，门边的石板擦得干干净净。中午十二点开始营业。',
      ),
    },
    map: { x: 42, y: 61 },
    links: [
      { to: 'luxembourg', mode: 'walk', minutes: 8 },
      { to: 'pontneuf', mode: 'walk', minutes: 9 },
      { to: 'quais', mode: 'walk', minutes: 10 },
      { to: 'place', mode: 'walk', minutes: 16, ride: 'evening-walk', if: { slots: ['sunset', 'evening', 'night'] } },
    ],
    hotspots: [
      {
        id: 'slate', x: 28, y: 36, culture: 'service',
        label: t('The slate', '石板菜单'),
        text: t(
          'Four starters, four mains, three desserts, in chalk. At the bottom, small: “prix nets, service compris”. The price you read is the price you pay.',
          '粉笔写着四道前菜、四道主菜、三道甜点。最底下一行小字：prix nets, service compris，价格已含服务费。看到多少，就付多少。',
        ),
      },
      {
        id: 'carafe', x: 56, y: 56,
        label: t('The water carafe', '水瓶'),
        text: t(
          'A plain glass carafe of tap water arrives without being asked for, along with a basket of sliced baguette. Neither appears on the bill, and both are refilled.',
          '不用开口，一瓶自来水就先上了桌，连同一小篮切片的长棍。这两样都不算钱，吃完喝完还给添。',
        ),
      },
      {
        id: 'pass', x: 78, y: 40,
        label: t('The kitchen hatch', '出菜口'),
        text: t(
          'Through the hatch you can see a slice of the kitchen: copper pans, a forearm, a blue flame. Plates appear on the shelf and a small bell is struck once, never twice.',
          '从出菜口能看到厨房的一角：铜锅，一截小臂，一朵蓝色的火苗。盘子一摆上台面，小铃就响一下，从不响第二下。',
        ),
      },
    ],
  },
  {
    id: 'quais',
    name: t('Quai de Montebello', '蒙特贝洛河岸'),
    kind: 'view',
    photo: 'quais',
    photoBy: { evening: 'quais-night', night: 'quais-night' },
    desc: t(
      'Dark green boxes are bolted to the parapet above the river, lids propped open on paperbacks, old maps and engravings in cellophane. Across the water stands Notre-Dame, its stone pale and clean, the new spire back where the old one was.',
      '河堤的矮墙上钉着一排墨绿色的铁皮箱，箱盖撑开，里面是口袋书、旧地图和套着玻璃纸的版画。河对面就是巴黎圣母院，石头洗得又白又净，新的尖塔立在了旧尖塔原来的地方。',
    ),
    descBy: {
      dawn: t(
        'The boxes are padlocked shut, a long green row like sleeping animals. The river slides by brown and fast with the spring rain in it.',
        '铁皮箱都上着挂锁，长长一排绿色，像一溜睡着的动物。塞纳河带着春雨，浑黄而湍急地流过去。',
      ),
      sunset: t(
        'The booksellers are bringing in their racks of postcards. Low sun comes down the river from the west and turns every window on the Île de la Cité to copper.',
        '书摊主人正在收明信片架子。落日从西边顺着河面照过来，把西岱岛上的每一扇窗都染成了铜色。',
      ),
      evening: t(
        'The cathedral is floodlit and the river carries its reflection in long broken pieces. A tour boat goes by, raking the quay with white light, and for a moment everyone on the bank has a shadow.',
        '大教堂亮起了泛光灯，倒影在河面上碎成长长的几段。一艘游船驶过，白色的探照灯扫过河岸，一瞬间，岸上每个人都有了影子。',
      ),
      night: t(
        'The boxes are locked and the quay is nearly empty. Down on the lower bank, a few people sit with their legs over the edge, sharing a bottle and talking low.',
        '书箱都锁了，河岸上几乎没人。下层的河堤边坐着几个人，腿垂在水面上，分着一瓶酒，低声说话。',
      ),
    },
    descWeather: {
      rain: t(
        'The booksellers have dropped their lids and stand under the plane trees in raincoats, waiting it out. The cathedral is a grey shape behind the rain, and the gargoyles are finally doing their job.',
        '书摊主人放下了箱盖，披着雨衣站在梧桐树下等雨停。大教堂在雨幕后面只剩一个灰影，那些滴水兽总算干起了正事。',
      ),
      fog: t(
        'Mist is lying on the river and the towers of Notre-Dame come and go in it. The bridges downstream are only a row of arches with nothing on top.',
        '河上浮着雾，圣母院的双塔时隐时现。下游的桥只剩一排桥拱，上面什么都没有。',
      ),
    },
    ambience: 'river',
    ambienceBy: { night: 'night-quiet' },
    map: { x: 54, y: 55 },
    links: [
      { to: 'metro', mode: 'walk', minutes: 8 },
      { to: 'pontneuf', mode: 'walk', minutes: 10 },
      { to: 'bistro', mode: 'walk', minutes: 10 },
      { to: 'louvre', mode: 'boat', minutes: 25, fare: 23, ride: 'batobus' },
      { to: 'mouffetard', mode: 'bike', minutes: 12, fare: 3 },
    ],
    hotspots: [
      {
        id: 'boxes', x: 30, y: 52, culture: 'bouquinistes',
        label: t('The green boxes', '绿色书箱'),
        text: t(
          'Each box is the same regulation green and the same size, but no two are stocked alike. This one runs from Simenon paperbacks at two euros to a 1930s Michelin guide with someone’s pencilled opinions of the hotels.',
          '每个箱子都是规定的那种绿色、规定的尺寸，可里面的货没有两箱是一样的。这一箱从两欧元一本的西默农口袋书，一直排到一本 1930 年代的米其林指南，里面还有前主人用铅笔写的旅馆评语。',
        ),
      },
      {
        id: 'cathedral', x: 48, y: 32,
        label: t('Notre-Dame', '巴黎圣母院'),
        text: t(
          'After the fire of April 2019 it stood for five years inside a cage of scaffolding. Now the oak-framed spire is up again, the lead roof is new, and from here you can pick out the gilded cockerel on the very top.',
          '2019 年 4 月那场大火之后，它在脚手架的笼子里站了五年。如今橡木骨架的尖塔重新立了起来，铅皮屋顶是新的，从这里还能认出塔尖上那只镀金的公鸡。',
        ),
      },
      {
        id: 'lower-quay', x: 80, y: 60,
        label: t('The lower quay', '下层河堤'),
        text: t(
          'Stone steps go down to a cobbled bank at water level, with iron mooring rings as big as dinner plates. The traffic noise drops away at once and you can hear the river sucking at the wall.',
          '石阶通向贴着水面的石子河堤，上面嵌着餐盘那么大的铁制系船环。一走下来，车声立刻远了，听得见河水一下一下吮着堤壁。',
        ),
      },
    ],
  },
  {
    id: 'pontneuf',
    name: t('Pont Neuf', '新桥'),
    kind: 'landmark',
    photo: 'pont-neuf',
    photoBy: { evening: 'pont-neuf-night', night: 'pont-neuf-night' },
    desc: t(
      'The bridge crosses the downstream tip of the Île de la Cité in two unequal halves, with half-round stone bays over each pier where you can sit out of the wind. Below, the island ends in a small triangular garden and one weeping willow trailing in the water.',
      '这座桥分成长短不一的两段，跨过西岱岛的下游尖端。每个桥墩上方都有一个半圆的石头凹座，可以坐进去避风。桥下，小岛收成一座三角形的小花园，尖上一棵垂柳，枝条拖在水里。',
    ),
    descBy: {
      dawn: t(
        'Nobody is on the bridge but a man with a fishing rod and a cyclist with a baguette in his rucksack. The river below is the colour of milky tea.',
        '桥上只有一个拿钓竿的男人，和一个背包里插着长棍面包的骑车人。桥下的河水是奶茶的颜色。',
      ),
      sunset: t(
        'The stone has gone the colour of honey and the bays are full of couples who came for exactly this. Downstream, the sky over the Louvre is pink right down to the roofline.',
        '石头成了蜂蜜色，凹座里坐满了专程为此而来的情侣。下游卢浮宫上方的天，一直红到了屋脊线。',
      ),
      evening: t(
        'The old lamps are lit along the parapet, each with its ring of yellow on the stone. A boat passes beneath and its wash slaps the piers a long time after it has gone.',
        '栏杆上的老式路灯亮了，每盏灯在石头上圈出一团黄光。一艘船从桥下过，船走了很久，尾浪还在拍打桥墩。',
      ),
    },
    descWeather: {
      rain: t(
        'Rain blows across the bridge sideways and the stone bays are no shelter at all. Even so, one man is standing in the middle with his hood up, looking at the river as if it owed him an answer.',
        '雨横着刮过桥面，那些石头凹座根本挡不住。可桥中间还是站着一个人，拉着兜帽，盯着河水，像是河欠了他一个答复。',
      ),
    },
    ambience: 'river',
    ambienceBy: { night: 'night-quiet' },
    map: { x: 42, y: 49 },
    links: [
      { to: 'quais', mode: 'walk', minutes: 10 },
      { to: 'louvre', mode: 'walk', minutes: 8 },
      { to: 'bistro', mode: 'walk', minutes: 9 },
    ],
    hotspots: [
      {
        id: 'mascarons', x: 40, y: 56, culture: 'pontneuf',
        label: t('The stone faces', '石雕面孔'),
        text: t(
          'Lean over the parapet and a row of carved heads looks back from under the cornice: bearded, scowling, sticking out their tongues, no two alike. There are several hundred, and nobody is sure who they were meant to be.',
          '探身到栏杆外面，檐口下一排石雕的脑袋正回望着你：有留胡子的，有皱眉头的，有吐舌头的，没有两张脸相同。这样的脸有好几百张，没人说得清雕的究竟是谁。',
        ),
      },
      {
        id: 'henri', x: 46, y: 42,
        label: t('The king on his horse', '马背上的国王'),
        text: t(
          'Henri IV rides in bronze at the middle of the bridge, facing the entrance to Place Dauphine. This is a replacement from 1818; the first statue was melted down during the Revolution.',
          '亨利四世的青铜骑马像立在桥中央，正对着太子广场的入口。眼前这尊是 1818 年重铸的，最初那尊在大革命时被熔掉了。',
        ),
      },
      {
        id: 'vert-galant', x: 14, y: 52,
        label: t('Square du Vert-Galant', '绿林盗花园'),
        text: t(
          'Stairs behind the statue lead down to the very tip of the island, a few metres above the water. People sit on the stone edge with their backs to the whole city and watch the river split in two around them.',
          '雕像后面有楼梯通到小岛最尖的那一头，离水面只有几米。人们坐在石沿上，背对着整座城市，看河水在自己两边分成两股。',
        ),
      },
    ],
  },
  {
    id: 'louvre',
    name: t('Cour Napoléon, the Louvre', '卢浮宫拿破仑庭院'),
    kind: 'landmark',
    photo: 'louvre',
    photoBy: { evening: 'louvre-night', night: 'louvre-night' },
    desc: t(
      'The palace encloses you on three sides, an enormous pale horseshoe of columns, statues and chimneys, and in the middle of it sits the glass pyramid, lighter than anything around it. Fountains flatten in the wind and wet the paving.',
      '宫殿从三面把你围住，像一只巨大的浅色马蹄铁，满是廊柱、雕像和烟囱。正中间坐着那座玻璃金字塔，比周围的一切都轻。喷泉被风吹斜了，把地面打湿一片。',
    ),
    descBy: {
      dawn: t(
        'The courtyard is almost empty and the pyramid holds the whole pale sky. A cleaner is working along one of its faces with a long pole.',
        '庭院几乎是空的，金字塔里装着一整片发白的天。一个清洁工正拿着长杆，沿着它的一个斜面擦过去。',
      ),
      sunset: t(
        'The western windows of the palace all catch fire at once, and the pyramid shows the sky on one side and the stone façade on the other. The queue has gone; people are just sitting on the rim of the fountains.',
        '宫殿朝西的窗户同时烧了起来。金字塔一面映着天，一面映着石头宫墙。排队的人散了，大家只是坐在喷泉的池沿上。',
      ),
      evening: t(
        'The pyramid is lit from within, gold against a dark blue sky, and the façades glow behind it like a stage set. It is quieter than you would think possible in the middle of a city.',
        '金字塔从里面亮了起来，金色衬着深蓝的天，后面的宫墙泛着光，像舞台布景。在一座城市的正中心，这里静得出人意料。',
      ),
      night: t(
        'A few people cross the courtyard with their footsteps echoing. The pyramid goes on glowing for nobody in particular.',
        '几个人穿过庭院，脚步带着回声。金字塔继续亮着，并不为谁。',
      ),
    },
    descWeather: {
      rain: t(
        'The paving has turned into a mirror and the pyramid stands on its own reflection. The queue under the umbrellas has not grown any shorter.',
        '地面成了一面镜子，金字塔立在自己的倒影上。伞底下排队的队伍一点也没短。',
      ),
    },
    ambience: 'street-quiet',
    ambienceBy: { morning: 'street-busy', afternoon: 'street-busy', night: 'night-quiet' },
    map: { x: 29, y: 41 },
    links: [
      { to: 'pontneuf', mode: 'walk', minutes: 8 },
      { to: 'quais', mode: 'boat', minutes: 25, fare: 23, ride: 'batobus' },
      { to: 'luxembourg', mode: 'bus', minutes: 16, fare: 2 },
    ],
    hotspots: [
      {
        id: 'pyramid', x: 34, y: 50, culture: 'pyramide',
        label: t('The pyramid', '金字塔'),
        text: t(
          'Up close it is less a building than a piece of very fine rigging: thin steel rods and cables holding hundreds of diamond-shaped panes. The glass was made specially clear, so that the palace seen through it keeps its true colour.',
          '凑近了看，它不大像建筑，更像一套极精巧的帆索：细钢杆和钢缆撑着几百块菱形玻璃。玻璃是特制的，格外通透，透过它看到的宫殿不会走色。',
        ),
      },
      {
        id: 'facade', x: 80, y: 36,
        label: t('The statues on the roofline', '屋檐上的雕像'),
        text: t(
          'A row of stone gentlemen in frock coats and periwigs stands along the balustrade: Voltaire, Rousseau, Molière and eighty-odd other great men of France. They have the best view of the queue.',
          '栏杆上站着一排穿长礼服、戴假发的石头绅士：伏尔泰、卢梭、莫里哀，还有八十多位法兰西名人。排队的人群，他们看得最清楚。',
        ),
      },
      {
        id: 'carrousel', x: 56, y: 62,
        label: t('The small triumphal arch', '小凯旋门'),
        text: t(
          'Beyond the courtyard stands the pink marble Arc du Carrousel, and through it a dead-straight line runs west: the Tuileries, the obelisk at Concorde, and far off the big arch at the top of the Champs-Élysées.',
          '庭院外面立着粉色大理石的卡鲁塞尔凯旋门。从门洞望出去，一条笔直的线向西伸去：杜乐丽花园，协和广场的方尖碑，远处是香榭丽舍大街尽头的那座大凯旋门。',
        ),
      },
    ],
  },
  {
    id: 'montmartre',
    name: t('Montmartre, below Sacré-Cœur', '蒙马特，圣心堂下'),
    kind: 'view',
    photo: 'montmartre',
    photoBy: { evening: 'montmartre-night', night: 'montmartre-night' },
    desc: t(
      'From the terrace under the white basilica, Paris lies flat and grey-gold to the horizon, a sea of roofs with a few things standing up out of it. Behind you a funicular hums up the hill; beside it, people who chose the 222 steps are regretting it out loud.',
      '站在白色大教堂下的平台上，巴黎平平地铺向天边，一片灰里透金的屋顶的海，只有几样东西从中冒出头来。身后，缆车嗡嗡地爬上山；缆车旁边，选了那 222 级台阶的人正大声后悔。',
    ),
    descBy: {
      dawn: t(
        'The steps are empty and wet with dew. The city below is still blue, with a few lit windows, and the first light is only on the domes above you.',
        '台阶上没有人，沾着露水。山下的城还是蓝的，亮着零星几扇窗，头一道晨光只照在你头顶的圆顶上。',
      ),
      sunset: t(
        'The steps have filled like a grandstand. Someone has a guitar, someone is selling beer from a bucket, and the roofs below go from gold to rose to grey while everyone watches.',
        '台阶坐得像看台一样满。有人带了吉他，有人提着桶卖啤酒。山下的屋顶从金色变成玫瑰色，再变成灰色，大家就这么看着。',
      ),
      evening: t(
        'The basilica is lit chalk-white above you and the city is a field of small orange lights. On the hour, far off to the right, something begins to sparkle.',
        '头顶的大教堂被灯照得像粉笔一样白，山下的城是一片细小的橘色灯火。整点时分，右手边很远的地方，有什么东西闪烁了起来。',
      ),
    },
    descWeather: {
      rain: t(
        'Cloud is sitting on the city and the view stops at the nearest roofs. The basilica, on the other hand, is whiter than ever: its stone is said to bleach itself in the rain.',
        '云压在城上，只看得到最近的几片屋顶。大教堂倒是白得出奇：据说它的石头一淋雨，自己就会变白。',
      ),
      fog: t(
        'There is no Paris this morning, only a white floor of mist with the top of one tower block poking through. People take the photograph anyway.',
        '今天早上没有巴黎，只有一片白茫茫的雾，雾里戳出一栋高楼的顶。大家照样举起了相机。',
      ),
    },
    ambience: 'rooftop',
    ambienceBy: { afternoon: 'street-busy', sunset: 'street-busy', night: 'night-city' },
    map: { x: 40, y: 8 },
    links: [
      { to: 'metro', mode: 'metro', minutes: 30, fare: 2.5, ride: 'metro-montmartre' },
      { to: 'garedunord', mode: 'walk', minutes: 22 },
    ],
    hotspots: [
      {
        id: 'view', x: 50, y: 52,
        label: t('The view south', '向南的风景'),
        text: t(
          'You can find your way across it by landmarks: the blue and red pipes of the Centre Pompidou, the two towers of Notre-Dame, the dome of the Panthéon, behind which your hotel is hiding. The Eiffel Tower is out of sight to the right, behind the trees, which disappoints a new person every minute.',
          '可以靠地标一样一样认过去：蓬皮杜中心蓝红相间的管子，圣母院的双塔，先贤祠的圆顶，你的旅馆就躲在它后面。埃菲尔铁塔在右手边，被树挡住了，每分钟都有一位新来的人为此失望。',
        ),
      },
      {
        id: 'tertre', x: 22, y: 38, culture: 'butte',
        label: t('Place du Tertre', '小丘广场'),
        text: t(
          'Two streets behind the basilica, a village square is packed with easels: portraits in charcoal, caricatures in ten minutes, Paris in palette-knife oils. The artists hold licences for their one square metre, shared between two.',
          '大教堂后面隔两条街，一个村子似的小广场上挤满了画架：炭笔肖像，十分钟漫画，刮刀油画的巴黎。画家都持证上岗，每人一平方米的位置，还得两个人轮着用。',
        ),
      },
      {
        id: 'funicular', x: 80, y: 44,
        label: t('The funicular', '缆车'),
        text: t(
          'A glass cabin slides up the slope in about a minute and a half and takes an ordinary Métro ticket. The stairs alongside are free and take rather longer.',
          '玻璃车厢一分半钟左右就滑上山坡，刷一张普通地铁票就行。旁边的台阶不要钱，只是要久得多。',
        ),
      },
    ],
  },
  {
    id: 'garedunord',
    name: t('Gare du Nord', '巴黎北站'),
    kind: 'transit',
    photo: 'gare-du-nord',
    desc: t(
      'Under the iron and glass roof, trains from Lille, Brussels, Amsterdam and London stand nose to the buffers, and the departure board clatters over a crowd with its heads tipped back. Outside, the long stone façade is lined with statues, one for each city the railway once reached.',
      '铁与玻璃的大棚底下，从里尔、布鲁塞尔、阿姆斯特丹和伦敦来的列车一头顶着止冲挡停着，发车牌下的人群都仰着头。站外，长长的石头立面上站着一排雕像，这条铁路当年通到哪座城，就有哪座城的一尊。',
    ),
    descBy: {
      dawn: t(
        'The first commuter trains are emptying onto the platforms and the cafés are lifting their shutters. Pigeons walk about under the roof as if they had tickets.',
        '头几班通勤列车正把人倒在站台上，咖啡店在拉卷帘门。鸽子在大棚底下踱来踱去，好像也买了票。',
      ),
      evening: t(
        'The hall is lit yellow and the brasserie across the street is full of people with suitcases at their feet. A late train from London lets out a tide of tired faces.',
        '大厅亮着黄灯，街对面的啤酒馆里坐满了脚边放着行李箱的人。一班从伦敦来的晚车，吐出一大拨疲惫的面孔。',
      ),
      night: t(
        'The boards show only a handful of trains and the concourse echoes. A cleaning machine hums in slow circles across the floor.',
        '发车牌上只剩寥寥几趟车，大厅里有了回声。一台清洁车嗡嗡地在地面上慢慢打转。',
      ),
    },
    ambience: 'station',
    map: { x: 60, y: 17 },
    links: [
      { to: 'montmartre', mode: 'walk', minutes: 22 },
      { to: 'luxembourg', mode: 'train', minutes: 14, fare: 2.5 },
      { to: 'place', mode: 'taxi', minutes: 22, fare: 19 },
    ],
    hotspots: [
      {
        id: 'statues', x: 30, y: 28,
        label: t('The façade', '车站立面'),
        text: t(
          'The crowned figures along the top stand for the far ends of the line: London, Berlin, Warsaw, Amsterdam, Vienna, Brussels. The French towns got the lower row, which says something about how the 1860s saw a railway.',
          '最上面一排头戴冠冕的雕像，代表铁路的远端：伦敦、柏林、华沙、阿姆斯特丹、维也纳、布鲁塞尔。法国本国的城镇排在下面一层。1860 年代的人怎么看铁路，由此可见一斑。',
        ),
      },
      {
        id: 'board', x: 60, y: 24,
        label: t('The departure board', '发车牌'),
        text: t(
          'The platform for each train is posted only about twenty minutes before it leaves. Until then several hundred people stand and stare at the board, and when the number appears they all set off at once, like starlings.',
          '每趟车的站台，要到开车前二十分钟左右才公布。在那之前，几百个人就站着盯住牌子，数字一跳出来，所有人同时动身，像一群椋鸟。',
        ),
      },
      {
        id: 'piano', x: 88, y: 60,
        label: t('The station piano', '车站里的钢琴'),
        text: t(
          'An upright piano stands in the concourse with a sign: “À vous de jouer”, your turn to play. A teenager in a tracksuit sits down, cracks his knuckles and plays Chopin, well, with his rucksack still on.',
          '大厅里立着一架钢琴，牌子上写着 À vous de jouer，该你弹了。一个穿运动服的少年坐下来，掰了掰指关节，弹起了肖邦，弹得很好，背包都没卸。',
        ),
      },
    ],
  },
];

/* ───────────────────────── people ───────────────────────── */

const npcs: NpcDef[] = [
  {
    id: 'idir',
    name: t('Idir Benali', '伊迪尔·贝纳利'),
    role: t('Night receptionist, Hôtel Lhomond', '洛蒙旅馆夜班前台'),
    bio: t(
      'Has worked the night desk for nineteen years, seven in the evening to seven in the morning, with a thermos of verbena tea and a Maigret novel. Grew up above his parents’ café in Ménilmontant and has been writing a detective novel of his own for eleven years.',
      '在夜班前台干了十九年，晚七点到早七点，身边一壶马鞭草茶，一本梅格雷探案。在梅尼蒙当父母开的咖啡馆楼上长大。自己也在写一本侦探小说，写了十一年。',
    ),
    voice: 'Soft-spoken, unhurried night-owl; dry, kindly irony; speaks as if there is all the time in the world, because at 3 a.m. there is.',
    where: [{ loc: 'hotel', slots: ['evening', 'night', 'dawn'], x: 84, y: 50 }],
    greet: {
      first: t(
        'Bonsoir. Room 52, top floor. The lift takes two people or one person with a suitcase, never both, and it likes to think between floors. I am Idir. I am here every night until seven, so if you cannot sleep there is always someone to complain to.',
        'Bonsoir，晚上好。52 号房，顶楼。电梯能装两个人，或者一个人加一只箱子，两样不能同时来，而且它喜欢在两层之间停下来想一想。我叫伊迪尔，每天夜里都在，一直到早上七点。您要是睡不着，总有个人可以抱怨。',
      ),
      again: [
        t('Ah, fifty-two. You have the walk of someone who has done the whole city on foot. Sit a minute.', '啊，52 号房。看您这步子，是把整座城用脚量了一遍。坐一会儿吧。'),
        t('Bonsoir again. I kept your key warm. That is a joke; brass is never warm.', '又见面了，bonsoir。钥匙我给您焐着呢。开玩笑的，黄铜这东西从来焐不热。'),
        t('You are back. Good. I was at a dull chapter anyway.', '您回来了，正好。我这一章正读得没劲。'),
      ],
      bySlot: {
        dawn: t(
          'Up already? Or not yet in bed? At this hour I never ask. The bakery opens at half past six; you will smell it before you see it.',
          '这就起了？还是还没睡？这个钟点我向来不问。面包店六点半开门，您还没看见它，就先闻到了。',
        ),
      },
      rain: t(
        'You are dripping on my floor, which is fine, it is a very old floor. Hang your coat on the radiator in the room; by morning it will be dry and smell of toast.',
        '您在往我的地板上滴水，没关系，这地板年纪大了，见得多。回房把大衣搭在暖气片上，到早上就干了，还带点烤面包味。',
      ),
    },
    topics: [
      {
        id: 'nights',
        ask: t('Do you always work nights?', '您一直上夜班吗？'),
        keywords: ['night', 'work', 'job', 'shift', 'sleep', '夜班', '工作', '晚上', '睡'],
        reply: [
          t('Nineteen years. I tried days once, for a month. Too many people, all of them wanting things at the same time.', '十九年了。我试过一个月白班。人太多，而且都在同一个时间要东西。'),
          t('At night a hotel is a ship. Everyone is asleep below and one man is awake at the wheel. Nothing happens, and I am paid to make sure it continues not to happen.', '夜里的旅馆是一条船。大家都在舱里睡着，只有一个人醒着掌舵。什么事也不发生，而我拿工资就是为了保证它继续不发生。'),
        ],
        quote: t('At night a hotel is a ship. Everyone is asleep below and one man is awake at the wheel.', '夜里的旅馆是一条船。大家都在舱里睡着，只有一个人醒着掌舵。'),
        follow: [
          {
            id: 'reading',
            ask: t('What are you reading?', '您在读什么？'),
            keywords: ['read', 'book', 'novel', 'maigret', 'simenon', '读', '书', '小说'],
            reply: [
              t('Simenon. Maigret. There are seventy-five of the novels and I am on my third time round.', '西默农，梅格雷探长。这套小说有七十五本，我正在读第三遍。'),
              t('They are perfect for nights. Short, it is always raining, and the inspector solves everything by sitting in a café and waiting. I find that very encouraging.', '最适合夜里读。篇幅短，书里永远在下雨，探长破案的办法就是坐在咖啡馆里等。我觉得这很鼓舞人。'),
            ],
          },
          {
            id: 'strange',
            ask: t('What is the strangest thing that has happened at night?', '夜里遇到过最怪的事是什么？'),
            keywords: ['strange', 'story', 'funny', 'weird', 'guest', '奇怪', '故事', '客人', '有趣'],
            reply: [
              t('A gentleman once came down at four in the morning, in pyjamas, very calm, and asked whether I could iron a shirt. I said the hotel had no iron. He said he had brought his own, he only wanted company.', '有位先生凌晨四点穿着睡衣下楼，非常镇定，问我能不能熨一件衬衫。我说旅馆没有熨斗。他说熨斗他自己带了，只是想找个人作伴。'),
              t('So he ironed, here on the desk, and I read him a chapter of Maigret. He left a very good review.', '于是他就在这张桌上熨，我给他念了一章梅格雷。后来他给了我们一个很好的评价。'),
            ],
          },
        ],
      },
      {
        id: 'quartier',
        ask: t('What is this neighbourhood like?', '这一带是个什么样的街区？'),
        keywords: ['neighbourhood', 'neighborhood', 'area', 'quarter', 'latin', 'street', '街区', '附近', '拉丁区', '这一带'],
        reply: [
          t('You are behind the Panthéon, in the part of the Latin Quarter where people actually live. Students, professors, old ladies who have had the same apartment since de Gaulle.', '您在先贤祠背后，拉丁区里真正有人过日子的那一块。学生，教授，还有从戴高乐时代起就住同一套公寓的老太太。'),
          t('Turn left out of the door and in four minutes you are on Place de la Contrescarpe. From there everything goes downhill, in the good sense: the market street, then the river.', '出门左拐，四分钟就到护墙广场。从那儿开始一路都是下坡，我是说好的那种下坡：先是市集街，再往前就是河。'),
        ],
        follow: [
          {
            id: 'origin',
            ask: t('Did you grow up around here?', '您是在这附近长大的吗？'),
            keywords: ['grow', 'born', 'family', 'parents', 'from', 'childhood', '长大', '家', '父母', '哪里人', '小时候'],
            reply: [
              t('No, no. Other side of the river, up the hill in Ménilmontant. My parents came from Kabylie in the sixties and ran a café with six rooms above it.', '不不。我是河对岸的，梅尼蒙当的坡上。我父母六十年代从卡比利亚过来，开了一间咖啡馆，楼上带六间客房。'),
              t('I did my homework at the end of the bar and fell asleep on the banquette most nights. So you see, I have never really left the hotel business. I only moved to a quieter one.', '我在吧台的尽头写作业，十天里有八天是在长条软座上睡着的。所以您看，我其实从没离开过旅馆这一行，只是换了家安静点的。'),
            ],
            quote: t('I have never really left the hotel business. I only moved to a quieter one.', '我其实从没离开过旅馆这一行，只是换了家安静点的。'),
          },
        ],
      },
      {
        id: 'roofs',
        ask: t('The roofs outside my window are all grey metal. Why?', '我窗外的屋顶全是灰色的金属，为什么？'),
        keywords: ['roof', 'roofs', 'zinc', 'window', 'view', 'grey', 'chimney', '屋顶', '锌', '窗', '烟囱', '灰'],
        effects: [{ t: 'culture', id: 'zinc' }],
        reply: [
          t('Zinc. When they rebuilt Paris in the last century but one, it was cheap, light, and you could bend it round a corner. Now it is the colour of the city.', '那是锌皮。上上个世纪重建巴黎的时候，这东西便宜、轻，还能顺着屋角弯过去。如今它成了这座城的颜色。'),
          t('You are directly under it up there. In August you will know it. In April, with rain, it is the best lullaby in France.', '您的房间就在它正下方。到了八月您就知道厉害了。不过四月里下起雨来，那是全法国最好的催眠曲。'),
        ],
        quote: t('In April, with rain, a zinc roof is the best lullaby in France.', '四月里下起雨来，锌皮屋顶是全法国最好的催眠曲。'),
      },
      {
        id: 'breakfast',
        ask: t('Where should I have breakfast?', '早饭去哪儿吃好？'),
        keywords: ['breakfast', 'eat', 'food', 'coffee', 'croissant', 'bakery', 'morning', '早餐', '早饭', '吃', '咖啡', '面包'],
        reply: [
          t('I am supposed to say: here, in the breakfast room, fourteen euros. I will not say it. The croissants come in a van.', '按规矩我该说：就在本店早餐厅，十四欧。这话我不说。那些可颂是货车送来的。'),
          t('Go to the bakery at the top of rue Mouffetard and then stand at the counter of the Café de la Fontaine on the square. Sylvie will let you eat your own croissant if you buy the coffee. Do not tell the manager I told you.', '去穆浮塔街坡顶那家面包店，然后到广场上的喷泉咖啡馆，站在吧台边。只要点了咖啡，西尔维就让您吃自己带的可颂。别告诉经理是我说的。'),
        ],
        follow: [
          {
            id: 'dinner',
            ask: t('And for dinner?', '那晚饭呢？'),
            keywords: ['dinner', 'restaurant', 'bistro', 'evening', 'eat', '晚饭', '晚餐', '餐馆', '小馆'],
            reply: [
              t('Chez Odile, toward the Odéon. A quarter of an hour on foot. Fourteen tables, one cook, no nonsense.', '去奥迪尔小馆，往奥德翁那边走，步行一刻钟。十四张桌，一个厨子，不玩花样。'),
              t('Say Idir from the Lhomond sent you. It will change nothing at all, but she likes to know.', '就说是洛蒙旅馆的伊迪尔介绍的。这话什么用也没有，但她喜欢知道。'),
            ],
          },
        ],
      },
      {
        id: 'manners',
        ask: t('Any advice for a visitor?', '对外地来的人，您有什么忠告？'),
        keywords: ['advice', 'tip', 'tips', 'manners', 'polite', 'rude', 'bonjour', 'visitor', 'tourist', '建议', '忠告', '礼貌', '游客'],
        effects: [{ t: 'culture', id: 'bonjour' }],
        reply: [
          t('One only. Say bonjour. Before anything. Before “excuse me”, before “do you speak English”, before “where is the Louvre”.', '只有一条：说 bonjour。说在所有话前头。在“打扰一下”前头，在“您会说英语吗”前头，在“卢浮宫怎么走”前头。'),
          t('People say Parisians are rude. Mostly it is that somebody walked into their shop and began talking without saying hello, and in Paris that is like walking into a house without knocking.', '人家都说巴黎人没礼貌。其实多半是有人走进他们的店，招呼也不打就开口说事。在巴黎，这跟不敲门就闯进别人家差不多。'),
        ],
        quote: t('Say bonjour. Before anything.', '说 bonjour。说在所有话前头。'),
      },
      {
        id: 'dawn-water',
        ask: t('Why is there water running down the gutters?', '街边的排水沟里怎么一直在流水？'),
        keywords: ['water', 'gutter', 'street', 'clean', 'dawn', 'morning', '水', '排水沟', '清洁', '街', '清晨'],
        if: { slots: ['dawn', 'night'] },
        reply: [
          t('Ah, you noticed. Every morning the city opens small valves in the kerb and lets water run down the gutters to wash them. It has been done since the nineteenth century.', '啊，您注意到了。每天清晨，市政会打开路沿下面的小阀门，放水把排水沟冲一遍。这规矩从十九世纪就有了。'),
          t('Look for a roll of old carpet lying in the gutter at a corner. It is not rubbish. The sweepers put it there to steer the water left or right. A whole city’s plumbing, run with rags.', '您留意一下拐角处，沟里常横着一卷旧地毯。那不是垃圾，是清洁工放的，用来让水往左或者往右拐。一整座城的水路，靠几卷破布调度。'),
        ],
      },
      {
        id: 'changes',
        ask: t('Has Paris changed much since you started?', '从您入行到现在，巴黎变了很多吗？'),
        keywords: ['change', 'changed', 'paris', 'today', 'bike', 'bikes', 'cars', 'opinion', '变化', '变了', '巴黎', '自行车', '看法'],
        reply: [
          t('The nights are quieter. Fewer cars, more bicycles. At two in the morning I used to hear engines; now I hear a bicycle bell and somebody singing on the way home.', '夜里安静了。车少了，自行车多了。从前凌晨两点我听到的是引擎声，现在是车铃，还有人唱着歌回家。'),
          t('Everybody complains about it, naturally. Do not be fooled. A Parisian complaining is a Parisian telling you he cares.', '当然了，人人都在抱怨。您别上当。巴黎人抱怨什么，就是在告诉您他在乎什么。'),
        ],
        quote: t('A Parisian complaining is a Parisian telling you he cares.', '巴黎人抱怨什么，就是在告诉您他在乎什么。'),
      },
      {
        id: 'rain-night',
        ask: t('Does it always rain like this in April?', '四月总是这么下雨吗？'),
        keywords: ['rain', 'weather', 'april', 'umbrella', 'spring', 'shower', '雨', '天气', '四月', '伞', '春天'],
        if: { weather: ['rain'] },
        reply: [
          t('It rains ten minutes, then the sun comes out and apologises, then it rains again. We call them giboulées. April showers, but with a worse temper.', '下十分钟，太阳出来赔个不是，接着又下。我们管这叫 giboulées，就是春天的阵雨，只是脾气更坏些。'),
          t('There is an umbrella in the stand by the door that a guest left in 2019. It is yours for the week. It has seen more of Paris than I have.', '门口伞架上有一把伞，是 2019 年一位客人落下的。这一周它归您了。它见过的巴黎比我还多。'),
        ],
      },
      {
        id: 'novel',
        ask: t('You were writing something when I came in.', '我进来的时候，您好像在写东西。'),
        keywords: ['write', 'writing', 'notebook', 'novel', 'book', 'author', '写', '笔记本', '小说', '作家'],
        if: { minMet: 1 },
        reply: [
          t('You have a detective’s eye. Yes. A crime novel. A man is found dead in a small hotel behind the Panthéon, and only the night receptionist notices what is wrong.', '您有侦探的眼力。是的，一本犯罪小说。先贤祠背后一家小旅馆里发现一具男尸，只有夜班前台看出了哪里不对劲。'),
          t('I have been writing it for eleven years and I am on chapter nine. The difficulty is that nothing ever happens here. I have to invent all of it.', '我写了十一年，写到第九章。难就难在这儿从来不出事，所有情节都得我自己编。'),
        ],
        follow: [
          {
            id: 'novel-who',
            ask: t('Who did it?', '凶手是谁？'),
            keywords: ['who', 'killer', 'murderer', 'ending', 'solve', '凶手', '谁', '结局'],
            reply: [
              t('I change my mind every winter. For two years it was the lift.', '我每年冬天都要改一次主意。有两年，凶手是那部电梯。'),
            ],
          },
        ],
      },
    ],
    fallback: [
      t('That is a daytime question. I am only qualified for nights.', '这是个白天的问题。我只有夜班的资格。'),
      t('I could not tell you. Maigret would say: have a small glass of something and wait, it will come.', '这我可说不上来。换了梅格雷，他会说：喝一小杯，等一等，答案自己会来。'),
      t('Hm. Ask me again at four in the morning. I am cleverer then.', '嗯。凌晨四点您再问我一遍，那时候我比较聪明。'),
    ],
    farewell: [
      t('Bonne nuit. If the radiator knocks, knock back. It is only being friendly.', '晚安。要是暖气片敲您，您就敲回去，它只是想打个招呼。'),
      t('Sleep well. I will keep the ship pointed at morning.', '睡个好觉。船我替您掌着，一直开到天亮。'),
      t('Go on up. Mind the lift; let it think.', '上去吧。电梯要是停下来，让它想一会儿。'),
    ],
  },
  {
    id: 'sylvie',
    name: t('Sylvie Chassang', '西尔维·沙桑'),
    role: t('Owner, Café de la Fontaine', '喷泉咖啡馆老板娘'),
    bio: t(
      'Third of her family behind this counter; her grandfather came up from the Aveyron in 1953. Opens at seven, knows what forty people drink without asking, and has firm views on the orange cocktails that have taken over her terrace.',
      '她家守这个吧台的第三代人，祖父 1953 年从阿韦龙省上巴黎来。每天七点开门，四十位熟客喝什么不用问就知道。对占领了自家露台的那种橙色鸡尾酒，她很有看法。',
    ),
    voice: 'Brisk, warm, teasing; short sentences fired while doing three other things; calls customers “mon grand” or “ma belle”.',
    where: [{ loc: 'cafe', slots: ['dawn', 'morning', 'afternoon', 'sunset', 'evening'], x: 46, y: 54 }],
    greet: {
      first: t(
        'Bonjour! Sit where you like. Or stand here, it is cheaper and you get me for free. What will it be?',
        'Bonjour！随便坐。要不就站这儿，便宜，还白送一个我陪聊。喝点什么？',
      ),
      again: [
        t('Ah, there you are. Same as last time? I am already making it, so say yes.', '啊，您来了。还是上回那个？我已经在做了，您就说“是”吧。'),
        t('Bonjour, mon grand voyageur. The square missed you. Well, I did. The square does not notice anything.', 'Bonjour，我的大旅行家。广场想您了。好吧，是我想。广场它什么也注意不到。'),
        t('You again! Good. You are becoming a regular. Three more visits and I start telling you my problems.', '又是您！很好，您快成熟客了。再来三回，我就开始跟您倒苦水了。'),
      ],
      bySlot: {
        dawn: t(
          'Bonjour, you are early! The machine is hot, I am not yet. Give me one minute.',
          'Bonjour，真早！机器热了，我还没热。给我一分钟。',
        ),
        evening: t(
          'Bonsoir! You have come at the good hour. Everyone is on the terrace pretending it is not cold.',
          'Bonsoir！您来得正是时候。大家都在露台上，假装不冷。',
        ),
      },
      rain: t(
        'Come in, come in, shake yourself like a dog, everybody does. A coffee to warm the hands?',
        '快进来快进来，像狗一样把水抖一抖，大家都这样。来杯咖啡暖暖手？',
      ),
    },
    topics: [
      {
        id: 'order',
        ask: t('How do I order coffee properly here?', '在这儿点咖啡，怎么说才地道？'),
        keywords: ['coffee', 'order', 'espresso', 'cafe', 'crème', 'creme', 'noisette', 'milk', '咖啡', '点', '浓缩', '牛奶'],
        effects: [{ t: 'culture', id: 'comptoir' }],
        reply: [
          t('“Un café” is an espresso. Small, black, strong. If that frightens you, “un allongé”, the same with more water.', '说 un café，来的就是浓缩，小小一杯，又黑又浓。要是怕苦，说 un allongé，一样的东西多兑点水。'),
          t('“Une noisette” has a drop of milk, the colour of a hazelnut. “Un crème” is the big milky one, for the morning. After lunch, if you order a crème, I will make it, but I will look at you.', 'une noisette 是加一点点奶的，颜色像榛子。un crème 是大杯加奶的，早上喝。要是吃过午饭您还点 crème，我照做，不过我会看您一眼。'),
        ],
        quote: t('After lunch, if you order a crème, I will make it, but I will look at you.', '要是吃过午饭您还点 crème，我照做，不过我会看您一眼。'),
        follow: [
          {
            id: 'bar-price',
            ask: t('Why is it cheaper standing at the bar?', '为什么站在吧台喝更便宜？'),
            keywords: ['price', 'cheap', 'cheaper', 'bar', 'counter', 'terrace', 'expensive', '价格', '便宜', '吧台', '露台', '贵'],
            reply: [
              t('Because at the bar you drink and you go. Two minutes. At a table you are renting the chair, and on the terrace you are renting the chair and the view of the fountain.', '因为在吧台您喝完就走，两分钟的事。坐到桌边，您是连椅子一起租了；坐到露台，租的是椅子外加喷泉的风景。'),
              t('It is the law that I post all three prices. Look up there. Nobody reads it, everybody is surprised.', '三个价格都得明码标出来，这是法律规定。您看上面那块牌子。没人看，但人人都吃惊。'),
            ],
          },
          {
            id: 'linger',
            ask: t('Can I really sit for hours with one coffee?', '真的可以点一杯咖啡坐上几个钟头吗？'),
            keywords: ['sit', 'stay', 'hours', 'long', 'linger', 'table', 'read', '坐', '久', '待', '看书'],
            reply: [
              t('Of course. One coffee, and the table is yours until you stand up. I will never bring you the bill to push you out. You ask for it.', '当然。一杯咖啡，只要您不起身，这张桌子就是您的。我绝不会拿账单来撵人，账单是您自己开口要的。'),
              t('I have a gentleman who wrote a whole thesis at that table by the window. Four years. He thanked me on page two. Before his wife.', '靠窗那张桌，有位先生在那儿写完了一整篇博士论文，写了四年。他在第二页感谢了我，排在他太太前面。'),
            ],
          },
        ],
      },
      {
        id: 'aveyron',
        ask: t('Has your family always had this café?', '这家咖啡馆一直是您家的吗？'),
        keywords: ['family', 'history', 'grandfather', 'aveyron', 'auvergne', 'owner', 'origin', 'from', '家', '历史', '祖父', '阿韦龙', '老家'],
        reply: [
          t('Since 1953. My grandfather came up from a village on the Aubrac, in the Aveyron. Cows, granite, snow until May. There was no work, so the young ones took the train to Paris.', '1953 年起就是了。我祖父是从阿韦龙省奥布拉克高原的一个村子上来的。那地方只有牛、花岗岩，雪下到五月。没活干，年轻人就坐火车来巴黎。'),
          t('First they sold coal and wine from the same shop. Then just the wine. Half the cafés in Paris were opened by people from our hills. Look at the names over the doors, you will see.', '起先他们在一间铺子里又卖煤又卖酒，后来只卖酒。巴黎一半的咖啡馆都是我们那片山里的人开的。您去看门楣上的姓，就明白了。'),
        ],
        follow: [
          {
            id: 'aligot',
            ask: t('What do people eat up there?', '那边的人吃什么？'),
            keywords: ['aligot', 'eat', 'food', 'cheese', 'potato', 'dish', '吃', '菜', '奶酪', '土豆'],
            reply: [
              t('Aligot. Potato purée beaten with fresh tomme cheese and garlic until it pulls up from the pot in a ribbon as long as your arm.', 'aligot。土豆泥加新鲜的多姆奶酪和大蒜，使劲搅，搅到能从锅里拉出一条胳膊那么长的丝带。'),
              t('I make it here once a year, in February, for the regulars. It takes two people and one of them must be angry.', '我每年二月在店里给熟客做一回。得两个人搅，而且其中一个必须在生气。'),
            ],
            quote: t('Aligot takes two people, and one of them must be angry.', '做 aligot 得两个人搅，而且其中一个必须在生气。'),
          },
          {
            id: 'go-back',
            ask: t('Do you go back?', '您还回去吗？'),
            keywords: ['back', 'return', 'village', 'holiday', 'miss', 'summer', '回去', '村子', '想念', '假期'],
            reply: [
              t('Every August. I close for three weeks and go up. The first day, the silence is wonderful.', '每年八月。店关三个星期，我回山上去。头一天，那种安静好极了。'),
              t('The third day, I start listening for the coffee machine. I am from there, but I was made here.', '到第三天，我就开始竖着耳朵找咖啡机的声音了。我是那边的人，可我是在这儿长成的。'),
            ],
          },
        ],
      },
      {
        id: 'regulars',
        ask: t('Who are your regulars?', '您的熟客都是些什么人？'),
        keywords: ['regulars', 'customers', 'people', 'locals', 'who', 'dog', '熟客', '常客', '客人', '当地人', '狗'],
        reply: [
          t('At seven, the street sweepers and the baker’s apprentice. At eight, the parents who have just dropped the children at school and need a minute of peace. At ten, the retired, with the newspaper.', '七点是扫街的和面包店的学徒。八点是刚把孩子送进学校、想清静一分钟的家长。十点是退休的人，带着报纸。'),
          t('And Monsieur Paul, in the corner, with Colonel. Colonel is the dachshund. He has his own water bowl and, between us, better manners than Monsieur Paul.', '还有角落里的保罗先生，带着“上校”。上校是那条腊肠犬。它有自己专用的水碗，而且说句悄悄话，它比保罗先生有教养。'),
        ],
      },
      {
        id: 'hemingway',
        ask: t('Did Hemingway really drink on this square?', '海明威真的在这个广场上喝过酒吗？'),
        keywords: ['hemingway', 'writer', 'tourists', 'tourist', 'famous', 'history', '海明威', '作家', '游客', '名人'],
        reply: [
          t('He lived round the corner, so yes, certainly. People ask me: which café? I say: madame, all of them. That was his method.', '他就住在拐角，所以肯定喝过。常有人问我：是哪一家？我说：太太，每一家。这就是他的工作方法。'),
          t('I like the tourists, me. The ones who say bonjour and try three words. The ones who snap their fingers, I become very, very slow.', '我嘛，挺喜欢游客的。那些先说 bonjour、再硬着头皮蹦三个法语词的，我喜欢。冲我打响指的那些，我的动作就会变得非常、非常慢。'),
        ],
      },
      {
        id: 'april',
        ask: t('Is it not too cold to sit outside?', '坐外面不会太冷吗？'),
        keywords: ['cold', 'terrace', 'outside', 'april', 'spring', 'weather', 'sun', 'season', '冷', '露台', '外面', '四月', '春天', '天气'],
        reply: [
          t('Of course it is too cold. It is eleven degrees. But the sun came out, so every Parisian is outside in a scarf and sunglasses, drinking something with ice in it. We have waited since October.', '当然冷，才十一度。可是太阳出来了，所以每个巴黎人都围着围巾、戴着墨镜坐在外头，喝加了冰的东西。我们从十月等到现在了。'),
          t('My grandmother said: “En avril, ne te découvre pas d’un fil.” In April, do not take off a single thread. Nobody listens. They will all have a cold by Sunday.', '我奶奶常说：En avril, ne te découvre pas d’un fil. 四月里，一根线都别往下脱。没人听。到星期天，他们全得感冒。'),
        ],
        quote: t('In April, do not take off a single thread.', '四月里，一根线都别往下脱。'),
      },
      {
        id: 'apero',
        ask: t('What is everyone drinking out there?', '外面的人都在喝什么？'),
        keywords: ['drink', 'drinks', 'apero', 'aperitif', 'spritz', 'wine', 'kir', 'pastis', 'orange', '喝', '酒', '开胃酒', '橙色'],
        if: { slots: ['sunset', 'evening'] },
        reply: [
          t('The orange ones? Spritz. Ten years ago nobody here knew what it was. Now I go through a case of Aperol a week. I say nothing. I sell it.', '橙色的那些？是 Spritz。十年前这儿没人知道那是什么，现在我一个星期要用掉一箱阿佩罗。我什么也不说，我照卖。'),
          t('If you want what we drank before: a kir. White wine with a little blackcurrant. Or a glass of red and a saucer of peanuts. That is an apéro. The rest is fashion.', '想喝我们从前喝的，就来一杯 kir：白葡萄酒里加一点黑加仑甜酒。或者一杯红酒，配一小碟花生。这才叫开胃酒。别的都是赶时髦。'),
        ],
      },
      {
        id: 'around',
        ask: t('What should I see near here?', '这附近有什么值得去的？'),
        keywords: ['see', 'visit', 'recommend', 'near', 'walk', 'market', 'garden', 'where', '推荐', '附近', '去哪', '逛', '市集', '公园'],
        reply: [
          t('In the morning, walk down rue Mouffetard while the market is setting up. Buy one thing you cannot name and eat it.', '早上趁市集刚出摊，沿穆浮塔街往下走。买一样您叫不出名字的东西，吃掉它。'),
          t('In the afternoon, the Luxembourg. Take a chair by the Medici fountain. If you see a lady with white hair and a very straight back correcting a crossword in ink, that is Madame Vasseur. She taught my daughter Latin. Say bonjour from Sylvie.', '下午去卢森堡公园，在美第奇喷泉边上拖把椅子坐。要是看见一位白头发、腰板笔直的太太用钢笔改填字游戏，那就是瓦瑟尔太太，她教过我女儿拉丁文。替西尔维带声好。'),
        ],
      },
      {
        id: 'future',
        ask: t('Will your daughter take over the café one day?', '您女儿将来会接手咖啡馆吗？'),
        keywords: ['daughter', 'future', 'retire', 'take over', 'children', 'sell', '女儿', '将来', '退休', '接手', '孩子'],
        if: { minMet: 1 },
        reply: [
          t('Ha. My daughter builds satellites in Toulouse. She is not coming back to carry saucers, and she is right.', '哈。我女儿在图卢兹造卫星。她才不会回来端碟子，她做得对。'),
          t('So one day somebody will buy it and put in pale wood and plants and coffee at six euros with a leaf drawn on top. Until then, the zinc stays, and so do I.', '所以总有一天，会有人把店买下来，换上浅色木头和绿植，卖六欧一杯、上面画片叶子的咖啡。在那之前，锌吧台不动，我也不动。'),
        ],
        quote: t('Until then, the zinc stays, and so do I.', '在那之前，锌吧台不动，我也不动。'),
      },
    ],
    fallback: [
      t('Ah, that I do not know, mon grand. I know coffee and I know this square. Outside the square, I guess.', '啊，这我可不知道，mon grand。我懂咖啡，懂这个广场。出了广场，我就只能瞎猜了。'),
      t('Ask Monsieur Paul in the corner. He will not know either, but he will answer for twenty minutes.', '去问角落里的保罗先生吧。他也不知道，但他能回答二十分钟。'),
      t('Wait, wait, I have three coffees going. Ask me something easier.', '等等等等，我手上三杯咖啡呢。问个简单点的。'),
    ],
    farewell: [
      t('Allez, bonne journée! Come back before the rain does.', 'Allez，祝您今天愉快！赶在雨前头回来。'),
      t('Au revoir, mon grand. Mind the scooters.', 'Au revoir，mon grand。当心小摩托。'),
      t('Go, go, Paris is waiting. I will be here. I am always here.', '去吧去吧，巴黎等着您呢。我在这儿。我一直都在这儿。'),
    ],
  },
  {
    id: 'jeanmarc',
    name: t('Jean-Marc Perrault', '让-马克·佩罗'),
    role: t('Bouquiniste, Quai de Montebello', '蒙特贝洛河岸的旧书摊主'),
    bio: t(
      'Spent twenty-two years as a proofreader at a daily newspaper before taking four green boxes on the parapet opposite Notre-Dame. Still corrects everything he reads, including restaurant menus and, if you let him, you.',
      '在一家日报当了二十二年校对，之后接下了圣母院对面矮墙上的四只绿箱子。至今读到什么改什么，包括餐馆的菜单；您要是不拦着，连您也改。',
    ),
    voice: 'Precise, bookish, mock-grumpy; savours the exact word and gently corrects other people’s; long sentences that land on a dry punchline.',
    where: [{ loc: 'quais', slots: ['morning', 'afternoon', 'sunset'], x: 52, y: 62 }],
    greet: {
      first: t(
        'Bonjour. Look as long as you like; touching is permitted, reading is encouraged, buying is a pleasant surprise. The engravings are in order of century. The paperbacks are in order of my mood.',
        'Bonjour。随便看，看多久都行。可以摸，鼓励读，要是肯买，那算意外之喜。版画是按世纪排的，口袋书是按我的心情排的。',
      ),
      again: [
        t('Ah, the reader returns. I have put something aside for you. No, I have not, but it sounded well, did it not?', '啊，读者回来了。我给您留了样东西。其实没留，不过这话听着不错，是不是？'),
        t('Bonjour again. You looked at the maps for a long time last time. I notice these things. I have very little else to do.', '又见面了。上回您盯着那些地图看了很久。这种事我都留意，反正我也没多少别的事可干。'),
        t('You came back. Most people walk this quay once in their lives. You are now, statistically, a habitué.', '您回来了。大多数人一辈子只走一回这段河岸。从统计上讲，您现在算常客了。'),
      ],
      rain: t(
        'The lids are down, as you see. A bouquiniste in the rain is a man guarding four closed boxes. Stand under the tree with me; it leaks, but slowly.',
        '您看见了，箱盖都放下了。下雨天的旧书摊主，就是一个守着四只关着的箱子的人。来跟我一起站树底下吧，这树也漏雨，不过漏得慢。',
      ),
    },
    topics: [
      {
        id: 'boxes',
        ask: t('How does one get a stall on the Seine?', '怎么才能在塞纳河边有个书摊？'),
        keywords: ['stall', 'box', 'boxes', 'bouquiniste', 'licence', 'license', 'rent', 'job', 'seine', '书摊', '箱子', '执照', '租金', '摊位'],
        effects: [{ t: 'culture', id: 'bouquinistes' }],
        reply: [
          t('One applies to the City and one waits. I waited six years. Then a gentleman on this stretch retired to Brittany, and I inherited his eight and a half metres of wall.', '向市政府申请，然后等。我等了六年。后来这一段有位先生退休回了布列塔尼，他那八米半的矮墙就传给了我。'),
          t('We pay no rent. In exchange we must open at least four days a week, paint the boxes the official green, and sell mostly books. It is the last job in Paris where the landlord is the river.', '我们不交租金。条件是每周至少出摊四天，箱子要漆成规定的绿色，卖的得以书为主。这是巴黎最后一份以河为房东的差事。'),
        ],
        quote: t('It is the last job in Paris where the landlord is the river.', '这是巴黎最后一份以河为房东的差事。'),
        follow: [
          {
            id: 'souvenirs',
            ask: t('Some stalls seem to sell mostly magnets.', '有些摊子卖的好像主要是冰箱贴。'),
            keywords: ['souvenir', 'souvenirs', 'magnet', 'magnets', 'postcards', 'keyring', 'tourist', '纪念品', '冰箱贴', '明信片', '游客'],
            reply: [
              t('The rule allows one box in four for souvenirs. Some colleagues have a generous idea of what a quarter is.', '按规定，四只箱子里可以有一只卖纪念品。有些同行对“四分之一”的理解比较慷慨。'),
              t('I keep postcards in my fourth box, old ones, written on. I tell myself a postcard is a very short book. The miniature Eiffel Towers I leave to others.', '我的第四只箱子里放的是明信片，旧的，写过字的。我跟自己说，明信片是一本很短的书。至于迷你埃菲尔铁塔，就留给别人卖吧。'),
            ],
          },
          {
            id: 'olympics',
            ask: t('I read the boxes were nearly removed for the Olympics.', '我听说办奥运会的时候，这些箱子差点被拆走。'),
            keywords: ['olympics', 'olympic', 'removed', 'remove', '2024', 'ceremony', 'games', '奥运', '拆', '开幕式'],
            reply: [
              t('For the opening ceremony on the river, in 2024. Security wished to unbolt several hundred boxes. Some of them have not been moved since before I was born; they would have come apart like wet cake.', '2024 年，为了在河上办开幕式。安保部门想把几百只箱子的螺栓拧下来搬走。有些箱子从我出生前就没挪过窝，一搬准散架，跟泡了水的蛋糕似的。'),
              t('We protested, politely, with petitions. In the end the President himself said the boxes would stay. We have been on this wall since the sixteenth century. We can outwait a ceremony.', '我们抗议了，很有礼貌，递了请愿书。最后总统亲自发话，箱子留下。我们从十六世纪起就在这道墙上了，一场开幕式，我们熬得过。'),
            ],
          },
        ],
      },
      {
        id: 'proofreader',
        ask: t('What did you do before this?', '您以前是做什么的？'),
        keywords: ['before', 'career', 'newspaper', 'proofreader', 'past', 'job', 'life', '以前', '报纸', '校对', '职业'],
        reply: [
          t('I was a correcteur, a proofreader, at a daily paper. Twenty-two years of reading other people’s sentences at midnight and taking out their mistakes before the presses ran.', '我是 correcteur，校对，在一家日报。二十二年，每天半夜读别人写的句子，赶在开印之前把错挑出来。'),
          t('Then the paper decided that software could do it. The software cannot, by the way. I read the result every morning, with a pencil, for my own satisfaction.', '后来报社认定软件能干这个活。顺便说一句，软件干不了。我现在每天早上还拿着铅笔读它校出来的报纸，纯粹图个自己痛快。'),
        ],
        follow: [
          {
            id: 'mistakes',
            ask: t('Which mistake annoys you most?', '哪种错误最让您受不了？'),
            keywords: ['mistake', 'error', 'spelling', 'grammar', 'annoy', 'menu', '错误', '拼写', '语法', '菜单'],
            reply: [
              t('Menus. There is a restaurant two streets from here that has offered “omelete”, one T, since 2011. I have written to them twice.', '菜单。离这儿两条街有家餐馆，从 2011 年起菜单上的 omelette 就少一个 t。我给他们写过两封信。'),
              t('I still eat there. The omelette itself is correct.', '不过我照样去吃。那份煎蛋卷本身倒是没有错。'),
            ],
            quote: t('The omelette itself is correct.', '那份煎蛋卷本身倒是没有错。'),
          },
        ],
      },
      {
        id: 'sells',
        ask: t('What do people actually buy?', '大家实际上都买些什么？'),
        keywords: ['buy', 'sell', 'sells', 'popular', 'books', 'book', 'maps', 'prints', 'recommend', '买', '卖', '书', '地图', '版画', '推荐'],
        reply: [
          t('The Little Prince, in every language I can find. Old Tintin albums. Maps of Paris from before the Métro. And Simenon, always Simenon, two euros a murder.', '《小王子》，凡是我能找到的语种都好卖。旧版的《丁丁历险记》。地铁修通之前的巴黎地图。还有西默农，永远是西默农，两欧元一桩命案。'),
          t('What I would like to sell is nineteenth-century travellers: gentlemen who went up the Nile with forty trunks and complained about the tea. Nobody wants them. So I read them myself.', '我自己想卖的是十九世纪的游记：绅士们带着四十只大箱子溯尼罗河而上，一路抱怨茶不好喝。没人要。我只好自己读。'),
        ],
        follow: [
          {
            id: 'for-me',
            ask: t('What would you choose for me?', '您会给我挑哪一本？'),
            keywords: ['choose', 'me', 'suggest', 'recommend', 'which', 'pick', '挑', '给我', '推荐', '哪本'],
            reply: [
              t('For a traveller in Paris in April? This. “Paris est une fête”. Hemingway’s memoir of being young and hungry about four streets from here. A used copy, four euros, and somebody has underlined all the passages about food.', '四月里来巴黎的旅人？这本。《Paris est une fête》，流动的盛宴。海明威回忆自己年轻挨饿的日子，就在离这儿四条街的地方。二手的，四欧元，前一位读者把写吃的段落全划了线。'),
              t('After the attacks of November 2015, Parisians bought it by the thousand and left copies among the flowers. A book as an answer. I have never been prouder of my trade.', '2015 年 11 月的袭击之后，巴黎人成千上万地买这本书，把它放在献花的地方。用一本书来作答。我从没像那时候一样为自己这一行骄傲。'),
            ],
            follow: [
              {
                id: 'buy-book',
                ask: t('I will take it.', '我买了。'),
                keywords: ['take', 'buy', 'purchase', 'yes', '买', '要了'],
                once: true,
                effects: [
                  { t: 'spend', amount: 4 },
                  { t: 'note', text: t('Bought a used copy of “Paris est une fête” from a green box on the quai. Someone before me underlined every passage about food.', '在河岸的绿箱子里买了一本二手的《流动的盛宴》法文版。前一位读者把写吃的段落全划了线。') },
                ],
                reply: [
                  t('A pleasant surprise, as I said. I will wrap it in yesterday’s newspaper, which I have corrected, so you are getting two improved texts for the price of one.', '我说过的，意外之喜。我用昨天的报纸给您包上，那份报纸我校过了，所以您是花一份钱，买了两份改良过的文本。'),
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'notre-dame',
        ask: t('Were you here when Notre-Dame burned?', '圣母院着火那天，您在这儿吗？'),
        keywords: ['notre-dame', 'notre', 'dame', 'fire', 'cathedral', 'burn', 'burned', 'spire', '圣母院', '大火', '教堂', '尖塔'],
        reply: [
          t('The fifteenth of April, 2019. A Monday, about ten to seven. I was closing. Somebody said “there is smoke”, and I said it was the scaffolding, some workman’s fire.', '2019 年 4 月 15 号，星期一，差不多六点五十。我正在收摊。有人说“冒烟了”，我还说是脚手架上工人在烧什么东西。'),
          t('Then the roof was orange. The whole quay filled with people and nobody spoke. When the spire went, there was one sound from everybody at once, like a breath taken in. Later some young people began to sing, very quietly. Ash came down on the lids of the boxes.', '然后屋顶就成了橘红色。整条河岸站满了人，没人出声。尖塔倒下去的时候，所有人同时发出一个声音，像倒吸了一口气。后来有些年轻人唱起了歌，唱得很轻。灰落在书箱的盖子上。'),
          t('And now look at her. Five years. They said it could not be done in five years. I am not a believer, but I rang my little bell here the day the big ones rang again.', '现在您再看看她。五年。当初都说五年不可能修好。我不信教，可是大钟重新敲响的那天，我在这儿也摇了摇我的小铃铛。'),
        ],
        quote: t('When the spire went, there was one sound from everybody at once, like a breath taken in.', '尖塔倒下去的时候，所有人同时发出一个声音，像倒吸了一口气。'),
      },
      {
        id: 'found',
        ask: t('Do you ever find things inside the books?', '您在书里翻到过什么东西吗？'),
        keywords: ['find', 'found', 'inside', 'letter', 'bookmark', 'things', 'funny', 'surprise', '翻到', '夹', '信', '书签', '有趣'],
        reply: [
          t('Constantly. Métro tickets, pressed violets, a photograph of a dog in a sailor hat. Once a banknote of five hundred francs, which I regarded as a tip from the dead.', '天天都有。地铁票，压干的紫罗兰，一张戴水手帽的狗的照片。有一回是一张五百法郎的钞票，我把它当成了故人给的小费。'),
          t('My favourite is a shopping list in a volume of Racine. It says: leeks, candles, lawyer. I think about that household often.', '我最喜欢的是夹在一本拉辛里的购物清单，上面写着：韭葱，蜡烛，律师。我常常想起那一家人。'),
        ],
        quote: t('A shopping list in a volume of Racine: leeks, candles, lawyer.', '夹在一本拉辛里的购物清单：韭葱，蜡烛，律师。'),
      },
      {
        id: 'river',
        ask: t('What is it like working beside the river all year?', '一年到头守在河边干活，是什么感觉？'),
        keywords: ['river', 'seine', 'weather', 'winter', 'flood', 'wind', 'cold', 'year', '河', '塞纳', '天气', '冬天', '洪水', '冷'],
        reply: [
          t('In January, it is a punishment. The wind comes up the Seine like a bill. In April, it is the best office in Europe, and I would not change it for a director’s.', '一月份，那是受罚。风顺着塞纳河刮上来，跟催账单似的。到了四月，这儿就是全欧洲最好的办公室，拿总监的办公室来我也不换。'),
          t('You learn the river. In June 2016 it rose over the lower quays, brown and very quiet, right up the steps. We stood up here and watched the road signs go under. The boxes stayed dry. The wall knows its work.', '日子久了，就读得懂这条河。2016 年 6 月，河水漫过了下层河堤，黄澄澄的，悄没声地一级一级爬上台阶。我们站在上面，看着路牌一块块没进水里。箱子倒是没湿。这道墙懂它的本分。'),
        ],
      },
      {
        id: 'shakespeare',
        ask: t('Is Shakespeare and Company near here?', '莎士比亚书店在这附近吗？'),
        keywords: ['shakespeare', 'company', 'bookshop', 'bookstore', 'english', 'famous', '莎士比亚', '书店', '英文'],
        reply: [
          t('Two minutes that way, opposite the cathedral. You will recognise it by the queue.', '往那边走两分钟，就在大教堂对面。看见排队的地方就是了。'),
          t('People queue on the pavement to be let into a bookshop. As a bookseller I find this magnificent, and as a bookseller thirty metres away with no queue, I find it a little personal.', '人们在人行道上排队，等着进一家书店。作为卖书的，我觉得这事了不起；作为三十米外没人排队的卖书的，我又觉得这事有点针对我。'),
        ],
      },
      {
        id: 'tip-island',
        ask: t('Where do you go when you close the boxes?', '收了摊，您去哪儿？'),
        keywords: ['evening', 'close', 'after', 'sunset', 'where', 'favourite', 'favorite', 'place', 'walk', '收摊', '傍晚', '去哪', '喜欢', '地方'],
        if: { minMet: 1 },
        reply: [
          t('Since you ask as a habitué. I walk down to the Pont Neuf, take the stairs behind the bronze king, and sit at the very tip of the island under the willow.', '既然您是以常客的身份问。我走到新桥，从青铜国王背后的楼梯下去，坐到岛尖那棵柳树底下。'),
          t('The river comes at you and divides, left and right, as if you were the prow of a boat. I have sat there at sunset for twelve years and I have not yet had a single useful thought. It is wonderful.', '河水迎面过来，一分为二，一左一右，好像您自己就是船头。我在那儿看了十二年日落，至今没想出过一个有用的念头。妙极了。'),
        ],
        quote: t('I have sat there at sunset for twelve years and I have not yet had a single useful thought. It is wonderful.', '我在那儿看了十二年日落，至今没想出过一个有用的念头。妙极了。'),
      },
    ],
    fallback: [
      t('That is outside my four boxes, I am afraid. Inside them, I am omniscient.', '这恐怕超出我这四只箱子的范围了。在箱子以内，我无所不知。'),
      t('I do not know, and I dislike guessing. A proofreader guesses nothing. Ask me about a comma.', '我不知道，我也不爱瞎猜。干校对的从不猜。您问我个逗号的事吧。'),
      t('Hm. There is certainly a book about that. I have certainly not got it.', '嗯。这事肯定有本书讲过，而那本书我这儿肯定没有。'),
    ],
    farewell: [
      t('Au revoir. Read slowly. It is the only way to make a book last.', 'Au revoir。慢慢读，想让一本书经得起读，只有这一个办法。'),
      t('Go well. If it rains, a book fits under a coat better than you would think.', '走好。要是下雨，把书塞进大衣里，比您想的要好藏。'),
      t('À bientôt. With a circumflex on the “o”, if you are writing it down.', 'À bientôt。您要是打算记下来的话，o 上面有个小帽子。'),
    ],
  },
  {
    id: 'lea',
    name: t('Léa Tran', '莱娅·陈'),
    role: t('Fine-arts student, sketching', '美术学院学生，正在写生'),
    bio: t(
      'Final-year student at the Beaux-Arts, from Nantes, where her parents hoped for a pharmacist. Lives in a twelve-square-metre maid’s room under a zinc roof and is drawing every stone face on the Pont Neuf, one a day.',
      '巴黎美术学院毕业班的学生，南特人，父母原本盼着她当药剂师。住在锌皮屋顶下一间十二平方米的佣人房里，正在画新桥上的每一张石雕面孔，一天一张。',
    ),
    voice: 'Quick, frank, self-mocking; talks while drawing and looks at the subject, not at you; strong opinions offered as if they were obvious.',
    where: [
      { loc: 'pontneuf', slots: ['morning'], x: 26, y: 58 },
      { loc: 'louvre', slots: ['afternoon', 'sunset'], x: 72, y: 60 },
    ],
    greet: {
      first: t(
        'Oh, hi. Sorry, could you stay exactly there for ten seconds? You are blocking the wind. Perfect. I’m Léa. You can look, I don’t mind, everybody looks.',
        '噢，你好。不好意思，能在那儿原地站十秒吗？你正好帮我挡着风。完美。我叫莱娅。想看就看，我不介意，谁路过都看。',
      ),
      again: [
        t('Hey, it’s my windbreak! Stand where you stood last time, it worked really well.', '嘿，我的挡风板来了！还站上回那个位置，效果特别好。'),
        t('Oh, you again. Good. I drew your shoes from memory last night. They came out better than my professor’s portrait.', '噢，又是你。正好。昨晚我凭记忆把你的鞋画了出来，比我给教授画的肖像还好。'),
        t('Salut! I was hoping somebody I know would walk past. I have been talking to a pigeon.', 'Salut！我正盼着来个认识的人。刚才我一直在跟一只鸽子说话。'),
      ],
      rain: t(
        'Don’t look at the page, it’s ruined. Actually, look. The rain did that grey wash and it’s better than anything I did on purpose.',
        '别看这页纸，毁了。算了你看吧。这层灰色的晕染是雨弄的，比我存心画的哪一笔都好。',
      ),
    },
    topics: [
      {
        id: 'faces',
        ask: t('What are you drawing?', '你在画什么？'),
        keywords: ['draw', 'drawing', 'sketch', 'faces', 'stone', 'bridge', 'project', '画', '写生', '速写', '石头', '脸', '桥'],
        if: { slots: ['morning'] },
        effects: [{ t: 'culture', id: 'pontneuf' }],
        reply: [
          t('The faces under the cornice. There are three hundred and eighty-one of them, all different, and I’m drawing one a day. It’s my diploma project. Today is number forty-seven. He looks like my landlord.', '檐口底下那些脸。一共三百八十一张，张张不一样，我一天画一张，这是我的毕业创作。今天是第四十七号，长得像我房东。'),
          t('Everybody photographs the bridge and nobody looks over the edge. They’ve been pulling those faces at the river for four hundred years with no audience. I thought someone should say hello to each one.', '人人都给这座桥拍照，可没人探头往外看一眼。这些脸冲着河水做了四百年鬼脸，一个观众也没有。我觉得总该有人挨个去打声招呼。'),
        ],
        quote: t('They’ve been pulling those faces at the river for four hundred years with no audience.', '这些脸冲着河水做了四百年鬼脸，一个观众也没有。'),
      },
      {
        id: 'posers',
        ask: t('What are you drawing?', '你在画什么？'),
        keywords: ['draw', 'drawing', 'sketch', 'people', 'tourists', 'pyramid', 'pose', '画', '写生', '速写', '游客', '金字塔'],
        if: { slots: ['afternoon', 'sunset'] },
        reply: [
          t('The people on the stone blocks. See? They climb up, stick one arm out and pinch the air, so in the photo it looks like they’re holding the pyramid by the tip.', '画站在石墩上的人。看见没？他们爬上去，伸出一只胳膊，捏着空气，这样照片里就像是捏住了金字塔的尖。'),
          t('From the side, without the camera, it’s forty strangers doing the same slow ballet. I’ve got two sketchbooks of it. I’m calling it “The Pinchers”.', '从侧面看，没有镜头，那就是四十个陌生人在跳同一支慢动作芭蕾。我已经画满两本速写本了，打算起名叫《捏塔的人》。'),
        ],
      },
      {
        id: 'school',
        ask: t('Where do you study?', '你在哪儿上学？'),
        keywords: ['study', 'school', 'student', 'beaux-arts', 'art', 'university', 'nantes', '学', '学校', '学生', '美院', '美术', '南特'],
        reply: [
          t('The Beaux-Arts, on rue Bonaparte, ten minutes from here. Fifth year. The building is full of plaster casts of Greek statues with noses missing, and we walk past them carrying video projectors.', '巴黎美院，在波拿巴街，离这儿十分钟。五年级。楼里摆满了缺鼻子的希腊雕像石膏模型，我们就扛着投影仪从它们旁边走过去。'),
          t('I’m from Nantes. My parents have a pharmacy and a very clear idea of who should inherit it. They’ve mostly forgiven me. My mother still sends me job adverts “just in case”.', '我是南特人。我爸妈开药房，对谁该继承它想得一清二楚。他们差不多原谅我了。我妈到现在还给我转招聘广告，说是“以防万一”。'),
        ],
        follow: [
          {
            id: 'room',
            ask: t('What is it like living in Paris as a student?', '在巴黎当学生，日子怎么过？'),
            keywords: ['live', 'living', 'room', 'rent', 'apartment', 'flat', 'expensive', 'student', '住', '房租', '公寓', '房间', '贵'],
            reply: [
              t('I have a chambre de bonne, a maid’s room. Seventh floor, no lift, twelve square metres, right under the zinc. The shower is in the kitchen. The kitchen is in the bedroom.', '我住一间 chambre de bonne，就是从前的佣人房。八楼，没电梯，十二平米，头顶就是锌皮屋顶。淋浴在厨房里，厨房在卧室里。'),
              t('But I open the skylight and I’ve got chimney pots to the horizon. I pay seven hundred euros a month for a view that people in the nice flats downstairs don’t have. I tell myself that every time I climb the stairs.', '可是把天窗一推开，烟囱一直排到天边。我每个月花七百欧，买的是楼下那些好公寓里的人看不到的风景。每次爬楼梯，我都这么跟自己说一遍。'),
            ],
            quote: t('The shower is in the kitchen. The kitchen is in the bedroom.', '淋浴在厨房里，厨房在卧室里。'),
          },
        ],
      },
      {
        id: 'louvre-advice',
        ask: t('How should I visit the Louvre?', '卢浮宫该怎么逛？'),
        keywords: ['louvre', 'museum', 'visit', 'inside', 'painting', 'paintings', 'art', 'advice', 'see', '卢浮宫', '博物馆', '参观', '画', '艺术'],
        reply: [
          t('Don’t “do” it. Nobody can. It’s the size of a small town. Pick one thing, walk straight to it, look at it for twenty minutes, and leave.', '千万别想“逛完”它，谁也逛不完，那地方有一座小镇那么大。挑一样东西，直奔过去，看二十分钟，然后走人。'),
          t('Go on a Friday evening if you can, it stays open late and the school groups have gone home. And it’s closed on Tuesdays. Every Tuesday there are sad people in this courtyard holding guidebooks.', '尽量星期五晚上去，那天开到很晚，学校的参观团也都回家了。还有，星期二闭馆。每个星期二，这个院子里都站着一群捧着旅游指南的伤心人。'),
        ],
        follow: [
          {
            id: 'one-thing',
            ask: t('Which one thing would you pick?', '那你会挑哪一样？'),
            keywords: ['which', 'pick', 'favourite', 'favorite', 'best', 'vermeer', 'room', '哪', '挑', '最喜欢', '最好'],
            reply: [
              t('Vermeer’s Lacemaker. It’s about the size of a paperback. A girl bent over her thread, and the red thread in front is painted completely out of focus, long before there were cameras.', '维米尔的《花边女工》。跟一本口袋书差不多大。一个姑娘低头盯着手里的线，前景那团红线画得完全虚焦，那时候离照相机问世还早得很。'),
              t('Or, if you don’t feel like paintings: the Cour Marly. A courtyard with a glass roof, full of enormous marble horses in daylight. You can sit on the steps and nobody bothers you.', '要是不想看画，就去马利中庭。一个盖着玻璃顶的院子，天光底下全是巨大的大理石马。坐在台阶上，没人管你。'),
            ],
          },
          {
            id: 'mona',
            ask: t('And the Mona Lisa?', '那《蒙娜丽莎》呢？'),
            keywords: ['mona', 'lisa', 'joconde', 'leonardo', 'crowd', '蒙娜丽莎', '达芬奇', '人多'],
            reply: [
              t('You’ll see about three hundred phones, and behind them, quite far off, a small brown painting behind glass. It’s a great painting. It just isn’t possible to see it any more.', '你会看到三百来部手机，手机后面老远的地方，有一幅罩着玻璃的褐色小画。那是幅了不起的画，只是如今已经没法“看”它了。'),
              t('Turn around, though. On the opposite wall there’s a Veronese the size of a squash court, a wedding feast with a hundred and thirty people in it, and everyone has their back to it.', '不过你转个身。对面墙上挂着一幅委罗内塞，有壁球场那么大，画的是一场婚宴，里头一百三十多号人，而所有参观的人都背对着它。'),
            ],
            quote: t('It’s a great painting. It just isn’t possible to see it any more.', '那是幅了不起的画，只是如今已经没法“看”它了。'),
          },
        ],
      },
      {
        id: 'pyramid',
        ask: t('Do you like the pyramid?', '你喜欢这座金字塔吗？'),
        keywords: ['pyramid', 'glass', 'pei', 'modern', 'like', 'architecture', 'opinion', '金字塔', '玻璃', '贝聿铭', '现代', '建筑'],
        effects: [{ t: 'culture', id: 'pyramide' }],
        reply: [
          t('I love it. My grandmother still calls it “that thing”. When it was built in the eighties, people wrote to the papers that it was a scar on the face of France.', '喜欢极了。我奶奶到现在还管它叫“那个东西”。八十年代刚建的时候，有人给报纸写信，说这是法兰西脸上的一道疤。'),
          t('But look what it does. It’s a huge object and it weighs nothing. It just shows you the sky and the palace and gets out of the way. Come when it rains: the whole courtyard turns into a mirror and there are two of them.', '可你看它干的事。那么大一个东西，一点分量都没有。它只把天和宫殿映给你看，自己退到一边。下雨的时候再来一趟：整个院子变成镜子，金字塔就成了两座。'),
        ],
      },
      {
        id: 'greys',
        ask: t('Is the light always this soft here?', '这里的光线一直这么柔和吗？'),
        keywords: ['light', 'grey', 'gray', 'colour', 'color', 'sky', 'weather', 'april', 'cloud', '光', '灰', '颜色', '天空', '天气', '云'],
        reply: [
          t('In April it changes every ten minutes. Sun, cloud, a shower, sun again. It’s exhausting to paint and I wouldn’t swap it.', '四月的光十分钟一变。出太阳，起云，来一阵雨，又出太阳。画起来累死人，可拿什么来我都不换。'),
          t('People say Paris is grey as if that were one colour. I counted once. The zinc is a blue grey, the stone is a yellow grey, the river is a green grey, and the sky does all three before lunch. I’ve got eleven greys in my box and I mixed every one.', '大家都说巴黎是灰的，好像灰是一种颜色似的。我数过。锌皮是蓝灰，石头是黄灰，河水是绿灰，而天空一个上午能把这三种轮一遍。我的颜料盒里有十一种灰，每一种都是自己调的。'),
        ],
        quote: t('People say Paris is grey as if that were one colour.', '大家都说巴黎是灰的，好像灰是一种颜色似的。'),
      },
      {
        id: 'sennelier',
        ask: t('Where do artists buy their materials?', '画家们都去哪儿买画材？'),
        keywords: ['materials', 'supplies', 'shop', 'paint', 'pastel', 'pencil', 'buy', 'sennelier', '画材', '颜料', '买', '铅笔', '粉彩'],
        reply: [
          t('Sennelier, on the quai Voltaire, straight across the river from here. It’s been there since 1887. Wooden drawers up to the ceiling, every one full of colour.', '去 Sennelier，在伏尔泰河岸，就在河正对面。1887 年开的。木头抽屉一直摞到天花板，每一格都装满了颜色。'),
          t('They invented the oil pastel there because Picasso asked for something he could use on any surface. I can afford about one stick a month. I go in anyway, just to open drawers.', '油画棒就是那儿发明的，因为毕加索想要一种在什么材质上都能画的东西。我一个月大概只买得起一支。不过我照样进去，就为了拉拉抽屉。'),
        ],
      },
      {
        id: 'sketch-me',
        ask: t('Would you draw something for me?', '能给我画点什么吗？'),
        keywords: ['draw me', 'portrait', 'sketch me', 'for me', 'picture', 'souvenir', '画我', '肖像', '给我画', '留念'],
        once: true,
        effects: [
          { t: 'time', minutes: 10 },
          { t: 'note', text: t('Léa, an art student, drew my hands on a torn-out sketchbook page in two minutes. “Hands tell you where someone has been,” she said. It is folded inside my passport.', '美院学生莱娅用两分钟在一页撕下来的速写纸上画了我的手。她说：“手会告诉你一个人去过哪儿。”那张纸现在夹在我的护照里。') },
        ],
        reply: [
          t('Not your face. Faces are for Place du Tertre, forty euros. Give me your hands. Hold your map, like that. Don’t pose. You’re posing.', '不画脸。画脸请去小丘广场，四十欧一张。把手给我。拿着你的地图，对，就这样。别摆姿势。你在摆姿势。'),
          t('There. Two minutes. Hands tell you where someone has been. Yours say: a long flight and too much luggage. Keep it, it’s only paper.', '好了，两分钟。手会告诉你一个人去过哪儿。你这双手说的是：飞了很久，行李带多了。拿着吧，一张纸而已。'),
        ],
        quote: t('Hands tell you where someone has been.', '手会告诉你一个人去过哪儿。'),
      },
      {
        id: 'montmartre-tip',
        ask: t('Is Montmartre worth the climb?', '蒙马特值得爬上去吗？'),
        keywords: ['montmartre', 'hill', 'sacre', 'sacré-cœur', 'climb', 'tertre', 'artists', 'worth', '蒙马特', '山', '圣心堂', '画家', '值得'],
        reply: [
          t('Yes, but go early or go late. At noon it’s a queue with a view.', '值得，不过要么赶早，要么赶晚。大中午去，那就是一条带风景的长队。'),
          t('And walk round the back of the hill afterwards. Rue de l’Abreuvoir, the little vineyard on rue des Saules. It’s a village back there, with cats and steep streets and washing. The front of the hill is for postcards; the back is where people live.', '看完记得绕到山背后去。饮马槽街，还有柳树街上那片小葡萄园。山后头是个村子，有猫，有陡街，有晾着的衣服。山的正面是给明信片的，背面才是人住的地方。'),
        ],
      },
      {
        id: 'after',
        ask: t('What happens after your diploma?', '毕业以后有什么打算？'),
        keywords: ['after', 'future', 'diploma', 'graduate', 'plan', 'career', 'job', 'worry', '毕业', '以后', '将来', '打算', '工作'],
        if: { minMet: 1 },
        reply: [
          t('Ah. The question. The show is in June, and after that there’s a sort of cliff.', '啊，这个问题。毕业展在六月，展完之后，前面差不多就是个悬崖。'),
          t('I’ll probably teach children on Wednesdays and work in a framing shop and draw at night, like everybody. But I’ll have three hundred and eighty-one stone faces, and nobody else has that. It’s a strange thing to be rich in.', '多半是星期三教小孩画画，平时在装裱店打工，晚上自己画，跟大家一样。不过我手里会有三百八十一张石头脸，这东西别人没有。拿这个当家底，是有点怪。'),
        ],
      },
    ],
    fallback: [
      t('No idea, sorry. I only know about things that hold still long enough to draw.', '不知道，抱歉。我只了解那些肯老实待着让我画的东西。'),
      t('Hm? Sorry, I was looking at that man’s hat. What was the question?', '嗯？不好意思，我刚才在看那位先生的帽子。你问什么来着？'),
      t('You’d have to ask a real Parisian. I’m from Nantes, I just complain like one.', '这得去问真正的巴黎人。我是南特来的，只是抱怨起来像巴黎人。'),
    ],
    farewell: [
      t('Bye! Look up more. All the good stuff in Paris is above the shop signs.', '拜！多抬头看看。巴黎的好东西全在店招牌以上。'),
      t('Salut. If you see a stone face that looks like you, tell me the number.', 'Salut。要是看见哪张石头脸长得像你，把编号告诉我。'),
      t('See you. Thanks for the windbreak.', '回见。多谢帮我挡风。'),
    ],
  },
  {
    id: 'helene',
    name: t('Madame Hélène Vasseur', '埃莱娜·瓦瑟尔太太'),
    role: t('Retired teacher of Latin and French', '退休的拉丁文和法文教师'),
    bio: t(
      'Taught for thirty-eight years in a lycée in the 13th and has had the same chair by the Medici fountain, weather permitting, since she retired. Does the crossword in ink. In the evenings she keeps score for the pétanque players at the Arènes, where her late husband used to play.',
      '在十三区一所高中教了三十八年书。退休以后，只要天气允许，就坐在美第奇喷泉边的同一把椅子上，用钢笔填字谜。傍晚去吕特斯竞技场给打滚球的人记分，她过世的丈夫从前在那儿打球。',
    ),
    voice: 'Exact, amused, schoolmistressly; complete sentences; asks questions back and waits for the answer; affection disguised as correction.',
    where: [
      { loc: 'luxembourg', slots: ['morning', 'afternoon'], x: 72, y: 50 },
      { loc: 'arenes', slots: ['sunset'], x: 40, y: 52 },
    ],
    greet: {
      first: t(
        'Bonjour. You are hesitating over that chair. Take it, it belongs to nobody; that is the whole genius of this garden. Turn it toward the sun. There.',
        'Bonjour。您对着那把椅子犹豫半天了。坐吧，它不属于任何人，这座公园的妙处全在这儿。把它转过来朝着太阳。好了。',
      ),
      again: [
        t('Ah, my pupil from yesterday. Sit. Have you done your homework? You do not know you had homework. We shall come to that.', '啊，我昨天的学生。坐。作业做了吗？您还不知道自己有作业。这个我们待会儿再说。'),
        t('Bonjour again. I kept the chair beside me free by putting my bag on it, which is against the spirit of the garden, so sit down quickly.', '又见面了，bonjour。我把包放在旁边的椅子上给您占着，这有违公园的精神，所以您快坐下。'),
        t('You have come back. Good. Seven across is defeating me and I need to be seen talking to someone so that I may stop.', '您回来了，很好。横排第七个词把我难住了，我得让人看见我在跟人说话，这样才好停笔。'),
      ],
      bySlot: {
        sunset: t(
          'Bonsoir. You have found the arena, then. Sit on the stone; it has kept the day’s warmth. I am keeping score, so do not distract me at important moments.',
          'Bonsoir。看来您找到竞技场了。坐石阶上吧，石头还留着白天的热气。我在记分，要紧关头别让我分心。',
        ),
      },
    },
    topics: [
      {
        id: 'chairs',
        ask: t('Do you always sit in the same place?', '您总是坐同一个位置吗？'),
        keywords: ['chair', 'chairs', 'sit', 'seat', 'place', 'always', 'green', 'habit', '椅子', '坐', '位置', '习惯'],
        effects: [{ t: 'culture', id: 'chaises' }],
        reply: [
          t('The same place, never the same chair. They move about; one finds them in the morning in the strangest groups, like guests who stayed too late.', '位置是同一个，椅子从来不是同一把。它们会四处走动。早上来看，常常聚成最古怪的小圈子，像一群赖着不走的客人。'),
          t('When I was a student one paid for them. A woman came round with a satchel and a roll of tickets, and one became very good at standing up just before she arrived. They stopped that in 1974. I count it among the real advances of the century.', '我做学生的时候，坐椅子是要钱的。有位女士挎着包、拿着一卷票挨个收费，于是大家都练出了在她走到跟前的前一刻站起身来的本事。这规矩 1974 年废止了。我把它算作上个世纪真正的进步之一。'),
        ],
        quote: t('One finds the chairs in the morning in the strangest groups, like guests who stayed too late.', '早上来看，椅子常常聚成最古怪的小圈子，像一群赖着不走的客人。'),
      },
      {
        id: 'teaching',
        ask: t('What did you teach?', '您以前教什么？'),
        keywords: ['teach', 'teacher', 'school', 'latin', 'french', 'pupils', 'students', 'lycée', 'lycee', '教', '老师', '学校', '拉丁', '学生'],
        reply: [
          t('Latin and French, for thirty-eight years, to adolescents who wished to be elsewhere. I did not hold it against them. At sixteen one should wish to be elsewhere.', '拉丁文和法文，教了三十八年，教的是一群一心想待在别处的少年。我不怪他们。十六岁的人，本来就该想待在别处。'),
          t('You are in the Latin Quarter, you know. It is called that because for centuries the students here spoke Latin in the street, to each other, to the baker. I arrived some time after that had stopped. I did what I could.', '您知道，这里是拉丁区。叫这个名字，是因为几百年间这儿的学生在街上都说拉丁语，彼此说，跟面包师也说。我来的时候这风气已经断了有些年头。我尽了我的力。'),
        ],
        follow: [
          {
            id: 'phrase',
            ask: t('Is there a Latin phrase you would give a traveller?', '有没有一句拉丁文，您愿意送给旅行的人？'),
            keywords: ['phrase', 'latin', 'motto', 'saying', 'words', 'advice', '拉丁', '格言', '一句话', '送'],
            reply: [
              t('“Festina lente.” Make haste slowly. The emperor Augustus was fond of it, and he got a good deal done.', 'Festina lente，慢慢地赶。奥古斯都皇帝很喜欢这句话，而他办成的事可不少。'),
              t('I see visitors run through this garden with a list. They have seen everything by four o’clock and have looked at nothing. Choose less. Sit longer.', '我常看见游客攥着一张清单从公园里跑过去。到下午四点，他们什么都见过了，却什么也没看。少挑几样，多坐一会儿。'),
            ],
            quote: t('Festina lente. Choose less. Sit longer.', 'Festina lente，慢慢地赶。少挑几样，多坐一会儿。'),
          },
          {
            id: 'pupils',
            ask: t('Do you ever meet your old pupils?', '您还会碰到以前的学生吗？'),
            keywords: ['pupils', 'students', 'meet', 'remember', 'former', 'old', '学生', '碰到', '记得', '以前'],
            reply: [
              t('Constantly; it is the hazard of staying in one’s quarter. A dentist, two taxi drivers, a deputy at the Assembly who could never manage the subjunctive and still cannot.', '经常碰到，这是一辈子不挪窝的风险。有一个牙医，两个出租车司机，还有一位国民议会议员，当年虚拟式就学不会，现在照样不会。'),
              t('And the fishmonger on rue Mouffetard. He writes his slates without a single fault of agreement. When I pass he stands a little straighter. That is my pension, the real one.', '还有穆浮塔街上卖鱼的。他写价目板，性数配合一处不错。我一路过，他就站得直一点。这才是我真正的退休金。'),
            ],
          },
        ],
      },
      {
        id: 'garden',
        ask: t('Whose garden was this?', '这座公园原本是谁的？'),
        keywords: ['garden', 'history', 'palace', 'queen', 'medici', 'senate', 'luxembourg', 'who', '公园', '花园', '历史', '宫殿', '王后', '美第奇', '参议院'],
        reply: [
          t('A homesick queen’s. Marie de Médicis, widow of Henri IV, bought the land in 1612 and asked for a palace like the one she grew up in, in Florence. She lived in it a very short time before her own son exiled her.', '一位想家的王后的。玛丽·德·美第奇，亨利四世的遗孀，1612 年买下这块地，要照着她在佛罗伦萨长大的那座宫殿盖一座。她没住多久，就被亲生儿子流放了。'),
          t('Now the Senate sits in the palace and owns the garden, which is why the lawns are perfect and the guards have whistles. Senators and gardeners: the two professions in France that are never hurried.', '如今参议院设在宫里，公园也归它管，所以草坪才那么完美，管理员才配着哨子。参议员和园丁，是法国仅有的两种从来不赶时间的职业。'),
        ],
        follow: [
          {
            id: 'bees',
            ask: t('Someone told me there are beehives here.', '听说这里还有蜂箱。'),
            keywords: ['bees', 'bee', 'hive', 'beehives', 'honey', 'orchard', 'apple', '蜜蜂', '蜂箱', '蜂蜜', '果园'],
            reply: [
              t('In the south-west corner, since 1856. There is a school of beekeeping; one sees very serious people in white veils. Beside it is an orchard with several hundred old varieties of apple and pear, trained flat against wires.', '在西南角，1856 年就有了。那儿有一所养蜂学校，能看到一些神情极其严肃、罩着白面纱的人。旁边是果园，种着几百种老品种的苹果和梨，枝条都贴着铁丝整成扁平的。'),
              t('The honey is sold for one weekend in the autumn and is gone by eleven in the morning. It tastes of chestnut and lime blossom, and a little, I like to think, of the Senate.', '蜂蜜每年秋天只卖一个周末，上午十一点前就卖光。尝得出栗树花和椴花的味道，我总愿意相信，还带一点点参议院的味道。'),
            ],
          },
        ],
      },
      {
        id: 'arena-secret',
        ask: t('Is there somewhere nearby that visitors miss?', '这附近有没有游客常常错过的地方？'),
        keywords: ['secret', 'hidden', 'miss', 'quiet', 'nearby', 'local', 'roman', 'arena', 'unknown', '秘密', '隐藏', '错过', '安静', '罗马', '竞技场'],
        effects: [
          { t: 'reveal', loc: 'arenes' },
          { t: 'note', text: t('Madame Vasseur told me about a Roman arena hidden behind the apartment buildings at 49 rue Monge. “Go at the end of the afternoon,” she said, “and look for the pétanque.”', '瓦瑟尔太太告诉我，蒙日街 49 号的公寓楼后面藏着一座罗马竞技场。她说：“傍晚去，找打滚球的人。”') },
        ],
        reply: [
          t('Do you know that there is a Roman amphitheatre ten minutes from here? No. Nobody does. One walks down rue Monge, and at number 49 there is a passage through an apartment building that looks like the way to the dustbins.', '您知道离这儿十分钟的地方有一座罗马圆形剧场吗？不知道。谁也不知道。沿蒙日街往下走，49 号有一条穿过公寓楼的过道，看着像是通垃圾桶的。'),
          t('Go through. The Arènes de Lutèce, first century. Fifteen thousand people sat there once. Now it is boys with a football and old men with boules, and that seems to me a perfectly good use for it. Go at the end of the afternoon.', '走进去。吕特斯竞技场，公元一世纪的。当年能坐一万五千人。如今是踢球的男孩和打滚球的老头，我看这用法好得很。傍晚去。'),
        ],
        quote: t('At number 49 there is a passage that looks like the way to the dustbins. Go through.', '49 号有一条过道，看着像是通垃圾桶的。走进去。'),
        follow: [
          {
            id: 'hugo',
            ask: t('How does a whole arena get forgotten?', '一整座竞技场，怎么会被人忘掉？'),
            keywords: ['forgotten', 'lost', 'found', 'history', 'hugo', 'discover', 'buried', '忘', '发现', '历史', '雨果', '埋'],
            effects: [{ t: 'culture', id: 'arenes' }],
            reply: [
              t('Very easily. One stops using it, one takes the stone for city walls, the ground rises. For fifteen hundred years it was under gardens and a convent. They found it in 1869, digging to lay out rue Monge.', '容易得很。先是不用了，再把石头拆去砌城墙，地面一年年垫高。一千五百年里，它上头是菜园和一座修道院。1869 年开蒙日街，才给挖了出来。'),
              t('And then they meant to build a tram depot on it. Victor Hugo, who was eighty-one, wrote to the city council that Paris could not be the city of the future if it destroyed the proof that it had been a city of the past. One letter. It was enough. Imagine having that sort of pen.', '然后他们打算在上面盖一座电车车库。八十一岁的维克多·雨果给市议会写了信，说巴黎若把证明自己曾是“过去之城”的证据毁掉，就做不成“未来之城”。就一封信，够了。想想看，有那样一支笔是什么滋味。'),
            ],
          },
        ],
      },
      {
        id: 'marronnier',
        ask: t('The trees are only just coming into leaf.', '树才刚刚长叶子。'),
        keywords: ['tree', 'trees', 'chestnut', 'leaf', 'leaves', 'spring', 'april', 'season', 'weather', '树', '栗', '叶子', '春天', '四月', '季节'],
        reply: [
          t('The horse chestnuts, the marronniers. There is one by the east gate that comes out a week before all the others every year. The gardeners cannot explain it. I have my eye on it from February.', '那是七叶树，法语叫 marronnier。东门边有一棵，年年比别的树早发一个星期的芽，园丁也说不出道理。我从二月起就盯着它了。'),
          t('You will like this. In a newspaper office, a “marronnier” is also the story one prints every year at the same season because nothing else has happened. The first swimmers, the price of school satchels. The chestnut trees are in leaf. It was the original one.', '有件事您准喜欢。在报社里，marronnier 还指那种每年到了同一时节、实在没新闻时就登一遍的稿子：今年头一批下水的泳客啦，书包又涨价啦。“七叶树发芽了”，就是这类稿子的老祖宗。'),
        ],
      },
      {
        id: 'quarter-change',
        ask: t('Has the quarter changed?', '这个街区变了吗？'),
        keywords: ['change', 'changed', 'quarter', 'neighbourhood', 'bookshop', 'bookshops', 'shops', 'opinion', 'tourists', '变化', '街区', '书店', '商店', '看法', '游客'],
        reply: [
          t('The bookshops are going. Where I bought my Virgil there is a shop selling telephone covers, and where I bought my Racine one may now obtain a bowl of raw fish with mango. I have nothing against mango.', '书店一家家没了。我当年买维吉尔的地方，现在卖手机壳；买拉辛的地方，如今供应一碗配芒果的生鱼。我对芒果没有意见。'),
          t('But every October the students arrive again, nineteen years old, with too many books and not enough money, exactly as we did. A quarter is not its shops. It is who is young in it.', '可是每年十月，学生又来了，十九岁，书太多，钱太少，跟我们当年一模一样。一个街区算不得是它的店铺，要看是谁在那儿度过青春。'),
        ],
        quote: t('A quarter is not its shops. It is who is young in it.', '一个街区算不得是它的店铺，要看是谁在那儿度过青春。'),
      },
      {
        id: 'jacques',
        ask: t('Do you play pétanque yourself?', '您自己也打滚球吗？'),
        keywords: ['petanque', 'pétanque', 'boules', 'play', 'score', 'husband', 'game', '滚球', '打球', '记分', '丈夫'],
        if: { slots: ['sunset'] },
        reply: [
          t('Certainly not. I keep the score, which is where the power lies. My husband played here for thirty years. Jacques. That was his team, the three in caps.', '当然不打。我管记分，权力都在这儿呢。我丈夫在这儿打了三十年。他叫雅克。那边戴鸭舌帽的三位，就是他那一队的。'),
          t('He has been gone six years and they have not won a game of consequence since. I come to watch them lose. They know why I come. Nobody says anything, and at seven Marcel buys me a pastis.', '他走了六年了，这六年里他们没赢过一场像样的球。我是来看他们输球的。他们知道我为什么来。谁也不说破，到七点，马塞尔给我买一杯茴香酒。'),
        ],
        quote: t('I come to watch them lose. They know why I come.', '我是来看他们输球的。他们知道我为什么来。'),
      },
      {
        id: 'lunch',
        ask: t('Where do you have lunch?', '您午饭在哪儿吃？'),
        keywords: ['lunch', 'eat', 'food', 'sandwich', 'restaurant', 'noon', 'egg', '午饭', '午餐', '吃', '三明治', '餐馆'],
        reply: [
          t('Here, most days. A jambon-beurre from the bakery on rue Mouffetard: half a baguette, butter, ham, nothing else. Anyone who adds lettuce is not to be trusted.', '多半就在这儿。从穆浮塔街的面包店买一个 jambon-beurre：半根长棍，黄油，火腿，别的一概不要。往里加生菜的人不可信。'),
          t('On Thursdays I allow myself Chez Odile, near the Odéon, for the œufs mayonnaise. Three halves of egg and a spoonful of sauce. It is the simplest dish in France and therefore the one that tells you whether the cook is honest.', '星期四我会放自己去一趟奥德翁附近的奥迪尔小馆，为的是 œufs mayonnaise。三瓣鸡蛋，一勺酱。这是全法国最简单的一道菜，所以也是最看得出厨子老不老实的一道。'),
        ],
      },
      {
        id: 'homework',
        ask: t('You mentioned homework.', '您刚才说到作业。'),
        keywords: ['homework', 'lesson', 'task', 'exercise', 'pupil', '作业', '功课', '练习'],
        if: { minMet: 1 },
        once: true,
        effects: [
          { t: 'time', minutes: 20 },
          { t: 'note', text: t('Homework from Madame Vasseur: twenty minutes in a green chair with the telephone in my pocket. I watched one toy boat cross the whole pond. It took eleven minutes and nearly sank twice.', '瓦瑟尔太太布置的作业：在绿椅子上坐二十分钟，手机不许掏出来。我看着一条玩具帆船横渡了整个水池，用了十一分钟，差点沉了两回。') },
        ],
        reply: [
          t('I did. Here it is. Twenty minutes in that chair. The telephone stays in your pocket. You may look at the pond, the pigeons, or the Senate, in that order of interest.', '是说过。作业是这样的：在那把椅子上坐二十分钟，手机留在口袋里。可以看水池，看鸽子，或者看参议院，有趣程度依次递减。'),
          t('Afterwards you will tell me one thing you saw that you would otherwise have missed. I am timing you. Begin.', '坐完以后，告诉我一样您本来会错过的东西。我给您计时。开始。'),
        ],
      },
    ],
    fallback: [
      t('I do not know, and at my age I have earned the right to say so without embarrassment.', '我不知道。到了我这个年纪，有资格坦然说这句话了。'),
      t('That is not a question for a Latin teacher. Reformulate it, please, with a verb.', '这不是该问拉丁文老师的问题。请重新组织一下，带上动词。'),
      t('Hm. I should have to look it up, and I refuse to look things up in a garden.', '嗯。这得查一查，而我拒绝在公园里查东西。'),
    ],
    farewell: [
      t('Au revoir. Put the chair wherever you like; somebody will be glad of it there.', 'Au revoir。椅子随您放哪儿，总会有人高兴它在那儿。'),
      t('Go on. Festina lente. And do not run for the whistle; they blow it for a quarter of an hour.', '去吧。Festina lente。听见哨子也别跑，他们要吹上一刻钟呢。'),
      t('Good afternoon. Seven across was “zinc”, by the way. I had it all the time.', '下午好。顺便说一句，横排第七个词是 zinc。我其实早就知道。'),
    ],
  },
  {
    id: 'samir',
    name: t('Samir Belkacem', '萨米尔·贝尔卡塞姆'),
    role: t('Accordionist, licensed Métro musician', '手风琴手，持证地铁音乐人'),
    bio: t(
      'From Tulle in the Corrèze, where his father worked at the accordion factory. Plays musette waltzes and Piazzolla in the Métro by day with a badge from the transport authority, and Bach when the corridor is empty.',
      '科雷兹省蒂勒人，父亲在当地的手风琴厂做工。白天挂着交通公司发的牌子在地铁里拉缪塞特圆舞曲和皮亚佐拉，通道里没人的时候拉巴赫。',
    ),
    voice: 'Easy-going, musical, a little rueful; talks in rhythm, counts things in bars and beats; laughs at himself first.',
    where: [
      { loc: 'metro', slots: ['morning', 'afternoon', 'evening'], x: 40, y: 52 },
      { loc: 'montmartre', slots: ['sunset'], x: 34, y: 62 },
    ],
    greet: {
      first: t(
        'Bonjour! Don’t worry, I’m not going to follow you onto the train. I’m one of the legal ones. See the badge? Stay for a waltz, it’s only three minutes, there’s another train in four.',
        'Bonjour！别担心，我不会跟着您上车。我是合法的那种，看见这牌子没？听一支圆舞曲再走吧，才三分钟，下一班车四分钟后到。',
      ),
      again: [
        t('Ah, my audience! Singular. You came back, so now I can say I have a following.', '啊，我的听众！单数的。您回来了，这下我可以说自己有粉丝了。'),
        t('Bonjour again. I’ve been working on something since last time. Sixteen bars. Fifteen of them are good.', '又见面了。上回之后我一直在练一段新的，十六小节，其中十五小节不错。'),
        t('It’s you! Good, I was playing to a poster. It’s a poster for a mattress and it looked unmoved.', '是您！太好了，我刚才在对着一张海报拉琴。那是张床垫广告，看上去无动于衷。'),
      ],
      bySlot: {
        sunset: t(
          'Hey! You caught me above ground. At sunset I come up here: better tips, and the ceiling is higher.',
          '嘿！被您在地面上逮到了。日落的时候我上这儿来：小费多些，天花板也高些。',
        ),
      },
    },
    topics: [
      {
        id: 'badge',
        ask: t('You need a licence to play in the Métro?', '在地铁里演奏还要执照？'),
        keywords: ['licence', 'license', 'badge', 'audition', 'legal', 'permit', 'ratp', 'allowed', '执照', '牌子', '许可', '考试', '合法'],
        reply: [
          t('To play in the corridors, yes. Twice a year there are auditions. A few hundred of us get a badge. You stand in a room in front of a jury of Métro staff and play your best three minutes.', '在通道里演奏是要的。每年有两次选拔，发几百块牌子。您得站在一间屋子里，对着一排地铁员工组成的评委，拉出您最拿手的三分钟。'),
          t('First time I played something clever. They said no. Second time I played a waltz my grandmother liked. A ticket inspector cried. I got the badge.', '头一回我拉了首很炫技的曲子，没过。第二回我拉了一支我奶奶喜欢的圆舞曲，有位查票员听哭了，牌子就到手了。'),
        ],
        quote: t('First time I played something clever. They said no. Second time I played a waltz my grandmother liked.', '头一回我拉了首很炫技的曲子，没过。第二回我拉了一支我奶奶喜欢的圆舞曲。'),
        follow: [
          {
            id: 'acoustics',
            ask: t('Is a Métro corridor a good place to play?', '地铁通道适合演奏吗？'),
            keywords: ['corridor', 'acoustics', 'sound', 'echo', 'tiles', 'place', 'spot', '通道', '音响', '回声', '瓷砖', '位置'],
            reply: [
              t('The best. Tiles on every side and a round ceiling. One accordion sounds like three. You play a chord and the corridor holds it for you while you think what to do next.', '再好不过。四面都是瓷砖，顶是圆的，一架手风琴听着像三架。您按下一个和弦，通道替您托着它，让您有工夫想下一步。'),
              t('The only problem is the trains. Every four minutes, a train in B flat. So I play a lot of things in B flat.', '唯一的麻烦是列车。每四分钟来一趟，声音是降 B 调的。所以我拉的曲子很多都是降 B 调。'),
            ],
            quote: t('Every four minutes, a train in B flat. So I play a lot of things in B flat.', '每四分钟来一趟列车，声音是降 B 调的。所以我拉的曲子很多都是降 B 调。'),
          },
        ],
      },
      {
        id: 'accordion',
        ask: t('Tell me about your accordion.', '跟我讲讲您这架手风琴吧。'),
        keywords: ['accordion', 'instrument', 'buttons', 'tulle', 'father', 'learn', 'heavy', '手风琴', '乐器', '按钮', '父亲', '学'],
        reply: [
          t('Buttons, not piano keys. That’s the French way. Five rows on the right, a hundred and twenty basses on the left, and eleven kilos on the shoulders. I have the back of a much older man.', '是按钮的，不是琴键的，法国人都用这种。右手五排钮，左手一百二十个贝司，十一公斤压在肩上。我的腰背比我本人老得多。'),
          t('It was made in Tulle, where I’m from. Tulle is the accordion town; they have been building them there for a century. My father worked at the factory for thirty years, tuning reeds with a file. He can’t play a note, but he can hear a reed that’s off from the next room.', '这琴是蒂勒造的，我就是蒂勒人。蒂勒是手风琴之城，造琴造了一百年。我父亲在厂里干了三十年，拿锉刀给簧片校音。他一个音也不会拉，可是隔着一间屋子都听得出哪片簧不准。'),
        ],
        follow: [
          {
            id: 'start',
            ask: t('When did you start playing?', '您是什么时候开始学的？'),
            keywords: ['start', 'began', 'child', 'young', 'learn', 'lessons', '开始', '小时候', '学琴'],
            reply: [
              t('Seven. My father brought home a small one with a cracked bellows that the factory couldn’t sell. He patched it with bicycle-tyre glue. It wheezed on every C.', '七岁。父亲从厂里抱回一架小的，风箱裂了，卖不出去。他用补车胎的胶给粘上了。一拉到 do，它就喘。'),
              t('I still breathe in a little before every C. Thirty-four years. You don’t lose your first instrument, you just get a bigger one on top of it.', '到现在我每拉到 do 之前还会稍微吸一口气。三十四年了。人的第一件乐器是丢不掉的，只是后来又在上面摞了一架更大的。'),
            ],
          },
        ],
      },
      {
        id: 'repertoire',
        ask: t('What do you play?', '您都拉些什么曲子？'),
        keywords: ['play', 'music', 'song', 'songs', 'waltz', 'musette', 'piaf', 'repertoire', 'tune', '拉', '音乐', '曲子', '歌', '圆舞曲'],
        reply: [
          t('Musette, first. The old dance-hall waltzes. There’s one called “Indifférence” that I’d play at my own funeral if it were practical. Then Piaf, because people’s faces change when they hear it. Then Piazzolla, for me.', '首先是缪塞特，老舞厅里的那些圆舞曲。有一首叫《Indifférence》（漠然），要是办得到，我愿意在自己的葬礼上拉它。然后是琵雅芙，因为人一听到，脸上的神情就变了。再然后是皮亚佐拉，那是拉给我自己的。'),
          t('And when the corridor is empty, about eleven at night, Bach. Nobody believes Bach on an accordion until they hear it. It’s an organ you can hug.', '等到夜里十一点左右，通道空了，我就拉巴赫。手风琴拉巴赫，没听过的人都不信。它就是一架可以抱在怀里的管风琴。'),
        ],
        quote: t('An accordion is an organ you can hug.', '手风琴就是一架可以抱在怀里的管风琴。'),
        follow: [
          {
            id: 'play-now',
            ask: t('Would you play “Indifférence” for me?', '能给我拉一段《Indifférence》吗？'),
            keywords: ['play', 'listen', 'hear', 'now', 'request', 'indifférence', 'indifference', '拉一段', '听', '点歌'],
            once: true,
            effects: [
              { t: 'time', minutes: 5 },
              { t: 'spend', amount: 2 },
              { t: 'note', text: t('An accordionist played a waltz called “Indifférence” for me in a tiled corridor. Three trains came and went. I missed all of them on purpose.', '一位手风琴手在贴满瓷砖的通道里为我拉了一支叫《Indifférence》的圆舞曲。三班车来了又走，我故意一班都没上。') },
            ],
            reply: [
              t('With pleasure. It’s in three, so you’re allowed to sway. In the Métro nobody will look; nobody looks at anything.', '乐意效劳。这是三拍子的，您可以跟着晃。在地铁里没人会看您，这儿的人什么都不看。'),
              t('…There. You missed three trains. That is the best review I have had all week.', '……好了。您错过了三班车。这是我这个星期得到的最高评价。'),
            ],
          },
          {
            id: 'requests',
            ask: t('What do tourists ask for?', '游客都点什么曲子？'),
            keywords: ['tourists', 'request', 'requests', 'ask', 'amélie', 'amelie', 'vie en rose', 'popular', '游客', '点歌', '最多'],
            reply: [
              t('“La Vie en rose”, twenty times a day. And “the song from Amélie”. That film is from 2001 and I will be playing that waltz until I die.', '《玫瑰人生》，一天二十遍。还有“《天使爱美丽》里的那首”。那是 2001 年的电影，可那支圆舞曲我得拉到死。'),
              t('I don’t mind. It’s a good waltz. And when I play it, for three minutes somebody from very far away is exactly where they dreamed of being. That’s not a small job.', '我倒不介意，那是支好曲子。而且我一拉，有个从很远的地方来的人，就有三分钟待在了自己梦想的那个巴黎里。这活儿可不算小。'),
            ],
          },
        ],
      },
      {
        id: 'abbesses',
        ask: t('How do I get up to Montmartre from here?', '从这儿怎么去蒙马特？'),
        keywords: ['montmartre', 'abbesses', 'line', 'metro', 'métro', 'how', 'get', 'directions', 'station', '蒙马特', '怎么去', '地铁', '线', '站'],
        if: { slots: ['morning', 'afternoon', 'evening'] },
        effects: [{ t: 'culture', id: 'guimard' }],
        reply: [
          t('Line 10 to Sèvres-Babylone, five stops from here. Change to the 12, direction Mairie d’Aubervilliers, and get off at Abbesses.', '坐 10 号线到 Sèvres-Babylone，从这儿数第五站。换 12 号线，往 Mairie d’Aubervilliers 方向，在 Abbesses 下车。'),
          t('Now listen: at Abbesses, take the lift. It is the deepest station in Paris. The spiral stairs are painted all the way up, very pretty, and people who take them arrive at the top a different colour.', '听好了：到了 Abbesses，坐电梯上去。那是全巴黎最深的车站。螺旋楼梯一路画着壁画，挺好看，可是爬楼梯的人到了顶上，脸都换了个颜色。'),
          t('And when you come out, turn round and look at the entrance. Glass roof like a dragonfly’s wing. There are only a couple left like that.', '出站以后回头看一眼入口。玻璃顶棚像蜻蜓的翅膀。这样的入口全城只剩两三个了。'),
        ],
      },
      {
        id: 'etiquette',
        ask: t('Any rules for riding the Métro?', '坐地铁有什么规矩吗？'),
        keywords: ['rules', 'etiquette', 'ride', 'riding', 'seat', 'seats', 'doors', 'tips', 'manners', '规矩', '礼仪', '座位', '车门'],
        reply: [
          t('Three. One: let people off before you get on. Two: on the escalator, stand on the right, or someone will say “pardon” in a voice that means something else.', '三条。第一，先下后上。第二，扶梯靠右站，不然会有人对您说一声 pardon，那语气可不是“劳驾”的意思。'),
          t('Three, and this is the one that marks you as a Parisian: the folding seats by the doors. When the carriage fills up, you stand, and the seat snaps up behind you. Nobody asks. Everyone just rises, like in church.', '第三条，会不会这个，就看得出是不是巴黎人：车门边的折叠座。车厢一挤，您就站起来，座位在身后“啪”地弹上去。没人开口提醒，大家就那么起身，像在教堂里一样。'),
        ],
      },
      {
        id: 'money',
        ask: t('Can you live on this?', '靠这个能过日子吗？'),
        keywords: ['money', 'living', 'earn', 'coins', 'tips', 'pay', 'life', '钱', '收入', '生活', '硬币', '小费'],
        reply: [
          t('With lessons on Wednesdays and weddings in summer, yes, just. The trouble is that nobody carries coins any more. So now I have this: a QR code, sellotaped to an accordion case from 1978. My father finds this very funny.', '加上星期三教课、夏天跑婚礼，能过，刚刚好。麻烦在于现在没人带硬币了。所以我添了这个：一张二维码，用透明胶贴在 1978 年的琴盒上。我父亲觉得这事好笑极了。'),
          t('The best thing I ever got was from a little girl, four or five. She had no money, so she pulled a button off her coat and put it in the case. Very serious. I’ve still got it. It’s in the left pocket, for luck.', '我收到过最好的东西，是一个四五岁的小姑娘给的。她没有钱，就从大衣上揪下一颗纽扣，放进琴盒里，一脸郑重。那颗纽扣我还留着，在左边口袋里，讨个吉利。'),
        ],
        quote: t('She had no money, so she pulled a button off her coat and put it in the case.', '她没有钱，就从大衣上揪下一颗纽扣，放进了琴盒里。'),
      },
      {
        id: 'headphones',
        ask: t('Does anyone actually listen?', '真的有人听吗？'),
        keywords: ['listen', 'headphones', 'ignore', 'people', 'audience', 'attention', 'opinion', '听', '耳机', '没人', '观众'],
        reply: [
          t('Nine out of ten have headphones in. They go past like fish. I don’t take it personally; at eight in the morning I wouldn’t listen to me either.', '十个人里九个塞着耳机，像鱼一样从我面前游过去。我不往心里去。早上八点，换了我，我也不听我自己。'),
          t('But watch the feet. Somebody always changes step. They don’t know they’re doing it, but for six metres they are walking in three-four time. That’s my real salary.', '不过您看脚。总有人的步子会变。他们自己不知道，可是有那么六米，他们是踩着四三拍在走的。这才是我真正的工资。'),
        ],
        quote: t('For six metres they are walking in three-four time. That’s my real salary.', '有那么六米，他们是踩着四三拍在走的。这才是我真正的工资。'),
      },
      {
        id: 'guinguette',
        ask: t('Do you ever play for dancers?', '您给跳舞的人伴奏过吗？'),
        keywords: ['dance', 'dancers', 'dancing', 'ball', 'guinguette', 'summer', 'band', 'marne', '跳舞', '舞会', '夏天', '乐队'],
        if: { minMet: 1 },
        reply: [
          t('That’s the real thing, and I only tell it to people who come back. From May, on Sundays, I play at a guinguette on the Marne, out past the end of the city. A wooden dance floor by the river, paper lanterns, fried whitebait, a band of four.', '那才是正经活儿，只有回头客我才讲。从五月起，每个星期天，我在马恩河边的一家 guinguette 拉琴，在城外头。河边一块木头舞池，纸灯笼，炸小鱼，四个人的乐队。'),
          t('Couples of eighty who have danced together for sixty years. They don’t even look at each other, they just go. Down here I play for people in a hurry. Out there I play for people who have finally stopped being in one.', '八十岁的老两口，一起跳了六十年。他们连对视都不用，抬脚就走。在地底下，我拉给赶路的人听；在那儿，我拉给总算不用再赶路的人听。'),
        ],
      },
    ],
    fallback: [
      t('That’s not in my repertoire, sorry. Hum a few bars and I’ll try to follow.', '抱歉，这个不在我的曲目里。您哼几小节，我试着跟一跟。'),
      t('No idea. I spend my days underground. Ask me which corridor at Châtelet has the best echo.', '不知道。我成天待在地底下。您倒可以问我夏特莱站哪条通道回声最好。'),
      t('Hm. Let me think about it for the length of a waltz.', '嗯。让我想一支圆舞曲的工夫。'),
    ],
    farewell: [
      t('Go on, that’s your train. I’ll play you out.', '去吧，您的车来了。我拉一段送您。'),
      t('Bonne route! Walk in three, it’s better for the knees.', '一路顺风！踩着三拍子走，对膝盖好。'),
      t('See you. Mind the gap. Mind the accordionist.', '回见。小心站台间隙，也小心拉手风琴的。'),
    ],
  },
  {
    id: 'tomas',
    name: t('Tomás Ferreira', '托马斯·费雷拉'),
    role: t('Retired Lisbon tram driver, travelling by rail', '里斯本退休电车司机，正坐火车旅行'),
    bio: t(
      'Drove the number 28 tram through Lisbon for thirty-one years and retired in the autumn. Now two months into a rail pass around Europe, comparing every hill to his own and sending his wife Graça one postcard a day.',
      '在里斯本开了三十一年 28 路电车，去年秋天退休。眼下拿着一张欧洲铁路通票，已经走了两个月。每到一处都要拿人家的坡跟自家的比一比，每天给妻子格拉萨寄一张明信片。',
    ),
    voice: 'Gentle, wry, professional about anything on rails; careful second-language phrasing; says “pois” when agreeing and judges hills like a connoisseur.',
    where: [
      { loc: 'cafe', slots: ['morning'], x: 74, y: 50 },
      { loc: 'montmartre', slots: ['afternoon'], x: 64, y: 62 },
      { loc: 'pontneuf', slots: ['sunset'], x: 62, y: 48 },
    ],
    greet: {
      first: t(
        'Good day. You also have the face of someone reading a map upside down. Sit, please; two lost people at one table are almost one person who knows the way. Tomás. From Lisbon.',
        '你好。您脸上也是一副把地图拿倒了的表情。请坐吧，两个迷路的人凑一桌，差不多就顶一个认路的。我叫托马斯，里斯本来的。',
      ),
      again: [
        t('Ah! My colleague in being lost. Paris is a small village, I see: only two million people and I meet you twice.', '啊！我的迷路同行。看来巴黎是个小村子，才两百万人，我就遇见了您两回。'),
        t('Bom dia, my friend. I told Graça about you on yesterday’s postcard. You are now known in Lisbon.', 'Bom dia，朋友。昨天的明信片上，我跟格拉萨提到您了。您如今在里斯本也是有名有姓的人了。'),
        t('You again, pois! Good. I have been saving a complaint about the coffee and I have nobody to give it to.', '又是您，pois！太好了。关于这儿的咖啡，我攒了一句牢骚，正愁没人可说。'),
      ],
      bySlot: {
        sunset: t(
          'Come, sit in the stone half-circle with me. I have inspected all the bays on this bridge. This one has the least wind and the best river.',
          '来，到这个半圆的石座里坐。这座桥上的凹座我挨个考察过了，这一个风最小，河景最好。',
        ),
      },
    },
    topics: [
      {
        id: 'journey',
        ask: t('What brings you to Paris?', '您怎么会来巴黎？'),
        keywords: ['journey', 'trip', 'travel', 'why', 'lisbon', 'retire', 'retired', 'rail', 'pass', '旅行', '为什么', '里斯本', '退休', '火车'],
        reply: [
          t('Retirement. Thirty-one years I drove a tram in Lisbon, the 28, always the same seven kilometres. In October they gave me a watch and a cake. I went home and I sat in the kitchen.', '退休了。我在里斯本开了三十一年电车，28 路，永远是那七公里。去年十月，他们发了我一块表、一个蛋糕。我回到家，就在厨房里坐着。'),
          t('After two weeks my wife said: “Tomás, you are looking at the wall as if it is a timetable. Go and see where the other rails go.” So I bought a pass. Two months, eleven countries. She was right; she is usually right.', '坐了两个星期，我太太说：“托马斯，你盯着墙的样子像在看时刻表。去看看别的铁轨都通到哪儿吧。”于是我买了张通票。两个月，十一个国家。她说得对，她一般都对。'),
        ],
        quote: t('“Tomás, you are looking at the wall as if it is a timetable. Go and see where the other rails go.”', '“托马斯，你盯着墙的样子像在看时刻表。去看看别的铁轨都通到哪儿吧。”'),
        follow: [
          {
            id: 'tram28',
            ask: t('What was it like, driving the 28?', '开 28 路是什么感觉？'),
            keywords: ['tram', '28', 'drive', 'driving', 'driver', 'alfama', 'streets', '电车', '开车', '司机', '街'],
            reply: [
              t('The trams are from the nineteen-thirties. Wood inside, a brass handle, a bell you ring with your foot. The streets in Alfama are so narrow that people on the pavement press against the wall when you pass, and you say good morning through the window.', '那些车是 1930 年代的。车厢里是木头的，一个黄铜手柄，铃是用脚踩的。阿尔法玛的街窄得很，车一过，人行道上的人得贴着墙站，您就隔着车窗跟他们道早安。'),
              t('Once a lady handed me a bag of sardines through the window to give to her sister, four stops up. I did it. It is not in the regulations. It is also not forbidden.', '有一回，一位太太从窗口递给我一袋沙丁鱼，让我捎给四站以外她的妹妹。我捎了。规章里没写这一条，但也没写不许。'),
            ],
            quote: t('It is not in the regulations. It is also not forbidden.', '规章里没写这一条，但也没写不许。'),
          },
        ],
      },
      {
        id: 'hills',
        ask: t('What do you make of Montmartre?', '您觉得蒙马特怎么样？'),
        keywords: ['montmartre', 'hill', 'hills', 'steep', 'climb', 'funicular', 'steps', 'opinion', '蒙马特', '山', '坡', '陡', '缆车', '台阶'],
        reply: [
          t('They call it a hill. Pois. It is a nice slope. In Lisbon we would put a café on it and call it the flat part.', '他们管这叫山。Pois。这是个挺不错的坡。在里斯本，我们会在上面开一家咖啡馆，管它叫“平的那一段”。'),
          t('The funicular I respect. I timed it: one minute and a half, very smooth, no smell of brakes. But it is all glass and it makes no noise. A funicular should complain a little. It shows it is trying.', '那条缆车我是服气的。我掐过表：一分半钟，很稳，没有刹车片的焦味。可它通体玻璃，一声不吭。缆车嘛，总该抱怨两声，那才显得它在使劲。'),
        ],
        quote: t('A funicular should complain a little. It shows it is trying.', '缆车嘛，总该抱怨两声，那才显得它在使劲。'),
      },
      {
        id: 'alps',
        ask: t('Where were you before Paris?', '来巴黎之前，您在哪儿？'),
        keywords: ['before', 'where', 'switzerland', 'alps', 'mountains', 'lauterbrunnen', 'next', 'recommend', 'train', '之前', '瑞士', '阿尔卑斯', '山', '推荐', '下一站'],
        effects: [{ t: 'suggest', city: 'lauterbrunnen' }],
        reply: [
          t('Switzerland. A village called Lauterbrunnen. I had seen it on a calendar in the tram depot for many years and I thought it was a painting. It is not a painting.', '在瑞士，一个叫劳特布龙嫩的村子。电车车库里挂的月历上有它，我看了好多年，一直以为是幅画。结果不是画。'),
          t('A valley with walls of rock, straight up, and the waterfalls come off the top and turn to smoke before they reach the ground. There is one behind the church. You hear cowbells and water, nothing else. I stayed four nights instead of one.', '一条山谷，两边的岩壁直上直下，瀑布从崖顶落下来，还没着地就散成了烟。教堂后面就有一条。耳朵里只有牛铃和水声，别的什么都没有。我本来打算住一晚，结果住了四晚。'),
          t('You can go by train from here in a day, through Basel and Interlaken. But I warn you, as a man of trams: Swiss trains are frightening. The timetable said 14:02. It left at 14:02. I was not ready.', '从这儿坐火车一天能到，经巴塞尔和因特拉肯。不过作为一个开电车的，我得提醒您：瑞士的火车很吓人。时刻表上写 14:02，它就 14:02 开。我完全没有准备。'),
        ],
        quote: t('The timetable said 14:02. It left at 14:02. I was not ready.', '时刻表上写 14:02，它就 14:02 开。我完全没有准备。'),
      },
      {
        id: 'postcards',
        ask: t('Is it lonely, travelling by yourself?', '一个人旅行，孤单吗？'),
        keywords: ['alone', 'lonely', 'solo', 'wife', 'postcard', 'postcards', 'graça', 'graca', 'write', '一个人', '孤单', '妻子', '明信片', '写'],
        reply: [
          t('At seven in the evening, a little. Restaurants are built for two. So I eat early, at the bar, and I talk to whoever is next to me. Today it is you; you see, the method works.', '到晚上七点，会有一点。餐馆都是给两个人设计的。所以我早早地吃，坐吧台，跟旁边的人搭话。今天轮到您了。您看，这办法管用。'),
          t('And every day I send Graça one postcard. Not a message on the telephone, a postcard, with a stamp. She has fifty-three. She says the postman now asks her where I am.', '还有，我每天给格拉萨寄一张明信片。不是发手机消息，是明信片，贴邮票的那种。她已经收到五十三张了。她说现在邮递员都会问她，我走到哪儿了。'),
        ],
        follow: [
          {
            id: 'write-what',
            ask: t('What do you write on them?', '您都在上面写些什么？'),
            keywords: ['write', 'message', 'say', 'words', 'what', '写', '内容', '说什么'],
            reply: [
              t('Small things. Not “I saw the Eiffel Tower”; she knows there is an Eiffel Tower. I write: “Here the pigeons are fatter than ours and walk like bank managers.” Or: “A woman on the Métro was knitting something very long and yellow.”', '写小事。不写“我看见埃菲尔铁塔了”，她知道那儿有座埃菲尔铁塔。我写：“这儿的鸽子比咱们的肥，走起路来像银行经理。”或者：“地铁上有位太太在织一条很长很长的黄色东西。”'),
              t('After thirty-eight years of marriage you do not send news. You send what you would have said at the kitchen table.', '结婚三十八年了，寄的就不是新闻了，是本来会在厨房桌边说的那些话。'),
            ],
            quote: t('After thirty-eight years of marriage you do not send news. You send what you would have said at the kitchen table.', '结婚三十八年了，寄的就不是新闻了，是本来会在厨房桌边说的那些话。'),
          },
        ],
      },
      {
        id: 'coffee',
        ask: t('How is the coffee, compared with Lisbon?', '这儿的咖啡跟里斯本比怎么样？'),
        keywords: ['coffee', 'bica', 'compare', 'lisbon', 'pastel', 'nata', 'breakfast', 'taste', '咖啡', '比', '里斯本', '蛋挞', '味道'],
        reply: [
          t('I will be diplomatic. In Lisbon a coffee is called a bica, it costs less than one euro, and it wakes up the dead. The coffee in Paris is an honest attempt.', '我说得外交一点。在里斯本，咖啡叫 bica，不到一欧元一杯，死人都能叫醒。巴黎的咖啡呢，是一次诚恳的尝试。'),
          t('But the croissant! With the croissant I have no argument. I told the lady here that we should make a treaty: Portugal sends coffee, France sends butter. She said she would consider it and charged me the terrace price.', '可是可颂！对可颂我无话可说。我跟这儿的老板娘提议签个条约：葡萄牙出咖啡，法国出黄油。她说会考虑的，然后按露台价收了我的钱。'),
        ],
      },
      {
        id: 'metro-opinion',
        ask: t('As a professional, what do you think of the Métro?', '以内行的眼光，您觉得巴黎地铁怎么样？'),
        keywords: ['metro', 'métro', 'professional', 'line', 'rails', 'tyres', 'tires', 'viaduct', 'subway', '地铁', '内行', '轨道', '轮胎', '线路'],
        reply: [
          t('Very interesting. Some lines run on rubber tyres, like a bus that has swallowed a train. It is quiet and it climbs well. A driver from Lisbon notices climbing.', '很有意思。有几条线是橡胶轮胎的，像一辆吞了火车的公共汽车。安静，爬坡也好。里斯本来的司机，对爬坡总是格外留意。'),
          t('My advice: take line 6, west from Montparnasse. It comes out of the ground and runs on an iron viaduct above the street, at the level of people’s kitchens. Then it crosses the river, and on the right, suddenly, there is the whole Eiffel Tower. Everyone in the carriage looks up from the telephone. Even the Parisians. I saw them.', '我的建议是：从蒙帕纳斯坐 6 号线往西。车会钻出地面，开上街道上方的铁高架，跟人家厨房的窗户一般高。然后过河，右手边猛地冒出一整座埃菲尔铁塔。全车厢的人都从手机上抬起头来，连巴黎人也抬。我亲眼看见的。'),
        ],
      },
      {
        id: 'bridge-evening',
        ask: t('Why this bridge?', '为什么挑这座桥？'),
        keywords: ['bridge', 'pont', 'neuf', 'sunset', 'evening', 'why', 'here', 'river', '桥', '新桥', '日落', '为什么', '河'],
        if: { slots: ['sunset'] },
        reply: [
          t('Because it has seats. Some king built a bridge and thought: people will want to sit down and look at the river. Four hundred years ago! I have driven past bus stops designed last year with less kindness.', '因为它有座位。有位国王修桥的时候想到了：人们会想坐下来看看河。那可是四百年前！我开车路过的那些去年才设计的公交站，都没这么体贴。'),
          t('In Lisbon the river is so wide that you cannot see who is on the other side. Here you can wave. A river you can wave across makes a different kind of city.', '里斯本的河太宽，对岸有谁根本看不见。这儿的河，隔岸可以挥手。一条能隔岸挥手的河，养出来的是另一种城市。'),
        ],
        quote: t('A river you can wave across makes a different kind of city.', '一条能隔岸挥手的河，养出来的是另一种城市。'),
      },
      {
        id: 'home',
        ask: t('What will you do when you get home?', '回家以后，您打算做什么？'),
        keywords: ['home', 'after', 'return', 'back', 'future', 'plans', 'grandson', '回家', '以后', '打算', '孙子'],
        if: { minMet: 1 },
        reply: [
          t('I have thought about it on many trains. First I will sit in the kitchen and Graça will read me all the postcards back, to check that I was telling the truth.', '这事我在好多趟火车上都想过。首先，我会在厨房坐下，格拉萨会把那些明信片一张张念给我听，核对我有没有说实话。'),
          t('Then, I think, I will take the 28 as a passenger. All the way, both directions. Thirty-one years and I have never once looked out of the side window. I do not know what my own city looks like from the seats.', '然后嘛，我想以乘客的身份坐一回 28 路。从头坐到尾，来回都坐。三十一年了，我一次也没往侧窗外看过。从乘客的座位上看，我自己的城是什么样子，我不知道。'),
        ],
        quote: t('Thirty-one years and I have never once looked out of the side window.', '三十一年了，我一次也没往侧窗外看过。'),
      },
    ],
    fallback: [
      t('This I do not know. If it has no rails, I am only an amateur.', '这我就不知道了。没有铁轨的事，我只是个外行。'),
      t('Pois… my English ends just before that question. Ask me slower, or ask me about trams.', 'Pois……我的英语正好在这个问题前面用完了。您问慢一点，或者问我电车的事。'),
      t('I will ask Graça on tomorrow’s postcard. The answer will arrive in about a week.', '我在明天的明信片上问问格拉萨。答案大概一个星期后到。'),
    ],
    farewell: [
      t('Boa viagem, my friend. If you see a tram anywhere, say hello from me.', 'Boa viagem，朋友，一路平安。不管在哪儿看见电车，替我问声好。'),
      t('Go well. And look out of the side window. I am told it is worth it.', '走好。记得往侧窗外看看，听说值得一看。'),
      t('Until the next time. Paris is a village; we will meet at the well.', '下回见。巴黎是个村子，咱们井边再会。'),
    ],
  },
  {
    id: 'odile',
    name: t('Odile Garnier', '奥迪尔·加尼耶'),
    role: t('Chef and owner, Chez Odile', '奥迪尔小馆的主厨兼老板'),
    bio: t(
      'Grew up on her grandmother’s farm near Bourg-en-Bresse and came to Paris at nineteen, the only woman in a brasserie kitchen of twelve. Opened her own fourteen tables in 2003 with her husband Gilles, who runs the room. Still sore about finishing fourth in an egg-mayonnaise competition.',
      '在布雷斯地区布尔格附近祖母的农场上长大，十九岁来巴黎，在一间十二个人的啤酒馆后厨里是唯一的女人。2003 年和丈夫吉勒开了自己这家十四张桌的小馆，吉勒管前厅。至今对那次蛋黄酱鸡蛋比赛只拿到第四名耿耿于怀。',
    ),
    voice: 'Direct, generous, quick-tempered about food and nothing else; wipes her hands while talking; says “voilà” to end an argument.',
    where: [{ loc: 'bistro', slots: ['afternoon', 'evening', 'night'], x: 68, y: 56 }],
    greet: {
      first: t(
        'Bonsoir! Gilles will find you a table; if he says there is none, look sad, it works on him. I’m Odile. I cook, he talks. Are you hungry? Good. That is the only qualification.',
        'Bonsoir！吉勒会给您找张桌子。他要是说没位子，您就摆出一副难过的样子，这招对他管用。我是奥迪尔，我管做菜，他管说话。饿了吗？很好，在这儿吃饭只要这一项资格。',
      ),
      again: [
        t('Ah, you came back! Then it was not too bad. Sit, sit. I know what you had last time, and tonight you are having something else.', '啊，您又来了！看来上回还不算太糟。坐，坐。上回您吃的什么我记着呢，今晚得换一样。'),
        t('Bonsoir, bonsoir. Gilles! The traveller is here. Give them the table by the hatch, so I can see if they finish.', 'Bonsoir，bonsoir。吉勒！那位旅行的客人来了。给安排出菜口旁边那桌，我好盯着盘子吃没吃干净。'),
        t('You again. Good. I like a customer who knows the way. Bread is coming.', '又是您，很好。我就喜欢认得路的客人。面包马上来。'),
      ],
      bySlot: {
        afternoon: t(
          'Bonjour. You have caught the end of lunch, which is the best time: the kitchen is calm and the cook can come out and be nosy.',
          'Bonjour。您赶上了午餐的尾巴，这是最好的时候：厨房消停了，厨子可以出来管管闲事。',
        ),
        night: t(
          'Bonsoir. The kitchen closes in a moment, but I always have an egg. Nobody leaves here hungry; it is bad for my sleep.',
          'Bonsoir。厨房马上收了，不过鸡蛋我总是有的。谁也别想饿着肚子从这儿出去，那样我睡不着。',
        ),
      },
    },
    topics: [
      {
        id: 'tonight',
        ask: t('What is good today?', '今天什么好吃？'),
        keywords: ['good', 'today', 'tonight', 'recommend', 'menu', 'dish', 'special', 'eat', 'blanquette', '今天', '推荐', '菜单', '招牌', '吃什么'],
        reply: [
          t('The blanquette. Veal, simmered very gently with carrots and little onions and mushrooms, in a white sauce with cream and egg yolk. It is the last week I make it; when the terrace chairs come out, blanquette goes away.', '白汁炖小牛肉，blanquette。小牛肉跟胡萝卜、小洋葱、蘑菇一起用极小的火慢炖，酱汁是白的，加了奶油和蛋黄。这是我做它的最后一个星期。露台的椅子一摆出来，这道菜就下去了。'),
          t('After that it is navarin: spring lamb with the first small turnips and peas. The slate follows the market, not the other way round. Voilà.', '接下来换 navarin：春天的小羊肉，配头一茬小芜菁和豌豆。石板上写什么，得听菜市场的，不能倒过来。Voilà。'),
        ],
        follow: [
          {
            id: 'blanquette-how',
            ask: t('What makes a good blanquette?', '好的白汁炖小牛肉，讲究在哪儿？'),
            keywords: ['how', 'recipe', 'cook', 'secret', 'blanquette', 'veal', 'sauce', 'white', '怎么做', '秘诀', '做法', '小牛肉', '酱'],
            reply: [
              t('The name tells you: blanc, white. You never brown anything. Not the meat, not the onions, not the butter. The moment something takes colour, it is another dish.', '名字就告诉您了：blanc，白。什么都不能上色。肉不能，洋葱不能，黄油也不能。但凡有一样变了颜色，那就是另一道菜了。'),
              t('And you do not let it boil. It trembles. Two hours of trembling. Young cooks hate it because there is nothing to do. That is the skill. Doing nothing, correctly.', '还有，不能让它滚，只能让它微微地抖。抖上两个钟头。年轻厨子最恨这道菜，因为没事可干。功夫就在这儿：什么也不干，而且干得对。'),
            ],
            quote: t('That is the skill. Doing nothing, correctly.', '功夫就在这儿：什么也不干，而且干得对。'),
          },
        ],
      },
      {
        id: 'egg-mayo',
        ask: t('I was told to try the œufs mayonnaise.', '有人让我一定要尝尝蛋黄酱鸡蛋。'),
        keywords: ['egg', 'eggs', 'mayo', 'mayonnaise', 'œuf', 'oeuf', 'starter', 'competition', '鸡蛋', '蛋黄酱', '前菜', '比赛'],
        reply: [
          t('By Madame Vasseur? She comes on Thursdays and inspects them like an examiner. Yes. Hard-boiled eggs, mayonnaise, a leaf of lettuce. That’s all, and it’s where you see everything.', '是瓦瑟尔太太说的吧？她每个星期四来，像考官一样检查那盘蛋。对，白煮蛋，蛋黄酱，一片生菜。就这些，可厨子的底细全在里头。'),
          t('There is a society for it, you know. The Association for the Protection of the Egg Mayonnaise. I am not joking. They hold a championship every year. I entered. I came fourth.', '您知道吗，这道菜有个专门的协会，叫“蛋黄酱鸡蛋保护协会”。我没开玩笑。他们每年办一届锦标赛。我参加过，第四名。'),
        ],
        follow: [
          {
            id: 'fourth',
            ask: t('Fourth is very good, surely?', '第四名已经很不错了吧？'),
            keywords: ['fourth', 'place', 'prize', 'win', 'lost', 'judge', 'result', '第四', '名次', '赢', '评委'],
            reply: [
              t('Fourth is nothing. Fourth is the first person nobody remembers. The winner that year put the mayonnaise on with a piping bag. A piping bag! It is an egg, not a wedding.', '第四名什么都不是。第四名就是头一个没人记得的人。那年的冠军是用裱花袋挤的蛋黄酱。裱花袋！这是一颗鸡蛋，又不是办婚礼。'),
              t('Mine, the yolk is just set, still a little soft in the middle. The mayonnaise is made by hand every morning with a strong mustard, and there is a lot of it, it covers the egg like a duvet. Voilà. I am not bitter.', '我做的，蛋黄刚刚凝住，芯里还带一点软。蛋黄酱每天早上手打，用的是够冲的芥末，量给得足，像被子一样把蛋盖住。Voilà。我一点也不记恨。'),
            ],
            quote: t('It is an egg, not a wedding.', '这是一颗鸡蛋，又不是办婚礼。'),
          },
        ],
      },
      {
        id: 'bresse',
        ask: t('Where did you learn to cook?', '您是在哪儿学的做菜？'),
        keywords: ['learn', 'cook', 'grandmother', 'origin', 'from', 'bresse', 'farm', 'childhood', 'career', '学', '做菜', '祖母', '老家', '农场', '小时候'],
        reply: [
          t('On a farm near Bourg-en-Bresse. My grandmother kept the white chickens with the blue feet, the famous ones. On Sundays she cooked one in cream for twelve people and did not sit down once.', '在布雷斯地区布尔格附近的农场上。我祖母养那种白毛蓝脚的鸡，很有名的那种。每到星期天，她用奶油炖一只鸡，喂饱十二个人，自己一次也不坐下。'),
          t('I learned by standing next to her and being in the way. She never measured. She said: “You put cream until it is enough.” It took me ten years in professional kitchens to understand that this is a precise instruction.', '我就是站在她旁边碍手碍脚学会的。她从来不量。她说：“奶油嘛，加到够为止。”我在专业厨房里干了十年才明白，这是一句精确的指令。'),
        ],
        quote: t('“You put cream until it is enough.” It took me ten years to understand that this is a precise instruction.', '“奶油嘛，加到够为止。”我干了十年才明白，这是一句精确的指令。'),
        follow: [
          {
            id: 'brasserie',
            ask: t('And how did you come to Paris?', '后来怎么来的巴黎？'),
            keywords: ['paris', 'came', 'arrive', 'young', 'kitchen', 'woman', 'brasserie', 'start', '巴黎', '来', '年轻', '厨房', '女人'],
            reply: [
              t('At nineteen, with one suitcase. I got a place in a big brasserie near the Gare de l’Est. Twelve cooks, eleven men, and me on the cold starters because, they said, a girl has cool hands.', '十九岁，拎着一只箱子。我在巴黎东站附近一家大啤酒馆找到个位置。十二个厨子，十一个男的，我被分去做冷前菜，他们说，姑娘家手凉。'),
              t('I did cold starters for three years and I made them better than anyone had ever made them, out of spite. Then the saucier broke his wrist. I did not break it, I want that noted. And I moved to the stove.', '我做了三年冷前菜，憋着一口气，把它们做得比以前任何人都好。后来做酱汁的师傅手腕骨折了。先声明，不是我弄断的。然后我就上了灶。'),
            ],
          },
        ],
      },
      {
        id: 'maison',
        ask: t('How do I tell a real bistro from a fake one?', '怎么分辨真正的小馆和冒牌的？'),
        keywords: ['real', 'fake', 'bistro', 'tell', 'tourist', 'trap', 'homemade', 'fait maison', 'choose', '真', '假', '小馆', '分辨', '陷阱', '自制'],
        reply: [
          t('Count the dishes. If the menu has forty things and photographs, nobody is cooking; somebody is opening bags. One cook can make ten or twelve things properly. Look at my slate: eleven.', '数菜单上有多少道菜。要是菜单上列着四十样还配照片，那后厨没人做菜，只有人在拆袋子。一个厨子能认真做好的也就十来样。看我的石板：十一样。'),
          t('And look for the little logo, a saucepan with a roof on it. “Fait maison”, made in the house. It is the law since 2014: you may only use it if the dish is cooked here from raw ingredients. It is sad that we needed a law. But voilà.', '再找一个小标志：一口锅，上面扣着个屋顶。那是 fait maison，本店自制。2014 年起有法律规定，只有用生鲜原料在店里现做的菜才能标它。居然得靠立法来管这个，想想挺可悲的。可是 voilà。'),
        ],
      },
      {
        id: 'bill',
        ask: t('Do I tip? And how do I get the bill?', '要给小费吗？怎么结账？'),
        keywords: ['tip', 'tipping', 'bill', 'check', 'pay', 'service', 'addition', 'water', '小费', '结账', '账单', '服务费', '买单'],
        effects: [{ t: 'culture', id: 'service' }],
        reply: [
          t('The service is in the price. Fifteen per cent, already there. If you were happy, you leave a euro or two on the table, and Gilles will be pleased out of all proportion.', '服务费已经算在价钱里了，百分之十五，本来就含着。吃得高兴，就在桌上留一两欧，吉勒会高兴得不成比例。'),
          t('And the bill, you ask for it. “L’addition, s’il vous plaît.” We will never bring it by ourselves. Putting a bill on the table of someone who did not ask is telling them to leave. You can sit there until I turn off the lights, and some do.', '至于账单，得您开口要：L’addition, s’il vous plaît。我们绝不会主动拿来。客人没要账单就往桌上放，那等于下逐客令。您可以一直坐到我关灯，还真有人这么干。'),
        ],
      },
      {
        id: 'bien-cuit',
        ask: t('What do visitors get wrong?', '外国客人最常在哪儿闹笑话？'),
        keywords: ['wrong', 'mistake', 'visitors', 'tourists', 'steak', 'well done', 'ketchup', 'early', 'opinion', '闹笑话', '游客', '牛排', '全熟', '番茄酱'],
        reply: [
          t('Nothing, really. They are hungry and they say thank you, I like them. Two small things. One: they come for dinner at half past six. At half past six I am eating my own dinner, standing up, with the dishwasher.', '其实没什么。他们饿着来，走的时候说谢谢，我挺喜欢他们的。只有两件小事。第一，他们六点半来吃晚饭。六点半我自己正站着吃晚饭呢，跟洗碗工一起。'),
          t('Two: the steak “well done”. I will do it. The customer is at home here. But I want you to know that in the kitchen there is a moment of silence, like for a death in the family.', '第二，牛排要“全熟”。我照做，客人到了这儿就是到了家。不过我得让您知道，那一刻厨房里会默哀片刻，就像家里走了人。'),
        ],
        quote: t('In the kitchen there is a moment of silence, like for a death in the family.', '那一刻厨房里会默哀片刻，就像家里走了人。'),
      },
      {
        id: 'cheese-order',
        ask: t('Cheese or dessert?', '吃奶酪还是吃甜点？'),
        keywords: ['cheese', 'dessert', 'order', 'course', 'tarte', 'tatin', 'sweet', 'after', '奶酪', '甜点', '顺序', '苹果挞'],
        reply: [
          t('Cheese, then dessert. In that order, always; cheese finishes the wine, dessert finishes the meal. Whoever does it the other way has a troubled soul.', '先奶酪，后甜点，顺序永远如此。奶酪用来收尾那瓶酒，甜点用来收尾这顿饭。反着来的人，灵魂多少有点不安宁。'),
          t('But if you have room for only one, take the tarte Tatin. I turn it out of the pan when you order it, so it arrives warm, and the cream beside it is thick and a little sour, from a farm, not from a spray can.', '不过要是只装得下一样，就要反烤苹果挞。您点了我才把它从锅里倒扣出来，所以上桌是热的。旁边那勺奶油又稠又带点酸，是农场来的，不是罐子里喷出来的。'),
        ],
      },
      {
        id: 'after-service',
        ask: t('What happens when the last table leaves?', '最后一桌客人走了以后呢？'),
        keywords: ['after', 'close', 'closing', 'late', 'night', 'staff', 'service', 'tired', '收工', '打烊', '深夜', '员工', '累'],
        if: { slots: ['night'] },
        reply: [
          t('We eat. Gilles, the dishwasher, the girl who does the room, and me, at table six. Whatever is left. Tonight it will be the end of the blanquette and a salad, and one glass of the Brouilly each.', '我们吃饭。吉勒，洗碗工，跑堂的姑娘，还有我，坐六号桌。剩什么吃什么。今晚是锅底的白汁小牛肉配一份沙拉，每人一杯布鲁伊。'),
          t('It is my favourite table of the day. Nobody says “delicious”. Nobody says anything. They just eat it, with bread, down to the white of the plate. For a cook there is no better conversation.', '这是我一天里最喜欢的一桌。没人说“好吃”，谁也不说话，就着面包闷头吃，吃到盘底露白。对厨子来说，没有比这更好的交谈了。'),
        ],
        quote: t('Nobody says “delicious”. They just eat it, with bread, down to the white of the plate.', '没人说“好吃”，就着面包闷头吃，吃到盘底露白。'),
      },
      {
        id: 'day-off',
        ask: t('What do you eat on your day off?', '您休息那天自己吃什么？'),
        keywords: ['day off', 'monday', 'rest', 'eat', 'yourself', 'favourite', 'favorite', 'pho', 'home', '休息', '星期一', '自己', '喜欢吃', '河粉'],
        if: { minMet: 1 },
        reply: [
          t('Ah, a real question. Mondays we are closed and I do not touch a pan. We take the Métro to the 13th, to a Vietnamese place on the avenue de Choisy, and I have a phở with everything.', '啊，这才是个正经问题。星期一店休，我连锅都不碰。我们坐地铁去十三区，舒瓦西大道上一家越南馆子，我要一碗什么都加的河粉。'),
          t('Six hours that broth cooks. I can taste it. I sit there and I am so happy that somebody else has been patient on my behalf. Gilles says it is the only time all week that I am quiet.', '那锅汤熬了六个钟头，我尝得出来。我坐在那儿，高兴得很：总算有别人替我耐着性子了。吉勒说，这是我一个星期里唯一安静的时候。'),
        ],
      },
    ],
    fallback: [
      t('That, I don’t know. Ask Gilles, he reads the newspaper. I read invoices.', '这个我不知道。问吉勒吧，他看报纸。我只看发票。'),
      t('If it is not something you can put in a pan, I have no opinion. Well. I have one, but it is not worth much.', '不是能下锅的东西，我就没有意见。好吧，意见是有的，只是不值几个钱。'),
      t('Wait. Something is burning. No. All right. What were you saying?', '等等，什么东西糊了。没有。好了。您刚才说什么？'),
    ],
    farewell: [
      t('Bonne soirée! Walk home slowly, it helps the blanquette.', 'Bonne soirée！回去的路上慢慢走，有助于消化那份小牛肉。'),
      t('Au revoir. Come back Thursday, there will be navarin.', 'Au revoir。星期四再来，那天有 navarin。'),
      t('Go, go. And tell Idir his night-owl guests eat well.', '去吧去吧。跟伊迪尔说一声，他那些夜猫子客人吃得不错。'),
    ],
  },
];

/* ───────────────────────── food ───────────────────────── */

const venues: VenueDef[] = [
  {
    id: 'fournil',
    name: t('Le Fournil de la Mouffe', '穆浮塔街的面包房'),
    loc: 'boulangerie',
    intro: t(
      'You say bonjour to the whole shop as you step in, and the whole shop says it back. There is nowhere to sit; you buy, you carry it out in a paper bag that turns transparent with butter, and you eat walking, or on the rim of the fountain.',
      '进门先对整间店说一声 bonjour，整间店也回您一声。店里没有座位。买好了，拎着一只被黄油洇得透明的纸袋出门，边走边吃，或者坐到喷泉的池沿上吃。',
    ),
    minutes: 12,
    menu: [
      {
        id: 'croissant', native: 'Croissant au beurre', price: 1.4, photo: 'croissant',
        name: t('Butter croissant', '黄油可颂'),
        desc: t(
          'Still warm, and so flaky that the first bite sends a small shower of crust down your coat. Inside it pulls apart in soft, damp, buttery layers.',
          '还是温的，酥得第一口咬下去，碎屑就撒了一大衣。里面一层层撕开，又软又润，全是黄油。',
        ),
        note: t(
          'Ask for “au beurre”. A straight croissant is made with pure butter; a curved one may, by old trade custom, be made with margarine. It is a morning thing, eaten plain or dipped in coffee, and rarely seen after noon.',
          '点的时候说 au beurre。按行里的老规矩，直的可颂是纯黄油做的，弯的那种可能用了人造黄油。这是早上的东西，空口吃，或者蘸着咖啡吃，过了中午就很少有人碰了。',
        ),
        slots: ['dawn', 'morning'],
      },
      {
        id: 'pain-chocolat', native: 'Pain au chocolat', price: 1.6, photo: 'pain-au-chocolat',
        name: t('Pain au chocolat', '巧克力面包'),
        desc: t(
          'A square pillow of the same laminated dough with two bars of dark chocolate through the middle, just soft enough to bend.',
          '同样的千层酥皮，做成一只方枕头，中间夹着两条黑巧克力，刚好软到能弯。',
        ),
        note: t(
          'In Paris it is a pain au chocolat. In Toulouse and Bordeaux it is a chocolatine, and people there will tell you so with feeling. The argument has reached the National Assembly and remains unsettled.',
          '在巴黎，它叫 pain au chocolat。到了图卢兹和波尔多，它叫 chocolatine，当地人会满怀感情地纠正您。这场争论一度闹到了国民议会，至今没有定论。',
        ),
        slots: ['dawn', 'morning', 'afternoon'],
      },
      {
        id: 'tradition', native: 'Baguette de tradition', price: 1.4, photo: 'baguette',
        name: t('Baguette “tradition”', '传统长棍'),
        desc: t(
          'Handed over in a twist of paper that covers only the middle. The crust crackles when you squeeze it, and the crumb inside is cream-coloured, full of uneven holes, and smells faintly of hazelnut.',
          '递过来时只在中段裹了一圈纸。一捏，外皮噼啪作响；里面的瓤是奶油色的，气孔大大小小，闻着有一点榛子香。',
        ),
        note: t(
          'Tearing off the end, the “quignon”, on the way home is an accepted tax. A baguette is bought fresh once or even twice a day, since by the next morning it is only good for dipping in coffee.',
          '回家路上掰掉面包头（叫 quignon）吃掉，是公认的“过路税”。长棍一天买一次，甚至两次，因为放到第二天早上，就只能拿来蘸咖啡了。',
        ),
      },
      {
        id: 'jambon-beurre', native: 'Jambon-beurre', price: 5.5, photo: 'jambon-beurre',
        name: t('Ham and butter baguette', '火腿黄油三明治'),
        desc: t(
          'Half a baguette split lengthwise, spread thickly with cold butter and folded round two slices of pale cooked ham. Nothing else, and it needs nothing else.',
          '半根长棍横着剖开，厚厚抹上冷黄油，夹两片浅色的熟火腿。别的什么都没有，也什么都不缺。',
        ),
        note: t(
          'Also called a “parisien”, it is still the country’s standard lunch on the move, eaten on benches, on quays and at desks. The French get through well over a billion of them a year.',
          '也叫 parisien（“巴黎人”），至今仍是法国人外带午餐的标准答案，坐在长椅上吃，坐在河堤上吃，趴在办公桌前也吃。法国人一年要吃掉十亿多个。',
        ),
        slots: ['morning', 'afternoon', 'sunset'],
      },
      {
        id: 'flan', native: 'Flan pâtissier', price: 3.4, photo: 'flan',
        name: t('Custard flan', '法式布丁挞'),
        desc: t(
          'A tall, cool wedge of vanilla custard in a thin pastry shell, the top baked to a dark, leathery brown. It wobbles slightly on the paper.',
          '厚厚一角冰凉的香草蛋奶冻，底下一层薄薄的酥皮，表面烤成深褐色，像一层软皮。搁在纸上，还微微地颤。',
        ),
        note: t(
          'The schoolchild’s four o’clock snack and the least glamorous thing in the window, which is why bakers are judged by it. Look for black specks of real vanilla.',
          '这是小学生下午四点的点心，也是橱窗里最不起眼的一样，面包师的功夫偏偏就看它。认准里面那些黑色的小点，那是真香草籽。',
        ),
      },
    ],
  },
  {
    id: 'fontaine',
    name: t('Café de la Fontaine', '喷泉咖啡馆'),
    loc: 'cafe',
    host: 'sylvie',
    intro: t(
      'Nobody shows you to a table. You choose your own, catch Sylvie’s eye, and she arrives with a round tray, a cloth over her shoulder and the question already answered.',
      '没人领位。自己挑张桌子，跟西尔维对上眼神，她就托着圆托盘过来了，肩上搭一块抹布，您还没开口，她已经知道答案。',
    ),
    seats: [
      {
        id: 'counter', label: t('At the zinc bar', '站在锌皮吧台边'),
        line: t(
          'You stand with one foot on the brass rail between a postman and a man reading the racing pages. The coffee costs half as much here, and you can watch it being made.',
          '一只脚踩着黄铜栏杆，左边是邮递员，右边的男人在研究赛马版。在这儿喝，咖啡只要一半的钱，还能看着它做出来。',
        ),
      },
      {
        id: 'terrace', label: t('On the terrace', '露台'), photo: 'cafe-terrace',
        line: t(
          'A wicker chair, a round table the size of a dinner plate, and the whole square in front of you. Both chairs at every table face outward, because the point is to watch.',
          '一把藤椅，一张餐盘大小的圆桌，整个广场摆在眼前。每张桌子的两把椅子都朝外，因为坐在这儿，图的就是看。',
        ),
      },
      {
        id: 'window', label: t('By the window', '靠窗'),
        line: t(
          'The banquette is cracked red leatherette and the table has a wedge of folded cardboard under one leg. From here you can see the door, the bar and the fountain, which is all of the action there is.',
          '长条软座是开了裂的红色人造革，一条桌腿下垫着折起来的硬纸片。从这儿看得见店门、吧台和喷泉，这里的全部动静也就这些。',
        ),
      },
    ],
    minutes: 30,
    menu: [
      {
        id: 'cafe', native: 'Un café', price: 2.6, photo: 'cafe-espresso',
        name: t('Coffee (an espresso)', '咖啡（一小杯浓缩）'),
        desc: t(
          'A small thick cup on a saucer, with a wrapped sugar lump, a tiny spoon and, on the side, a glass of tap water you did not ask for.',
          '厚壁的小杯搁在碟子上，配一块包着纸的方糖、一把小勺，旁边还有一杯您没要的自来水。',
        ),
        note: t(
          '“Un café” means this and only this. It is drunk in three sips, at any hour, standing or sitting, and it buys you the table for as long as you care to keep it.',
          'un café 指的就是它，没有别的意思。三口喝完，什么钟点都行，站着坐着都行。点了它，这张桌子您想占多久就占多久。',
        ),
      },
      {
        id: 'creme', native: 'Café crème', price: 4.8, photo: 'cafe-creme',
        name: t('Café crème', '奶油咖啡'),
        desc: t(
          'A wide cup of coffee and hot frothed milk, pale brown, with a skin of foam that keeps the heat in.',
          '宽口大杯，咖啡兑上打出泡的热牛奶，浅棕色，面上一层奶沫把热气捂在里面。',
        ),
        note: t(
          'A morning drink, often the whole of breakfast together with a tartine. Ordering one after a meal is legal but will be noticed.',
          '这是早上喝的，配一份黄油面包片，常常就是一顿早饭。饭后点它不犯法，但会被人看在眼里。',
        ),
        slots: ['dawn', 'morning', 'afternoon'],
      },
      {
        id: 'tartine', native: 'Tartine beurrée', price: 4.5, photo: 'tartine',
        name: t('Buttered tartine', '黄油面包片'),
        desc: t(
          'A length of this morning’s baguette, split and spread with butter from edge to edge, with a little pot of apricot jam.',
          '一截今早的长棍，对半剖开，黄油抹得满满当当，配一小罐杏子酱。',
        ),
        note: t(
          'The everyday French breakfast is bread, not pastry; croissants are more of a Sunday matter. Dipping the tartine in your coffee is entirely correct, crumbs and all.',
          '法国人平日的早餐是面包，不是酥皮点心，可颂更像是星期天的事。把面包片蘸进咖啡里吃完全合乎规矩，掉渣也没关系。',
        ),
        slots: ['dawn', 'morning'],
      },
      {
        id: 'croque', native: 'Croque-monsieur', price: 11, photo: 'croque-monsieur',
        name: t('Croque-monsieur', '法式火腿奶酪吐司'),
        desc: t(
          'Two slices of bread, ham and Gruyère under a blistered, bubbling crust of béchamel and more cheese, too hot to eat for the first two minutes. A few dressed lettuce leaves sit beside it.',
          '两片面包夹着火腿和格吕耶尔奶酪，顶上浇了白酱又盖一层奶酪，烤得起泡冒油。头两分钟烫得下不了口。旁边配几片拌过的生菜。',
        ),
        note: t(
          'It has been on Paris café menus since about 1910 and is eaten with a knife and fork. With a fried egg on top it becomes a croque-madame.',
          '1910 年前后它就上了巴黎咖啡馆的菜单。吃的时候要用刀叉。顶上再加一只煎蛋，就改叫 croque-madame（“夫人”）。',
        ),
        slots: ['morning', 'afternoon', 'sunset', 'evening', 'night'],
      },
      {
        id: 'kir', native: 'Kir', price: 5.5, photo: 'kir',
        name: t('Kir', '基尔酒'),
        desc: t(
          'A small stemmed glass of cold white wine turned pink-red by a spoonful of blackcurrant liqueur. A saucer of peanuts arrives with it, unasked.',
          '一小只高脚杯，冰过的白葡萄酒里兑了一勺黑加仑甜酒，成了粉红色。一小碟花生不请自来。',
        ),
        note: t(
          'Named after Félix Kir, a priest, Resistance hero and mayor of Dijon who served it to every official visitor. It is the classic apéritif: one glass, before dinner, to open the appetite and the conversation.',
          '名字来自费利克斯·基尔，他是神父、抵抗运动英雄，后来当了第戎市长，凡有官方客人来访都用它招待。这是最经典的开胃酒：饭前一杯，打开胃口，也打开话匣子。',
        ),
        slots: ['afternoon', 'sunset', 'evening', 'night'],
      },
    ],
  },
  {
    id: 'odile',
    name: t('Chez Odile', '奥迪尔小馆'),
    loc: 'bistro',
    host: 'odile',
    intro: t(
      'Gilles pulls the table out so that you can slide onto the banquette, then pushes it back in, which settles the question of leaving early. Bread and a carafe of water land before the slate does.',
      '吉勒把桌子拉出来，好让您侧身坐进长条软座，再把桌子推回去，这下您想早走也走不了了。石板菜单还没搬来，面包和一瓶水已经先到了。',
    ),
    seats: [
      {
        id: 'banquette', label: t('On the banquette', '长条软座'),
        line: t(
          'You sit shoulder to shoulder with strangers, facing the room. By the main course you know that the couple on your left are celebrating something and the man on your right thinks the wine is too warm.',
          '您和陌生人肩并肩坐着，面朝整间屋子。到主菜上来的时候，您已经知道左边那对在庆祝什么事，右边那位先生嫌酒不够凉。',
        ),
      },
      {
        id: 'hatch', label: t('By the kitchen hatch', '出菜口旁边'),
        line: t(
          'The warmest table in the room. Every plate for every other table passes your shoulder first, which makes choosing dessert much easier.',
          '全店最暖和的一桌。别桌的每一盘菜都先从您肩头经过，挑甜点的时候省事多了。',
        ),
      },
    ],
    minutes: 80,
    menu: [
      {
        id: 'oeuf-mayo', native: 'Œufs mayonnaise', price: 7.5, photo: 'oeuf-mayo',
        name: t('Eggs mayonnaise', '蛋黄酱鸡蛋'),
        desc: t(
          'Three halves of egg, face down on a lettuce leaf, under a thick yellow blanket of mayonnaise sharp with mustard. The yolks are only just set.',
          '三瓣鸡蛋扣在一片生菜上，盖着一层厚厚的黄色蛋黄酱，带着芥末的冲劲。蛋黄刚刚凝住。',
        ),
        note: t(
          'The humblest bistro starter, and the one cooks are proudest of. A society exists to defend it and holds a yearly championship; Odile will tell you about the year she came fourth.',
          '小馆里最朴素的一道前菜，偏偏是厨子们最引以为傲的。有个专门的协会在捍卫它，每年还办锦标赛。奥迪尔会跟您讲她拿第四名的那一年。',
        ),
      },
      {
        id: 'blanquette', native: 'Blanquette de veau', price: 24, photo: 'blanquette',
        name: t('Veal blanquette', '白汁炖小牛肉'),
        desc: t(
          'Pieces of veal you could cut with the spoon, button mushrooms, carrots and pearl onions in an ivory sauce of stock, cream and egg yolk, with a mound of plain rice to soak it up.',
          '小牛肉炖得用勺子就能切开，配口蘑、胡萝卜和珍珠洋葱，酱汁是象牙色的，用高汤、奶油和蛋黄调成。旁边一小堆白米饭，正好拿来吸汁。',
        ),
        note: t(
          'Regularly voted one of France’s favourite dishes, and above all a home dish: the one people’s grandmothers made on Sundays. Nothing in it is allowed to brown, hence the name.',
          '在“法国人最爱的菜”这类评选里年年上榜。它首先是一道家常菜，是许多人的奶奶星期天做的那一道。里面的东西一样都不许煎上色，菜名里的“白”就是这么来的。',
        ),
      },
      {
        id: 'bavette', native: 'Bavette à l’échalote, frites', price: 23, photo: 'steak-frites',
        name: t('Flank steak with shallots and frites', '红葱头牛腹排配薯条'),
        desc: t(
          'A long-grained steak, seared dark outside and red within, under a spoonful of shallots cooked down in red wine vinegar. The frites are hand-cut, uneven and salted while hot.',
          '纤维粗长的一块牛排，外面煎得焦黑，里面还是红的，浇一勺用红酒醋熬软的红葱头。薯条是手切的，粗细不一，趁热撒的盐。',
        ),
        note: t(
          'You will be asked “quelle cuisson?”: bleu, saignant (rare), à point (medium rare, whatever the dictionary says) or bien cuit. Bavette is a chewy, flavourful cut and is best saignant.',
          '服务生会问一句 quelle cuisson?（要几分熟）：bleu（近生），saignant（三分），à point（字典怎么说不管，实际约四五分），bien cuit（全熟）。牛腹排有嚼劲、肉味足，点 saignant 最好。',
        ),
      },
      {
        id: 'tatin', native: 'Tarte Tatin', price: 10, photo: 'tarte-tatin',
        name: t('Tarte Tatin', '反烤苹果挞'),
        desc: t(
          'A warm slice of apples cooked in butter and sugar to a deep amber, soft right through, on a base of pastry that was the lid until a minute ago. A spoonful of thick crème fraîche melts down one side.',
          '一角温热的苹果挞：苹果用黄油和糖熬成深琥珀色，软透了，底下那层酥皮一分钟前还是盖子。一勺浓稠的酸奶油顺着边慢慢化开。',
        ),
        note: t(
          'Baked upside down and turned out. The story is that the Tatin sisters, innkeepers in the Sologne in the 1880s, made it by accident; nobody can prove it, and nobody wishes to.',
          '倒着烤，出炉再翻过来。相传是 1880 年代索洛涅地区开旅店的塔坦姐妹无意间做出来的。没人能证实，也没人想去证伪。',
        ),
      },
      {
        id: 'ile-flottante', native: 'Île flottante', price: 9, photo: 'ile-flottante',
        name: t('Floating island', '漂浮之岛'),
        desc: t(
          'A cloud of poached egg white, as big as a fist, afloat in a bowl of cold vanilla custard, with threads of caramel and a few toasted almonds on top.',
          '拳头大的一团水煮蛋白，像一朵云，漂在一碗冰凉的香草蛋奶酱上，面上拉着几道焦糖丝，撒了些烤杏仁片。',
        ),
        note: t(
          'A thrifty kitchen’s dessert: the whites float, the yolks go into the custard, and nothing is wasted. It weighs almost nothing, which is the argument for ordering it after a blanquette.',
          '一道精打细算的甜点：蛋白漂在上面，蛋黄进了蛋奶酱，一点不浪费。它几乎没有分量，所以吃完白汁小牛肉还敢点它。',
        ),
      },
    ],
  },
];

/* ───────────────────────── rides ───────────────────────── */

const rides: RideDef[] = [
  {
    id: 'arrive-rer',
    name: t('RER B from Charles de Gaulle', '从戴高乐机场乘 RER B 线进城'),
    frames: [
      {
        photo: 'cdg', ambience: 'airport',
        caption: t(
          'You follow the signs marked “Paris par train” down long glass tubes of moving walkways to the station under Terminal 2, and buy a ticket from a machine that asks you three questions in French before it relents.',
          '跟着 Paris par train 的指示牌，踩着自动步道穿过一条条长长的玻璃管，来到 2 号航站楼地下的车站。售票机先用法语问了您三个问题，才肯松口卖票。',
        ),
      },
      {
        photo: 'rer-b', ambience: 'train',
        caption: t(
          'The RER B runs in past fields of rapeseed, then warehouses, then walls of graffiti and the white bowl of the Stade de France. Nobody else in the carriage looks out of the window.',
          'RER B 线一路往城里开，窗外先是油菜花田，然后是仓库，然后是成片的涂鸦墙，还有法兰西体育场那只白色的大碗。车厢里除了您，没人往窗外看。',
        ),
      },
      {
        photo: 'gare-du-nord-facade', ambience: 'station',
        caption: t(
          'At Gare du Nord you ride three escalators up out of the ground and step into grey daylight, a smell of coffee and wet pavement, and the sound of a city getting on with things. You are in Paris.',
          '在巴黎北站，您连坐三段扶梯钻出地面，迎面是灰白的天光、咖啡和湿路面的气味，还有一座城市忙着过日子的声响。巴黎到了。',
        ),
      },
    ],
  },
  {
    id: 'metro-montmartre',
    name: t('Métro between the Latin Quarter and Montmartre', '拉丁区与蒙马特之间的地铁'),
    frames: [
      {
        photo: 'metro-train', ambience: 'metro',
        caption: t(
          'The train comes out of the tunnel pushing a warm wind in front of it; a buzzer sounds, the doors bang shut, and the platform slides away.',
          '列车从隧道里出来，身前推着一股暖风。蜂鸣器一响，车门“哐”地合上，站台向后滑去。',
        ),
      },
      {
        photo: 'metro-interior', ambience: 'metro',
        caption: t(
          'One change at Sèvres-Babylone, down a tiled corridor that smells of warm dust, then line 12 north under the river while the station names flick past in white on blue.',
          '在 Sèvres-Babylone 换一次车，穿过一条贴着瓷砖、带着暖烘烘灰尘味的通道，再坐 12 号线从河底下往北。蓝底白字的站名一个个闪过。',
        ),
      },
      {
        photo: 'abbesses', ambience: 'street-quiet',
        caption: t(
          'At Abbesses, the deepest station in the city, the lift opens onto a village square: plane trees, a carousel, and a Métro entrance with a glass roof like an insect’s wing.',
          'Abbesses 是全城最深的车站。电梯门一开，外面是个村子似的小广场：梧桐树，旋转木马，还有一个玻璃顶棚像昆虫翅膀的地铁口。',
        ),
      },
      {
        photo: 'montmartre-steps', ambience: 'street-quiet',
        caption: t(
          'Between the square and the hilltop lie a few steep streets and a long flight of steps with iron lamp posts down the middle.',
          '小广场和山顶之间，隔着几条陡街和一道长长的台阶，台阶正中立着一溜铁灯柱。',
        ),
      },
    ],
  },
  {
    id: 'batobus',
    name: t('River boat on the Seine', '塞纳河上的水上巴士'),
    frames: [
      {
        photo: 'batobus', ambience: 'ferry',
        caption: t(
          'The glass-roofed river bus noses away from the pontoon and the quay walls rise on both sides, green with weed at the waterline.',
          '玻璃顶的水上巴士缓缓离开浮码头，两岸的石堤升了起来，贴着水面的那一截长着青苔。',
        ),
      },
      {
        photo: 'seine-bridges', ambience: 'river',
        caption: t(
          'You pass under one bridge after another, each arch going dark and loud for a second, and from below the stone faces of the Pont Neuf look down at you over the cornice.',
          '船从一座又一座桥下穿过，每过一个桥拱，就暗一下、响一下。从水面往上看，新桥檐口上的石头脸正低头打量着您。',
        ),
      },
      {
        photo: 'louvre-seine', ambience: 'river',
        caption: t(
          'The long river front of the Louvre slides by, window after window after window, with the plane trees on the quay just coming into leaf in front of it.',
          '卢浮宫临河的那一面长长地从船边滑过，一扇窗接一扇窗，没完没了。河岸上的梧桐刚冒新叶，站在它前面。',
        ),
      },
    ],
  },
  {
    id: 'evening-walk',
    name: t('Evening walk through the Latin Quarter', '夜色中穿过拉丁区'),
    frames: [
      {
        photo: 'odeon-night', ambience: 'night-city',
        caption: t(
          'The columns of the Odéon theatre are lit from below, and the cafés around its square have turned their terraces into small bright rooms open on one side.',
          '奥德翁剧院的廊柱被灯从下往上打亮。广场四周的咖啡馆把露台变成了一间间敞着一面的明亮小屋。',
        ),
      },
      {
        photo: 'pantheon-night', ambience: 'night-quiet',
        caption: t(
          'The Panthéon stands at the top of its street, floodlit, enormous and completely silent, with a few students sitting on the steps of the law school opposite.',
          '先贤祠立在街的尽头，被泛光灯照着，庞大，而且一点声音也没有。对面法学院的台阶上坐着几个学生。',
        ),
      },
      {
        photo: 'latin-quarter-night', ambience: 'night-quiet',
        caption: t(
          'Behind it the streets narrow and tilt, and the cobbles shine under the lamps. A window is open somewhere above you, and someone is practising the piano.',
          '绕到它背后，街变窄了，也斜了，石子路在路灯下发亮。头顶不知哪扇窗开着，有人在练钢琴。',
        ),
      },
    ],
  },
];

/* ───────────────────────── events ───────────────────────── */

const events: EventDef[] = [
  {
    id: 'giboulee',
    if: { weather: ['cloudy'], kinds: ['street', 'view', 'landmark', 'market'], slots: ['morning', 'afternoon', 'sunset'] },
    chance: 0.3,
    once: true,
    text: t(
      'The sky goes from pearl to slate in about two minutes, a cold gust turns every leaf on the street inside out, and then it comes down all at once: rain with small hard grains of hail in it, bouncing off the car roofs.',
      '两分钟之内，天色从珍珠白变成了石板灰。一阵冷风把街上的树叶全掀了个底朝天，接着雨就一股脑儿倒了下来，里头还夹着小而硬的冰粒，在车顶上乱蹦。',
    ),
    choices: [
      {
        label: t('Squeeze under the nearest awning', '挤到最近的遮阳棚下'),
        result: t(
          'Nine strangers stand shoulder to shoulder under the awning and watch the street disappear. A woman offers round a paper bag of chouquettes. Ten minutes later the sun is out, the pavement is steaming, and everyone leaves without a word, slightly better friends.',
          '九个陌生人肩挨着肩站在遮阳棚下，看着整条街消失在雨里。一位女士把一纸袋珍珠糖小泡芙递了一圈。十分钟后太阳出来了，路面冒着热气，大家一句话没说，各走各的，彼此却熟了那么一点。',
        ),
        effects: [
          { t: 'time', minutes: 12 },
          { t: 'note', text: t('Sheltered from an April hailstorm under an awning with nine Parisians. One shared her chouquettes. Nobody spoke; it felt like being let into something.', '四月的一场冰雹雨里，和九个巴黎人在遮阳棚下躲了一阵。有人把她的珍珠糖小泡芙分给大家。没人说话，可我觉得自己被接纳了。') },
        ],
      },
      {
        label: t('Keep walking', '接着走'),
        result: t(
          'You are soaked to the knees inside a minute. A man in a doorway watches you go by and says, quite kindly, “Courage.”',
          '不出一分钟，您膝盖以下全湿了。门洞里躲雨的一个男人看着您走过去，相当和气地说了句：Courage，挺住。',
        ),
      },
    ],
  },
  {
    id: 'eclaircie',
    if: { weather: ['rain'], slots: ['sunset'], kinds: ['view', 'landmark', 'street'] },
    chance: 0.45,
    once: true,
    text: t(
      'The rain stops as if someone had turned off a tap. Away to the west the cloud lifts like a lid, and the sun comes in underneath it, low and level: every wet roof, every puddle and every window in the city turns gold at the same moment. People come out of doorways and simply stand there.',
      '雨说停就停，像有人关了水龙头。西边的云像锅盖一样掀起一道缝，太阳从缝底下平平地照进来。全城每一片湿屋顶、每一个水洼、每一扇窗，在同一刻变成了金色。人们从门洞里走出来，就那么站着。',
    ),
    effects: [
      { t: 'weather', w: 'clear' },
      { t: 'note', text: t('After a day of rain the sun came in under the clouds at the last minute and all of Paris went gold and wet. It lasted perhaps a quarter of an hour.', '下了一整天雨，最后一刻太阳从云层底下钻了出来，整个巴黎湿漉漉地镀了一层金。前后大概只有一刻钟。') },
    ],
  },
  {
    id: 'sparkle',
    if: { locs: ['pontneuf', 'louvre'], slots: ['evening', 'night'], weather: ['clear', 'cloudy'] },
    chance: 0.45,
    once: true,
    text: t(
      'A clock somewhere strikes the hour, and above the roofs to the west the Eiffel Tower, which has been glowing steadily amber, breaks out in thousands of white flashes, like a struck sparkler. It does this for five minutes at the start of every hour after dark. A man beside you, clearly a local, stops walking to watch it anyway.',
      '不知哪里的钟敲了整点。西边的屋顶上方，一直稳稳亮着琥珀色的埃菲尔铁塔，忽然迸出千万点白光，像一根点着的烟花棒。天黑以后，每到整点它都这样闪五分钟。您旁边有个男人，一看就是本地人，可他还是停下脚步看了起来。',
    ),
    effects: [
      { t: 'note', text: t('Saw the Eiffel Tower sparkle on the hour from across the city. A Parisian next to me stopped to watch it too, and looked faintly annoyed with himself.', '隔着半座城，看到埃菲尔铁塔在整点闪烁。旁边一个巴黎人也停下来看，神情里带着一点对自己的不满。') },
    ],
  },
  {
    id: 'comte',
    if: { locs: ['mouffetard'], slots: ['morning'] },
    chance: 0.5,
    once: true,
    text: t(
      'The cheesemonger sees you hesitating and, without a word, pares a sliver from a great wheel of Comté and holds it out on the flat of his knife. “Twenty-four months,” he says. It is sweet, then nutty, and there are tiny crystals in it that crunch.',
      '奶酪铺老板看出您在犹豫，一句话没说，从一大轮孔泰奶酪上削下薄薄一片，平托在刀面上递过来。“二十四个月的。”先是甜，然后是坚果香，里头还有细小的结晶，咬着咯吱响。',
    ),
    choices: [
      {
        label: t('Buy a piece', '买一块'),
        result: t(
          'He cuts a wedge by eye, weighs it, is off by four grams, and wraps it in waxed paper printed with a cow. “Not in the fridge,” he says. “On the windowsill. It is a living thing.”',
          '他凭眼力切下一角，上秤，只差了四克，拿印着奶牛的蜡纸包好。“别放冰箱，”他说，“放窗台上。这东西是活的。”',
        ),
        effects: [
          { t: 'spend', amount: 7.5 },
          { t: 'note', text: t('Bought a wedge of 24-month Comté on rue Mouffetard. Under orders to keep it on the hotel windowsill, not in a fridge: “It is a living thing.”', '在穆浮塔街买了一角二十四个月的孔泰奶酪。老板嘱咐要放在旅馆窗台上，不许进冰箱：“这东西是活的。”') },
        ],
      },
      {
        label: t('Thank him and move on', '道谢，继续逛'),
        result: t('“Bonne journée,” he says, entirely unoffended, and is already slicing for the next person.', '“Bonne journée。”他一点也不介意，已经在给下一位削了。'),
      },
    ],
  },
  {
    id: 'petanque',
    if: { locs: ['arenes'], slots: ['afternoon', 'sunset'], weather: ['clear', 'cloudy'] },
    chance: 0.45,
    once: true,
    text: t(
      'One of the pétanque players is called away to his telephone, and the others look round the arena for a sixth. A man in a flat cap holds out a steel ball to you, heavy and scratched and still warm from his hand. “You have an arm? Then you can play.”',
      '打滚球的人里有一个被电话叫走了，剩下的几位环顾全场，想找个人凑数。一个戴鸭舌帽的男人递给您一颗钢球，沉甸甸的，满是划痕，还带着他手心的热。“您有胳膊吧？有就能打。”',
    ),
    choices: [
      {
        label: t('Take the ball', '接过钢球'),
        result: t(
          'Feet together inside the scratched circle, palm down, a soft underarm lob. Your first ball rolls most of the way to rue Monge. Your third stops a hand’s width from the cochonnet, and five old men make a noise of approval that you will remember for some time.',
          '双脚并拢站进地上划的圈里，掌心朝下，低手轻轻一抛。第一球几乎滚到了蒙日街。第三球停在离小木球一掌宽的地方，五个老头同时发出一声赞许，够您记上好一阵子。',
        ),
        effects: [
          { t: 'time', minutes: 25 },
          { t: 'note', text: t('Played pétanque in a Roman arena with five retired men who needed a sixth. My third ball landed a hand’s width from the piglet. I was called “pas mal”, which I gather is high praise.', '在罗马竞技场里跟五位缺一个搭子的退休老人打了一局滚球。我的第三球停在离“小猪”一掌宽的地方，得了一句 pas mal（还行）。听说这已经是很高的评价了。') },
        ],
      },
      {
        label: t('Watch from the tiers instead', '还是坐到石阶上看'),
        result: t(
          'You take a seat on the warm stone. The argument about the next point lasts four minutes and involves a tape measure, a twig and an appeal to somebody’s late father.',
          '您在晒热的石阶上坐下。关于下一分的争论持续了四分钟，动用了皮尺、一根小树枝，还搬出了某人已故的父亲。',
        ),
        effects: [{ t: 'time', minutes: 10 }],
      },
    ],
  },
  {
    id: 'toy-boat',
    if: { locs: ['luxembourg'], slots: ['afternoon'], weather: ['clear', 'cloudy'] },
    chance: 0.4,
    once: true,
    text: t(
      'A toy sailing boat with a red sail and the number 14 has blown against the rim of the pond right by your feet and is bumping there, stuck. Its captain, aged about five, is on the far side with her stick, shouting instructions at it.',
      '一条红帆、编号 14 的玩具帆船被风吹到了池边，正好卡在您脚下，一下一下地磕着石沿。它的船长大约五岁，拿着竿子站在水池对面，冲它大声下着命令。',
    ),
    choices: [
      {
        label: t('Give it a push', '推它一把'),
        result: t(
          'You crouch and shove it off with two fingers. The sail fills, the boat heels over and makes for open water. From across the pond the captain gives you a single grave nod, one sailor to another.',
          '您蹲下身，用两根手指把它推离岸边。帆鼓了起来，船身一斜，朝开阔的水面驶去。水池对面，船长冲您郑重地点了一下头，是水手对水手的那种。',
        ),
        effects: [
          { t: 'note', text: t('Relaunched boat number 14 on the pond in the Luxembourg. Its five-year-old captain acknowledged me with a nod.', '在卢森堡公园的水池边帮 14 号帆船重新下了水。它五岁的船长向我点头致意。') },
        ],
      },
      {
        label: t('Leave it to its captain', '留给船长自己处理'),
        result: t(
          'She arrives at a run, out of breath, frees it with a jab of the stick and gives you a look that says she had the situation under control.',
          '她气喘吁吁地跑过来，拿竿子一捅就把船解救了，还看了您一眼，意思是：局面一直在她的掌控之中。',
        ),
      },
    ],
  },
  {
    id: 'old-postcard',
    if: { locs: ['quais'], slots: ['morning', 'afternoon'], weather: ['clear', 'cloudy'] },
    chance: 0.4,
    once: true,
    text: t(
      'In a shoebox of old postcards marked “2 €” your fingers stop at a view of this same quay, hand-tinted, with horse cabs. On the back, in brown ink and a careful slanting hand: “Dear Maman, it has rained for three days and I have never been so happy. Your Louise.” The stamp is dated 1909.',
      '一只标着“2 €”的鞋盒里装满了旧明信片。您的手指停在一张上面：正是眼前这段河岸，手工上的色，路上还跑着出租马车。背面是褐色墨水写的字，工整而倾斜：“亲爱的妈妈，雨已经下了三天，我从来没有这么快乐过。您的路易丝。”邮戳是 1909 年的。',
    ),
    choices: [
      {
        label: t('Buy it', '买下它'),
        result: t(
          'You hand over a two-euro coin. The bookseller glances at the card, then at you. “Ah, Louise,” he says. “I wondered who would take her home.”',
          '您递过去一枚两欧元硬币。书摊主人看了看明信片，又看了看您。“啊，路易丝，”他说，“我一直在想，谁会把她带回家。”',
        ),
        effects: [
          { t: 'spend', amount: 2 },
          { t: 'note', text: t('Bought a 1909 postcard from a bouquiniste: “It has rained for three days and I have never been so happy. Your Louise.” I know what she meant.', '在旧书摊买了一张 1909 年的明信片：“雨已经下了三天，我从来没有这么快乐过。您的路易丝。”我懂她的意思。') },
        ],
      },
      {
        label: t('Slip it back into the box', '把它放回盒子里'),
        result: t('You put Louise back between a view of Nice and a cat in a bonnet. Someone else will find her.', '您把路易丝放回原处，夹在一张尼斯风景和一只戴软帽的猫中间。总会有别人找到她。'),
      },
    ],
  },
  {
    id: 'chocolatine',
    if: { locs: ['cafe'], slots: ['dawn', 'morning'] },
    chance: 0.4,
    once: true,
    text: t(
      'At the bar a man with a south-western accent asks for “une chocolatine”. The café goes quiet. “A what?” says Sylvie, who knows perfectly well. “Here, monsieur, it is a pain au chocolat.” Both of them turn to you, the neutral foreigner, for a ruling.',
      '吧台边，一个带西南口音的男人说要一个 chocolatine。咖啡馆静了下来。“一个什么？”西尔维明知故问，“先生，在我们这儿，那叫 pain au chocolat。”两个人同时转向您这位中立的外国人，等您裁决。',
    ),
    choices: [
      {
        label: t('“Pain au chocolat.”', '“Pain au chocolat。”'),
        result: t(
          'Sylvie raps the zinc twice in triumph. The man from Toulouse puts his hand on his heart, wounded, and then buys you a coffee, “so that you will reflect”.',
          '西尔维得意地在锌台上敲了两下。图卢兹来的那位把手按在胸口，一副受了伤的样子，然后请了您一杯咖啡，“好让您反省反省”。',
        ),
        effects: [{ t: 'spend', amount: -1.3 }],
      },
      {
        label: t('“Chocolatine.”', '“Chocolatine。”'),
        result: t(
          'The man from Toulouse shakes your hand with both of his. Sylvie looks at you for a long moment, says “I see,” and serves your next coffee very slightly more slowly.',
          '图卢兹来的那位用双手握住了您的手。西尔维盯着您看了好一会儿，说了句“我明白了”，您的下一杯咖啡，上得比平时慢了那么一点点。',
        ),
      },
    ],
  },
];

/* ───────────────────────── culture cards ───────────────────────── */

const culture: Record<string, CultureCard> = {
  bonjour: {
    title: t('Bonjour comes first', '先说 Bonjour'),
    text: t(
      'In France a shop, a café or a bakery counts as someone’s territory, and you greet the person before you ask for anything: “Bonjour” by day, “Bonsoir” from about six in the evening. Skipping it is the single most common reason visitors find Parisians cold. Add “au revoir, bonne journée” on the way out and you will be surprised how warm the city becomes.',
      '在法国，商店、咖啡馆、面包房都算是别人的地盘，开口要东西之前得先问候人：白天说 Bonjour，傍晚六点左右起说 Bonsoir。游客觉得巴黎人冷淡，最常见的原因就是漏了这一句。出门时再补一句 au revoir, bonne journée，您会惊讶于这座城市能有多热络。',
    ),
  },
  zinc: {
    title: t('The zinc roofs', '锌皮屋顶'),
    text: t(
      'When Haussmann rebuilt Paris in the 1850s and 60s, the new apartment blocks were roofed in sheets of zinc: light, cheap and easy to fold over the steep mansard that held the servants’ rooms. Most of the city’s roofs are still covered this way, which is where its blue-grey skyline comes from. The roofers work by hand with a mallet and a folding tool, and in 2024 their craft was added to UNESCO’s list of intangible heritage.',
      '1850 至 1860 年代奥斯曼改造巴黎时，新建的公寓楼都用锌板盖顶：轻，便宜，又容易顺着陡峭的孟莎式屋顶折过去，屋顶底下那一层原是佣人房。巴黎至今大部分屋顶仍是这样，那片蓝灰色的天际线就是这么来的。锌工靠木槌和折边工具手工铺装，2024 年，这门手艺被列入了联合国教科文组织的非物质文化遗产名录。',
    ),
  },
  comptoir: {
    title: t('Three prices for one coffee', '一杯咖啡，三个价'),
    text: t(
      'A Paris café charges according to where you drink: least standing at the bar (“au comptoir”), more at a table inside (“en salle”), most on the terrace. The list must be displayed by law. In return, a table is yours for as long as you like on a single order, and nobody will hurry you; that is what the difference pays for.',
      '巴黎的咖啡馆按您在哪儿喝来收钱：站在吧台（au comptoir）最便宜，坐在店里（en salle）贵一些，露台最贵。价目按法律必须明示。反过来，只要点了一样东西，桌子您爱坐多久坐多久，没人催。多付的那点钱，买的就是这个。',
    ),
  },
  baguette: {
    title: t('Baguette “de tradition”', '“传统”长棍'),
    text: t(
      'A decree of 1993 defines the “baguette de tradition française”: wheat flour, water, salt and yeast or leaven, no additives, never frozen, made where it is sold. The ordinary baguette beside it has no such protection, which is why locals pay the extra twenty centimes. Each spring Paris holds a competition for the best one in the city, and the winner supplies the Élysée Palace for a year.',
      '1993 年的一项法令给“法式传统长棍”下了定义：只用小麦粉、水、盐、酵母或老面，不加添加剂，不得冷冻，必须在售卖的店里现做。旁边的普通长棍没有这层保护，所以本地人宁愿多掏二十分钱。每年春天，巴黎要评选全城最好的传统长棍，冠军得主为爱丽舍宫供应一年面包。',
    ),
  },
  bouquinistes: {
    title: t('The bouquinistes', '塞纳河畔的旧书摊'),
    text: t(
      'Second-hand booksellers have traded along the Seine since the 1500s, at first from trays and baskets, and since the late nineteenth century from boxes fixed to the parapet. Today there are roughly nine hundred boxes over three kilometres of river, all the same dark green. The City grants the pitches free of rent, on condition that the stall opens at least four days a week and that no more than one box in four holds souvenirs.',
      '十六世纪起就有人沿塞纳河卖旧书，最初是托盘和篮子，十九世纪末才有了固定在矮墙上的箱子。如今三公里的河岸上大约有九百只书箱，一律漆成墨绿色。摊位由市政府免租金发放，条件是每周至少出摊四天，四只箱子里卖纪念品的不得超过一只。',
    ),
  },
  chaises: {
    title: t('The chairs of the Luxembourg', '卢森堡公园的椅子'),
    text: t(
      'Most lawns in the garden are off limits, so Parisians sit on free-standing metal chairs instead and carry them wherever the sun is. Until 1974 they were rented: an attendant, the “chaisière”, walked round collecting a few centimes per seat. The design, in its particular shade of green, comes in an upright version and a low reclining one, and there are several thousand of them.',
      '公园里的草坪大多不许踩，巴黎人就坐可以随意搬动的铁椅子，太阳在哪儿就搬到哪儿。1974 年以前椅子是要租的，有专门的管理员（chaisière）挨个收几分钱的座位费。这种椅子漆成一种特定的绿色，分直背和低矮后仰两款，全园有好几千把。',
    ),
  },
  pontneuf: {
    title: t('The “New Bridge”', '“新桥”'),
    text: t(
      'Despite its name, the Pont Neuf is the oldest bridge still standing in Paris, begun in 1578 and opened by Henri IV in 1607. It was new in its ideas: the first stone bridge in the city built without houses on it, so that people could see the river, and the first with raised pavements to keep walkers out of the mud and the traffic. Its cornices carry 381 carved stone faces, the mascarons.',
      '名字叫“新桥”，其实是巴黎现存最老的桥，1578 年动工，1607 年由亨利四世主持通行。它新在想法上：这是城里第一座桥面上不盖房子的石桥，让人能看到河；也是第一座修了高出路面的人行道的桥，让行人避开烂泥和车马。檐口下共有 381 张石雕面孔，叫作 mascaron。',
    ),
  },
  pyramide: {
    title: t('The Louvre pyramid', '卢浮宫金字塔'),
    text: t(
      'The architect I. M. Pei designed the glass pyramid as a new main entrance to the Louvre, and it opened in 1989 after years of furious argument about putting modern glass in a royal courtyard. It stands about 21 metres high and has 673 panes; the rumour that there are exactly 666 dates from a misprint in the 1980s and has never quite died. Underneath, it turned a museum that people queued to get into wing by wing into one building with a single front door.',
      '建筑师贝聿铭设计了这座玻璃金字塔，作为卢浮宫新的主入口。在王宫庭院里放现代玻璃建筑，这件事吵了好些年，1989 年它才落成开放。塔高约 21 米，共 673 块玻璃；“不多不少正好 666 块”的传言出自 1980 年代的一处印刷错误，至今没有绝迹。有了它，原本要分翼排队进馆的卢浮宫，才成了一座只有一个正门的建筑。',
    ),
  },
  guimard: {
    title: t('Guimard’s Métro entrances', '吉马尔的地铁口'),
    text: t(
      'The first Métro line opened in 1900, and the architect Hector Guimard gave its entrances their look: cast iron painted green like weathered bronze, stems curling into amber lamps, and the word “Métropolitain” in lettering he drew himself. Many Parisians thought them ugly at the time. Fewer than ninety survive, and only two or three still have the glass canopy; the one at Abbesses is the best known.',
      '巴黎第一条地铁线 1900 年通车，建筑师埃克托尔·吉马尔为地铁口定下了模样：铸铁件漆成旧青铜似的绿色，茎蔓般的铁枝弯上去托着琥珀色的灯，Métropolitain 几个字也是他亲手设计的字体。当年不少巴黎人嫌它难看。如今留存下来的不到九十个，带玻璃顶棚的只剩两三个，其中最有名的就在 Abbesses 站。',
    ),
  },
  arenes: {
    title: t('Arènes de Lutèce', '吕特斯竞技场'),
    text: t(
      'Paris began as the Roman town of Lutetia, and this amphitheatre, built in the first century, is one of the only two Roman structures still visible in the city, along with the baths at Cluny. It was buried and forgotten for well over a thousand years, uncovered in 1869 when rue Monge was cut through, and nearly demolished for a tram depot until Victor Hugo wrote to the city council in its defence in 1883. It is now a public garden, free to enter.',
      '巴黎的前身是罗马城镇吕特斯。这座建于公元一世纪的圆形剧场，连同克吕尼的古浴场，是城里仅存的两处看得见的罗马建筑。它被掩埋、被遗忘了一千多年，1869 年开辟蒙日街时才重见天日，后来差点为建电车车库而拆掉，直到 1883 年维克多·雨果致信市议会为它请命。现在这里是一座免费开放的公共花园。',
    ),
  },
  butte: {
    title: t('The village on the hill', '山丘上的村庄'),
    text: t(
      'Montmartre was a separate village of windmills, vineyards and gypsum quarries until Paris annexed it in 1860; the fine white plaster from those quarries is the original “plaster of Paris”. Cheap rents and cheap wine then drew painters up the hill, among them Renoir, Toulouse-Lautrec and the young Picasso. One small vineyard is still tended on the north slope, and its harvest is celebrated every October.',
      '蒙马特原本是个独立的村子，有风车、葡萄园和石膏矿，1860 年才并入巴黎。那些矿里出的细白石膏，就是最早的“巴黎石膏”。后来便宜的房租和便宜的酒把画家们引上了山，其中有雷诺阿、图卢兹-劳特累克和年轻的毕加索。北坡上至今还留着一小片葡萄园，每年十月要庆祝采收。',
    ),
  },
  service: {
    title: t('The bill, the tip and the carafe', '账单、小费和那瓶水'),
    text: t(
      'Restaurant prices in France include a 15% service charge by law, so tipping is a small extra, a coin or two, never an obligation. Tap water (“une carafe d’eau”) and bread are free and you may ask for more. The bill arrives only when you request it: bringing it unasked would be telling you to go.',
      '法国餐馆的价格依法已含 15% 的服务费，所以小费只是一点心意，一两枚硬币就够，给不给都行。自来水（说 une carafe d’eau）和面包免费，吃完喝完可以再要。账单要您开口才会来：不请自来的账单等于下逐客令。',
    ),
  },
  mouffetard: {
    title: t('Rue Mouffetard', '穆浮塔街'),
    text: t(
      'This crooked street follows the line of the Roman road that left Lutetia for the south, toward Lyon and Italy, which makes it one of the oldest in Paris. It lay on the far side of the Sainte-Geneviève hill and so escaped the nineteenth-century demolitions that straightened most of the city. Locals call it “la Mouffe”; it has been a food market for centuries.',
      '这条弯弯曲曲的街，走的是当年罗马大道的路线，那条路从吕特斯向南，通往里昂和意大利，所以它是巴黎最古老的街道之一。它躲在圣热纳维耶芙山的背面，十九世纪那场把大半个巴黎拉直的大拆大建没有波及这里。本地人管它叫 la Mouffe，几百年来一直是卖吃食的市集。',
    ),
  },
};

/* ───────────────────────── photographs ───────────────────────── */

const photos: Record<string, string> = {
  // locations
  'hotel-room': 'Small traditional Paris hotel room interior with a tall French window and wrought-iron balcony rail, daylight, no people, landscape',
  'window-rooftops': 'View over Paris zinc rooftops and rows of clay chimney pots in the Latin Quarter with the dome of the Panthéon, daytime, landscape',
  contrescarpe: 'Place de la Contrescarpe, Paris 5th arrondissement, small round square with central fountain, trees and café terraces, daytime, landscape',
  'cafe-interior': 'Interior of a traditional Parisian café with zinc bar counter, brass rail, mirrors and tiled floor, no people as main subject, landscape',
  'cafe-terrace': 'Parisian café terrace with wicker chairs and small round tables facing the street, spring daylight, landscape',
  boulangerie: 'Traditional Paris boulangerie interior or shopfront with baguettes standing in baskets and pastries in the display, landscape',
  mouffetard: 'Rue Mouffetard market street in Paris, cobbled narrow street with fruit, vegetable and cheese stalls spilling onto the pavement, daytime, landscape',
  arenes: 'Arènes de Lutèce, Roman amphitheatre in Paris, stone tiers and sandy arena surrounded by trees and apartment buildings, daytime, landscape',
  'metro-station': 'Paris Métro station platform with white bevelled tiles, vaulted ceiling and blue enamel station name sign, ideally Cardinal Lemoine (line 10), landscape',
  luxembourg: 'Jardin du Luxembourg, Paris, in spring: green metal chairs around the Grand Bassin pond with the Luxembourg Palace behind, landscape',
  bistro: 'Interior of a traditional small Paris bistro with red banquettes, paper-covered tables, chalkboard menu and coat hooks, landscape',
  quais: 'Bouquinistes green book stalls open on the Quai de Montebello, Paris, with Notre-Dame cathedral across the Seine, daytime, landscape',
  'quais-night': 'Notre-Dame de Paris illuminated at night seen across the Seine from the left bank quay, reflections in the water, landscape',
  'pont-neuf': 'Pont Neuf, Paris, seen along the Seine with its stone arches, half-round bays and the tip of the Île de la Cité with willow tree, daytime, landscape',
  'pont-neuf-night': 'Pont Neuf, Paris, at night with street lamps lit along the parapet and reflections in the Seine, landscape',
  louvre: 'Cour Napoléon of the Louvre with the glass pyramid and fountains, palace façades behind, daytime, landscape',
  'louvre-night': 'Louvre pyramid illuminated at night in the Cour Napoléon, lit palace façades, dark blue sky, few people, landscape',
  montmartre: 'View over Paris rooftops from the terrace below the Sacré-Cœur basilica in Montmartre, daytime, landscape',
  'montmartre-night': 'Sacré-Cœur basilica in Montmartre illuminated at night, seen from the steps or square below, landscape',
  'gare-du-nord': 'Interior of Gare du Nord, Paris: iron and glass train shed with TGV and Eurostar trains at the platforms, landscape',
  // dishes
  croissant: 'Freshly baked French butter croissant on paper or a plate, close-up, landscape',
  'pain-au-chocolat': 'Pain au chocolat (chocolatine) French pastry, close-up, landscape',
  baguette: 'French baguettes de tradition with pointed ends and floured crust, in a bakery basket, close-up, landscape',
  'jambon-beurre': 'Jambon-beurre sandwich: half baguette with butter and cooked ham, close-up, landscape',
  flan: 'Slice of French flan pâtissier (custard tart) with dark baked top, close-up, landscape',
  'cafe-espresso': 'Espresso in a small thick cup with saucer, sugar and a glass of water on a Paris café table or zinc counter, landscape',
  'cafe-creme': 'Café crème in a wide cup on a Parisian café table, close-up, landscape',
  tartine: 'French breakfast tartine: split baguette with butter and a small pot of jam beside a coffee, landscape',
  'croque-monsieur': 'Croque-monsieur with browned béchamel and cheese crust on a plate with green salad, landscape',
  kir: 'Glass of kir (white wine with crème de cassis) on a café table, landscape',
  'oeuf-mayo': 'Œufs mayonnaise: halved hard-boiled eggs covered with mayonnaise on lettuce, French bistro starter, landscape',
  blanquette: 'Blanquette de veau: veal in white cream sauce with carrots and mushrooms, served with rice, landscape',
  'steak-frites': 'Steak frites on a plate in a French bistro: seared steak with shallots and hand-cut fries, landscape',
  'tarte-tatin': 'Slice of tarte Tatin, caramelised upside-down apple tart, with crème fraîche, landscape',
  'ile-flottante': 'Île flottante dessert: poached meringue floating on crème anglaise with caramel and almonds, landscape',
  // rides
  cdg: 'Paris Charles de Gaulle Airport Terminal 2, interior with moving walkways or the TGV/RER station hall, landscape',
  'rer-b': 'RER B train (MI 79 or MI 84) at a station platform or running through the northern suburbs of Paris, landscape',
  'gare-du-nord-facade': 'Façade of Gare du Nord, Paris, stone front with statues and arched windows, daytime, landscape',
  'metro-train': 'Paris Métro train (MF 67) arriving at an underground station platform, landscape',
  'metro-interior': 'Interior of a Paris Métro carriage with seats, poles and line map above the doors, few people, landscape',
  abbesses: 'Abbesses Métro station entrance in Montmartre, Hector Guimard Art Nouveau glass canopy, Place des Abbesses, landscape',
  'montmartre-steps': 'Stairway in Montmartre, Paris (rue Foyatier or rue du Calvaire) with iron lamp posts down the middle, landscape',
  batobus: 'Batobus river shuttle boat with glass roof on the Seine in Paris, landscape',
  'seine-bridges': 'View from a boat on the Seine in Paris approaching the stone arches of the Pont Neuf, landscape',
  'louvre-seine': 'Louvre palace river façade seen from the Seine with plane trees along the quay, landscape',
  'odeon-night': 'Théâtre de l’Odéon, Paris, colonnade illuminated at night or dusk, Place de l’Odéon, landscape',
  'pantheon-night': 'Panthéon, Paris, illuminated at night seen from rue Soufflot, landscape',
  'latin-quarter-night': 'Narrow cobbled street in the Latin Quarter of Paris at night (e.g. rue Mouffetard), street lamps, wet cobbles, few people, landscape',
};

/* ───────────────────────── the city ───────────────────────── */

export const city: CityDef = {
  id: 'paris',
  name: t('Paris', '巴黎'),
  country: t('France', '法国'),
  tagline: t(
    'Early April: chestnut trees in new leaf, showers that pass in ten minutes, and a chair in the sun with nobody asking you to move.',
    '四月初：七叶树刚冒新叶，阵雨十分钟就过去，阳光里有一把椅子，没人催您起身。',
  ),
  intro: t(
    'A city best taken on foot and at the pace of its cafés. From a small hotel behind the Panthéon you walk out to a market street, a garden of green chairs, the booksellers along the Seine and, by Métro, the hill of Montmartre. The famous things are all here, but most of what stays with you happens at a zinc counter or on a bench.',
    '这座城最适合用脚走，按咖啡馆的节奏来。从先贤祠背后的小旅馆出发，走到一条市集街，一座摆满绿椅子的公园，塞纳河边的旧书摊，再坐地铁上蒙马特的山丘。那些有名的东西都在，可日后记得最牢的，多半发生在一张锌皮吧台边，或者一条长椅上。',
  ),
  lat: 48.857,
  lon: 2.352,
  currency: { code: 'EUR', symbol: '€', perUsd: 0.92 },
  climate: { cloudy: 0.3, rain: 0.25, fog: 0.03, snow: 0 },
  music: 'waltz',
  hub: t('Paris-Charles de Gaulle Airport', '巴黎戴高乐机场'),
  arrivalLoc: 'garedunord',
  arrivalRide: 'arrive-rer',
  lodgingLoc: 'hotel',
  lodgingRate: 135,
  locations,
  npcs,
  venues,
  rides,
  events,
  culture,
  photos,
};

export default city;
