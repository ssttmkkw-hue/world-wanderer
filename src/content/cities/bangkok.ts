import type { CityDef } from '../../core/types';

/**
 * Bangkok, in the hot season, the week before Songkran.
 * Base: a small hotel in Bang Rak, the old riverside quarter off Charoen Krung Road.
 * The river is one spine (express boat north to Wat Arun and the flower market),
 * the Skytrain is the other (east to Lumphini Park, west to the canals of Thonburi).
 */
const city: CityDef = {
  id: 'bangkok',
  name: { en: 'Bangkok', zh: '曼谷' },
  country: { en: 'Thailand', zh: '泰国' },
  tagline: {
    en: 'Thirty-six degrees, a wok on every corner, and rain that arrives all at once.',
    zh: '三十六度，街角处处是锅气，雨说来就来。',
  },
  intro: {
    en: 'Bangkok grew up along a brown river and a web of canals, then poured concrete over most of the canals and built a railway in the air. The old life is still there underneath: shophouses, shrines, a cart selling one dish since before you were born. It is April, the hottest month. Mangoes are in season and everyone is waiting for the water festival.',
    zh: '曼谷沿着一条浑黄的大河和密密的运河长大，后来把大半运河填成了马路，又在半空架起了轻轨。老日子还在底下过着：骑楼、神龛，还有一辆从你出生前就只卖一道菜的小推车。眼下是四月，一年里最热的时候，芒果正当季，全城都在等泼水节。',
  },
  lat: 13.75,
  lon: 100.5,
  currency: { code: 'THB', symbol: '฿', perUsd: 35 },
  climate: { cloudy: 0.25, rain: 0.25, fog: 0, snow: 0 },
  music: 'gamelan',
  hub: { en: 'Suvarnabhumi Airport (BKK)', zh: '素万那普机场（BKK）' },
  arrivalLoc: 'bts',
  arrivalRide: 'arrival',
  lodgingLoc: 'hotel',
  lodgingRate: 1400,

  /* ───────────────────────── locations ───────────────────────── */

  locations: [
    {
      id: 'hotel',
      name: { en: 'Room 704, Bang Rak', zh: '挽叻区的704号房' },
      kind: 'lodging',
      photo: 'hotel-room',
      desc: {
        en: 'A small hotel in a lane off Charoen Krung Road. The air conditioner hums at twenty-four degrees and the window glass is warm to the touch.',
        zh: '石龙军路旁巷子里的一家小旅馆。空调嗡嗡地开在二十四度，窗玻璃摸上去却是温的。',
      },
      descBy: {
        dawn: {
          en: 'It is light before six. Somewhere below, a rooster that has no business living in a city of ten million is doing his job anyway.',
          zh: '不到六点天就亮了。楼下不知哪儿有只公鸡，按说千万人口的城市里不该有它，可它照样尽职尽责地打鸣。',
        },
        evening: {
          en: 'You come in from the heat and the cold air meets you at the door like a towel. Your shirt has given up.',
          zh: '从外头的热气里一进门，冷气像条毛巾迎面盖上来。身上这件衬衫已经彻底投降了。',
        },
        night: {
          en: 'The city outside the window has not gone to bed, only changed colour. The room is cool, dim, and smells faintly of lemongrass.',
          zh: '窗外的城市并没有睡，只是换了一种颜色。屋里凉而暗，有一点淡淡的香茅味。',
        },
      },
      descWeather: {
        rain: {
          en: 'Rain is hammering the window so hard the towers across the river have disappeared. In here, the only sound is the air conditioner.',
          zh: '雨砸在窗上，河对岸的高楼全不见了。屋里只听得见空调声。',
        },
      },
      ambience: 'room',
      map: { x: 70, y: 50 },
      links: [
        { to: 'soi', mode: 'walk', minutes: 3 },
        { to: 'yaowarat', mode: 'taxi', minutes: 15, fare: 100, ride: 'tuktuk', if: { slots: ['sunset', 'evening', 'night'] } },
      ],
      hotspots: [
        {
          id: 'window',
          x: 22, y: 34,
          label: { en: 'Look out of the window', zh: '看看窗外' },
          photo: 'hotel-window',
          text: {
            en: 'Seven floors down, rusted tin roofs and a tangle of black cables. Beyond them the Chao Phraya, wide and brown, with a tug pulling three rice barges upstream. Beyond that, glass towers that were not there twenty years ago.',
            zh: '七层楼下是生锈的铁皮屋顶和一团团黑电线。再过去是湄南河，又宽又黄，一艘拖船正拽着三条运米的驳船往上游走。更远处是一排玻璃高楼，二十年前那里还什么都没有。',
          },
        },
        {
          id: 'rooftop',
          x: 62, y: 24,
          label: { en: 'Take the stairs to the roof', zh: '走楼梯上天台' },
          photo: 'rooftop-night',
          if: { slots: ['sunset', 'evening', 'night'] },
          text: {
            en: 'The roof has four plastic chairs, a row of laundry and the whole skyline. The heat comes up off the concrete even after dark. A gecko on the wall says its own name, twice.',
            zh: '天台上有四把塑料椅、一排晾着的衣服，还有整条天际线。天黑了，水泥地还在往上冒热气。墙上一只壁虎“咯咯”叫了两声。',
          },
        },
        {
          id: 'front-desk',
          x: 47, y: 52,
          label: { en: 'The front desk', zh: '前台' },
          culture: 'wai',
          text: {
            en: 'The night clerk looks up from a Korean drama on his phone, presses his palms together and dips his head. On the counter: a bowl of jasmine buds floating in water, and a laminated sign that says NO DURIAN IN ROOMS.',
            zh: '值夜班的小哥从手机里的韩剧上抬起头，双手合十，微微低头。柜台上摆着一碗浮在水里的茉莉花苞，还有一张塑封的告示：客房内禁止榴莲。',
          },
        },
      ],
    },

    {
      id: 'soi',
      name: { en: 'The soi off Charoen Krung', zh: '石龙军路的小巷' },
      kind: 'street',
      photo: 'soi-day',
      photoBy: { evening: 'soi-night', night: 'soi-night' },
      desc: {
        en: 'A soi is a side lane, and this one is a whole village: carts under umbrellas, a tailor, a barber, a cat asleep on a motorbike seat. The air smells of charcoal, fish sauce and hot basil.',
        zh: '“soi”就是巷子，这一条简直是个村子：遮阳伞下的小吃车，一家裁缝铺，一家理发店，一只猫睡在摩托车座上。空气里是炭火、鱼露和热罗勒的味道。',
      },
      descBy: {
        dawn: {
          en: 'The lane is cool for exactly one hour a day and this is it. Pork skewers are already smoking over charcoal, and an old woman waits by her gate with a bowl of rice for the monks.',
          zh: '这条巷子一天只凉快一个钟头，就是现在。烤猪肉串已经在炭上冒烟了，一位老太太捧着一钵米饭站在门口，等化缘的僧人经过。',
        },
        sunset: {
          en: 'Office workers stop on the way home to carry dinner away in small plastic bags, each one tied with a rubber band. The light goes orange between the cables.',
          zh: '下班的人顺路把晚饭装进一个个小塑料袋拎走，每袋都用橡皮筋扎着口。电线之间的天光慢慢变成橘色。',
        },
        evening: {
          en: 'Bare bulbs come on over the carts. Every wok in the lane is going at once and the air itself seems to have been stir-fried.',
          zh: '小吃车上的灯泡一盏盏亮起来。整条巷子的锅同时在响，连空气都像是爆炒过的。',
        },
        night: {
          en: 'Most carts are folded away. One noodle stall is still lit, three men on plastic stools are watching football on a phone, and the 7-Eleven glows like an aquarium.',
          zh: '大多数车子已经收了。还有一个面摊亮着灯，三个男人坐在塑料凳上用手机看球，7-Eleven亮得像个鱼缸。',
        },
      },
      descWeather: {
        rain: {
          en: 'Everyone in the lane has moved one metre sideways, under the awnings, and carried on. Water runs off the umbrellas in ropes.',
          zh: '巷子里所有人都往旁边挪了一米，躲到雨棚底下，然后该干嘛干嘛。雨水顺着大伞一股一股往下淌。',
        },
      },
      ambience: 'street-busy',
      ambienceBy: { dawn: 'street-quiet', night: 'night-city' },
      fx: ['steam'],
      map: { x: 60, y: 57 },
      links: [
        { to: 'hotel', mode: 'walk', minutes: 3 },
        { to: 'bts', mode: 'walk', minutes: 8 },
        { to: 'pier', mode: 'walk', minutes: 9 },
        { to: 'yaowarat', mode: 'bus', minutes: 20, fare: 8 },
      ],
      hotspots: [
        {
          id: 'spirit-house',
          x: 14, y: 36,
          label: { en: 'A tiny house on a pillar', zh: '柱子上的小房子' },
          culture: 'spirit-house',
          text: {
            en: 'At the mouth of the lane stands a miniature temple on a post, hung with marigold garlands. Today’s offerings: a glass of red Fanta with a straw already in it, and a small plate of rice.',
            zh: '巷口立着一根柱子，上面托着一座迷你小庙，挂满万寿菊花环。今天的供品是一杯插好吸管的红色芬达，还有一小碟米饭。',
          },
        },
        {
          id: 'cables',
          x: 62, y: 24,
          label: { en: 'The cables overhead', zh: '头顶的电线' },
          text: {
            en: 'Forty or fifty black cables run along the lane in a sagging bundle as thick as a tree trunk. A squirrel uses it as a road and nobody looks up.',
            zh: '四五十根黑电线沿着巷子拧成一捆，垂垂地挂着，粗得像树干。一只松鼠把它当马路走，没人抬头看。',
          },
        },
        {
          id: 'bus-one',
          x: 22, y: 56,
          label: { en: 'The bus stop on the main road', zh: '大路上的公交站' },
          text: {
            en: 'Bus number 1 is red, has wooden floorboards and no doors to speak of. It runs up Charoen Krung, the first paved road in Bangkok, to Chinatown. The conductor will find you; you do not find her.',
            zh: '1路公交车是红色的，木地板，车门基本是个摆设。它沿着曼谷第一条铺了路面的马路石龙军路一路开到唐人街。售票员会自己找到你，不用你去找她。',
          },
        },
        {
          id: 'mango-cart',
          x: 72, y: 60,
          label: { en: 'A glass cart of fruit on ice', zh: '装着冰镇水果的玻璃车' },
          text: {
            en: 'Pineapple, guava, green mango, watermelon, all cut and laid on ice. The vendor chops your choice into a bag with a few strokes of a cleaver and adds a twist of sugar, salt and chilli. It works better than you expect.',
            zh: '菠萝、番石榴、青芒果、西瓜，切好了码在冰上。你挑一样，摊主几刀剁进袋子里，再附一小包糖、盐和辣椒粉。蘸着吃，比想象的对味。',
          },
        },
      ],
    },

    {
      id: 'bts',
      name: { en: 'Saphan Taksin BTS Station', zh: '郑皇桥轻轨站' },
      kind: 'transit',
      photo: 'bts-station',
      desc: {
        en: 'The Skytrain stops on a concrete shelf above the road, right where the bridge meets the river. Down the stairs is 1960; up here the train doors open on air cold enough to keep fish.',
        zh: '轻轨停在马路上方的一层水泥平台上，正好是大桥接上河岸的地方。楼梯下面是一九六〇年；站台上，车门一开，冷气足得可以存鱼。',
      },
      descBy: {
        morning: {
          en: 'Rush hour. The queue for the train stands inside painted arrows on the platform, and holds its shape even when the doors open. Under the stairs, motorbike taxi drivers in orange vests wait for the next wave.',
          zh: '早高峰。等车的人排在站台上画好的箭头里，车门开了队形也不乱。楼梯底下，穿橙色背心的摩的司机在等下一拨客人。',
        },
        evening: {
          en: 'The trains come in lit up like shop windows. Below, the road is a red river of brake lights that is not going anywhere soon.',
          zh: '进站的列车亮得像橱窗。底下的马路成了一条刹车灯汇成的红河，一时半会儿流不动。',
        },
        night: {
          en: 'The last trains run around midnight. The platform is nearly empty, and you can hear the river slapping the piles under the bridge.',
          zh: '末班车在午夜前后。站台上几乎没人了，听得见河水拍打桥下木桩的声音。',
        },
      },
      descWeather: {
        rain: {
          en: 'Rain drums on the station roof and blows in sideways at the platform ends. A dozen people stand at the foot of the stairs, looking at the sky the way you look at a late bus.',
          zh: '雨敲着车站的顶棚，从站台两头斜着扫进来。楼梯口站着十来个人，仰头看天，神情跟等一班晚点的公交车差不多。',
        },
      },
      ambience: 'station',
      map: { x: 58, y: 71 },
      links: [
        { to: 'soi', mode: 'walk', minutes: 8 },
        { to: 'pier', mode: 'walk', minutes: 3 },
        { to: 'lumphini', mode: 'metro', minutes: 14, fare: 28, ride: 'skytrain' },
        { to: 'khlong', mode: 'metro', minutes: 30, fare: 40, ride: 'skytrain' },
      ],
      hotspots: [
        {
          id: 'win-stand',
          x: 16, y: 58,
          label: { en: 'The motorbike taxi stand', zh: '摩的站' },
          text: {
            en: 'A hand-painted board lists the fares: to the end of this lane, to the hospital, to the market. The drivers queue by vest number on a wooden bench, and the one at the front is always pretending to be asleep.',
            zh: '一块手写的木牌上列着价钱：到巷子尽头多少，到医院多少，到菜市场多少。司机们按背心号码在长条凳上排着队，排第一的那位总在装睡。',
          },
        },
        {
          id: 'ticket-machine',
          x: 68, y: 40,
          label: { en: 'The ticket machine', zh: '售票机' },
          text: {
            en: 'The older machines take coins only, so there is a window whose whole purpose is to turn your banknote into coins and send you back to the machine. The card that comes out is plastic and gets swallowed again at the exit.',
            zh: '老式售票机只收硬币，于是专门有个窗口负责把你的纸币换成硬币，再把你打发回机器前。吐出来的车票是张塑料卡，出站时又被闸机吞回去。',
          },
        },
        {
          id: 'river-glimpse',
          x: 27, y: 38,
          label: { en: 'The view from the platform end', zh: '站台尽头的风景' },
          text: {
            en: 'From the end of the platform you can see the river bending north, hotel towers on both banks, and directly below, a tin-roofed pier where the boats bump in and out. Two centuries in one glance.',
            zh: '站在站台尽头，看得见河往北拐了个弯，两岸是酒店高楼；正下方是个铁皮顶的码头，船一艘艘靠上来又开走。一眼看过去是两个世纪。',
          },
        },
      ],
    },

    {
      id: 'pier',
      name: { en: 'Sathorn Pier', zh: '沙吞码头' },
      kind: 'transit',
      photo: 'sathorn-pier',
      desc: {
        en: 'A floating pontoon under the bridge, rocking a little every time a boat passes. The river smells of diesel, mud and water hyacinth, and the breeze off it is the first one you have felt all day.',
        zh: '大桥底下的一座浮码头，每过一条船就跟着晃一晃。河上是柴油、淤泥和水葫芦的味道，吹过来的风是你今天碰到的头一阵风。',
      },
      descBy: {
        dawn: {
          en: 'The river is the colour of milk tea at this hour. The first commuter boats arrive full of people in office clothes, standing, holding the rail with one hand and a phone with the other.',
          zh: '这个钟点的河水是奶茶色的。头几班通勤船已经站满了穿着上班衣服的人，一只手扶栏杆，一只手拿手机。',
        },
        sunset: {
          en: 'The sun goes down behind Thonburi and the whole river turns to hammered copper. The boats keep coming, each announced by a whistle before you can see it.',
          zh: '太阳落到吞武里那一侧，整条河变成一片锤打过的铜色。船还在一班班地来，人还没看见船，先听见哨声。',
        },
        evening: {
          en: 'The express boats have stopped for the day. Hotel shuttle boats with fairy lights cross back and forth, and a dinner cruise goes by playing a song from 1998.',
          zh: '快船今天收班了。挂着小彩灯的酒店接驳船来来回回地横渡，一艘晚餐游船放着一九九八年的老歌开过去。',
        },
        night: {
          en: 'The pontoon creaks. The river is black and busy: tugs still hauling barges upstream in the dark, a single lamp on each.',
          zh: '浮码头吱呀作响。河是黑的，却并不闲着：拖船还在摸黑往上游拉驳船，每条船上只点一盏灯。',
        },
      },
      descWeather: {
        rain: {
          en: 'Rain pocks the whole surface of the river. Under the tin roof of the pier everyone shuffles toward the middle, and the boat conductor puts on a clear plastic poncho without breaking her count.',
          zh: '雨把整片河面打得坑坑点点。码头的铁皮顶下，大家都往中间挤，船上的售票员一边数钱，一边套上了透明雨衣，数都没乱。',
        },
      },
      ambience: 'river',
      map: { x: 47, y: 73 },
      links: [
        { to: 'bts', mode: 'walk', minutes: 3 },
        { to: 'soi', mode: 'walk', minutes: 9 },
        { to: 'watarun', mode: 'boat', minutes: 25, fare: 16, ride: 'express-boat', if: { slots: ['dawn', 'morning', 'afternoon', 'sunset'] } },
        { to: 'flowers', mode: 'boat', minutes: 20, fare: 16, ride: 'express-boat', if: { slots: ['dawn', 'morning', 'afternoon', 'sunset'] } },
      ],
      hotspots: [
        {
          id: 'flags',
          x: 82, y: 36,
          label: { en: 'The coloured flags', zh: '船上的彩旗' },
          text: {
            en: 'Each express boat flies a flag at the stern, and the colour is the timetable: orange stops at most piers for one flat fare. If the flag is another colour, ask before you jump.',
            zh: '每艘快船的船尾都插着一面旗，颜色就是时刻表：橙旗的大多数码头都停，全程一个价。要是别的颜色，先问清楚再跳上去。',
          },
        },
        {
          id: 'hyacinth',
          x: 56, y: 62,
          label: { en: 'Green rafts on the water', zh: '水面上的绿筏子' },
          text: {
            en: 'Clumps of water hyacinth drift past, some with a white egret riding on top like a passenger. The plant came to Siam as an ornamental about a century ago and has been travelling for free ever since.',
            zh: '一丛丛水葫芦漂过去，有的上面还站着一只白鹭，像个搭船的乘客。这种植物大约一百年前被当作观赏花卉带进暹罗，从此一直在免费旅行。',
          },
        },
        {
          id: 'barges',
          x: 88, y: 48,
          label: { en: 'A train of barges', zh: '一长串驳船' },
          text: {
            en: 'One small tug, four enormous barges, each riding so low that the water is almost at the deck. A family lives on the last one: there is a television aerial, a dog, and washing on a line.',
            zh: '一艘小拖船，四条大驳船，条条吃水深得几乎没到甲板。最后一条上住着一家人：有电视天线，有条狗，还晾着一绳衣服。',
          },
        },
      ],
    },

    {
      id: 'watarun',
      name: { en: 'Wat Arun', zh: '郑王庙（黎明寺）' },
      kind: 'landmark',
      photo: 'wat-arun',
      photoBy: { sunset: 'wat-arun-sunset' },
      desc: {
        en: 'From the boat the great tower looks grey. Up close it is covered in flowers made of broken china: plates, cups and saucers set into the plaster by hand, piece by piece.',
        zh: '从船上看，那座大塔是灰色的。走近了才发现，塔身上开满了碎瓷拼成的花：盘子、茶杯、碟子，一片片由人手嵌进灰泥里。',
      },
      descBy: {
        morning: {
          en: 'The courtyard stones are still cool enough to stand on. The porcelain catches the low sun in a thousand small points, and somewhere a monk is sweeping with a long twig broom.',
          zh: '院子里的石板还凉，站得住脚。碎瓷把斜照的阳光接成千万个小亮点，不知哪里有位僧人正用长长的竹枝扫帚扫地。',
        },
        afternoon: {
          en: 'The white tower throws the heat back at you. Visitors move from one patch of shade to the next like people crossing a stream on stones.',
          zh: '白色的塔把热气原样反弹回来。游客从一块阴凉挪到下一块，像踩着石头过河。',
        },
        sunset: {
          en: 'The gates are about to close. The sun is behind the tower now, and the temple named for the dawn turns out to be at its best at dusk.',
          zh: '快关门了。太阳已经落到塔的背后，这座以黎明命名的寺庙，偏偏在黄昏时最好看。',
        },
      },
      descWeather: {
        rain: {
          en: 'Rain darkens the plaster and the china flowers shine as if they had just been washed up. Everyone waits under the eaves with the stone guardians.',
          zh: '雨把灰泥淋成深色，瓷花亮得像刚洗过的碗碟。所有人都躲在屋檐下，和石头守卫站在一起。',
        },
      },
      ambience: 'temple',
      open: {
        from: 8, to: 18,
        closedNote: {
          en: 'The gates are shut for the night. The tower is floodlit and you can see it well enough from the pier, but the courtyard opens again at eight.',
          zh: '寺门已经关了。塔身打着灯，从码头上也看得清楚，不过院子要到早上八点才再开。',
        },
      },
      map: { x: 30, y: 22 },
      links: [
        { to: 'pier', mode: 'boat', minutes: 25, fare: 16, ride: 'express-boat', if: { slots: ['dawn', 'morning', 'afternoon', 'sunset'] } },
        { to: 'flowers', mode: 'ferry', minutes: 18, fare: 5 },
      ],
      hotspots: [
        {
          id: 'porcelain',
          x: 42, y: 34,
          label: { en: 'The china flowers', zh: '瓷片拼的花' },
          text: {
            en: 'A petal turns out to be the rim of a blue-and-white bowl; the centre of the flower is a whole saucer. The story people tell is that the porcelain came over as ballast in Chinese trading junks and was too pretty to throw away.',
            zh: '一片花瓣原来是一只青花碗的碗沿，花心是一整个小碟。大家都这么说：这些瓷器当年是中国商船的压舱货，扔了太可惜，就贴到了塔上。',
          },
        },
        {
          id: 'steps',
          x: 40, y: 58,
          label: { en: 'The stairs up the tower', zh: '登塔的台阶' },
          text: {
            en: 'The steps are closer to a ladder than a staircase, each one as tall as your shin. Going up, people laugh. Coming down, they go quiet, turn sideways and hold the rail with both hands.',
            zh: '这台阶与其说是楼梯，不如说是梯子，每一级都有小腿那么高。往上爬的人有说有笑；往下走的都不吭声了，侧着身子，两只手抓紧栏杆。',
          },
        },
        {
          id: 'yaksha',
          x: 84, y: 40,
          label: { en: 'Two giants at a gate', zh: '门口的两个巨人' },
          text: {
            en: 'A green giant and a white one guard the gate of the ordination hall, tusks out, clubs planted. They are demons from the Ramakien, the Thai telling of the Ramayana, hired here as security.',
            zh: '一绿一白两个巨人守着戒堂的大门，獠牙外露，大棒拄地。他们是《拉玛坚》（泰国版的《罗摩衍那》）里的夜叉，被请到这儿当保安。',
          },
        },
        {
          id: 'shoes',
          x: 16, y: 60,
          label: { en: 'A row of shoes', zh: '一排鞋' },
          text: {
            en: 'Outside the hall, forty pairs of sandals and one pair of very white trainers wait on a rack. Inside, you sit with your feet tucked behind you, never pointed at the Buddha. Shoulders and knees covered, voices low.',
            zh: '殿门外的架子上等着四十双凉鞋和一双白得晃眼的运动鞋。进了殿要把脚收在身后坐，脚尖不能冲着佛像。肩膀和膝盖要遮住，说话放轻。',
          },
        },
      ],
    },

    {
      id: 'flowers',
      name: { en: 'Pak Khlong Talat flower market', zh: '帕空花市' },
      kind: 'market',
      photo: 'flower-market',
      photoBy: { night: 'flower-market-night', dawn: 'flower-market-night' },
      desc: {
        en: 'Marigolds by the sack, orchids by the armful, jasmine by the kilo. The pavement is wet with melted ice and the air is so sweet it is almost food.',
        zh: '万寿菊论麻袋卖，兰花论抱卖，茉莉论公斤卖。人行道上淌着化掉的冰水，空气甜得几乎可以当饭吃。',
      },
      descBy: {
        dawn: {
          en: 'This is the end of the market’s working day, not the start. Pickup trucks are leaving with their loads, and the porters are eating rice soup beside heaps of roses wrapped in newspaper.',
          zh: '这会儿是花市收工的时候，而不是开工。皮卡装满了货正往外开，搬运工坐在一堆堆用报纸裹着的玫瑰旁边喝粥。',
        },
        afternoon: {
          en: 'The slow hours. Women sit in the shade threading jasmine buds onto long needles, one eye on a soap opera, and the flowers wait under wet cloth for the night.',
          zh: '一天里最闲的几个钟头。女人们坐在阴凉里，把茉莉花苞一朵朵穿到长针上，一只眼睛看着电视里的肥皂剧。花盖在湿布底下，等天黑。',
        },
        evening: {
          en: 'The trucks begin to arrive from the provinces and the market wakes up. Porters run with baskets taller than themselves, shouting a warning that sounds like a song.',
          zh: '外府来的卡车陆续到了，花市醒过来。搬运工扛着比人还高的筐子小跑，嘴里的吆喝听着像在唱歌。',
        },
        night: {
          en: 'Midnight is the rush hour here. Under strip lights the whole street is orange and yellow with marigolds, and ice is being shovelled over everything.',
          zh: '半夜才是这里的高峰。日光灯管底下，整条街都是万寿菊的橙和黄，人们一铲一铲地往花上盖冰。',
        },
      },
      descWeather: {
        rain: {
          en: 'Rain on tarpaulin, rain on buckets, rain on ten thousand roses. Nobody minds: the flowers were wet already.',
          zh: '雨落在篷布上，落在水桶里，落在一万枝玫瑰上。没人在意，反正花本来就是湿的。',
        },
      },
      ambience: 'market',
      map: { x: 42, y: 31 },
      links: [
        { to: 'pier', mode: 'boat', minutes: 20, fare: 16, ride: 'express-boat', if: { slots: ['dawn', 'morning', 'afternoon', 'sunset'] } },
        { to: 'watarun', mode: 'ferry', minutes: 18, fare: 5 },
        { to: 'yaowarat', mode: 'walk', minutes: 18 },
      ],
      hotspots: [
        {
          id: 'garlands',
          x: 36, y: 32,
          label: { en: 'A woman stringing garlands', zh: '穿花环的女人' },
          culture: 'malai',
          text: {
            en: 'She threads jasmine buds onto a needle as long as her forearm, slides them down onto a string, and finishes the loop with a rose and a tassel of marigold. It takes her about a minute. She has not looked at her hands once.',
            zh: '她把茉莉花苞穿到一根小臂那么长的针上，一捋，全滑到线上，最后用一朵玫瑰和一束万寿菊收尾。前后大概一分钟，她一眼都没看自己的手。',
          },
        },
        {
          id: 'lotus',
          x: 28, y: 52,
          label: { en: 'Buckets of lotus buds', zh: '一桶桶莲花苞' },
          text: {
            en: 'The lotus buds are sold closed, green and tight as fists. A girl is folding the outer petals back one by one, turning each bud into something like a rose. These are for the temple, not for a vase.',
            zh: '莲花是合着卖的，青青的，攥得像拳头。一个姑娘正把外层的花瓣一片片往里折，把花苞折成一朵近似玫瑰的样子。这是供佛用的，不是拿来插瓶的。',
          },
        },
        {
          id: 'ice',
          x: 86, y: 62,
          label: { en: 'The ice man', zh: '送冰的人' },
          text: {
            en: 'A man drags a block of ice the size of a suitcase along the pavement with an iron hook, and feeds it into a crusher that roars like a motorbike. In this heat the whole market is a race between flowers and time, and ice is how you cheat.',
            zh: '一个男人用铁钩拖着行李箱那么大的一块冰走过人行道，塞进一台碎冰机，机器吼得像摩托车。这么热的天，整个花市就是花和时间在赛跑，而冰是作弊的办法。',
          },
        },
      ],
    },

    {
      id: 'yaowarat',
      name: { en: 'Yaowarat Road, Chinatown', zh: '耀华力路·唐人街' },
      kind: 'food',
      photo: 'yaowarat-day',
      photoBy: { sunset: 'yaowarat-night', evening: 'yaowarat-night', night: 'yaowarat-night' },
      desc: {
        en: 'By day Yaowarat sells gold. The shops are red and open-fronted, with glass counters and an armed guard dozing on a stool, and the pavement outside smells of dried mushrooms and five-spice.',
        zh: '白天的耀华力路是卖金子的。金铺一色红门面，敞着口，玻璃柜台旁有个配枪的保安坐在凳子上打盹，门外的人行道上是干香菇和五香粉的味道。',
      },
      descBy: {
        sunset: {
          en: 'The gold shops pull down their shutters and, in front of them, the kitchens unfold: gas rings, steel tables, a hundred plastic stools. The signs overhead start to light, red and yellow, in Thai and Chinese.',
          zh: '金铺拉下卷闸门，门前的厨房一个个支了起来：煤气灶、不锈钢桌、上百张塑料凳。头顶的招牌开始亮了，红的黄的，泰文中文都有。',
        },
        evening: {
          en: 'The road is half traffic, half restaurant. Tuk-tuks idle an arm’s length from people eating oyster omelette, and the neon turns the wok smoke pink.',
          zh: '这条路一半是车流，一半是饭馆。嘟嘟车就停在吃蚝煎的人一臂之外突突地响，霓虹灯把锅气染成了粉红色。',
        },
        night: {
          en: 'Past eleven the queues are shorter and the cooks have time to look up. A man hoses down the pavement around the last tables, and the diners lift their feet without stopping the conversation.',
          zh: '过了十一点，队伍短了，掌勺的也有工夫抬头了。有人拿水管冲洗最后几桌周围的地面，食客们抬抬脚，话头一点没断。',
        },
      },
      descWeather: {
        rain: {
          en: 'The neon runs down the wet road in long red streaks. The stalls have sprouted tarpaulins, and every stool under them is taken.',
          zh: '霓虹灯的红光在湿漉漉的路面上拉成一道一道。摊子上都撑起了篷布，篷布底下的凳子一张不剩。',
        },
      },
      ambience: 'street-busy',
      ambienceBy: { sunset: 'market', evening: 'market', night: 'night-city' },
      fx: ['steam'],
      map: { x: 56, y: 34 },
      links: [
        { to: 'flowers', mode: 'walk', minutes: 18 },
        { to: 'soi', mode: 'bus', minutes: 20, fare: 8 },
        { to: 'hotel', mode: 'taxi', minutes: 15, fare: 100, ride: 'tuktuk', if: { slots: ['sunset', 'evening', 'night'] } },
        { to: 'lumphini', mode: 'metro', minutes: 14, fare: 24 },
      ],
      hotspots: [
        {
          id: 'gold-shop',
          x: 78, y: 30,
          label: { en: 'A gold shop', zh: '一家金铺' },
          text: {
            en: 'Chains hang in rows like curtains. Gold here is sold by weight in a unit called the baht, the same word as the money, and today’s buying and selling prices are chalked up by the door like the catch of the day.',
            zh: '金链子一排排挂着，像帘子。这里的金子按重量卖，单位也叫“铢”，和钱是同一个字。今天的买入价和卖出价用粉笔写在门口，跟餐馆写“今日鲜鱼”似的。',
          },
        },
        {
          id: 'signs',
          x: 62, y: 22,
          label: { en: 'The signs overhead', zh: '头顶的招牌' },
          text: {
            en: 'The signs hang out over the road on steel arms, one above another, each trying to be read first. Most carry a family name in Chinese characters and the same name again in Thai, a hundred years of settling in written on one board.',
            zh: '招牌由铁臂挑着伸到马路上空，一块叠一块，都想让人先看见自己。上面多半是一个中文的姓氏商号，旁边再用泰文写一遍；一百年落地生根的过程，就写在一块牌子上。',
          },
        },
        {
          id: 'chestnuts',
          x: 24, y: 54,
          label: { en: 'A drum of black sand', zh: '一锅黑砂' },
          text: {
            en: 'A machine turns chestnuts in a steel drum of hot black sand, with a scrape and a hiss on every turn. The smell is sugar and smoke, and it carries half a block.',
            zh: '一台机器在铁锅里翻炒栗子，锅里是滚烫的黑砂，每转一圈都是“嚓”一声接着“嘶”一声。那股焦糖和烟火气能飘出去半条街。',
          },
        },
      ],
    },

    {
      id: 'lumphini',
      name: { en: 'Lumphini Park', zh: '伦披尼公园' },
      kind: 'nature',
      photo: 'lumphini',
      desc: {
        en: 'A lake, rain trees with trunks wider than a car, and office towers looking in over the top like adults at a playpen. It is three degrees cooler in here and the traffic is only a rumour.',
        zh: '一片湖，树干比汽车还宽的雨树，四周的写字楼从树梢上探进头来，像大人围着婴儿围栏往里看。这里头比外面凉三度，车声远得像传闻。',
      },
      descBy: {
        dawn: {
          en: 'The park belongs to the old at this hour: tai chi under the trees, a fan-dance group in matching pink, a man walking backwards for his health. The lake is perfectly flat.',
          zh: '这个钟点的公园属于老人家：树下打太极的，一队穿同款粉衣跳扇子舞的，还有位倒着走路养生的大爷。湖面平得一丝不动。',
        },
        afternoon: {
          en: 'Too hot to run. People lie on mats in the shade with their shoes off, and out on the lake a few swan-shaped pedal boats drift with nobody pedalling.',
          zh: '热得没法跑步。人们脱了鞋躺在树荫下的席子上，湖面上几只天鹅脚踏船漂着，船上的人谁也没在踩。',
        },
        sunset: {
          en: 'Joggers circle the lake in one direction as if by law. Near the gate a loudspeaker counts in Thai over dance music, and two hundred people do aerobics in rows as the towers light up behind them.',
          zh: '跑步的人绕着湖一律朝一个方向，像是有法律规定。大门附近，喇叭里踩着舞曲用泰语喊着拍子，两百个人排成行跳健身操，身后的高楼一幢幢亮起灯。',
        },
        evening: {
          en: 'The lake holds the whole skyline upside down. Bats are out over the water, and the last runners pass under the lamps trailing a smell of mosquito spray.',
          zh: '湖里倒映着一整条天际线。蝙蝠在水面上飞，最后几位跑步的人从路灯下经过，身后拖着一股驱蚊水味。',
        },
      },
      descWeather: {
        rain: {
          en: 'The rain trees do what their name promises for about five minutes, and then they leak. Everyone ends up under the Chinese pavilion, watching the lake boil.',
          zh: '雨树头五分钟还名副其实地挡着雨，之后就开始漏了。大家最后都挤进了中式凉亭，看湖面像开了锅。',
        },
      },
      ambience: 'tropical',
      open: {
        from: 4.5, to: 21,
        closedNote: {
          en: 'The park gates are locked until half past four in the morning. Through the railings you can hear frogs, a great many of them.',
          zh: '公园大门锁着，要到凌晨四点半才开。隔着栏杆听得见蛙叫，数量相当可观。',
        },
      },
      map: { x: 86, y: 43 },
      links: [
        { to: 'bts', mode: 'metro', minutes: 14, fare: 28, ride: 'skytrain' },
        { to: 'yaowarat', mode: 'metro', minutes: 14, fare: 24 },
      ],
      hotspots: [
        {
          id: 'lizard',
          x: 36, y: 60,
          label: { en: 'Something large by the water', zh: '水边有个大家伙' },
          photo: 'monitor-lizard',
          text: {
            en: 'A water monitor as long as a sofa lies on the bank, tasting the air with a blue forked tongue. It has no interest in you whatsoever. A jogger steps around it without taking out his earphones.',
            zh: '一条沙发那么长的水巨蜥趴在岸边，吐着分叉的蓝舌头尝空气的味道。它对你一点兴趣也没有。一个跑步的人从它身边绕过去，耳机都没摘。',
          },
        },
        {
          id: 'rain-tree',
          x: 14, y: 40,
          label: { en: 'A rain tree', zh: '一棵雨树' },
          text: {
            en: 'The canopy is wider than a house and almost flat, like a parasol. The leaves fold shut at dusk and before rain, which is how the tree got its name and why Bangkok planted it along every old road.',
            zh: '树冠比一栋房子还宽，几乎是平的，像一把大阳伞。它的叶子在傍晚和下雨前会合拢，雨树的名字就是这么来的；曼谷的老马路两旁种的也都是它。',
          },
        },
        {
          id: 'skyline',
          x: 63, y: 30,
          label: { en: 'Towers over the treeline', zh: '树梢上的高楼' },
          text: {
            en: 'One tower looks as if someone has pulled blocks out of it in a spiral and not put them back. A hundred years ago this was open field at the edge of town; a king gave the land for a park and named it after the Buddha’s birthplace.',
            zh: '有一幢楼看上去像被人沿着螺旋线抽掉了一圈积木，忘了放回去。一百年前这里还是城边的一片空地，一位国王把地拿出来建了公园，用佛陀出生地的名字给它命了名。',
          },
        },
      ],
    },

    {
      id: 'khlong',
      name: { en: 'Khlong Bang Luang', zh: '邦銮运河' },
      kind: 'street',
      photo: 'khlong-bang-luang',
      desc: {
        en: 'A wooden boardwalk runs along the canal past teak houses on stilts, each with its front room open to the water. The canal is green and slow, and the fish under the temple landing are as long as your arm.',
        zh: '一条木栈道沿着运河往前延伸，两旁是踩着木桩的柚木老屋，家家的前厅都朝水面敞着。运河是绿的，流得很慢，寺庙码头底下的鱼有胳膊那么长。',
      },
      descBy: {
        morning: {
          en: 'A vendor paddles past with a boat full of noodles, pot steaming at her knees. Shutters are being folded back along the boardwalk, and someone is watering orchids that hang in coconut husks.',
          zh: '一位阿姨划着满载面条的小船经过，汤锅就在膝盖边冒着热气。栈道沿路的木板门正一扇扇折起来，有人在给吊在椰壳里的兰花浇水。',
        },
        afternoon: {
          en: 'The boards are hot through your soles. Everything alive has found shade: dogs under benches, grandmothers in doorways, children in the canal itself.',
          zh: '木板烫得透过鞋底都觉得出来。凡是活物都找到了阴凉：狗在长凳下，奶奶们在门洞里，孩子们干脆泡在河里。',
        },
        sunset: {
          en: 'Long-tail boats come home trailing a rooster tail of spray, and the wake slaps under the houses long after the engine has gone. The water turns gold, then green again.',
          zh: '长尾船拖着一道公鸡尾巴似的水花回家，引擎声走远了，浪还在屋子底下拍。水面变成金色，又慢慢绿回去。',
        },
        evening: {
          en: 'The canal goes dark early. There are televisions in the open front rooms, a smell of mosquito coils, and frogs starting up under the boardwalk.',
          zh: '运河这边天黑得早。敞着门的前厅里亮着电视，有蚊香的味道，栈道底下的青蛙开始叫了。',
        },
      },
      descWeather: {
        rain: {
          en: 'Rain rattles on the tin roofs and stipples the canal. The houses were built for exactly this; you stand under deep eaves and watch the water rise a finger’s width.',
          zh: '雨打在铁皮屋顶上噼啪作响，把河面点得密密麻麻。这些房子本来就是为这种天气盖的；你站在深深的屋檐下，看水涨了一指宽。',
        },
      },
      ambience: 'river',
      ambienceBy: { evening: 'tropical', night: 'night-quiet' },
      map: { x: 16, y: 60 },
      links: [
        { to: 'bts', mode: 'metro', minutes: 30, fare: 40, ride: 'skytrain' },
        { to: 'shack', mode: 'walk', minutes: 6 },
      ],
      hotspots: [
        {
          id: 'artist-house',
          x: 40, y: 46,
          label: { en: 'The Artist’s House', zh: '艺术家之家' },
          text: {
            en: 'A two-storey wooden house, older than anyone living on the canal, turned into a gallery and café. In its back courtyard stands a brick stupa from the Ayutthaya period, built before Bangkok was a capital, with the house politely wrapped around it.',
            zh: '一栋两层木屋，比运河边任何一位在世的居民都老，如今改成了画廊和咖啡馆。后院里立着一座大城王朝时期的砖塔，比曼谷成为都城还早，木屋客客气气地绕着它盖了一圈。',
          },
        },
        {
          id: 'statues',
          x: 56, y: 54,
          label: { en: 'A figure on the edge', zh: '坐在岸边的人影' },
          text: {
            en: 'A man painted white from head to toe sits on the boardwalk with his legs dangling over the water. He is a statue. So is the red one further along. Children sit next to them to have their photograph taken, in the same pose.',
            zh: '一个从头白到脚的人坐在栈道边，两条腿垂在水面上。那是座雕塑。再往前那个红色的也是。孩子们挨着它们坐下，摆出同样的姿势拍照。',
          },
        },
        {
          id: 'catfish',
          x: 78, y: 62,
          label: { en: 'The water below the landing', zh: '码头底下的水面' },
          culture: 'khlong',
          text: {
            en: 'Throw in a handful of pellets and the canal erupts: hundreds of striped catfish, mouths open, climbing over one another. Nobody fishes in front of a temple, so the fish here have grown old, fat and completely without fear.',
            zh: '撒一把鱼食下去，河面立刻炸开：几百条鲶鱼张着嘴，你压我我压你地往上涌。寺庙门前的水域没人捕鱼，所以这里的鱼个个活得又老又肥，天不怕地不怕。',
          },
        },
      ],
    },

    {
      id: 'shack',
      name: { en: 'Uncle Daeng’s coffee landing', zh: '阿丹伯的水边咖啡摊' },
      kind: 'food',
      photo: 'khlong-coffee',
      hidden: true,
      desc: {
        en: 'Past the last painted statue the boardwalk narrows to two planks and ends at a tin-roofed landing with three tables, a kettle and a radio. There is no sign. There has never needed to be one.',
        zh: '过了最后一座彩色雕塑，栈道窄成两块木板，尽头是一个铁皮顶的小码头，三张桌子，一把水壶，一台收音机。没有招牌，也从来用不着招牌。',
      },
      descBy: {
        morning: {
          en: 'Three old men are already here with the newspaper divided between them. Uncle Daeng pours coffee through a cloth sock into glasses, and the canal light wobbles on the underside of the roof.',
          zh: '三位老先生已经到了，一份报纸拆成三份各看各的。阿丹伯用布袋滤着咖啡往玻璃杯里倒，河面的反光在铁皮顶的里侧晃来晃去。',
        },
        afternoon: {
          en: 'The radio is playing luk thung, country songs about leaving home. A long-tail boat slows as it passes, the driver lifts two fingers, and a bag of iced coffee is handed across the gap without the boat ever stopping.',
          zh: '收音机里放着泰国乡村歌谣，唱的都是离家的事。一条长尾船经过时放慢了速度，船夫竖起两根手指，一袋冰咖啡就隔着水递了过去，船自始至终没停。',
        },
      },
      descWeather: {
        rain: {
          en: 'The rain on the tin roof is so loud that conversation stops, and everybody just watches the canal jump. Uncle Daeng turns the radio up, loses, and turns it off.',
          zh: '雨砸在铁皮顶上响得没法说话，大家索性都看着河面乱跳。阿丹伯把收音机调大了声，还是输了，干脆关掉。',
        },
      },
      ambience: 'tropical',
      open: {
        from: 7, to: 17,
        closedNote: {
          en: 'The kettle is cold and the stools are stacked. Uncle Daeng opens at seven and goes home when the coffee runs out or the light does.',
          zh: '水壶是凉的，凳子摞起来了。阿丹伯早上七点开张，咖啡卖完或者天色暗了就回家。',
        },
      },
      map: { x: 9, y: 73 },
      links: [{ to: 'khlong', mode: 'walk', minutes: 6 }],
      hotspots: [
        {
          id: 'oliang',
          x: 40, y: 52,
          label: { en: 'Order what the old men are having', zh: '点一杯老先生们喝的' },
          effects: [
            { t: 'spend', amount: 25 },
            { t: 'time', minutes: 20 },
            {
              t: 'note',
              text: {
                en: 'Drank oliang on a canal landing in Thonburi. Black, sweet, a little smoky, 25 baht. Nobody asked where I was from for at least ten minutes.',
                zh: '在吞武里的运河小码头上喝了一杯oliang。又黑又甜，带点烟熏味，25铢。足足十分钟没有人问我是哪里来的。',
              },
            },
          ],
          text: {
            en: 'It is oliang: coffee roasted dark with grains and sugar, strained through a cloth sock, poured over ice and sweetened without asking you. It comes with a second glass, of weak tea, for free. That is the chaser.',
            zh: '这是oliang：咖啡豆掺着谷物和糖一起深烘，用布袋滤出来，浇在冰上，甜度不跟你商量。旁边还免费附一杯淡茶，那是喝完咖啡清口用的。',
          },
        },
        {
          id: 'radio',
          x: 62, y: 44,
          label: { en: 'The radio on the shelf', zh: '架子上的收音机' },
          text: {
            en: 'A grey radio held together with a rubber band, older than the kettle. It has one station. Uncle Daeng says it has more, but he sees no reason to go looking for them.',
            zh: '一台用橡皮筋捆着的灰色收音机，年纪比水壶还大。它只收一个台。阿丹伯说其实能收更多，但他觉得没必要去找。',
          },
        },
        {
          id: 'boat-post',
          x: 22, y: 62,
          label: { en: 'A post with rope marks', zh: '勒出绳痕的木桩' },
          text: {
            en: 'The mooring post is worn into a waist where sixty years of ropes have gone round it. Until the road came, everything the house needed arrived here: rice, charcoal, the doctor, the bride.',
            zh: '系船的木桩被六十年的缆绳磨出了一道“腰”。马路修通以前，这户人家需要的一切都是从这儿上岸的：米、炭、医生，还有新娘。',
          },
        },
      ],
    },
  ],

  /* ───────────────────────── people ───────────────────────── */

  npcs: [
    {
      id: 'pa-lek',
      name: { en: 'Pa Lek', zh: '叻姨（Pa Lek）' },
      role: { en: 'Cook of one dish, thirty-one years', zh: '只做一道菜的掌勺人，三十一年' },
      bio: {
        en: 'Came from Suphan Buri at nineteen to sew shirts and has fried holy basil with pork at the same spot in the lane since 1994. “Pa” means auntie; “Lek” means small. She is neither shy nor quiet.',
        zh: '十九岁从素攀武里来曼谷车衬衫，一九九四年起在巷子里同一个位置炒打抛猪肉。“Pa”是阿姨，“Lek”是小的意思。她本人既不怕生，嗓门也不小。',
      },
      voice: 'Loud, teasing, motherly; short sentences fired over the noise of a wok; strong opinions about food stated as facts; calls the player "luk" (child).',
      where: [{ loc: 'soi', slots: ['morning', 'afternoon', 'sunset', 'evening'], x: 58, y: 50 }],
      greet: {
        first: {
          en: 'Sawatdee kha! You, yes, you with the red face. Kin khao rue yang? Have you eaten? No? Sit. There is one dish. You will like it.',
          zh: '萨瓦迪卡！你，对，就是脸晒红的那位。Kin khao rue yang？吃饭了没？没有？坐。我这儿只有一道菜，你会喜欢的。',
        },
        again: [
          {
            en: 'Ah, my customer from far away! Same stool. I kept it warm. Well, the sun kept it warm.',
            zh: '哟，我那位远道来的客人！还是那张凳子，我给你热着呢。好吧，是太阳热的。',
          },
          {
            en: 'You came back, so yesterday was not too spicy. Today I add one more chilli. Only one. We go slowly.',
            zh: '你又来了，说明上回不算太辣。今天多加一个辣椒，就一个。咱们慢慢来。',
          },
          {
            en: 'Luk! You are thinner than last time. It is this heat. Sit down before you disappear.',
            zh: '孩子！你比上回瘦了，都是这天气闹的。快坐下，再站着人就没了。',
          },
        ],
        bySlot: {
          morning: {
            en: 'Early! The wok is hot, the basil came at six. You get the first plate, and the first plate is lucky.',
            zh: '这么早！锅热了，罗勒是早上六点送来的。你吃头一盘，头一盘有福气。',
          },
          evening: {
            en: 'Evening, luk. Sit close to the fan. I close when the pork is finished, and the pork is nearly finished.',
            zh: '晚上好啊孩子。坐风扇边上。猪肉卖完我就收摊，眼看就要卖完了。',
          },
        },
        rain: {
          en: 'Come under, come under! Thai rain is angry but it does not last. Like my husband. Sit, eat, it will be finished before you are.',
          zh: '快进来，快进来！泰国的雨脾气大，可是长不了，跟我老公一个样。坐下吃，你还没吃完它就停了。',
        },
      },
      topics: [
        {
          id: 'dish',
          ask: { en: 'What is the one dish?', zh: '那一道菜是什么？' },
          keywords: ['dish', 'cook', 'food', 'eat', 'kra pao', 'basil', 'menu', '菜', '吃', '打抛', '罗勒', '菜单'],
          reply: [
            {
              en: 'Pad kra pao moo. Minced pork, garlic, chillies, holy basil, on rice, fried egg on top. Thirty-one years. I have not changed anything except the gas bottle.',
              zh: '打抛猪肉饭。猪肉末、蒜、辣椒、圣罗勒，盖在饭上，顶上一个煎蛋。三十一年了，除了煤气罐，我什么都没换过。',
            },
            {
              en: 'In Thailand, when you do not know what to order, you order kra pao. It is the answer to the question “what do you want to eat?” when the true answer is “I don’t know”.',
              zh: '在泰国，不知道点什么的时候就点打抛饭。人家问“想吃什么”，你心里其实是“不知道”，嘴上就说打抛饭。',
            },
          ],
          quote: {
            en: 'I have not changed anything except the gas bottle.',
            zh: '除了煤气罐，我什么都没换过。',
          },
          follow: [
            {
              id: 'dish-one',
              ask: { en: 'Why only one dish?', zh: '为什么只做一道？' },
              keywords: ['why', 'one', 'only', 'bored', '为什么', '一道', '只', '腻'],
              reply: [
                {
                  en: 'If I cook ten dishes, I cook ten dishes okay. I cook one dish, so my hand knows it. I can talk to you, watch television and shout at the ice boy, and the hand does not make a mistake.',
                  zh: '我要是做十道菜，十道都只能算凑合。我只做一道，手就记住了。我可以一边跟你说话，一边看电视，一边骂送冰的小子，手上一点不会错。',
                },
                {
                  en: 'Bored? Luk, people are never the same. The dish is the same. That is enough change for me.',
                  zh: '腻？孩子，来吃的人天天不一样，菜一样就行了。对我来说这点变化足够了。',
                },
              ],
            },
            {
              id: 'dish-beans',
              ask: { en: 'I have seen it with long beans and onion elsewhere.', zh: '我在别处见过加长豆角和洋葱的。' },
              keywords: ['beans', 'onion', 'vegetable', 'carrot', 'corn', '豆角', '洋葱', '蔬菜', '玉米'],
              reply: [
                {
                  en: 'Aiii. Do not say this in front of my wok. Long beans are for a cook who wants to sell you less pork.',
                  zh: '哎哟，别当着我的锅说这种话。放长豆角的，都是想少给你几口肉的厨子。',
                },
                {
                  en: 'And it must be kra pao, holy basil. Small leaf, a little hairy, smells like pepper and clove. If the leaf is big and shiny and smells sweet, that is horapha, a different plant. Nice in green curry. Not in my dish.',
                  zh: '还有，一定得是kra pao，圣罗勒。叶子小，带点绒毛，闻着像胡椒和丁香。要是叶子又大又亮、闻着发甜，那是horapha，九层塔，另一种东西。放绿咖喱里不错，放我这道菜里不行。',
                },
              ],
              quote: {
                en: 'Long beans are for a cook who wants to sell you less pork.',
                zh: '放长豆角的，都是想少给你几口肉的厨子。',
              },
            },
          ],
        },
        {
          id: 'spicy',
          ask: { en: 'How spicy is it?', zh: '有多辣？' },
          keywords: ['spicy', 'hot', 'chilli', 'chili', 'pet', 'mild', '辣', '辣椒', '不辣', '微辣'],
          reply: [
            {
              en: 'For Thai people, ten chillies. For you, first day, three. You say “pet noi”, a little spicy. I look at your face and decide the real number myself.',
              zh: '泰国人吃，十个辣椒。你头一天来，三个。你就说“pet noi”，微辣。至于到底放几个，我看看你的脸再定。',
            },
            {
              en: 'These are prik khi nu, the small ones. Small chilli, big mouth. Same as me.',
              zh: '这是prik khi nu，小米辣。个头小，口气大，跟我一样。',
            },
          ],
          follow: [
            {
              id: 'spicy-none',
              ask: { en: 'Can you make it with no chilli at all?', zh: '可以完全不放辣吗？' },
              keywords: ['no chilli', 'not spicy', 'mai pet', 'without', '不放', '免辣', '一点不辣'],
              reply: [
                {
                  en: '“Mai pet”? I can. But then it is pork with leaves, and I will be a little sad the whole afternoon.',
                  zh: '“Mai pet”，不要辣？可以是可以，不过那就成了猪肉炒叶子，我一下午心里都会有点不是滋味。',
                },
                {
                  en: 'One chilli. A baby eats one chilli. And the egg yolk is the fire brigade: break it on the rice when you need help.',
                  zh: '放一个吧，小娃娃都能吃一个。蛋黄就是消防队，顶不住了就把它戳破拌进饭里。',
                },
              ],
            },
          ],
        },
        {
          id: 'story',
          ask: { en: 'How did you end up cooking here?', zh: '你是怎么到这儿来炒菜的？' },
          keywords: ['story', 'start', 'history', 'life', 'years', 'before', 'suphan', '故事', '以前', '开始', '多少年', '素攀'],
          reply: [
            {
              en: 'I came from Suphan Buri at nineteen. There was a shirt workshop in that building, where the coffee shop is now. Twenty girls, twenty sewing machines, one fan.',
              zh: '我十九岁从素攀武里来的。那栋楼里以前是个做衬衫的作坊，就是现在开咖啡店的那间。二十个姑娘，二十台缝纫机，一把风扇。',
            },
            {
              en: 'I was a bad sewer. But at lunch I cooked for the girls on one gas ring, and they paid me five baht each. In ’94 the workshop closed, and the girls said: Lek, do not go home. Just move the wok outside.',
              zh: '我车衣服的手艺很差。可是中午我用一个煤气灶给姐妹们做饭，她们一人给我五铢。九四年作坊关了，姐妹们说：阿叻，别回老家，把锅搬到门口来就行了。',
            },
            {
              en: 'So I moved the wok four metres. That is my whole career. Four metres.',
              zh: '我就把锅往外挪了四米。我这辈子的事业就是这个，四米。',
            },
          ],
          quote: {
            en: 'I moved the wok four metres. That is my whole career.',
            zh: '我把锅往外挪了四米。我这辈子的事业就是这个。',
          },
          follow: [
            {
              id: 'story-family',
              ask: { en: 'Do you have family in Bangkok?', zh: '你家里人也在曼谷吗？' },
              keywords: ['family', 'husband', 'daughter', 'children', 'kids', '家人', '老公', '女儿', '孩子'],
              reply: [
                {
                  en: 'My husband drove the number 1 bus for twenty-six years, up and down this road. Now he is retired and drives me crazy instead. He cuts the garlic. He is slow, but he is free.',
                  zh: '我老公开了二十六年1路车，就在这条路上来来回回。现在退休了，改成天天气我。蒜是他剥的，手慢，不过不用给工钱。',
                },
                {
                  en: 'My daughter is an accountant in a glass tower on Sathorn Road. Every Friday she eats here, and every Friday she says, “Mae, now my hair smells of basil in the meeting.” I say: good, they will know whose daughter you are.',
                  zh: '我女儿在沙吞路的玻璃大楼里当会计。每个星期五来我这儿吃饭，每个星期五都说：“妈，我开会的时候头发上全是罗勒味。”我说：好啊，让他们知道你是谁家的女儿。',
                },
              ],
            },
          ],
        },
        {
          id: 'table',
          ask: { en: 'What are the four jars on the table?', zh: '桌上这四个小罐是什么？' },
          keywords: ['jars', 'table', 'condiments', 'sugar', 'fish sauce', 'spoon', 'fork', 'chopsticks', '罐', '调料', '糖', '鱼露', '勺子', '叉子', '筷子'],
          effects: [{ t: 'culture', id: 'table' }],
          reply: [
            {
              en: 'Khrueang prung. Sugar, dried chilli, fish sauce with fresh chillies, vinegar with chillies. Sweet, hot, salty, sour. The cook makes the dish; you finish it.',
              zh: 'Khrueang prung，调味四件套。白糖、干辣椒面、泡着鲜辣椒的鱼露、泡着辣椒的醋。甜、辣、咸、酸。厨子把菜做出来，最后一步归你。',
            },
            {
              en: 'But taste first! If you put fish sauce before you taste, it is like correcting someone before they have spoken.',
              zh: '不过要先尝！还没尝就倒鱼露，等于人家还没开口你就纠正人家。',
            },
          ],
          follow: [
            {
              id: 'table-spoon',
              ask: { en: 'And I eat with the spoon?', zh: '那我是用勺子吃？' },
              keywords: ['spoon', 'fork', 'chopsticks', 'how', 'eat', '勺', '叉', '筷子', '怎么吃'],
              reply: [
                {
                  en: 'Spoon in the right hand, fork in the left. The fork is only a pusher; it never goes in your mouth. The spoon cuts the egg, mixes the rice, does everything.',
                  zh: '右手拿勺，左手拿叉。叉子只管把饭菜推上勺，不进嘴。切蛋、拌饭，全是勺子的活儿。',
                },
                {
                  en: 'Chopsticks are for noodles. If you ask me for chopsticks for rice, I will give them to you, and then I will watch. It is my entertainment.',
                  zh: '筷子是吃面条用的。你要是问我要筷子吃饭，我给，然后我就在旁边看着，这是我的娱乐节目。',
                },
              ],
            },
          ],
        },
        {
          id: 'heat',
          ask: { en: 'How do you stand over a wok in this heat?', zh: '这么热的天，你怎么受得了守着一口锅？' },
          keywords: ['heat', 'hot', 'weather', 'april', 'season', 'summer', 'songkran', '热', '天气', '四月', '季节', '泼水节', '宋干'],
          reply: [
            {
              en: 'Bangkok has three seasons, luk. Hot, very hot, and hot with rain. Now is very hot. In front of the wok it is very hot plus the wok.',
              zh: '孩子，曼谷有三个季节：热、很热、又热又下雨。现在是很热。站在锅前面，就是很热再加一口锅。',
            },
            {
              en: 'I do not fight it. I drink water with ice, I put powder on my neck, and I do not move fast unless something is burning.',
              zh: '我不跟它较劲。喝冰水，脖子上扑点爽身粉，除非锅里有东西要糊，否则绝不快走一步。',
            },
          ],
          follow: [
            {
              id: 'heat-songkran',
              ask: { en: 'Will you work during Songkran?', zh: '泼水节你还出摊吗？' },
              keywords: ['songkran', 'holiday', 'festival', 'water', 'new year', '泼水节', '宋干', '过年', '放假', '休息'],
              effects: [{ t: 'culture', id: 'songkran' }],
              reply: [
                {
                  en: 'No! Four days closed. It is the only time in the year the wok is cold. I go to Suphan Buri and pour water on my mother’s hands. She is eighty-eight. She blesses me and then tells me I am too fat.',
                  zh: '不出！歇四天。一年里只有这几天我的锅是凉的。我回素攀武里，给我妈的手上浇水祈福。她八十八了，先祝福我一通，然后说我太胖。',
                },
                {
                  en: 'Then my nephews throw a bucket of ice water at my back. I am fifty-six years old in that family and still nobody respects me.',
                  zh: '接着我那几个侄子就往我背上泼一整桶冰水。我在那个家里都五十六岁了，还是没人把我当回事。',
                },
              ],
            },
          ],
        },
        {
          id: 'change',
          ask: { en: 'Has the lane changed much?', zh: '这条巷子变化大吗？' },
          keywords: ['change', 'lane', 'soi', 'neighbourhood', 'tourists', 'condo', 'coffee', 'old', '变化', '巷子', '游客', '公寓', '咖啡', '以前'],
          reply: [
            {
              en: 'The workshop is a coffee shop. Coffee, one hundred and twenty baht. My kra pao is sixty and it comes with an egg. I do not understand the world, I only cook in it.',
              zh: '作坊变成咖啡店了。一杯咖啡一百二十铢。我的打抛饭六十，还带一个蛋。这个世界我是看不懂了，我只管在里头炒菜。',
            },
            {
              en: 'On the big road they tell the carts to move, then to come back, then to move again. Here inside the soi nobody tells us anything. A soi takes care of itself.',
              zh: '大马路上的摊子，上头一会儿让搬走，一会儿让回来，一会儿又让搬。巷子里面没人来管。巷子自己管自己。',
            },
          ],
          follow: [
            {
              id: 'change-tourists',
              ask: { en: 'Do you mind visitors like me?', zh: '像我这样的游客，你会嫌烦吗？' },
              keywords: ['tourists', 'foreigners', 'farang', 'visitors', 'mind', '游客', '外国人', '烦'],
              reply: [
                {
                  en: 'Why? You eat, you pay, you say aroi. A perfect person.',
                  zh: '嫌什么？你吃，你付钱，你说aroi（好吃）。完美的人就是这样的。',
                },
                {
                  en: 'Only one thing. Some people take a photo of my wok for five minutes and then buy nothing. The wok is not a temple, luk. It has a price.',
                  zh: '只有一样。有的人对着我的锅拍五分钟照，然后什么也不买。孩子，这口锅不是寺庙，它是要收钱的。',
                },
              ],
            },
          ],
        },
        {
          id: 'recommend',
          ask: { en: 'Where else should I eat in Bangkok?', zh: '在曼谷我还该去哪儿吃？' },
          keywords: ['recommend', 'where', 'else', 'eat', 'chinatown', 'yaowarat', 'mango', 'dessert', '推荐', '哪里', '唐人街', '耀华力', '芒果', '甜品'],
          reply: [
            {
              en: 'At night, Yaowarat. Chinatown. Go hungry, eat a little at five places, not a lot at one. Take the number 1 bus from the corner, eight baht. Tell the driver Pa Lek says hello; he will not know me, but say it.',
              zh: '晚上去耀华力，唐人街。饿着肚子去，五家各吃一点，别在一家吃撑。到路口坐1路车，八铢。跟司机说叻姨向他问好；他不认识我，不过你还是说一声。',
            },
            {
              en: 'And now is mango season. Nam dok mai, the long yellow one. The lady with the glass cart does it with sticky rice. In April you eat it every day. In June you will be sorry if you did not.',
              zh: '还有，现在是芒果季。Nam dok mai，长长的黄色那种，叫水仙芒。推玻璃车的那位大姐拿它配糯米饭。四月要天天吃，不然到了六月你会后悔。',
            },
          ],
        },
        {
          id: 'egg',
          ask: { en: 'What is the secret of the egg?', zh: '这个煎蛋有什么秘诀？' },
          keywords: ['egg', 'secret', 'recipe', 'how', 'fried', 'khai dao', '蛋', '煎蛋', '秘诀', '做法', '配方'],
          if: { minMet: 1 },
          reply: [
            {
              en: 'Ha. You came back, so I tell you. Khai dao, “star egg”. A lot of oil, more than you think is polite. Very hot. The egg goes in and the edge must scream.',
              zh: '哈。看在你回头客的份上，告诉你。Khai dao，“星星蛋”。油要多，多到你觉得不像话。火要大。蛋一下锅，边儿上得吱哇乱叫。',
            },
            {
              en: 'Then I spoon the oil over the top, three times. Brown lace outside, yolk still soft. Twenty seconds. If you walk away to answer the phone, start again.',
              zh: '然后用勺子舀油往上浇，三遍。外圈焦成一圈蕾丝，蛋黄还是软的。二十秒。中间要是走开接个电话，那就重来吧。',
            },
          ],
          follow: [
            {
              id: 'egg-recipe',
              ask: { en: 'And the kra pao itself?', zh: '那打抛肉本身呢？' },
              keywords: ['recipe', 'kra pao', 'how', 'make', 'ingredients', '做法', '打抛', '怎么做', '材料'],
              reply: [
                {
                  en: 'Garlic and chillies, pounded, not chopped. Hot wok, pork, do not stir too much, let it catch. Fish sauce, a little dark soy, a little sugar. Basil last, with the fire already off.',
                  zh: '蒜和辣椒要舂，不能切。锅烧热，下肉末，别老翻，让它粘一粘锅。鱼露，一点老抽，一点糖。罗勒最后放，那时候火已经关了。',
                },
                {
                  en: 'Now you know everything, and at home it will still not taste the same. This wok is thirty-one years old. You cannot buy that part.',
                  zh: '现在你全知道了，可回家照做，味道还是不一样。这口锅三十一岁了，这一样你买不到。',
                },
              ],
              quote: {
                en: 'This wok is thirty-one years old. You cannot buy that part.',
                zh: '这口锅三十一岁了，这一样你买不到。',
              },
            },
          ],
        },
      ],
      fallback: [
        {
          en: 'Luk, I know pork, basil and the people of this lane. Ask me one of those.',
          zh: '孩子，我懂的就是猪肉、罗勒和这条巷子里的人。你从这三样里挑一样问。',
        },
        {
          en: 'Hm? The wok is too loud. Ask me again when you have a plate in front of you.',
          zh: '嗯？锅太吵了没听清。等你面前有盘饭了再问我。',
        },
        {
          en: 'That is a question for somebody who went to university. My daughter comes on Friday.',
          zh: '这个问题得问上过大学的人。我女儿星期五来。',
        },
      ],
      farewell: [
        {
          en: 'Go, go. Walk on the shady side. And drink water, not only beer!',
          zh: '去吧去吧。走有树荫的那一边。还有，喝水，别光喝啤酒！',
        },
        {
          en: 'Chok dee, luk. Good luck. Tomorrow, same stool.',
          zh: 'Chok dee，祝你好运，孩子。明天还是这张凳子。',
        },
        {
          en: 'If it rains, come back. Rain is a good reason for a second plate.',
          zh: '下雨了就回来。下雨是吃第二盘的好理由。',
        },
      ],
    },

    {
      id: 'chat',
      name: { en: 'Phi Chat', zh: '阿查哥（Phi Chat）' },
      role: { en: 'Motorbike taxi driver, vest number 14', zh: '摩的司机，14号背心' },
      bio: {
        en: 'From a rice village in Roi Et. Has carried office workers from the Skytrain stairs to the ends of the lanes for twenty years, and has been going home “next year” for twelve of them.',
        zh: '黎逸府一个种稻的村子里出来的。二十年来把上班族从轻轨楼梯口送到各条巷子深处，其中有十二年一直说“明年就回老家”。',
      },
      voice: 'Easygoing Isan drawl, dry jokes delivered with a straight face, says "sabai sabai" a lot, proud of his home province and of never having dropped a passenger.',
      where: [
        { loc: 'bts', slots: ['dawn', 'morning', 'afternoon', 'sunset'], x: 40, y: 56 },
        { loc: 'soi', slots: ['evening'], x: 86, y: 46 },
      ],
      greet: {
        first: {
          en: 'Motorcy? Where you go? … Ah, you are only looking. Okay. Looking is free. Sit, the bench is in the shade.',
          zh: '坐摩的吗？去哪儿？……哦，你只是看看。行，看看不要钱。坐吧，这条凳子在阴凉里。',
        },
        again: [
          {
            en: 'My friend who walks! Still walking? In this heat? You are stronger than a buffalo or more stubborn, I cannot tell.',
            zh: '我那位爱走路的朋友！还在走？这么热的天？你不是比水牛壮，就是比水牛倔，我分不出来。',
          },
          {
            en: 'Hello again. Number 14 remembers you. Number 14 remembers everybody, it is bad for my head.',
            zh: '又见面了。14号记得你。14号谁都记得，脑子都快装不下了。',
          },
          {
            en: 'Sabai dee mai? You look less lost than last time. Bangkok is working on you.',
            zh: 'Sabai dee mai？你好吗？你看着没上回那么找不着北了，曼谷正在把你磨出来。',
          },
        ],
        bySlot: {
          dawn: {
            en: 'Early bird. This is the good hour: the road is empty, the air is soft, and I have not yet argued with a bus.',
            zh: '起得早啊。这是最好的钟点：路上空，风是软的，我今天还没跟公交车吵过架。',
          },
          evening: {
            en: 'Vest is off, I am a normal man now. I am eating. Sit, sit. Pa Lek, one more stool!',
            zh: '背心脱了，现在我是个普通人，正吃饭呢。坐，坐。叻姨，加张凳子！',
          },
        },
        rain: {
          en: 'Come under the stairs. When it rains like this, nobody wants a motorbike for ten minutes. Then everybody wants one at the same time.',
          zh: '到楼梯底下来。雨下成这样，头十分钟没人要坐摩的，过后所有人又同时要坐。',
        },
      },
      topics: [
        {
          id: 'job',
          ask: { en: 'How does a motorbike taxi stand work?', zh: '摩的站是怎么运作的？' },
          keywords: ['job', 'work', 'motorbike', 'taxi', 'win', 'vest', 'fare', 'stand', '工作', '摩的', '摩托', '背心', '价钱', '车费'],
          reply: [
            {
              en: 'We call the stand a “win”. Every driver has a vest with a number, and we go in a queue. Front of the bench takes the next customer. No fighting, no choosing.',
              zh: '我们管这种站叫“win”。每个司机一件带号码的背心，按顺序排队，坐在凳子最前头的接下一位客人。不抢，也不挑。',
            },
            {
              en: 'The train is the big river, okay? But the sois are long, and nobody walks one kilometre in this sun wearing office shoes. So we are the small canals. Ten baht, twenty baht, to your door.',
              zh: '轻轨是大河，对吧？可是巷子深，没人愿意穿着上班的皮鞋在这种太阳底下走一公里。我们就是那些小水沟。十铢、二十铢，送到家门口。',
            },
          ],
          follow: [
            {
              id: 'job-danger',
              ask: { en: 'Isn’t it dangerous, between the cars?', zh: '在车缝里钻，不危险吗？' },
              keywords: ['danger', 'dangerous', 'traffic', 'accident', 'safe', 'helmet', '危险', '车祸', '安全', '头盔', '堵车'],
              reply: [
                {
                  en: 'Twenty years, I never dropped a customer. I lost one mirror to a bus in 2011. I still think about that mirror.',
                  zh: '二十年了，我没摔过一个客人。二〇一一年被公交车刮掉过一面后视镜，我到现在还惦记着那面镜子。',
                },
                {
                  en: 'The real experts are the office ladies. They sit sideways because of the skirt, phone in one hand, iced coffee in the other, not holding anything. I go around a corner and they do not spill one drop. I should pay them.',
                  zh: '真正的高手是那些上班的小姐。穿裙子所以侧着坐，一手手机，一手冰咖啡，什么也不扶。我拐个弯，她们一滴都不洒。该我给她们钱才对。',
                },
              ],
              quote: {
                en: 'I lost one mirror to a bus in 2011. I still think about that mirror.',
                zh: '二〇一一年被公交车刮掉过一面后视镜，我到现在还惦记着那面镜子。',
              },
            },
          ],
        },
        {
          id: 'home',
          ask: { en: 'Where are you from?', zh: '你是哪里人？' },
          keywords: ['from', 'home', 'isan', 'roi et', 'village', 'family', 'wife', 'son', '哪里人', '老家', '伊森', '黎逸', '村子', '家人', '儿子'],
          reply: [
            {
              en: 'Roi Et. Isan, the north-east. Nine hours by bus if the driver is brave. Flat land, rice, big sky. My wife and my boy are there with my mother.',
              zh: '黎逸府。伊森，东北部。司机胆子大的话，大巴九个钟头。地是平的，全是稻田，天特别大。我老婆和儿子在那边，跟我妈一起住。',
            },
            {
              en: 'Half of Bangkok is from Isan, you know. The taxi, the motorbike, the builder, the som tam lady. We built this city, and then we stand under it selling it lunch.',
              zh: '你知道吗，曼谷有一半人是伊森来的。开出租的、跑摩的的、盖楼的、卖青木瓜沙拉的大姐。这座城是我们盖起来的，盖完了我们又站在它底下卖午饭给它吃。',
            },
          ],
          quote: {
            en: 'We built this city, and then we stand under it selling it lunch.',
            zh: '这座城是我们盖起来的，盖完了我们又站在它底下卖午饭给它吃。',
          },
          follow: [
            {
              id: 'home-miss',
              ask: { en: 'What do you miss most?', zh: '你最想念什么？' },
              keywords: ['miss', 'homesick', 'quiet', 'mother', 'som tam', 'papaya', '想念', '想家', '安静', '妈妈', '青木瓜'],
              reply: [
                {
                  en: 'The dark. At home, night is really dark, and you can hear one frog from far away. Here the night is orange and I can hear four hundred air conditioners.',
                  zh: '黑。老家的夜是真的黑，老远一只青蛙叫都听得见。这儿的夜是橘黄色的，我听见的是四百台空调。',
                },
                {
                  en: 'And my mother’s som tam. With pla ra, the fermented fish. It smells like a problem and tastes like home.',
                  zh: '还有我妈舂的青木瓜沙拉，放pla ra的，就是发酵的臭鱼酱。闻着像出了什么事，吃着就是家的味道。',
                },
              ],
              follow: [
                {
                  id: 'home-somtam',
                  ask: { en: 'Is the som tam in Bangkok different?', zh: '曼谷的青木瓜沙拉不一样吗？' },
                  keywords: ['som tam', 'papaya', 'salad', 'different', 'pla ra', 'sweet', '青木瓜', '沙拉', '不一样', '甜'],
                  reply: [
                    {
                      en: 'What they make for visitors is tam Thai. Peanuts, palm sugar, dried shrimp. It is nice. It is almost a dessert.',
                      zh: '给游客做的那种叫tam Thai，放花生、棕榈糖、虾米。挺好吃的，差不多算甜品了。',
                    },
                    {
                      en: 'You eat it with sticky rice, with your fingers. Roll a small ball, dip it in the juice. If the lady asks “how many chillies”, the answer for you is one. I am serious. One.',
                      zh: '要配糯米饭，用手吃。捏一个小饭团，蘸盘底的汁。大姐要是问“放几个辣椒”，你的答案是一个。我说真的，一个。',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'songkran',
          ask: { en: 'Are you going home for Songkran?', zh: '泼水节你回老家吗？' },
          keywords: ['songkran', 'festival', 'water', 'new year', 'holiday', 'bus', '泼水节', '宋干', '过年', '放假', '回家'],
          effects: [{ t: 'culture', id: 'songkran' }],
          reply: [
            {
              en: 'Of course! Ticket from Mo Chit bus station, I bought it one month ago. Everybody goes home at the same time. For three days Bangkok is empty and you can drive across it in twenty minutes. Nobody sees this, because everybody who would enjoy it has left.',
              zh: '当然回！莫奇车站的票，我一个月前就买好了。所有人同一时间回家。那三天曼谷是空的，开车横穿全城只要二十分钟。可惜没人看得到，因为会为这事高兴的人都走光了。',
            },
            {
              en: 'My boy is nine. He will be standing at the side of the village road with a water gun from six in the morning, waiting for my bus. I get off the bus dry and I am wet before I say hello.',
              zh: '我儿子九岁。他会从早上六点起就端着水枪守在村口的路边，等我那班车。我下车的时候身上是干的，还没来得及打招呼就湿透了。',
            },
          ],
          quote: {
            en: 'I get off the bus dry and I am wet before I say hello.',
            zh: '我下车的时候身上是干的，还没来得及打招呼就湿透了。',
          },
        },
        {
          id: 'heat',
          ask: { en: 'How do you get through a day in this heat?', zh: '这么热，你一天是怎么熬过来的？' },
          keywords: ['heat', 'hot', 'weather', 'sun', 'rain', 'april', 'season', '热', '天气', '太阳', '下雨', '四月'],
          reply: [
            {
              en: 'Ron mak. Very hot. Long sleeves, so the sun does not touch the skin. Helmet, vest, and an engine between the knees. I am a chicken on a grill that also drives.',
              zh: 'Ron mak，热死了。穿长袖，不让太阳直接晒到皮肤。头盔、背心，两腿之间再夹个发动机。我就是烤架上的一只鸡，还得自己开车。',
            },
            {
              en: 'The trick is the stairs. Under the Skytrain stairs there is shade all day and a small wind. Why do you think every win in Bangkok is under some stairs?',
              zh: '窍门在楼梯。轻轨楼梯底下一整天都有阴凉，还有点穿堂风。不然你以为全曼谷的摩的站为什么都在楼梯底下？',
            },
          ],
          follow: [
            {
              id: 'heat-rain',
              ask: { en: 'And when the rain comes?', zh: '下起雨来怎么办？' },
              keywords: ['rain', 'storm', 'wet', 'poncho', 'flood', '雨', '暴雨', '雨衣', '淹水'],
              reply: [
                {
                  en: 'Before Songkran the rain is a visitor. It comes at four or five o’clock, shouts for half an hour, and goes home. You smell it first: hot road, then suddenly dust and something green.',
                  zh: '泼水节前的雨是来串门的。下午四五点到，嚷嚷半个钟头，回去了。你会先闻到它：晒烫的马路，忽然冒出一股尘土味，还带点青草气。',
                },
                {
                  en: 'I have a poncho under the seat. The customer does not. So the customer sits behind me and uses me as the umbrella. This is also included in the twenty baht.',
                  zh: '我座位底下有件雨衣，客人没有。所以客人就坐在我后面，拿我当伞。这项服务也包含在那二十铢里。',
                },
              ],
            },
          ],
        },
        {
          id: 'lizards',
          ask: { en: 'What should I see that tourists miss?', zh: '有什么是游客容易错过、你觉得该看的？' },
          keywords: ['see', 'recommend', 'tourists', 'miss', 'lizard', 'park', 'lumphini', 'where', '推荐', '看', '错过', '蜥蜴', '公园', '伦披尼'],
          reply: [
            {
              en: 'You want to see a dragon? Lumphini Park. Three stops on the train. Big lizards, two metres, walking around like they pay rent.',
              zh: '想看龙吗？伦披尼公园，轻轨三站地。大蜥蜴，两米长，在里头大摇大摆，好像交过房租似的。',
            },
            {
              en: 'But careful with the name. The real Thai word for that animal is also the worst thing you can call a person. So if you must say it, say “tua ngoen tua thong”: the silver-and-gold creature. Very polite. The lizard does not care, but the grandmother next to you does.',
              zh: '不过叫它名字要当心。这种动物在泰语里的本名，同时也是骂人最难听的一个词。非说不可的时候，就说“tua ngoen tua thong”，金银兽，非常文雅。蜥蜴无所谓，可你旁边的老奶奶有所谓。',
            },
          ],
          follow: [
            {
              id: 'lizards-when',
              ask: { en: 'When is the best time to go?', zh: '什么时候去最好？' },
              keywords: ['when', 'time', 'best', 'morning', 'dawn', '什么时候', '几点', '早上', '清晨'],
              reply: [
                {
                  en: 'Six in the morning. The old people are doing exercise, the lizards are warming up on the grass, and everybody respects everybody. By noon the lizards are in the water and the people are in the mall.',
                  zh: '早上六点。老人家在锻炼，蜥蜴趴在草地上晒暖，大家互相尊重。到了中午，蜥蜴都下了水，人都进了商场。',
                },
              ],
            },
          ],
        },
        {
          id: 'tuktuk',
          ask: { en: 'Should I take a tuk-tuk?', zh: '我该坐嘟嘟车吗？' },
          keywords: ['tuk-tuk', 'tuktuk', 'tuk', 'taxi', 'price', 'scam', 'bargain', '嘟嘟车', '出租车', '价格', '宰客', '讲价'],
          reply: [
            {
              en: 'One time, at night, yes. It is fun, it is loud, the lights are pretty, you will smell every kitchen on the road. Thai people take it when we have bought too many things at the market.',
              zh: '晚上坐一回，可以。好玩，吵，灯挺好看，一路上每家厨房的味道你都闻得到。我们泰国人是在菜市场买太多东西拿不动的时候才坐。',
            },
            {
              en: 'But the price is before you sit, not after. From here to Yaowarat, one hundred. If he says three hundred, you laugh like he told a joke, and he will laugh too, and then you say one hundred.',
              zh: '不过价钱要上车前讲好，不是下车后。从这儿到耀华力，一百铢。他要是开口三百，你就当他讲了个笑话，笑，他也会跟着笑，然后你说一百。',
            },
            {
              en: 'And if any driver says the temple is closed today but he knows a nice shop: the temple is open. The temple is always open.',
              zh: '还有，要是哪个司机跟你说今天寺庙关门，不过他知道一家不错的店：寺庙开着呢。寺庙永远开着。',
            },
          ],
        },
        {
          id: 'lottery',
          ask: { en: 'What are those tickets in your pocket?', zh: '你口袋里那些票是什么？' },
          keywords: ['lottery', 'tickets', 'numbers', 'lucky', 'luck', 'dream', 'win', '彩票', '号码', '运气', '梦', '中奖'],
          if: { slots: ['evening'] },
          reply: [
            {
              en: 'Lottery. The first and the sixteenth of every month, the whole country holds its breath at the same time.',
              zh: '彩票。每个月一号和十六号开奖，全国人民同一时间屏住呼吸。',
            },
            {
              en: 'How I choose the numbers? Last night Pa Lek dreamed about a snake. Snake is a five, a small snake. So today the whole soi bought tickets ending in five. If we win, this lane will have no food tomorrow, because nobody will come to work.',
              zh: '号码怎么选？昨晚叻姨梦见一条蛇。蛇是五，小蛇。所以今天整条巷子都买了尾数是五的。要是真中了，明天这条巷子就没饭吃了，因为没人来出摊。',
            },
          ],
          follow: [
            {
              id: 'lottery-won',
              ask: { en: 'Have you ever won?', zh: '你中过吗？' },
              keywords: ['won', 'win', 'ever', 'prize', 'money', '中过', '中奖', '奖金', '钱'],
              reply: [
                {
                  en: 'Two thousand baht, in 2016. I bought everybody at the win a beer, and then I had minus three hundred baht. That is the Isan way of being rich.',
                  zh: '二〇一六年中过两千铢。我请站上的兄弟一人一瓶啤酒，最后倒贴三百。伊森人发财就是这么个发法。',
                },
              ],
            },
          ],
        },
        {
          id: 'next-year',
          ask: { en: 'Will you stay in Bangkok for good?', zh: '你打算一直留在曼谷吗？' },
          keywords: ['stay', 'future', 'dream', 'plan', 'go home', 'retire', 'next year', '将来', '打算', '梦想', '回去', '明年'],
          if: { minMet: 1 },
          reply: [
            {
              en: 'No, no. Next year I go home. Buy a small pickup, grow rice, maybe some melons. That is the plan.',
              zh: '不不。明年我就回去。买辆小皮卡，种稻子，也许再种点瓜。计划就是这样。',
            },
            {
              en: '… I have said “next year” for twelve years. My wife does not laugh any more when I say it. She just says, “Yes, Chat. Send the money.”',
              zh: '……“明年”这两个字我说了十二年了。现在我一说，我老婆都不笑了，只回一句：“好的，阿查。把钱寄来。”',
            },
            {
              en: 'But the boy is nine. When he is twelve he will not wait at the road with a water gun any more. So maybe this time next year is really next year.',
              zh: '不过儿子九岁了。等他到了十二岁，就不会再端着水枪在路边等我了。所以这回的明年，说不定真的是明年。',
            },
          ],
          quote: {
            en: 'When he is twelve he will not wait at the road with a water gun any more.',
            zh: '等他到了十二岁，就不会再端着水枪在路边等我了。',
          },
        },
      ],
      fallback: [
        {
          en: 'Hmm. I know roads, not that. Ask me how to get somewhere.',
          zh: '嗯……我只认得路，这个不懂。你问我怎么去哪儿吧。',
        },
        {
          en: 'My English finishes about here. Sabai sabai. Ask me something easy.',
          zh: '我的英语差不多就到这儿了。Sabai sabai，放轻松，问点简单的。',
        },
        {
          en: 'You should ask number 9, he reads the newspaper. But number 9 is asleep.',
          zh: '这你得问9号，他看报纸。不过9号睡着了。',
        },
      ],
      farewell: [
        {
          en: 'Okay, my friend. When your feet are finished, you know where number 14 is.',
          zh: '好嘞朋友。哪天脚走废了，你知道14号在哪儿。',
        },
        {
          en: 'Go slowly. In Bangkok, the slow one arrives and the fast one sweats.',
          zh: '慢慢走。在曼谷，走得慢的人到了，走得快的人只落得一身汗。',
        },
        {
          en: 'Chok dee! And remember: one chilli.',
          zh: 'Chok dee，好运！还有，记住：一个辣椒。',
        },
      ],
    },

    {
      id: 'ploy',
      name: { en: 'Ploy', zh: '普洛伊（Ploy）' },
      role: { en: 'Architecture student, noodle stall heir', zh: '建筑系学生，粿汁摊的接班人' },
      bio: {
        en: 'Fourth-generation Yaowarat. Studies architecture at Chulalongkorn by day, ladles peppery broth at her family’s stall by night, and is writing her thesis on the shophouses she grew up in.',
        zh: '家里在耀华力已经是第四代。白天在朱拉隆功大学读建筑，晚上在自家摊子上舀胡椒汤，毕业论文写的就是她从小住的骑楼。',
      },
      voice: 'Quick, bright, slightly ironic English learned from YouTube; notices buildings before people; switches to kitchen shorthand when the stall is busy.',
      where: [
        { loc: 'yaowarat', slots: ['sunset', 'evening', 'night'], x: 60, y: 54 },
        { loc: 'lumphini', slots: ['afternoon'], x: 52, y: 58 },
      ],
      greet: {
        first: {
          en: 'Hi! One person? There’s a stool at the end, the red one that isn’t broken. I’m Ploy. If you can’t read the menu, don’t worry: there is basically one thing, in two sizes.',
          zh: '嗨！一位？最里头有张凳子，红色的、没坏的那张。我叫普洛伊。看不懂菜单没关系，其实就一样东西，分大小碗。',
        },
        again: [
          {
            en: 'Oh, it’s you! Same stool? My grandmother asked whether “the polite foreigner” was coming back. You have a reputation now.',
            zh: '啊，是你！还坐那张？我奶奶还问“那位有礼貌的外国客人”来不来。你现在可是有口碑的人了。',
          },
          {
            en: 'You survived the pepper. Most people come back for a second bowl just to prove something.',
            zh: '看来胡椒没把你打倒。大多数人回来吃第二碗，纯粹是为了争口气。',
          },
          {
            en: 'Hey! I drew this corner yesterday and put a small you on the red stool. For scale.',
            zh: '嘿！我昨天画了这个街角，在红凳子上画了个小小的你，当比例尺用。',
          },
        ],
        bySlot: {
          afternoon: {
            en: 'Oh! Hello. Sorry, I was half asleep. This tree is my office between lectures and the stall.',
            zh: '哎呀，你好。不好意思，我刚才半睡半醒的。下了课到出摊之前，这棵树就是我的办公室。',
          },
          night: {
            en: 'Late customer! Good, it’s calmer now, I can actually talk. Sit anywhere; at this hour all the stools are equal.',
            zh: '这么晚还有客人！正好，现在清静些，我总算能说上话了。随便坐，这个钟点凳子不分好坏。',
          },
        },
        rain: {
          en: 'Come in under the tarp, quick. Mind the edge, it collects water and then empties all at once on whoever deserves it.',
          zh: '快到篷布底下来。小心边上，那儿会兜一包水，然后一口气全倒在某个活该的人头上。',
        },
      },
      topics: [
        {
          id: 'stall',
          ask: { en: 'Is this your family’s stall?', zh: '这是你家的摊子吗？' },
          keywords: ['stall', 'family', 'noodles', 'kuay jap', 'business', 'grandfather', 'soup', '摊子', '家里', '粿汁', '面', '爷爷', '汤'],
          reply: [
            {
              en: 'Four generations. My great-grandfather sold kuay jap from a shoulder pole: pot on one end, bowls on the other. My grandfather got a cart. My father got a fridge. I got an Instagram account, which my grandmother thinks is a kind of tax.',
              zh: '四代了。我太爷爷是挑担子卖粿汁的，一头是锅，一头是碗。到我爷爷有了推车，到我爸有了冰箱，到我这儿有了Instagram账号。我奶奶以为那是一种税。',
            },
            {
              en: 'I’ve worked here since I was tall enough to see into the pot. Before that I washed spoons.',
              zh: '我从个子够得着看锅里那天起就在这儿干活了。在那之前，我负责洗勺子。',
            },
          ],
          follow: [
            {
              id: 'stall-kuayjap',
              ask: { en: 'What exactly is kuay jap?', zh: '粿汁到底是什么？' },
              keywords: ['kuay jap', 'what', 'noodles', 'pepper', 'broth', 'pork', '粿汁', '是什么', '胡椒', '汤', '脆皮肉'],
              reply: [
                {
                  en: 'Rice noodle sheets that curl up into little scrolls when they hit the water. Clear pork broth with a lot of white pepper. Crispy pork belly on top, and offal if you’re brave. I can leave that out, nobody will judge you. Except my grandmother.',
                  zh: '米浆做的粉片，一下锅就卷成一个个小卷轴。清的猪骨汤，白胡椒下得很重。上面盖脆皮烧肉，胆子大的可以加猪杂。不加也行，没人会说你。除了我奶奶。',
                },
                {
                  en: 'The pepper is the point. You sweat, the sweat dries, you feel cooler. It’s air conditioning from the inside. Teochew engineering.',
                  zh: '关键就在胡椒。吃得你出一身汗，汗一干，人反倒凉快了。这是从里往外吹的空调，潮州人的工程学。',
                },
              ],
              quote: {
                en: 'It’s air conditioning from the inside.',
                zh: '这是从里往外吹的空调。',
              },
            },
          ],
        },
        {
          id: 'study',
          ask: { en: 'What do you study?', zh: '你学的是什么？' },
          keywords: ['study', 'university', 'student', 'architecture', 'chula', 'thesis', 'school', '学', '大学', '学生', '建筑', '朱拉', '论文'],
          reply: [
            {
              en: 'Architecture, fourth year, at Chula. It’s a few stops away on the MRT, so I go from a studio with air conditioning and foam models to a pot of boiling soup in about twenty minutes. It keeps me humble.',
              zh: '建筑，大四，在朱拉。坐地铁没几站，所以我二十分钟之内就能从吹着空调做泡沫模型的工作室，转场到一锅滚汤面前。这样人不容易飘。',
            },
            {
              en: 'My thesis is on the shophouses of this street. I measure them. With a laser and a tape, and with a lot of aunties asking why a girl is photographing their drainpipe.',
              zh: '我的论文写的就是这条街的骑楼。我给它们量尺寸，用激光测距仪和卷尺，同时还得应付一大群阿姨追问：一个姑娘家为什么要拍她们家的排水管。',
            },
          ],
          follow: [
            {
              id: 'study-shophouse',
              ask: { en: 'What is special about a shophouse?', zh: '骑楼特别在哪儿？' },
              keywords: ['shophouse', 'building', 'special', 'house', 'narrow', 'design', '骑楼', '店屋', '房子', '特别', '窄', '设计'],
              reply: [
                {
                  en: 'It’s about four metres wide and very deep. Shop at the front, kitchen at the back, family upstairs, ancestors on a shelf near the ceiling. One building is a business, a home and a temple. Nobody commutes.',
                  zh: '面宽四米左右，进深很长。前面是铺面，后面是厨房，楼上住人，祖先供在靠近天花板的架子上。一栋楼既是生意，又是家，又是庙。没有人需要通勤。',
                },
                {
                  en: 'Look up next time, above the signs. You’ll see wooden shutters, plaster flowers, dates from the 1920s. Everyone looks at the food. The second floor is the most ignored museum in Bangkok.',
                  zh: '下回你抬头，往招牌上面看。有木百叶窗，有灰塑的花，有一九二几年的年份。大家都只顾着看吃的。这些房子的二楼，是全曼谷最没人看的博物馆。',
                },
              ],
              quote: {
                en: 'The second floor is the most ignored museum in Bangkok.',
                zh: '这些房子的二楼，是全曼谷最没人看的博物馆。',
              },
              follow: [
                {
                  id: 'study-future',
                  ask: { en: 'Are they being torn down?', zh: '它们在被拆掉吗？' },
                  keywords: ['torn', 'demolish', 'future', 'disappear', 'change', 'metro', 'rent', '拆', '消失', '将来', '变化', '地铁', '租金'],
                  reply: [
                    {
                      en: 'Some. The MRT station opened here in 2019 and everything within walking distance got more expensive in about a week. Most families rent, they don’t own, so the decision isn’t theirs.',
                      zh: '有一些。二〇一九年地铁站开到这儿，步行范围内的东西差不多一个星期就全涨了价。大多数人家是租的，不是自己的产权，拆不拆轮不到他们说话。',
                    },
                    {
                      en: 'A few have become hostels and cocktail bars. My classmates complain. I say: a bar keeps the shutters and the staircase. A car park keeps nothing.',
                      zh: '有几栋改成了青旅和鸡尾酒吧。我同学对此很有意见。我说：酒吧好歹留着百叶窗和楼梯，改成停车场可就什么都不剩了。',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'roots',
          ask: { en: 'Where did your family come from?', zh: '你家祖上是从哪里来的？' },
          keywords: ['family', 'chinese', 'china', 'teochew', 'roots', 'grandmother', 'history', 'chinatown', '祖上', '中国', '华人', '潮州', '奶奶', '历史', '唐人街'],
          reply: [
            {
              en: 'Near Shantou, in the south of China. My great-grandfather came by ship about a hundred years ago with a bedroll and, according to family legend, one very good ladle.',
              zh: '汕头附近。我太爷爷大概一百年前坐船过来，带着一卷铺盖，按家里的传说，还有一把特别好使的汤勺。',
            },
            {
              en: 'Most of Yaowarat is Teochew. My grandmother still speaks it. I understand the words for food, money and “stop that”. For a childhood, that covers nearly everything.',
              zh: '耀华力这一带大多是潮州人。我奶奶现在还讲潮州话。我听得懂的是吃的、钱，还有“不许这样”。对一个小孩的童年来说，这基本上够用了。',
            },
          ],
          follow: [
            {
              id: 'roots-identity',
              ask: { en: 'Do you feel Chinese or Thai?', zh: '你觉得自己是中国人还是泰国人？' },
              keywords: ['feel', 'identity', 'thai', 'chinese', 'both', '觉得', '身份', '泰国人', '中国人', '认同'],
              reply: [
                {
                  en: 'Thai. I dream in Thai, I argue in Thai, I wai my teachers. But at Chinese New Year this whole road closes and turns red, and I know exactly which envelope goes to which auntie.',
                  zh: '泰国人。我做梦说泰语，吵架说泰语，见了老师合十行礼。可是一到春节，这整条路封起来变成红的，哪个红包该给哪位姑婆，我一清二楚。',
                },
                {
                  en: 'So: Thai, with a Chinese stomach. It’s a very common condition here.',
                  zh: '所以说，是泰国人，长了个中国胃。这种情况在我们这儿很普遍。',
                },
              ],
              quote: {
                en: 'Thai, with a Chinese stomach.',
                zh: '是泰国人，长了个中国胃。',
              },
            },
            {
              id: 'roots-gold',
              ask: { en: 'Why are there so many gold shops?', zh: '为什么这里金铺这么多？' },
              keywords: ['gold', 'shops', 'jewellery', 'money', 'save', 'baht', '金', '金铺', '首饰', '存钱', '铢'],
              reply: [
                {
                  en: 'Because the people who came here didn’t trust banks, or paper, or anyone much. Gold you can carry. So you save in chains. A good year, you buy a little; a bad year, you sell a little. The shop buys it back by weight, no questions.',
                  zh: '因为当年来这儿的人不信银行，不信纸，其实谁都不大信。金子可以带着走，所以存钱就是存金链子。年景好就买一点，年景差就卖一点。金铺按重量回收，什么都不问。',
                },
                {
                  en: 'My first year of university was three of my grandmother’s necklaces. She told me this at dinner, in front of everyone, so I’d never forget. I haven’t.',
                  zh: '我大学第一年的学费，是我奶奶的三条项链。这话她是在饭桌上当着全家人的面说的，为的是让我一辈子别忘。我确实没忘。',
                },
              ],
            },
          ],
        },
        {
          id: 'crowds',
          ask: { en: 'Yaowarat is very busy. Is it always like this?', zh: '耀华力人真多，一直都这样吗？' },
          keywords: ['busy', 'crowd', 'tourists', 'queue', 'famous', 'change', 'michelin', '人多', '排队', '游客', '有名', '变化', '网红'],
          reply: [
            {
              en: 'Busier every year. People come with a list from a video. The toast stall on the corner has a queue of forty. The toast stall two doors down, same bread, same charcoal, same custard, has nobody. The internet only has room for one toast.',
              zh: '一年比一年挤。人们都拿着视频里看来的清单来。街角那家烤面包排了四十个人；隔两个门面的另一家，一样的面包、一样的炭、一样的奶黄酱，一个人也没有。网上只容得下一家烤面包。',
            },
            {
              en: 'My advice as a professional: eat where the stools wobble and the cook is over fifty. And if the menu has photographs of everything in four languages, keep walking.',
              zh: '我以业内人士的身份给个建议：去凳子摇晃、掌勺的年过五十的地方吃。要是菜单上每道菜都配了图、印了四种语言，接着往前走。',
            },
          ],
          follow: [
            {
              id: 'crowds-after',
              ask: { en: 'Where do you go when the stall closes?', zh: '收摊以后你去哪儿？' },
              keywords: ['after', 'close', 'night', 'flowers', 'market', 'recommend', 'where', '收摊', '之后', '花市', '推荐', '半夜'],
              reply: [
                {
                  en: 'The flower market, Pak Khlong Talat. It’s fifteen, twenty minutes on foot toward the river, and after midnight is when it’s really working. I buy jasmine for my grandmother’s altar. Twenty baht, and my whole bag smells of it till morning.',
                  zh: '去花市，帕空花市。朝河边走十五到二十分钟就到，半夜以后那儿才真正忙起来。我去给奶奶的神台买茉莉花，二十铢，整个包能香到第二天早上。',
                },
                {
                  en: 'After six hours of pork and pepper, you have no idea how good a street full of roses smells.',
                  zh: '闻了六个小时的猪肉和胡椒之后，一整条街的玫瑰是什么味道，你想象不到有多好。',
                },
              ],
            },
          ],
        },
        {
          id: 'travel',
          ask: { en: 'Where would you like to travel?', zh: '你自己想去哪里旅行？' },
          keywords: ['travel', 'trip', 'abroad', 'japan', 'kyoto', 'dream', 'go', '旅行', '出国', '日本', '京都', '想去'],
          effects: [{ t: 'suggest', city: 'kyoto' }],
          reply: [
            {
              en: 'Kyoto. Not for the temples, for the townhouses. They’re called machiya: narrow at the front, very deep, shop at the street and family behind. It’s the same idea as our shophouses, solved in wood by people with completely different manners.',
              zh: '京都。不是冲着寺庙，是冲着町屋。门面窄，进深长，临街做买卖，后面住人。和我们的骑楼是同一个思路，只不过是另一群脾气完全不同的人用木头做出来的答案。',
            },
            {
              en: 'I want to stand in one and see how they bring light into the middle. Ours are dark in the middle. We solved it with fluorescent tubes. If you go, tell me whether they’re as quiet as they look in photographs.',
              zh: '我想站进去看看，他们是怎么把光引到房子中段的。我们的骑楼中间很暗，解决办法是日光灯管。你要是去了，告诉我是不是真像照片上那么安静。',
            },
          ],
        },
        {
          id: 'rain-light',
          ask: { en: 'Does the rain ruin the evening?', zh: '下雨是不是把这一晚上都毁了？' },
          keywords: ['rain', 'storm', 'wet', 'weather', 'tarp', '雨', '下雨', '天气', '篷布'],
          if: { weather: ['rain'] },
          reply: [
            {
              en: 'For the stall? We lose half our stools. For the street? Look at the road. Every sign is there twice now, once in the air and once on the ground. It’s the only time Yaowarat is symmetrical.',
              zh: '对摊子来说？少一半座位。对这条街来说？你看看路面。每块招牌现在都有两份，一份在天上，一份在地上。耀华力只有这时候是对称的。',
            },
            {
              en: 'Photographers pray for this. My father prays for the opposite. The sky tries to keep both sides happy, which is why it only rains for forty minutes.',
              zh: '摄影师盼的就是这个，我爸盼的正相反。老天爷想两头都不得罪，所以每次只下四十分钟。',
            },
          ],
        },
        {
          id: 'park',
          ask: { en: 'What are you doing in the park?', zh: '你在公园里做什么？' },
          keywords: ['park', 'here', 'doing', 'draw', 'nap', 'lizard', 'lumphini', '公园', '这里', '画', '午睡', '蜥蜴'],
          if: { slots: ['afternoon'] },
          reply: [
            {
              en: 'Officially, I’m sketching. Actually, I’m lying down. My last lecture ends at two and the stall opens at five, and this is the only place in central Bangkok where nobody will ask me for noodles or a floor plan.',
              zh: '对外的说法是写生，实际上是躺着。最后一节课两点下，摊子五点出，整个曼谷市中心只有这儿没人找我要粿汁，也没人找我要平面图。',
            },
            {
              en: 'I do draw the lizards sometimes. They are excellent models. They hold a pose for forty minutes and they never ask to see the drawing.',
              zh: '我有时候确实画蜥蜴。它们是一流的模特，一个姿势能保持四十分钟，而且从来不要求看画。',
            },
          ],
        },
        {
          id: 'sketchbook',
          ask: { en: 'Can I see your sketchbook?', zh: '能看看你的速写本吗？' },
          keywords: ['sketchbook', 'draw', 'drawing', 'sketch', 'art', 'book', '速写', '画', '本子', '画画'],
          if: { minMet: 1 },
          reply: [
            {
              en: 'Okay, but don’t laugh. I don’t draw the pretty parts. I draw repairs.',
              zh: '行，但是不许笑。我不画好看的地方，我画的是修修补补。',
            },
            {
              en: 'See: a drainpipe held up with a coat hanger. An awning patched with an election poster, the candidate’s face keeping the rain off the dumplings. A window that became a door, then a shrine, then a place for the air conditioner.',
              zh: '你看：用衣架吊住的排水管。用竞选海报补过的雨棚，候选人的脸正替小笼包挡雨。一扇窗，先改成了门，又改成了神龛，最后成了放空调外机的地方。',
            },
            {
              en: 'A building is finished on the day the architect leaves. After that the people living in it start drawing. I think their drawing is usually better.',
              zh: '建筑师走的那天，房子算是盖完了。在那之后，住在里面的人开始接着画。我觉得他们通常画得更好。',
            },
          ],
          quote: {
            en: 'A building is finished on the day the architect leaves. After that the people living in it start drawing.',
            zh: '建筑师走的那天，房子算是盖完了。在那之后，住在里面的人开始接着画。',
          },
        },
      ],
      fallback: [
        {
          en: 'Ooh, I don’t know. Ask me about soup or about buildings; outside those two I’m just a person guessing.',
          zh: '呃，这个我不知道。问我汤或者房子吧，出了这两样，我也就是随口瞎猜的普通人。',
        },
        {
          en: 'Sorry, one second: table four wants more pepper. … What was the question?',
          zh: '不好意思等一下，四号桌要加胡椒。……你刚才问什么来着？',
        },
        {
          en: 'My grandmother would know. But she’d answer in Teochew, and the answer would be about your marriage prospects.',
          zh: '我奶奶肯定知道。不过她会用潮州话回答，而且答到最后一定是关心你的终身大事。',
        },
      ],
      farewell: [
        {
          en: 'Bye! Look up on your way out. Second floor, remember.',
          zh: '拜拜！出去的时候记得抬头。看二楼。',
        },
        {
          en: 'See you. Watch the tuk-tuks: they don’t stop, they negotiate.',
          zh: '回见。小心嘟嘟车，它们不刹车，只跟你商量。',
        },
        {
          en: 'Come back hungry. It’s the only rule on this street.',
          zh: '下回饿着肚子来。这条街就这么一条规矩。',
        },
      ],
    },

    {
      id: 'phra-nat',
      name: { en: 'Phra Nat', zh: '纳师父（Phra Nat）' },
      role: { en: 'Monk for one month', zh: '出家一个月的僧人' },
      bio: {
        en: 'Twenty-six, a software engineer who took leave from his job to ordain for a month, as Thai sons have long done for their families. Sweeps the courtyard at Wat Arun and is still surprised by how loud his own head is.',
        zh: '二十六岁，软件工程师，向公司请了假出家一个月；泰国的儿子历来会为家人这样做一回。他在郑王庙扫院子，至今还在惊讶自己脑子里原来这么吵。',
      },
      voice: 'Soft-spoken, careful English, self-deprecating; a newcomer to monastic life who admits what he does not know; pauses before answering.',
      where: [{ loc: 'watarun', slots: ['morning', 'afternoon', 'sunset'], x: 56, y: 62 }],
      greet: {
        first: {
          en: 'Good day. Please, the shade is here. You may speak with me, it is allowed. Only, I should say: I have been a monk for twenty-three days, so do not ask anything too difficult.',
          zh: '你好。请到这边来，这儿有阴凉。可以和我说话的，没有关系。只是得先说明：我出家才二十三天，太难的问题请不要问。',
        },
        again: [
          {
            en: 'Ah, you have returned. I recognised your way of walking: you look up the whole time. Most people here look at their screen.',
            zh: '啊，你又来了。我认得你走路的样子，一路都仰着头。这里大多数人是低头看屏幕的。',
          },
          {
            en: 'Hello again. I thought about your questions while sweeping. Sweeping is good for that. I am still not sure I answered well.',
            zh: '又见面了。我扫地的时候想过你上次问的那些问题，扫地很适合想事情。我还是不确定自己答得好不好。',
          },
          {
            en: 'Welcome back. One more day on my calendar since we spoke. I am counting, which I am told is not the correct attitude.',
            zh: '欢迎再来。从上次说话到现在，我的日历又划掉了一天。我在数日子，听说这种心态不大对。',
          },
        ],
        bySlot: {
          morning: {
            en: 'Good morning. You came at the right time: the stones are still cool and the tour buses are still in traffic.',
            zh: '早上好。你来得正是时候，石板还是凉的，旅游大巴还堵在路上。',
          },
        },
        rain: {
          en: 'Please stand in here, under the eave. The rain does my sweeping for me today. I will try not to enjoy that too much.',
          zh: '请站到屋檐下来。今天雨替我把地扫了，我尽量不要为这件事太高兴。',
        },
      },
      topics: [
        {
          id: 'why',
          ask: { en: 'Why did you become a monk?', zh: '你为什么出家？' },
          keywords: ['why', 'monk', 'become', 'ordain', 'month', 'grandmother', 'before', 'job', '为什么', '出家', '僧人', '和尚', '奶奶', '以前', '工作'],
          reply: [
            {
              en: 'For my grandmother. In Thailand a son is expected to ordain at least once, even for a short time. The merit goes to the family, most of all to the women who raised him. She waited twenty-six years. I kept saying I was busy.',
              zh: '为了我奶奶。在泰国，儿子一生中至少要出家一次，时间短也算。功德归给家人，尤其是把他养大的那些女人。她等了二十六年，我一直说我忙。',
            },
            {
              en: 'I write software for a bank. I asked my manager for ordination leave and he said yes immediately. It is one of the few requests nobody refuses here.',
              zh: '我是给银行写软件的。我跟主管请“出家假”，他当场就批了。在我们这儿，这是极少数没人会驳回的申请。',
            },
          ],
          follow: [
            {
              id: 'why-day',
              ask: { en: 'What was the ordination day like?', zh: '剃度那天是什么样的？' },
              keywords: ['ordination', 'day', 'ceremony', 'head', 'shave', 'cry', '剃度', '那天', '仪式', '剃头', '哭'],
              reply: [
                {
                  en: 'My family cut my hair first, each person one lock. My grandmother’s hands were shaking, so she took a very large piece, very crookedly. Then the monk shaved the rest, and the eyebrows.',
                  zh: '先由家人给我剪头发，每人剪一绺。我奶奶手在抖，结果剪下了很大一撮，歪得厉害。然后师父把剩下的剃光，眉毛也剃了。',
                },
                {
                  en: 'When I came out in the robe, she bowed to me. My own grandmother, with her forehead to the floor. I was not ready for that. I am still not.',
                  zh: '我披着袈裟走出来的时候，她向我顶礼。我自己的奶奶，额头贴着地。那一下我完全没有准备，到现在也没有。',
                },
              ],
            },
          ],
        },
        {
          id: 'day',
          ask: { en: 'What does your day look like?', zh: '你一天是怎么过的？' },
          keywords: ['day', 'routine', 'daily', 'morning', 'alms', 'wake', 'schedule', 'life', '一天', '作息', '日常', '化缘', '起床', '生活'],
          reply: [
            {
              en: 'The bell is at four. Chanting, then at first light we walk for alms, barefoot, in a line, oldest first. I am last. The road is cool at that hour and you learn exactly where every sharp stone in the neighbourhood is.',
              zh: '四点打钟。先诵经，天刚亮就出去托钵，赤脚，排成一列，戒腊最长的走最前面，我在最后。那个钟点路面是凉的，这一带哪儿有尖石子，你会记得一清二楚。',
            },
            {
              en: 'We eat in the morning and once more before noon. After that, nothing solid until the next day. Then sweeping, study, evening chanting, sleep by nine.',
              zh: '早上吃一顿，中午十二点前再吃一顿，之后到第二天都不能吃固体的东西。然后扫地、学习、晚课，九点前睡。',
            },
          ],
          follow: [
            {
              id: 'day-hungry',
              ask: { en: 'Don’t you get hungry in the evening?', zh: '晚上不饿吗？' },
              keywords: ['hungry', 'evening', 'dinner', 'eat', 'noon', 'food', 'miss', '饿', '晚饭', '过午不食', '吃', '想吃'],
              reply: [
                {
                  en: 'The first week, at six every evening, I thought about fried chicken with a concentration I have never brought to my work.',
                  zh: '头一个星期，每天傍晚六点，我想炸鸡想得那叫一个专注，上班都从来没这么专注过。',
                },
                {
                  en: 'Now the hunger comes around four, stays for half an hour, and leaves. I learned that it leaves. Before, I never waited long enough to find out.',
                  zh: '现在是四点左右饿，饿上半个钟头，它自己就走了。我才知道原来它会走。以前我从来没等到过那个时候。',
                },
              ],
              quote: {
                en: 'I learned that hunger leaves. Before, I never waited long enough to find out.',
                zh: '我才知道原来饿是会自己走的。以前我从来没等到过那个时候。',
              },
            },
            {
              id: 'day-alms',
              ask: { en: 'What do people put in your bowl?', zh: '大家往你的钵里放什么？' },
              keywords: ['alms', 'bowl', 'give', 'offer', 'food', 'rice', 'people', '钵', '布施', '供养', '给', '米饭'],
              reply: [
                {
                  en: 'Rice, always. Curry in small bags, fruit, sweets, and a surprising number of cartons of soy milk. One lady near the pier gives the same thing every day: an omelette, still hot, wrapped in a banana leaf.',
                  zh: '米饭是一定有的。还有装在小袋子里的咖喱、水果、甜点，以及数量多得出乎意料的盒装豆奶。码头附近有位太太，每天给的都是同一样：一份煎蛋，还热着，用香蕉叶包好。',
                },
                {
                  en: 'We do not say thank you. We give a blessing. It is the giver who is thankful, for the chance to give. This was very strange for me. I am used to rating things with five stars.',
                  zh: '我们不说谢谢，而是给一段祝福。心怀感谢的是布施的人，因为他得到了布施的机会。这一点我起初很不习惯，我是习惯给东西打五星好评的人。',
                },
              ],
            },
          ],
        },
        {
          id: 'temple',
          ask: { en: 'Can you tell me about this temple?', zh: '能给我讲讲这座寺庙吗？' },
          keywords: ['temple', 'wat arun', 'tower', 'prang', 'history', 'dawn', 'porcelain', 'taksin', '寺庙', '郑王庙', '黎明寺', '塔', '历史', '瓷'],
          reply: [
            {
              en: 'The guides know more than I do, truly. But the name: Arun is the dawn. They say King Taksin arrived here by river at sunrise, after Ayutthaya fell, and made his capital on this bank. Bangkok across the water came afterwards.',
              zh: '说实话，导游知道的比我多。不过名字我可以讲：Arun就是黎明。相传大城陷落以后，郑信王沿河而来，在日出时分到了这里，就在这一岸建了都城。河对面的曼谷是后来的事。',
            },
            {
              en: 'What I know is the floor. Every day the frangipani trees drop their flowers and every day I sweep them up, and the next morning it is as if I did nothing. I think this is the lesson, but nobody has confirmed it.',
              zh: '我熟悉的是地面。鸡蛋花树天天落花，我天天扫，第二天早上看起来就像我什么都没干过。我猜这就是要我学的那一课，只是还没有人来确认。',
            },
          ],
          quote: {
            en: 'Every day I sweep the flowers up, and the next morning it is as if I did nothing. I think this is the lesson.',
            zh: '我天天扫落花，第二天早上就像什么都没干过。我猜这就是要我学的那一课。',
          },
          follow: [
            {
              id: 'temple-manners',
              ask: { en: 'Is there anything visitors get wrong?', zh: '游客有什么常做错的地方吗？' },
              keywords: ['manners', 'etiquette', 'wrong', 'rules', 'tourists', 'visitors', 'dress', 'photo', '礼仪', '规矩', '做错', '游客', '穿着', '拍照'],
              reply: [
                {
                  en: 'Small things. Shoulders and knees covered; it is not for me, it is for the aunties, who become upset on my behalf. Shoes off at the hall. Do not sit with your feet pointing at the Buddha.',
                  zh: '都是些小事。肩膀和膝盖要遮住，这倒不是为了我，是为了那些阿姨，她们会替我生气。进殿脱鞋。坐下的时候脚不要对着佛像。',
                },
                {
                  en: 'And a woman should not touch a monk or hand him something directly. She puts it down, he picks it up. Photographs are fine. People photograph me every day. I was shy in the office; here I am in two hundred holiday albums.',
                  zh: '还有，女士不要碰僧人，也不要直接把东西递到他手里；放下来，他自己拿。拍照没问题，每天都有人拍我。我在办公室里是个腼腆的人，到了这儿，倒进了两百本度假相册。',
                },
              ],
            },
          ],
        },
        {
          id: 'songkran',
          ask: { en: 'What happens here at Songkran?', zh: '泼水节的时候这里会怎样？' },
          keywords: ['songkran', 'water', 'festival', 'new year', 'april', 'bless', '泼水节', '宋干', '新年', '四月', '祈福'],
          effects: [{ t: 'culture', id: 'songkran' }],
          reply: [
            {
              en: 'It is the old New Year. In the temple, people pour scented water over the Buddha images, gently, and over the hands of their elders to ask for a blessing. That is the real Songkran: a small amount of water, poured with respect.',
              zh: '那是传统的新年。在寺里，人们把香水轻轻浇在佛像上，也浇在长辈的手上，请求祝福。真正的泼水节是这样的：一点点水，恭恭敬敬地浇。',
            },
            {
              en: 'Then they go outside and it becomes a large amount of water, poured without respect.',
              zh: '然后大家走出寺门，就变成了很多很多水，毫无敬意地泼。',
            },
            {
              en: 'Last year I was on Silom Road with a water gun the size of a guitar. This year I will be dry, in theory. Even small boys do not aim at a monk. I am curious whether I will miss it.',
              zh: '去年这个时候，我在是隆路上端着一把吉他那么大的水枪。今年按理说我会是干的，连小男孩也不会朝僧人瞄准。我挺好奇自己会不会想念那种感觉。',
            },
          ],
        },
        {
          id: 'phone',
          ask: { en: 'Are monks allowed phones?', zh: '僧人可以用手机吗？' },
          keywords: ['phone', 'internet', 'modern', 'technology', 'line', 'allowed', 'computer', '手机', '上网', '科技', '可以吗', '电脑'],
          reply: [
            {
              en: 'Yes. Most monks have one. The abbot has a better one than I do. We use it for study, for the timetable, to tell our mothers we are alive.',
              zh: '可以。大多数僧人都有，住持的手机比我的还好。用来学习、看日程表，还有告诉妈妈我们还活着。',
            },
            {
              en: 'My grandmother sends me a picture on LINE every morning at five. A flower, with “Happy Monday” in yellow letters, because Monday is yellow. Every day has its colour. I receive a blessing from her before I have given one to anyone.',
              zh: '我奶奶每天早上五点在LINE上给我发一张图。一朵花，配上黄色的字“周一快乐”，因为星期一是黄色的，每一天都有自己的颜色。我还没给任何人祝福，就先收到了她的祝福。',
            },
          ],
          follow: [
            {
              id: 'phone-habit',
              ask: { en: 'Is it hard not to look at it?', zh: '忍住不看手机难吗？' },
              keywords: ['hard', 'habit', 'look', 'check', 'screen', 'distract', '难', '习惯', '看', '屏幕', '分心'],
              reply: [
                {
                  en: 'Very. But here I noticed something. I used to think I checked my phone because something had happened. In fact I check it because nothing has happened, and I cannot stand that.',
                  zh: '很难。不过在这儿我发现了一件事。我以前以为，我看手机是因为有事发生了。其实我看手机，是因为什么事都没发生，而我受不了这个。',
                },
                {
                  en: 'Now when the hand goes to the pocket, I try to just watch the hand. Sometimes the hand wins. It has ten years of practice.',
                  zh: '现在手往口袋里伸的时候，我就试着只是看着这只手。有时候还是手赢，毕竟它练了十年。',
                },
              ],
              quote: {
                en: 'I check my phone not because something has happened, but because nothing has, and I cannot stand that.',
                zh: '我看手机不是因为有事发生，而是因为什么都没发生，而我受不了这个。',
              },
            },
          ],
        },
        {
          id: 'robe',
          ask: { en: 'Is the robe hot in this weather?', zh: '这种天气穿袈裟热不热？' },
          keywords: ['robe', 'hot', 'heat', 'weather', 'clothes', 'orange', 'saffron', 'barefoot', '袈裟', '热', '天气', '衣服', '橙色', '赤脚'],
          reply: [
            {
              en: 'Less than a shirt and tie, honestly. It is three pieces of cotton and a great deal of folding. It took me a week to learn the folding. For the first days an older monk dressed me every morning like a child going to school.',
              zh: '说实话，比衬衫领带凉快。就是三块棉布，外加大量的折叠。光是学怎么折我就花了一个星期，头几天都是一位老师父每天早上帮我穿，像给上学的小孩穿衣服。',
            },
            {
              en: 'The head is the problem. Nobody warned me that a newly shaved head burns in April. I was the same colour as the robe.',
              zh: '麻烦的是头。没人提醒过我，刚剃的头在四月是会晒伤的。那几天我的脑袋和袈裟一个颜色。',
            },
          ],
        },
        {
          id: 'after',
          ask: { en: 'What will you do when the month ends?', zh: '一个月满了以后你打算做什么？' },
          keywords: ['after', 'end', 'leave', 'future', 'return', 'job', 'learn', 'month', '之后', '结束', '还俗', '回去', '将来', '学到'],
          if: { minMet: 1 },
          reply: [
            {
              en: 'Go back. The bank app has a release in May; my colleagues send me messages that begin “no pressure, but”.',
              zh: '回去上班。银行那个App五月要发新版，同事给我发的消息开头都是“不是催你啊，不过”。',
            },
            {
              en: 'I would like to keep waking early. We will see. Four in the morning is easier when there is a bell and forty other people.',
              zh: '我想把早起的习惯留下来。看吧。有钟声、有另外四十个人一起的时候，凌晨四点起床要容易得多。',
            },
          ],
          follow: [
            {
              id: 'after-learned',
              ask: { en: 'What will you take with you?', zh: '你会带走些什么？' },
              keywords: ['learn', 'learned', 'take', 'lesson', 'keep', 'remember', '学到', '带走', '收获', '记住'],
              reply: [
                {
                  en: 'One thing, maybe. Before, I ate lunch in front of a screen and afterwards could not tell you what it was. Here, the last meal is at eleven and it must last until tomorrow, so I pay attention to every spoonful.',
                  zh: '也许就一件事。以前我午饭是对着屏幕吃的，吃完都说不出吃的是什么。在这儿，最后一顿是十一点，得顶到明天，所以每一勺我都吃得很用心。',
                },
                {
                  en: 'I did not become wise in a month. But I have tasted rice properly for the first time, at twenty-six. My grandmother says that is enough merit for one family.',
                  zh: '一个月没让我变成智者。不过我二十六岁了，总算头一回认真尝出了米饭的味道。我奶奶说，这点功德够我们一家人用了。',
                },
              ],
              quote: {
                en: 'I did not become wise in a month. But I have tasted rice properly for the first time.',
                zh: '一个月没让我变成智者。不过我总算头一回认真尝出了米饭的味道。',
              },
            },
          ],
        },
      ],
      fallback: [
        {
          en: 'I am sorry, I do not know. Twenty-three days is not long. Perhaps ask one of the older monks, or the lady who sells the tickets; she knows everything.',
          zh: '抱歉，这个我不知道。二十三天实在不算长。也许可以问问年长的师父，或者卖门票的那位女士，她什么都知道。',
        },
        {
          en: 'Hm. Let me think about that while I sweep. It may take several days.',
          zh: '嗯。容我扫地的时候想一想，可能得想上好几天。',
        },
        {
          en: 'That is outside what I have studied. Inside what I have studied is a very small room.',
          zh: '这超出我学过的范围了。而我学过的范围，是一间很小的屋子。',
        },
      ],
      farewell: [
        {
          en: 'Go well. Drink water, and walk on the shaded side of the courtyard.',
          zh: '一路平安。多喝水，走院子里有阴凉的那一边。',
        },
        {
          en: 'May you be well and happy. That one I am officially qualified to say.',
          zh: '愿你平安喜乐。这一句我是有正式资格说的。',
        },
        {
          en: 'Mind the stairs on the tower. Going up is easy. It is the coming down that teaches you something.',
          zh: '登塔的时候小心台阶。上去容易，是下来的那一段让人长见识。',
        },
      ],
    },

    {
      id: 'nok',
      name: { en: 'Phi Nok', zh: '诺姐（Phi Nok）' },
      role: { en: 'Express boat conductor', zh: '湄南河快船售票员' },
      bio: {
        en: 'Grew up in a house on stilts on Khlong Bang Luang and has worked the orange-flag boats for fourteen years. Collects fares from a hundred and fifty standing passengers with a rattling tin tube and is studying for her helmsman’s papers.',
        zh: '在邦銮运河边的高脚屋里长大，在橙旗快船上干了十四年。靠一只哗啦作响的铁皮筒，向一百五十个站着的乘客收钱；眼下正在备考舵手执照。',
      },
      voice: 'Brisk and loud from years of shouting over an engine, river slang, quick to laugh, gives orders as a form of affection ("walk in, walk in").',
      where: [
        { loc: 'pier', slots: ['dawn', 'morning', 'afternoon', 'sunset'], x: 36, y: 54 },
      ],
      greet: {
        first: {
          en: 'Where you go, kha? Wat Arun? Flower market? Orange flag, sixteen baht, pay on the boat. Not this boat. This boat I am eating lunch on.',
          zh: '去哪儿呀？郑王庙？花市？坐橙旗的，十六铢，上船再买票。不是这条船，这条船上我正吃午饭呢。',
        },
        again: [
          {
            en: 'Brown shoes! I remember you. You stood in the doorway like a tourist. Today you walk inside like a Bangkok person, okay?',
            zh: '棕色鞋子的那位！我记得你。上回你跟游客似的堵在门口。今天要像曼谷人一样往里走，好不好？',
          },
          {
            en: 'You again! The river likes you. Or you like the sixteen baht. Either way, good.',
            zh: '又是你！看来这条河喜欢你，要不就是你喜欢十六铢这个价。不管哪样，都好。',
          },
          {
            en: 'Sawatdee kha. You have a little colour now. First day you were white like sticky rice.',
            zh: '萨瓦迪卡。你现在晒出点颜色了。头一天白得跟糯米饭一样。',
          },
        ],
        bySlot: {
          dawn: {
            en: 'First boat! Good. At this hour it is all office people and monks, and nobody talks. Best trip of the day.',
            zh: '头班船！不错。这个钟点船上全是上班的和僧人，没人说话，是一天里最好的一趟。',
          },
          sunset: {
            en: 'Last boats now. If you go up the river, check how you come back, na? After dark the river is for hotels and barges.',
            zh: '快到末班了。你要是往上游去，先想好怎么回来，啊？天黑以后，这条河就归酒店和驳船了。',
          },
        },
        rain: {
          en: 'Stand in the middle, the sides get wet! The boat still goes. The boat always goes. Only the passengers complain.',
          zh: '站中间，两边会淋湿！船照开。船什么时候都照开，有意见的只有乘客。',
        },
      },
      topics: [
        {
          id: 'tube',
          ask: { en: 'What is the tin tube for?', zh: '这个铁皮筒是干什么用的？' },
          keywords: ['tube', 'tin', 'tickets', 'fare', 'coins', 'job', 'work', 'conductor', '铁筒', '车票', '船票', '硬币', '工作', '售票'],
          reply: [
            {
              en: 'Coins this end, ticket rolls that end. When I shake it, chak-chak-chak, it means: I am coming, find your money. I do not need to say one word. In fourteen years I have saved a lot of words.',
              zh: '这头装硬币，那头装票卷。我一摇，嚓嚓嚓，意思就是：我过来了，把钱准备好。我一个字都不用说。十四年下来，省了不少话。',
            },
            {
              en: 'People get on at every pier, a hundred and fifty standing, and I must know who has paid and who has not.',
              zh: '每个码头都有人上，一百五十个人站着，谁给了钱谁没给，我都得心里有数。',
            },
          ],
          follow: [
            {
              id: 'tube-remember',
              ask: { en: 'How do you remember who has paid?', zh: '你怎么记得谁付过钱了？' },
              keywords: ['remember', 'paid', 'how', 'faces', 'shoes', 'memory', '记得', '付过', '怎么', '脸', '鞋'],
              reply: [
                {
                  en: 'Shoes. Faces are no good: everybody on a boat makes the same face, looking at the phone. But shoes are all different, and nobody changes shoes between two piers.',
                  zh: '看鞋。脸没用，船上的人全是同一张脸，都盯着手机。鞋可是各不相同，而且没有人会在两个码头之间换鞋。',
                },
                {
                  en: 'I can tell you: black heels got on at Oriental, wet sandals at Si Phraya, new white sneakers, that is a tourist, Tha Tien for sure.',
                  zh: '我能给你报出来：黑高跟是东方码头上的，湿凉鞋是四披耶上的，崭新的白球鞋，那是游客，准在塔天下。',
                },
              ],
              quote: {
                en: 'Everybody on a boat makes the same face. But nobody changes shoes between two piers.',
                zh: '船上的人全是同一张脸。可是没有人会在两个码头之间换鞋。',
              },
            },
          ],
        },
        {
          id: 'whistle',
          ask: { en: 'What do the whistles mean?', zh: '那些哨声是什么意思？' },
          keywords: ['whistle', 'signal', 'pilot', 'driver', 'stop', 'dock', 'jump', 'pier', '哨', '哨声', '信号', '驾驶', '靠岸', '跳'],
          reply: [
            {
              en: 'The pilot sits at the front and cannot see the back of his own boat. So the boy on the stern rope is his eyes, and he talks with a whistle. Closer, closer, stop, reverse, go. A whole language, only whistling.',
              zh: '舵手坐在船头，看不见自己这条船的船尾。所以在船尾管缆绳的小伙子就是他的眼睛，用哨子跟他说话。再近点，再近点，停，倒，走。完整的一门语言，全靠吹。',
            },
            {
              en: 'The boat touches the pier for maybe fifteen seconds. So when I say go, you go. Do not look at the water, look at where your foot will be. The water is not going anywhere.',
              zh: '船贴着码头也就十五秒左右。所以我说走，你就走。别看水，看你的脚要落在哪儿。水又不会跑。',
            },
          ],
          follow: [
            {
              id: 'whistle-fall',
              ask: { en: 'Does anyone ever fall in?', zh: '有人掉进河里过吗？' },
              keywords: ['fall', 'fell', 'water', 'accident', 'phone', 'drop', '掉', '落水', '手机', '意外'],
              reply: [
                {
                  en: 'People, almost never. Phones, every week. There is a telephone shop at the bottom of this river with more stock than the mall.',
                  zh: '人几乎没有。手机每个星期都有。这条河的河底开着一家手机店，货比商场里还全。',
                },
                {
                  en: 'Once, a monk. He stepped off too early, went in to the waist, climbed out, wrung his robe and waited for the next boat. He did not say one word. That is what the training is for.',
                  zh: '有过一回，是位师父。他迈早了一步，水没到腰，自己爬上来，把袈裟拧了拧，接着等下一班船，一个字都没说。修行修的就是这个吧。',
                },
              ],
            },
          ],
        },
        {
          id: 'river',
          ask: { en: 'Who actually uses the boats?', zh: '坐这些船的到底是些什么人？' },
          keywords: ['river', 'boat', 'who', 'commute', 'chao phraya', 'people', 'traffic', '河', '船', '湄南河', '通勤', '乘客', '堵车'],
          reply: [
            {
              en: 'Everybody who is clever. From Nonthaburi to here by car in the morning is one and a half hours, and you are angry. By boat it is an hour with wind in your face. The river has no red light.',
              zh: '所有聪明人。早上从暖武里开车到这儿要一个半钟头，还一肚子火。坐船一个钟头，风吹在脸上。河上没有红灯。',
            },
            {
              en: 'Morning is students, nurses, bank people with the shirt still ironed. Midday is tourists. Evening is the same bank people, shirt not ironed any more.',
              zh: '早上是学生、护士、银行职员，衬衫还是熨平的。中午是游客。傍晚还是那批银行职员，衬衫已经不平了。',
            },
          ],
          follow: [
            {
              id: 'river-change',
              ask: { en: 'Has the river changed since you started?', zh: '你上船这些年，河变了吗？' },
              keywords: ['change', 'changed', 'years', 'hotels', 'mall', 'towers', 'old', '变化', '变了', '酒店', '商场', '高楼', '以前'],
              reply: [
                {
                  en: 'The banks, yes. Rice mills and warehouses, now hotels and a shopping mall so big it has its own pier. The towers get taller every year. From the water, it looks like the city is trying to see over its own shoulder.',
                  zh: '两岸变了。以前是碾米厂和货仓，现在是酒店，还有一家商场，大到自带码头。楼一年比一年高。从水上看过去，这座城市像是踮着脚想越过自己的肩膀往后看。',
                },
                {
                  en: 'The water, no. Same colour as when I was a girl. Tea with milk. People ask why it is not blue. It is a working river, not a swimming pool. It carries half the country’s mud to the sea, that is its job.',
                  zh: '水没变，跟我小时候一个颜色，奶茶色。有人问怎么不是蓝的。这是条干活的河，不是游泳池。它得把半个国家的泥沙运到海里，这是它的差事。',
                },
              ],
            },
          ],
        },
        {
          id: 'khlong',
          ask: { en: 'Did you grow up near the river?', zh: '你是在河边长大的吗？' },
          keywords: ['grow', 'childhood', 'canal', 'khlong', 'home', 'house', 'born', 'thonburi', '长大', '小时候', '运河', '家', '出生', '吞武里'],
          effects: [{ t: 'culture', id: 'khlong' }],
          reply: [
            {
              en: 'On it. Khlong Bang Luang, the Thonburi side. Wooden house, legs in the water. I could swim before I could walk nicely. My mother tied a dried coconut to my back so I would float; that was the life jacket.',
              zh: '是在水上长大的。邦銮运河，吞武里那边。木头房子，腿泡在水里。我走路还没走稳就会游泳了。我妈在我背上绑一个干椰子，让我能漂着，那就是救生衣。',
            },
            {
              en: 'We went to school by boat, bought noodles from a boat, the postman came by boat. Bangkok used to be all like that. Then they filled the canals to make roads, and now the cars sit still exactly where the boats used to move.',
              zh: '上学坐船，买面条找船，邮递员也划船来。以前整个曼谷都是这样的。后来他们把运河填了修马路，现在汽车一动不动堵着的地方，正是从前船来船往的地方。',
            },
          ],
          quote: {
            en: 'The cars sit still exactly where the boats used to move.',
            zh: '现在汽车一动不动堵着的地方，正是从前船来船往的地方。',
          },
          follow: [
            {
              id: 'khlong-visit',
              ask: { en: 'Can I visit your canal?', zh: '我可以去你们那条运河看看吗？' },
              keywords: ['visit', 'go', 'see', 'canal', 'how', 'coffee', 'uncle', 'where', '去', '看看', '运河', '怎么去', '咖啡', '舅舅'],
              effects: [
                { t: 'reveal', loc: 'shack' },
                {
                  t: 'note',
                  text: {
                    en: 'Phi Nok, the boat conductor, told me about her uncle Daeng’s coffee landing at the far end of the boardwalk on Khlong Bang Luang. No sign. “Keep walking until you think you have gone too far.”',
                    zh: '船上的售票员诺姐告诉我，邦銮运河栈道的最里头，有她舅舅阿丹伯开的水边咖啡摊。没有招牌。“一直走，走到你觉得走过头了为止。”',
                  },
                },
              ],
              reply: [
                {
                  en: 'Sure. Skytrain to the end of the line, Bang Wa, then walk or take a motorcy. Everybody goes to the Artist’s House, takes a photo with the white statue and goes home.',
                  zh: '当然可以。坐轻轨到终点站邦瓦，然后走路或者坐摩的。所有人都是到艺术家之家，跟那座白色雕塑合个影，就回去了。',
                },
                {
                  en: 'You, keep walking. Past the red statue, where the boardwalk gets thin. Keep walking until you think you have gone too far. There is a tin roof and a kettle. That is my uncle Daeng. No sign, he thinks a sign is showing off.',
                  zh: '你呢，接着往前走。过了红色雕塑，栈道变窄的地方。一直走，走到你觉得走过头了为止。那儿有个铁皮顶，一把水壶，就是我舅舅阿丹。没有招牌，他觉得挂招牌是显摆。',
                },
                {
                  en: 'Tell him Nok sent you. He will charge you the same, but he will give you the stool that does not rock.',
                  zh: '跟他说是阿诺让你来的。价钱照收，不过他会把那张不晃的凳子给你。',
                },
              ],
            },
          ],
        },
        {
          id: 'heat',
          ask: { en: 'Is it cooler on the water?', zh: '水上会凉快些吗？' },
          keywords: ['heat', 'hot', 'cool', 'weather', 'april', 'mango', 'season', 'wind', '热', '凉快', '天气', '四月', '芒果', '风'],
          reply: [
            {
              en: 'When the boat moves, yes. Best air conditioner in Bangkok, and it is free. When the boat stops at a pier, the roof is hot tin and we are all khanom in a steamer.',
              zh: '船开起来的时候凉快，全曼谷最好的空调，还不要钱。一靠码头，头顶的铁皮晒得滚烫，我们全成了蒸笼里的糕点。',
            },
            {
              en: 'April has one good thing: mango. I eat khao niao mamuang every single day this month. My doctor says sugar. I say season. He is a doctor for twelve months, mango is only for two.',
              zh: '四月就一样好：芒果。这个月我天天吃芒果糯米饭。医生跟我说糖分，我跟他说季节。医生一年十二个月都在，芒果只有两个月。',
            },
          ],
          follow: [
            {
              id: 'heat-storm',
              ask: { en: 'What is a storm like out here?', zh: '在河上遇到暴雨是什么样？' },
              keywords: ['storm', 'rain', 'wind', 'waves', 'weather', 'sky', '暴雨', '雨', '风', '浪', '天'],
              reply: [
                {
                  en: 'You see it before the land people do. Upriver the sky goes the colour of a bruise, and the wind turns cold for one minute. That one minute is the nicest minute in April.',
                  zh: '船上的人比岸上的人先看见。上游的天变成淤青的颜色，风忽然凉一分钟。这一分钟是整个四月里最舒服的一分钟。',
                },
                {
                  en: 'Then it comes down like a bucket. I roll down the plastic sheets on the sides, and everybody inside is suddenly friends, because we are all in the same wet box.',
                  zh: '然后雨就像整桶水一样倒下来。我把两侧的塑料帘子放下，船舱里所有人一下子都成了朋友，因为大家都困在同一个湿盒子里。',
                },
              ],
            },
          ],
        },
        {
          id: 'tourists',
          ask: { en: 'Are tourists a nuisance on the boat?', zh: '游客在船上会不会添乱？' },
          keywords: ['tourists', 'foreigners', 'farang', 'visitors', 'backpack', 'nuisance', 'doorway', '游客', '外国人', '背包', '添乱', '门口'],
          reply: [
            {
              en: 'One problem only. They get on, they stop, they stand in the door with a backpack like a refrigerator. Forty people behind them! So all day I sing my song: “Walk in, walk in, walk in, kha.”',
              zh: '就一个毛病。上了船就站住不动，背着冰箱那么大的包堵在门口，后头还有四十个人呢！所以我一天到晚唱同一首歌：“往里走，往里走，往里走咯。”',
            },
            {
              en: 'But I like them. The office people look at the phone. The tourists are the only ones who still look at the river. Somebody should.',
              zh: '不过我喜欢他们。上班的人只看手机，还肯看一眼河的就剩游客了。总得有人看。',
            },
          ],
          quote: {
            en: 'The tourists are the only ones who still look at the river. Somebody should.',
            zh: '还肯看一眼河的就剩游客了。总得有人看。',
          },
        },
        {
          id: 'songkran-boat',
          ask: { en: 'Do the boats run during Songkran?', zh: '泼水节期间船还开吗？' },
          keywords: ['songkran', 'festival', 'water', 'holiday', 'new year', '泼水节', '宋干', '过节', '泼水'],
          effects: [{ t: 'culture', id: 'songkran' }],
          reply: [
            {
              en: 'We run. And at some piers the children wait with buckets. A boat is a perfect target: slow, full of people, cannot run away.',
              zh: '照开。有些码头上，小孩拎着水桶等着呢。船是最理想的靶子：慢，人多，还跑不掉。',
            },
            {
              en: 'So for three days I wrap the ticket rolls in a plastic bag and I work wet. It is okay. It is thirty-seven degrees. Honestly, I slow down a little near those piers.',
              zh: '所以那三天我把票卷包在塑料袋里，浑身湿着干活。没事，气温三十七度呢。老实说，快到那几个码头的时候，我还会稍微走慢点。',
            },
          ],
        },
        {
          id: 'helm',
          ask: { en: 'Will you always be a conductor?', zh: '你会一直当售票员吗？' },
          keywords: ['future', 'dream', 'pilot', 'helm', 'captain', 'licence', 'license', 'exam', '将来', '梦想', '舵手', '船长', '执照', '考试'],
          if: { minMet: 1 },
          reply: [
            {
              en: 'No. I am studying for the helmsman’s papers. Engine, rules of the river, tides. At night, after my daughter sleeps. The book is this thick and it is very boring, and I love it.',
              zh: '不会。我在考舵手执照。发动机、航行规则、潮水。都是晚上等女儿睡了以后看。那本书有这么厚，无聊得很，可我喜欢。',
            },
            {
              en: 'On this river the pilots are nearly all men. They say a woman cannot bring sixty tonnes to a pier in a cross current. I grew up parking a boat under my own kitchen. We will see who touches the pier softer.',
              zh: '这条河上的舵手几乎全是男的。他们说女人没法在横流里把六十吨的船靠上码头。我可是从小就把船停在自家厨房底下的。到时候看看谁靠得更轻。',
            },
          ],
          quote: {
            en: 'I grew up parking a boat under my own kitchen. We will see who touches the pier softer.',
            zh: '我可是从小就把船停在自家厨房底下的。到时候看看谁靠得更轻。',
          },
        },
      ],
      fallback: [
        {
          en: 'Mai ru, I don’t know that one. Ask me about piers. Any pier, I know the noodle shop next to it.',
          zh: 'Mai ru，这个不知道。问我码头吧。随便哪个码头，旁边哪家面好吃我都知道。',
        },
        {
          en: 'What? Say again, the engine ate my ears years ago.',
          zh: '什么？再说一遍。我这耳朵好多年前就让发动机给吃了。',
        },
        {
          en: 'That is a land question. I am a water person.',
          zh: '这是岸上的问题。我是水上的人。',
        },
      ],
      farewell: [
        {
          en: 'Okay, bye-bye kha. And on the boat: walk in!',
          zh: '好，拜拜咯。还有，上了船：往里走！',
        },
        {
          en: 'Go, go, your boat is the next whistle. Orange flag, remember.',
          zh: '快去快去，下一声哨就是你的船。认准橙旗。',
        },
        {
          en: 'Chok dee kha. Keep your phone in your pocket when you jump.',
          zh: 'Chok dee kha，好运。跳船的时候把手机揣好。',
        },
      ],
    },
  ],

  /* ───────────────────────── food ───────────────────────── */

  venues: [
    {
      id: 'soi-carts',
      name: { en: 'Pa Lek’s wok and the carts beside it', zh: '叻姨的锅，和旁边那几辆小吃车' },
      loc: 'soi',
      host: 'pa-lek',
      intro: {
        en: 'Four folding tables, a fan tied to a drainpipe, and a bucket of cutlery standing in hot water. Pa Lek cooks one thing. Anything else on the menu she orders for you by shouting down the lane, and it arrives from a neighbour’s cart with the bill added to hers.',
        zh: '四张折叠桌，一把绑在排水管上的风扇，一桶泡在热水里的勺叉。叻姨只做一样。菜单上别的东西，她朝巷子里喊一嗓子替你点，过一会儿就从邻居的车上端过来，账记在她这儿一起算。',
      },
      seats: [
        {
          id: 'wok',
          label: { en: 'The stool beside the wok', zh: '锅边的凳子' },
          line: {
            en: 'You are close enough to feel the flame on your shins. When the chillies hit the oil, everyone at the table coughs once, together, and carries on.',
            zh: '近得小腿都能感觉到火。辣椒下油锅的那一下，一桌人整齐地咳一声，然后该吃吃该聊聊。',
          },
        },
        {
          id: 'fan',
          label: { en: 'The table under the fan', zh: '风扇底下的那桌' },
          line: {
            en: 'The fan turns its head slowly from side to side, and you learn to time your mouthfuls to it. A cat inspects your ankles and finds them acceptable.',
            zh: '风扇慢悠悠地左右摇头，你渐渐学会掐着它的节奏下勺。一只猫过来检查了一下你的脚踝，表示可以接受。',
          },
        },
        {
          id: 'lane',
          label: { en: 'The table at the edge of the lane', zh: '靠巷子边的那桌' },
          line: {
            en: 'Motorbikes pass a hand’s width from your elbow, and none of them touches you. A boy delivers a block of ice; a monk’s orange robe goes by; the lane performs its whole day for you.',
            zh: '摩托车从离你胳膊肘一掌宽的地方开过去，没有一辆碰到你。一个男孩来送冰块，一袭橙色的袈裟走过，整条巷子把它的一天演给你看。',
          },
        },
      ],
      menu: [
        {
          id: 'kra-pao',
          name: { en: 'Holy basil pork on rice, fried egg', zh: '打抛猪肉饭加煎蛋' },
          native: 'ผัดกะเพราหมูสับ ไข่ดาว',
          price: 60,
          photo: 'dish-kra-pao',
          desc: {
            en: 'Minced pork, dark and glossy, tangled with wilted basil and split red chillies, over a dome of jasmine rice. The egg on top has a brown lace edge and a yolk that trembles. The smell reaches you first: pepper, clove, garlic, smoke.',
            zh: '油亮的深色猪肉末，裹着炒软的罗勒叶和拍裂的红辣椒，盖在一座小山似的茉莉香米饭上。顶上的煎蛋焦出一圈蕾丝边，蛋黄颤巍巍的。先到的是香气：胡椒、丁香、蒜，还有锅气。',
          },
          note: {
            en: 'Thailand’s default lunch, cooked in under two minutes. Break the yolk over the rice, and spoon a little prik nam pla (fish sauce with sliced chillies) on top if you want more salt and fire. Eat with the spoon; the fork only pushes.',
            zh: '泰国人的“随便吃点”，从下锅到出锅不到两分钟。把蛋黄戳破拌进饭里；想再咸一点、辣一点，就舀一小勺prik nam pla（泡着辣椒圈的鱼露）淋上去。用勺子吃，叉子只负责推。',
          },
        },
        {
          id: 'moo-ping',
          name: { en: 'Grilled pork skewers with sticky rice', zh: '炭烤猪肉串配糯米饭' },
          native: 'หมูปิ้ง ข้าวเหนียว',
          price: 40,
          photo: 'dish-moo-ping',
          slots: ['dawn', 'morning'],
          desc: {
            en: 'Three skewers of pork, sweet with coconut milk and palm sugar, charred at the edges and still spitting from the grill. The sticky rice comes in a small plastic bag, warm as a hand.',
            zh: '三串猪肉，用椰浆和棕榈糖腌得发甜，边缘烤得微焦，刚离火还在滋滋响。糯米饭装在一个小塑料袋里，温温的，像握着一只手。',
          },
          note: {
            en: 'The Bangkok commuter’s breakfast, bought from a cart on the way to the train and eaten walking. Pinch off some rice with your fingers, press it flat, and use it to pull the meat from the skewer.',
            zh: '曼谷上班族的早饭，去赶车的路上在推车前买好，边走边吃。用手指揪一小团糯米饭，压扁，再拿它把肉从签子上捋下来。',
          },
        },
        {
          id: 'som-tam',
          name: { en: 'Green papaya salad, Thai style', zh: '泰式青木瓜沙拉' },
          native: 'ส้มตำไทย',
          price: 50,
          photo: 'dish-som-tam',
          desc: {
            en: 'You hear it before you see it: the pok-pok of a wooden pestle in a clay mortar, three carts down. Shredded green papaya, bruised with lime, palm sugar, fish sauce, tomato, long beans, peanuts and dried shrimp. Cold, crunchy, and sharper than it looks.',
            zh: '人还没见着菜，先听见声音：隔着三辆车，木杵在陶臼里“啵、啵”地舂。青木瓜丝和青柠、棕榈糖、鱼露、番茄、长豆角、花生、虾米一起舂到入味。冰凉爽脆，比看上去厉害。',
          },
          note: {
            en: 'A dish from Isan, the north-east, carried to Bangkok by the people who came to work here. “Tam Thai” is the sweeter, gentler city version. The cook will ask how many chillies; “one” is a respectable answer.',
            zh: '这道菜来自东北部的伊森，是到曼谷打工的人一路带过来的。“Tam Thai”是偏甜、温和些的城里版本。摊主会问你放几个辣椒，答“一个”一点也不丢人。',
          },
        },
        {
          id: 'mango-sticky-rice',
          name: { en: 'Mango with sticky rice', zh: '芒果糯米饭' },
          native: 'ข้าวเหนียวมะม่วง',
          price: 80,
          photo: 'dish-mango-sticky-rice',
          desc: {
            en: 'Half a nam dok mai mango, sliced and fanned, the colour of an egg yolk and soft as custard. Beside it, sticky rice that has soaked up sweet coconut milk, with a spoonful of salted coconut cream on top and a scatter of crisp yellow mung beans.',
            zh: '半个水仙芒，切片摆成扇形，蛋黄的颜色，软得像奶冻。旁边是吸饱了甜椰浆的糯米饭，浇一勺带咸味的椰奶，再撒几粒炸脆的黄绿豆仁。',
          },
          note: {
            en: 'A hot-season dish: it is at its best in April and May, when the mangoes are. The pinch of salt in the coconut cream is the whole trick. Without it, it would only be sweet.',
            zh: '这是热季才有的吃法，四五月芒果最好，它也最好。椰奶里那一点盐是全部的诀窍，没有它，这就只是一份甜东西而已。',
          },
        },
        {
          id: 'cha-yen',
          name: { en: 'Thai iced tea', zh: '泰式冰奶茶' },
          native: 'ชาเย็น',
          price: 30,
          photo: 'dish-cha-yen',
          desc: {
            en: 'Strong tea pulled through a cloth filter, poured over a full cup of crushed ice, bright orange under a white cap of evaporated milk. Sometimes it skips the cup and comes in a plastic bag hooked over one finger, with a straw.',
            zh: '浓茶用布袋滤过，冲进满满一杯碎冰里，鲜亮的橙色上漂着一层白色的淡奶。有时干脆装在塑料袋里，袋口的提手往手指上一挂，插根吸管就走。',
          },
          note: {
            en: 'Sweet enough to be a dessert, and designed that way: the ice melts fast in this heat and the drink is brewed to survive it. Ask for “wan noi” if you would like less sugar. You will still get plenty.',
            zh: '甜得可以算甜品，而且是故意的：这么热的天冰化得飞快，茶就得泡得经得起稀释。想少点糖就说“wan noi”。不过端上来还是不会少到哪儿去。',
          },
        },
      ],
      minutes: 35,
    },

    {
      id: 'yaowarat-stall',
      name: { en: 'The pavement tables of Yaowarat', zh: '耀华力的路边桌' },
      loc: 'yaowarat',
      host: 'ploy',
      intro: {
        en: 'After dark, Ploy’s family sets out steel tables in front of a shuttered gold shop, and the neighbours on either side sell what the family does not: oyster omelette from the left, charcoal toast from the right, ginger soup from a cart that parks wherever it likes. By day there is only the juice cart on the corner, pressing pomegranates.',
        zh: '天黑以后，普洛伊一家在一间拉下卷闸的金铺门前摆开不锈钢桌子。自家不卖的，左右邻居有：左边是蚝煎，右边是炭烤面包，卖姜汤的推车想停哪儿就停哪儿。白天这里只有街角那辆果汁车，在榨石榴。',
      },
      seats: [
        {
          id: 'kerb',
          label: { en: 'A stool at the kerb', zh: '马路牙子边的凳子' },
          line: {
            en: 'Your back is to the traffic, and a tuk-tuk’s headlight lights up your bowl each time one passes. The broth steams pink under the neon.',
            zh: '你背对着车流，每过一辆嘟嘟车，车灯就把你的碗照亮一下。汤的热气在霓虹灯底下是粉红色的。',
          },
        },
        {
          id: 'pot',
          label: { en: 'The table next to the pot', zh: '挨着汤锅的那桌' },
          line: {
            en: 'Ploy’s father works the pot without looking up: noodles in, noodles out, a clack of the cleaver through crackling. Her grandmother sits behind him on a folding chair, counting bowls and missing nothing.',
            zh: '普洛伊的爸爸守着锅，头都不抬：下粉，捞粉，一刀下去，脆皮“咔嚓”一声。她奶奶坐在后面的折叠椅上数碗，什么都逃不过她的眼睛。',
          },
        },
      ],
      menu: [
        {
          id: 'kuay-jap',
          name: { en: 'Rolled rice noodles in peppery broth', zh: '胡椒粿汁' },
          native: 'ก๋วยจั๊บน้ำใส',
          price: 80,
          photo: 'dish-kuay-jap',
          slots: ['sunset', 'evening', 'night'],
          desc: {
            en: 'A clear broth that looks mild and is not: the white pepper arrives a second after the first spoonful and stays. Curled scrolls of rice noodle, slippery and soft, under squares of pork belly whose skin cracks like thin ice.',
            zh: '汤清清的，看着很温和，其实不然：第一勺下去，慢一秒白胡椒就到了，然后不走了。卷成小卷轴的粿条又滑又软，上面盖着切成方块的烧肉，皮脆得像薄冰。',
          },
          note: {
            en: 'A Teochew dish brought by the Chinese families who settled Yaowarat. Offal is traditional and optional. The pepper is meant to make you sweat; in a hot country that is how a soup cools you down.',
            zh: '潮州人的吃食，跟着落脚耀华力的华人家庭一起来的。按老规矩要加猪杂，不加也行。胡椒就是要让你出汗；在热带，一碗汤就是靠这个给人降温的。',
          },
        },
        {
          id: 'hoi-tod',
          name: { en: 'Crispy oyster omelette', zh: '香脆蚝煎' },
          native: 'หอยทอด',
          price: 100,
          photo: 'dish-hoi-tod',
          slots: ['sunset', 'evening', 'night'],
          desc: {
            en: 'It arrives hissing on a steel plate: a lacy pancake of egg and rice-flour batter fried hard in a flat pan, small oysters half sunk into it, on a bed of bean sprouts. A saucer of sweet chilli sauce comes alongside.',
            zh: '端上来的时候还在铁盘里嘶嘶响：蛋液和米浆在平底锅里煎得焦脆，摊成一张带花边的饼，小蚝半陷在里面，底下垫着豆芽。旁边配一小碟甜辣酱。',
          },
          note: {
            en: 'Another Teochew arrival, now thoroughly Thai. Order “hoi tod” for the crisp version or “or suan” for the soft, almost custardy one. Half the pleasure is watching the cook work the pan with two spatulas.',
            zh: '同样是潮州传过来的，如今已经彻底成了泰国味。要脆的点“hoi tod”，要软嫩得近乎蛋羹的点“or suan”。看师傅左右开弓挥两把铲子，本身就是一半的乐趣。',
          },
        },
        {
          id: 'pandan-toast',
          name: { en: 'Charcoal-toasted bun with pandan custard', zh: '炭烤面包夹斑斓奶黄' },
          native: 'ขนมปังปิ้ง ไส้สังขยาใบเตย',
          price: 30,
          photo: 'dish-pandan-toast',
          slots: ['sunset', 'evening', 'night'],
          desc: {
            en: 'A soft round bun, toasted over charcoal until the outside crackles, then split and filled until green custard runs out of the sides. It is handed over in a paper sleeve, too hot to hold comfortably.',
            zh: '一个圆圆的软面包，在炭火上烤到外皮发脆，掰开，往里灌馅，灌到绿色的奶黄从边上溢出来。装在纸袋里递给你，烫得有点拿不住。',
          },
          note: {
            en: 'The green is pandan, a fragrant leaf used across South-East Asia the way vanilla is used elsewhere. The custard, sangkhaya, is made with coconut milk and egg. You write your order on a slip and wait for your number.',
            zh: '绿色来自斑斓叶，东南亚到处用它，地位相当于别处的香草。这种奶黄叫sangkhaya，是椰浆和鸡蛋熬的。点单要先写在小纸条上，然后等叫号。',
          },
        },
        {
          id: 'bua-loy',
          name: { en: 'Black sesame dumplings in ginger soup', zh: '姜汤黑芝麻汤圆' },
          native: 'บัวลอยน้ำขิง',
          price: 50,
          photo: 'dish-bua-loy',
          slots: ['sunset', 'evening', 'night'],
          desc: {
            en: 'Five white dumplings floating in a clear, golden ginger broth, hot enough to fog your glasses. Bite one and the black sesame filling runs out like ink.',
            zh: '五个白汤圆浮在清亮的金色姜汤里，热得能把眼镜蒙上一层雾。咬开一个，黑芝麻馅像墨汁一样流出来。',
          },
          note: {
            en: 'Hot ginger soup on a thirty-degree night sounds wrong and feels right. It is how a Chinatown dinner traditionally ends; the ginger is supposed to settle everything you ate before it.',
            zh: '三十度的夜里喝滚烫的姜汤，听上去不对劲，喝下去却很对。唐人街的一顿晚饭历来是这么收尾的，据说姜能把你前面吃下去的东西都安顿好。',
          },
        },
        {
          id: 'pomegranate',
          name: { en: 'Fresh pomegranate juice', zh: '鲜榨石榴汁' },
          native: 'น้ำทับทิม',
          price: 50,
          photo: 'dish-pomegranate',
          desc: {
            en: 'A small bottle, dark red, pulled from a tub of ice. The vendor presses the fruit in a hand-cranked iron press while you wait. Sour first, then sweet, and cold enough to hurt your teeth.',
            zh: '一小瓶，深红色，从冰桶里捞出来。摊主当着你的面用一台手摇铁榨机压石榴。先酸后甜，冰得牙都疼。',
          },
          note: {
            en: 'Pomegranate carts are as much a part of Yaowarat as the gold shops. The juice is sold unsweetened; the bottle sweats in your hand and is empty before the next corner.',
            zh: '卖石榴汁的推车和金铺一样，是耀华力的标配。果汁不加糖；瓶子在你手里直冒水珠，还没走到下一个路口就喝空了。',
          },
        },
      ],
      minutes: 40,
    },
  ],

  /* ───────────────────────── rides ───────────────────────── */

  rides: [
    {
      id: 'arrival',
      name: { en: 'Suvarnabhumi to the river', zh: '从素万那普到河边' },
      frames: [
        {
          photo: 'ride-airport',
          ambience: 'airport',
          caption: {
            en: 'Suvarnabhumi: a long hall of glass and white steel ribs, and at the exit doors, a wall of warm wet air that fogs your glasses.',
            zh: '素万那普机场：玻璃和白色钢骨撑起的长长大厅。到了出口，一堵又暖又湿的空气迎面撞上来，眼镜立刻起了雾。',
          },
        },
        {
          photo: 'ride-arl',
          ambience: 'train',
          caption: {
            en: 'The Airport Rail Link runs on stilts above flat green land, past canals, billboards and tin roofs, toward a skyline that keeps getting taller.',
            zh: '机场快线架在高高的桥墩上，底下是平坦的绿地，掠过运河、广告牌和铁皮屋顶；前方的天际线越来越高。',
          },
        },
        {
          photo: 'ride-bts-city',
          ambience: 'metro',
          caption: {
            en: 'At Phaya Thai you change to the Skytrain, which threads between office towers three storeys above a road full of pink taxis.',
            zh: '在帕亚泰换乘轻轨。列车在三层楼高的地方穿行于写字楼之间，脚下的马路上挤满了粉红色的出租车。',
          },
        },
        {
          photo: 'bts-station',
          ambience: 'station',
          caption: {
            en: 'Saphan Taksin. The doors open, the cold stays on the train, and below the platform the Chao Phraya is moving slowly, the colour of milk tea.',
            zh: '郑皇桥站到了。车门一开，冷气留在了车上；站台下方，湄南河正缓缓地流，是奶茶的颜色。',
          },
        },
      ],
    },
    {
      id: 'express-boat',
      name: { en: 'Chao Phraya Express Boat', zh: '湄南河快船' },
      frames: [
        {
          photo: 'ride-boat-pier',
          ambience: 'river',
          caption: {
            en: 'A whistle, a rope thrown round a post, and the boat touches the pontoon for as long as it takes forty people to step across.',
            zh: '一声哨响，缆绳往桩上一套，船贴上浮码头，停的时间刚够四十个人迈过去。',
          },
        },
        {
          photo: 'ride-boat-river',
          ambience: 'ferry',
          caption: {
            en: 'The engine opens up and the wind arrives. Hotels, a church, wooden houses on stilts and a string of rice barges go by at the pace of a bicycle.',
            zh: '发动机一加力，风就来了。酒店、教堂、踩着木桩的老屋、一长串运米的驳船，以骑自行车的速度从身边经过。',
          },
          seconds: 7,
        },
        {
          photo: 'ride-boat-watarun',
          ambience: 'ferry',
          caption: {
            en: 'Where the river bends, the spire of Wat Arun stands over the west bank, and the conductor’s tin tube rattles its way down the aisle toward you.',
            zh: '河拐弯的地方，郑王庙的塔尖立在西岸上空；售票员的铁皮筒一路哗啦啦地响，沿着过道朝你来了。',
          },
        },
      ],
    },
    {
      id: 'skytrain',
      name: { en: 'BTS Skytrain', zh: 'BTS轻轨' },
      frames: [
        {
          photo: 'ride-bts-train',
          ambience: 'station',
          caption: {
            en: 'The train slides in above the traffic. Everyone waits inside the painted arrows until the last passenger is off.',
            zh: '列车从车流上方滑进站。所有人站在地上画好的箭头里，等最后一位乘客下完才动。',
          },
        },
        {
          photo: 'ride-bts-inside',
          ambience: 'metro',
          caption: {
            en: 'Inside it is twenty-two degrees and nearly silent. Screens play advertisements for face cream, and the sweat on your back turns cold.',
            zh: '车厢里二十二度，几乎没有声音。屏幕上播着面霜广告，背上的汗一下子变凉了。',
          },
        },
        {
          photo: 'ride-bts-city',
          ambience: 'metro',
          caption: {
            en: 'Through the window the city passes at rooftop height: water tanks, shrines on top of office blocks, a swimming pool in the sky, and far below, the patient traffic.',
            zh: '窗外，城市以屋顶的高度掠过：水塔，写字楼楼顶上的神龛，悬在半空的游泳池，还有很远的下面，那些耐心的车流。',
          },
        },
      ],
    },
    {
      id: 'tuktuk',
      name: { en: 'Tuk-tuk through the old town at night', zh: '夜里坐嘟嘟车穿过老城' },
      frames: [
        {
          photo: 'ride-tuktuk',
          ambience: 'night-city',
          caption: {
            en: 'A price is agreed, the two-stroke engine clears its throat, and you are off: three wheels, no doors, a string of coloured lights around the roof.',
            zh: '价钱讲定，二冲程发动机清了清嗓子，出发：三个轮子，没有车门，车顶上绕着一圈小彩灯。',
          },
        },
        {
          photo: 'ride-tuktuk-night',
          ambience: 'street-busy',
          caption: {
            en: 'Charoen Krung Road goes by in smells: grilled squid, incense, exhaust, durian, rain on hot tarmac. The driver takes corners as a matter of personal honour.',
            zh: '石龙军路是按气味一段段过去的：烤鱿鱼、线香、尾气、榴莲、雨水打在热柏油上。司机把每一个弯都当成关乎个人名誉的事来拐。',
          },
          seconds: 7,
        },
        {
          photo: 'ride-chinatown-gate',
          ambience: 'night-city',
          caption: {
            en: 'The red Chinatown gate at Odeon Circle swings past, lit gold, with the whole roundabout turning around it.',
            zh: '奥迪安圆环那座红色的唐人街牌楼从身边掠过，打着金色的灯，整个环岛都在绕着它转。',
          },
        },
      ],
    },
  ],

  /* ───────────────────────── events ───────────────────────── */

  events: [
    {
      id: 'downpour',
      if: { slots: ['afternoon', 'sunset'], weather: ['cloudy'], kinds: ['street', 'market', 'food', 'landmark'] },
      chance: 0.35,
      text: {
        en: 'The light turns yellow, then grey. A cool wind comes down the street carrying a smell of dust, and every vendor reaches for a sheet of plastic at the same moment. The first drops are the size of coins.',
        zh: '天光先是发黄，接着发灰。一阵凉风顺着街道吹过来，带着一股尘土味，所有摊主在同一刻伸手去拿塑料布。头几滴雨有硬币那么大。',
      },
      choices: [
        {
          label: { en: 'Squeeze under an awning with everyone else', zh: '跟大家一起挤到雨棚下' },
          result: {
            en: 'Twelve strangers, one awning. A woman hands you a plastic stool without a word. The rain roars for half an hour, the gutters run brown, and then it simply stops, and the street steams like a pot with the lid taken off.',
            zh: '十二个陌生人，一顶雨棚。一位大姐一声不吭地递给你一张塑料凳。雨吼了半个钟头，水沟里淌着黄泥汤，然后说停就停了，整条街像揭了盖的锅一样冒起热气。',
          },
          effects: [
            { t: 'weather', w: 'rain' },
            { t: 'time', minutes: 30 },
            {
              t: 'note',
              text: {
                en: 'Waited out a hot-season downpour under an awning with a dozen people. Nobody was annoyed. Someone gave me a stool.',
                zh: '和十来个人一起在雨棚下躲了一场热季的暴雨。没有一个人不耐烦，还有人给了我一张凳子。',
              },
            },
          ],
        },
        {
          label: { en: 'Buy a poncho from the 7-Eleven and keep walking', zh: '去7-Eleven买件雨衣，接着走' },
          result: {
            en: 'Thirty baht buys a pink poncho as thin as an onion skin. Inside it you are as wet as outside it, only warmer. But the streets are suddenly empty, and they are all yours.',
            zh: '三十铢买了一件粉红色的雨衣，薄得像洋葱皮。穿上以后里面和外面一样湿，只是更闷。不过街上一下子空了，整条路都是你的。',
          },
          effects: [
            { t: 'weather', w: 'rain' },
            { t: 'spend', amount: 30 },
          ],
        },
      ],
    },
    {
      id: 'lizard-crossing',
      if: { locs: ['lumphini'], slots: ['dawn', 'morning', 'afternoon'] },
      chance: 0.4,
      once: true,
      text: {
        en: 'The path ahead is blocked. A water monitor nearly two metres long is crossing from the lawn to the lake, slowly, swinging its tail, with the air of someone who has right of way and knows it.',
        zh: '前面的路被堵住了。一条将近两米长的水巨蜥正从草坪往湖边走，不紧不慢，甩着尾巴，一副“我有路权而且我知道”的派头。',
      },
      choices: [
        {
          label: { en: 'Wait for it to pass', zh: '等它过去' },
          result: {
            en: 'It takes a full minute. An old man beside you, waiting too, says something in Thai and laughs. You do not understand a word and you agree completely.',
            zh: '足足等了一分钟。旁边一位同样在等的老先生用泰语说了句什么，自己笑了。你一个字也没听懂，但是完全同意。',
          },
          effects: [
            {
              t: 'note',
              text: {
                en: 'Gave way to a two-metre lizard in Lumphini Park. It did not thank me.',
                zh: '在伦披尼公园给一条两米长的蜥蜴让了路。它没有道谢。',
              },
            },
          ],
        },
        {
          label: { en: 'Edge around it on the grass', zh: '从草地上绕过去' },
          result: {
            en: 'You give it three metres. It gives you one flick of a blue tongue, the way a shopkeeper glances at someone who is clearly not going to buy anything.',
            zh: '你离它三米远绕着走。它朝你吐了一下蓝舌头，像店主瞥了一眼明摆着不会买东西的人。',
          },
        },
      ],
    },
    {
      id: 'mango-taste',
      if: { locs: ['soi', 'flowers'], slots: ['morning', 'afternoon'] },
      chance: 0.3,
      once: true,
      text: {
        en: 'A fruit seller with a cart of yellow mangoes sees you looking. She peels one in a single spiral, cuts off a cheek and holds it out on the flat of the knife. “Nam dok mai. Chim, chim.” Taste.',
        zh: '一位推着一车黄芒果的大姐发现你在看。她一刀转着圈把皮削成一整条，片下一瓣，托在刀面上递过来。“Nam dok mai，chim，chim。”尝尝。',
      },
      choices: [
        {
          label: { en: 'Taste it, and buy a bag', zh: '尝一口，买一袋' },
          result: {
            en: 'It has no fibre at all and tastes like honey with a little lime in it. She cuts two more into a bag, adds a wooden skewer for a fork, and rounds the price down because you said aroi.',
            zh: '一丝纤维都没有，味道像蜂蜜里挤了几滴青柠。她又切了两个装进袋子，插上一根竹签当叉子，因为你说了句aroi，还给你抹了零头。',
          },
          effects: [
            { t: 'spend', amount: 60 },
            {
              t: 'note',
              text: {
                en: 'Ate nam dok mai mango out of a plastic bag, standing in the street. April is the right month to be here.',
                zh: '站在街边，从塑料袋里吃水仙芒。四月来对了。',
              },
            },
          ],
        },
        {
          label: { en: 'Taste it, smile, and walk on', zh: '尝一口，笑一笑，接着走' },
          result: {
            en: '“Mai pen rai,” she says, never mind, and is already peeling the next one for someone else. You taste mango for the next two streets.',
            zh: '“Mai pen rai。”她说，没关系，手上已经在给下一位客人削了。之后走过两条街，你嘴里还是芒果味。',
          },
        },
      ],
    },
    {
      id: 'temple-closed',
      if: { locs: ['pier', 'flowers'], slots: ['morning', 'afternoon'] },
      chance: 0.3,
      once: true,
      text: {
        en: 'A friendly man in a pressed shirt falls into step beside you. Where are you going? Ah, the temple. So sorry: closed today, special Buddhist ceremony, open again at three. But his friend has a tuk-tuk, twenty baht only, and knows a very good place to wait.',
        zh: '一位穿着熨帖衬衫的热心男士跟上你的步子。去哪儿呀？哦，寺庙。真不巧，今天有特别的佛教仪式，关门，下午三点才开。不过他朋友有辆嘟嘟车，只要二十铢，知道一个很不错的地方可以等。',
      },
      choices: [
        {
          label: { en: 'Thank him and keep walking', zh: '谢过他，接着走' },
          result: {
            en: 'You smile, say “khop khun”, and do not slow down. He wishes you a nice day and means it; there will be another visitor in a minute. The temple, of course, is open. It is always open.',
            zh: '你笑了笑，说声“khop khun”，脚下没停。他祝你玩得开心，而且是真心的，反正过一分钟又会来一位游客。寺庙当然开着。它一直都开着。',
          },
          effects: [
            {
              t: 'note',
              text: {
                en: 'Was told, very kindly, that the temple was closed today. It was not. The “very good place to wait” would have been a gem shop.',
                zh: '有人非常客气地告诉我，今天寺庙关门。并没有。所谓“很不错的可以等的地方”，多半是家宝石店。',
              },
            },
          ],
        },
        {
          label: { en: 'Ask which ceremony it is', zh: '问他是什么仪式' },
          result: {
            en: 'He thinks. “Big Buddha day,” he says, with a wide gesture that takes in the whole religion. Behind him, a woman selling cold drinks from an icebox catches your eye and shakes her head slowly from side to side.',
            zh: '他想了想。“大佛日。”他说着，大手一挥，把整个佛教都囊括了进去。在他身后，一位守着冰桶卖冷饮的大姐看着你的眼睛，慢慢地左右摇了摇头。',
          },
          effects: [{ t: 'time', minutes: 5 }],
        },
      ],
    },
    {
      id: 'water-ambush',
      if: { locs: ['soi', 'khlong'], slots: ['afternoon'], weather: ['clear', 'cloudy'] },
      chance: 0.3,
      once: true,
      text: {
        en: 'Songkran is still days away, but nobody has told the children. Three of them are crouched behind a parked motorbike with water pistols the size of their own arms, and they have seen you.',
        zh: '离泼水节还有好几天，可是没人通知孩子们。三个小家伙蹲在一辆停着的摩托车后面，手里的水枪跟他们自己的胳膊一样长，而且他们已经看见你了。',
      },
      choices: [
        {
          label: { en: 'Spread your arms and accept your fate', zh: '张开双臂，认命' },
          result: {
            en: 'They are thrilled. You are soaked from collar to knee, the smallest one shouts “Sawatdee pi mai!”, happy new year, and for ten minutes you are the coolest person on the street in both senses.',
            zh: '他们乐疯了。你从领口湿到膝盖，最小的那个喊了一声“Sawatdee pi mai！”，新年快乐。接下来十分钟，你是整条街上最凉快的人。',
          },
          effects: [
            {
              t: 'note',
              text: {
                en: 'Ambushed with water pistols a week before Songkran. Dry again within fifteen minutes; this is the one climate where that is a gift.',
                zh: '泼水节前一个星期，中了水枪的埋伏。十五分钟就干了；只有在这种天气里，被泼一身水算是一份礼物。',
              },
            },
          ],
        },
        {
          label: { en: 'Hold up your phone and plead', zh: '举起手机求饶' },
          result: {
            en: 'A grandmother’s voice from a doorway says one sharp word. The pistols are lowered. The children look at you with real pity, as at someone who has turned down a present.',
            zh: '门洞里传来一位奶奶的声音，就一个字，很干脆。水枪放下了。孩子们用真心同情的眼神看着你，像看一个把礼物退回去的人。',
          },
        },
      ],
    },
  ],

  /* ───────────────────────── culture cards ───────────────────────── */

  culture: {
    wai: {
      title: { en: 'The wai', zh: '合十礼（wai）' },
      text: {
        en: 'Palms pressed together at the chest, head dipped toward the fingertips: the wai is hello, goodbye, thank you and sorry in one gesture. The younger or junior person offers it first, and the higher the hands, the greater the respect, with the highest reserved for monks and Buddha images. Visitors are not expected to get the grades right. Return one when it is offered, and for shop staff or children a smile and a nod is the natural answer.',
        zh: '双掌在胸前合拢，头朝指尖微微一低：一个wai，同时是你好、再见、谢谢和对不起。由年轻或辈分低的一方先行礼，手举得越高越恭敬，最高的留给僧人和佛像。没人指望游客把分寸拿捏得一丝不差。别人向你行礼就回一个；对店员或小孩，微笑点头就是最自然的回应。',
      },
    },
    'spirit-house': {
      title: { en: 'Spirit houses', zh: '土地神屋' },
      text: {
        en: 'Almost every home, shop, hotel and office tower in Thailand has a san phra phum, a small house on a pillar for the guardian spirit of the land. When people build on a plot they are taking the spirit’s place, so they give it a better home in return and keep it content with daily offerings: flowers, incense, rice, water. Red strawberry soda is a favourite, straw included. The belief is older than Buddhism here and lives alongside it without any difficulty.',
        zh: '在泰国，几乎每户人家、每间店铺、每家酒店和每栋写字楼旁都有一座san phra phum：立在柱子上的小屋，供奉这块土地的守护神。人在地上盖房子，等于占了神的地方，所以要另外给它一个更好的住处，并且每天上供让它安心：鲜花、香、米饭、清水。红色的草莓汽水尤其受欢迎，吸管都要插好。这种信仰在这里比佛教更古老，至今和佛教相安无事地并存着。',
      },
    },
    songkran: {
      title: { en: 'Songkran', zh: '泼水节（宋干节）' },
      text: {
        en: 'The traditional Thai New Year falls on 13 to 15 April, at the peak of the hot season. At its heart it is a festival of cleaning and respect: houses are swept out, Buddha images are bathed with scented water, and younger people pour water over the hands of their elders to ask for a blessing. The street water fights grew out of that gentle gesture. Much of Bangkok goes home to the provinces for the holiday, so the capital is at once at its emptiest and its wettest.',
        zh: '泰国的传统新年在四月十三到十五日，正是热季最热的时候。它的本意是洒扫和敬意：把屋子里外打扫干净，用香水浴佛，晚辈把水浇在长辈手上请求祝福。街头的泼水大战，就是从这个轻柔的动作演变来的。过节时曼谷有一大半人回外府老家，所以这几天的首都既是最空的，也是最湿的。',
      },
    },
    khlong: {
      title: { en: 'A city of canals', zh: '运河上的城市' },
      text: {
        en: 'For its first century Bangkok had hardly any roads. People lived along khlongs, canals, in houses on stilts or on rafts, and went to market, to school and to the temple by boat; European visitors called it the Venice of the East. From the later nineteenth century roads were laid, and many canals were filled in to carry them. On the Thonburi side of the river the old network survives, and at a temple landing the fish are left in peace, because the water in front of a temple is treated as a sanctuary.',
        zh: '建城后的头一百年，曼谷几乎没有马路。人们沿着khlong（运河）住在高脚屋或水上浮屋里，赶集、上学、去寺庙都靠船，欧洲来客管它叫“东方威尼斯”。十九世纪后期起开始修路，许多运河被填平做了路基。河对岸的吞武里一侧，老水网还在；寺庙码头前的鱼没人去捕，因为寺前的水域被当作放生的净地。',
      },
    },
    table: {
      title: { en: 'Spoon, fork and four jars', zh: '勺子、叉子和四个小罐' },
      text: {
        en: 'Thai food is eaten with a spoon in the right hand and a fork in the left; the fork only pushes food onto the spoon, and knives are unnecessary because everything is cut small in the kitchen. Chopsticks appear for noodle dishes of Chinese origin, and sticky rice is eaten with the fingers. On every table stands the khrueang prung, four seasonings for sweet, hot, salty and sour: sugar, dried chilli, fish sauce and chilli vinegar. Adjusting your own bowl is expected, not an insult to the cook. Taste first.',
        zh: '吃泰国菜是右手拿勺、左手拿叉，叉子只负责把食物推到勺上；用不着刀，因为东西在厨房里就切小了。筷子只在吃源自中国的面条粉条时出现，糯米饭则用手抓。每张桌上都摆着khrueang prung，甜、辣、咸、酸四味调料：白糖、干辣椒面、鱼露和辣椒醋。给自己那一碗再调调味是理所当然的，算不上冒犯厨子。不过请先尝一口。',
      },
    },
    malai: {
      title: { en: 'Phuang malai', zh: '茉莉花环（phuang malai）' },
      text: {
        en: 'The small garlands strung at the flower market are made of jasmine buds, with roses, marigolds or white crown flowers for the tassel. They are offerings, not decorations: laid before Buddha images and spirit houses, given to elders and honoured guests, and hung from the rear-view mirrors of taxis and the bows of long-tail boats for protection. Children sell them to drivers at red lights. A fresh one lasts a single day, which is why the market never closes.',
        zh: '花市上穿的那种小花环，主体是茉莉花苞，坠子用玫瑰、万寿菊或白色的牛角瓜花。它们是供品，不是装饰：供在佛像和土地神屋前，献给长辈和贵客，也挂在出租车的后视镜和长尾船的船头上保平安。红灯前常有孩子向司机兜售。一串新鲜的花环只能撑一天，所以花市从不打烊。',
      },
    },
  },

  /* ───────────────────────── photographs ───────────────────────── */

  photos: {
    'hotel-room': 'Simple modern hotel room in Bangkok with a large window, daylight, city view beyond, no people, landscape',
    'hotel-window': 'View over Bangkok rooftops to the Chao Phraya River and high-rise skyline near Bang Rak or Sathorn, daytime, from a high window, landscape',
    'rooftop-night': 'Bangkok skyline at night seen from a rooftop, Chao Phraya River and lit towers, landscape',
    'soi-day': 'Narrow Bangkok soi (side lane) with street food carts under umbrellas, tangled overhead cables, shophouses, daytime, landscape',
    'soi-night': 'Bangkok side street at night with lit street food stalls, bare bulbs, plastic stools, landscape',
    'bts-station': 'BTS Skytrain at Saphan Taksin station, Bangkok, platform and train with the Chao Phraya River or Taksin Bridge visible, daytime, landscape',
    'sathorn-pier': 'Sathorn (Central) Pier on the Chao Phraya River, Bangkok, express boat docking at the pontoon under Taksin Bridge, landscape',
    'wat-arun': 'Wat Arun central prang seen from within the temple grounds, Bangkok, porcelain decoration visible, blue sky, landscape',
    'wat-arun-sunset': 'Wat Arun prang silhouetted at sunset with orange sky, Bangkok, landscape',
    'flower-market': 'Pak Khlong Talat flower market, Bangkok, stalls piled with marigold garlands, orchids and roses, daytime, landscape',
    'flower-market-night': 'Pak Khlong Talat flower market at night under fluorescent lights, sacks of marigolds and roses wrapped in newspaper, landscape',
    'yaowarat-day': 'Yaowarat Road in Bangkok Chinatown by day, Chinese and Thai shop signs overhanging the street, gold shops, traffic, landscape',
    'yaowarat-night': 'Yaowarat Road, Bangkok Chinatown at night, neon signs in Chinese and Thai, street food stalls, wet road, landscape',
    lumphini: 'Lumphini Park, Bangkok, lake with trees and the city skyline of towers behind, daytime, landscape',
    'monitor-lizard': 'Asian water monitor lizard (Varanus salvator) on the grass beside the lake in Lumphini Park, Bangkok, close view, landscape',
    'khlong-bang-luang': 'Khlong Bang Luang canal in Thonburi, Bangkok, old wooden houses on stilts along the water with a boardwalk, near the Artist’s House (Baan Silapin), landscape',
    'khlong-coffee': 'Small wooden canal-side landing or simple waterside stall with a tin roof on a Thonburi khlong, Bangkok, tables by green water, landscape',
    'dish-kra-pao': 'Pad kra pao moo: Thai holy basil stir-fried minced pork on rice with a crispy fried egg on top, close-up, landscape',
    'dish-moo-ping': 'Moo ping: Thai grilled pork skewers on a charcoal grill or served with sticky rice in a bag, close-up, landscape',
    'dish-som-tam': 'Som tam Thai: green papaya salad with peanuts, tomato and long beans on a plate, close-up, landscape',
    'dish-mango-sticky-rice': 'Khao niao mamuang: sliced ripe mango with sticky rice and coconut cream, close-up, landscape',
    'dish-cha-yen': 'Cha yen: orange Thai iced tea with milk in a cup of ice, close-up, landscape',
    'dish-kuay-jap': 'Kuay jap nam sai: bowl of rolled rice noodles in clear peppery broth with crispy pork belly, Bangkok Chinatown, close-up, landscape',
    'dish-hoi-tod': 'Hoi tod: Thai crispy oyster or mussel omelette on bean sprouts on a plate, close-up, landscape',
    'dish-pandan-toast': 'Thai toasted bun (khanom pang ping) filled with green pandan custard (sangkhaya), close-up, landscape',
    'dish-bua-loy': 'Black sesame dumplings (tang yuan / bua loy) in clear ginger soup in a bowl, close-up, landscape',
    'dish-pomegranate': 'Bottles of fresh red pomegranate juice on ice at a street cart in Yaowarat, Bangkok, with cut pomegranates, landscape',
    'ride-airport': 'Suvarnabhumi Airport, Bangkok, terminal interior with glass walls and curved white steel trusses, landscape',
    'ride-arl': 'Airport Rail Link train on its elevated track in Bangkok, or the view from it over the eastern suburbs, landscape',
    'ride-bts-city': 'BTS Skytrain on its elevated viaduct between high-rise buildings in central Bangkok (Silom or Siam), seen from above or from the train, landscape',
    'ride-boat-pier': 'Chao Phraya Express Boat with an orange flag docking at a pier, passengers stepping aboard, Bangkok, landscape',
    'ride-boat-river': 'View along the Chao Phraya River from a boat, Bangkok, with a tug towing rice barges and riverside buildings, landscape',
    'ride-boat-watarun': 'Wat Arun seen from a boat on the Chao Phraya River, Bangkok, daytime, landscape',
    'ride-bts-train': 'BTS Skytrain arriving at an elevated station platform in Bangkok, daytime, landscape',
    'ride-bts-inside': 'Interior of a BTS Skytrain carriage in Bangkok, seats, handrails and windows, few people, landscape',
    'ride-tuktuk': 'Tuk-tuk (auto rickshaw) with coloured lights parked on a Bangkok street at night, landscape',
    'ride-tuktuk-night': 'Bangkok street at night with light trails and a tuk-tuk in motion, old town or Charoen Krung Road, landscape',
    'ride-chinatown-gate': 'Chinatown Gate at Odeon Circle, Bangkok, illuminated at night, landscape',
  },
};

export default city;
