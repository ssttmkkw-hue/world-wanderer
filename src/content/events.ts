import type { EventDef } from '../core/types';

/**
 * Reusable travel moments. They work in any city because they only refer to
 * kinds of place, time and weather. `goto: '@food'` walks to the nearest open
 * place of that kind. City modules add their own particular events.
 */
export const GENERIC_EVENTS: EventDef[] = [
  {
    id: 'g-rain-starts', chance: 0.22, if: { weather: ['cloudy'], kinds: ['street', 'market', 'view', 'nature', 'landmark'], slots: ['morning', 'afternoon', 'sunset', 'evening'] },
    text: { en: 'The first drops land on your sleeve. Within a minute the street has changed colour and people are walking faster.', zh: '头几滴雨落在你袖子上。不到一分钟，街道换了颜色，行人加快了脚步。' },
    effects: [{ t: 'weather', w: 'rain' }],
    choices: [
      { label: { en: 'Find somewhere dry with a hot drink', zh: '找个能喝热饮的地方躲雨' }, result: { en: 'You are not the only one with this idea. The window seats are already taken by people watching the rain.', zh: '有这个想法的不只你一个。靠窗的位子已经被看雨的人占了。' }, effects: [{ t: 'goto', loc: '@food' }] },
      { label: { en: 'Keep walking. It’s only water', zh: '接着走，不过是水而已' }, result: { en: 'Your shoes disagree, but the city looks better wet.', zh: '你的鞋不这么想，不过淋湿的城市确实更好看。' }, effects: [{ t: 'note', text: { en: 'Walked on through the rain. Worth it.', zh: '冒雨走了一段。值得。' } }] },
    ],
  },
  {
    id: 'g-rain-stops', chance: 0.3, if: { weather: ['rain'], slots: ['afternoon', 'sunset'] },
    text: { en: 'The rain thins, then stops mid-sentence. Light comes back from under the cloud and every surface shines.', zh: '雨渐渐稀了，然后像话说到一半似的停了。光从云底下回来，所有的表面都在发亮。' },
    effects: [{ t: 'weather', w: 'cloudy' }, { t: 'note', text: { en: 'The hour after rain: everything rinsed.', zh: '雨后的那一个钟头：万物都洗过了。' } }],
  },
  {
    id: 'g-fog-lifts', chance: 0.35, if: { weather: ['fog'], slots: ['morning', 'afternoon'] },
    text: { en: 'The fog pulls back like a curtain being drawn by someone unhurried. The far side of things reappears.', zh: '雾像被一个不慌不忙的人拉开的帘子，慢慢退去。远处的东西重新出现。' },
    effects: [{ t: 'weather', w: 'clear' }],
  },
  {
    id: 'g-busker', chance: 0.2, if: { kinds: ['street', 'transit', 'market'], slots: ['afternoon', 'sunset', 'evening'], weather: ['clear', 'cloudy'] },
    text: { en: 'A musician is setting up a few steps away. Two test notes, a pause, and then a tune you almost know.', zh: '几步外有个乐手正在摆摊。试了两个音，停一下，然后是一支你差点叫得出名字的曲子。' },
    choices: [
      { label: { en: 'Stay for the whole song', zh: '听完整首' }, result: { en: 'Nobody claps at the end, but three people who were walking are now standing still.', zh: '曲终没人鼓掌，但有三个本来在赶路的人停了下来。' }, effects: [{ t: 'time', minutes: 8 }, { t: 'note', text: { en: 'Stopped for a street musician. Left a coin and took the tune with me.', zh: '为一位街头乐手停了下来。留下一枚硬币，带走了一支曲子。' } }] },
      { label: { en: 'Walk on, carrying the tune', zh: '继续走，把调子带上' } },
    ],
  },
  {
    id: 'g-golden', chance: 0.5, once: false, if: { slots: ['sunset'], weather: ['clear'], kinds: ['view', 'nature', 'landmark', 'street'] },
    text: { en: 'The light turns. For ten minutes everything is the colour of honey and people keep stopping to look at ordinary walls.', zh: '光线变了。有十分钟，一切都是蜂蜜的颜色，人们不停地站住，看那些再普通不过的墙。' },
    choices: [
      { label: { en: 'Stand still until it’s over', zh: '站着不动，直到它结束' }, effects: [{ t: 'time', minutes: 12 }, { t: 'note', text: { en: 'Golden hour. Did nothing, on purpose.', zh: '黄金时刻。故意什么也没做。' } }] },
      { label: { en: 'Keep moving through it', zh: '在这光里继续走' } },
    ],
  },
  {
    id: 'g-lost', chance: 0.14, once: true, if: { kinds: ['street'], slots: ['morning', 'afternoon'] },
    text: { en: 'You took the wrong turn two corners ago and only notice now. This street was not in the plan. It has a cat, a bicycle, and a door painted a blue you have not seen before.', zh: '你在两个路口之前就拐错了，现在才发现。这条街不在计划里。这里有一只猫、一辆自行车，还有一扇你从没见过的蓝色的门。' },
    effects: [{ t: 'time', minutes: 10 }, { t: 'note', text: { en: 'Got lost for ten minutes. Best ten minutes of the afternoon.', zh: '迷路了十分钟。是这个下午最好的十分钟。' } }],
  },
  {
    id: 'g-fellow', chance: 0.14, once: true, if: { kinds: ['transit', 'view', 'landmark'], slots: ['morning', 'afternoon', 'sunset'] },
    text: { en: 'Someone with a rucksack and a paper map asks if you know the way. You don’t. You work it out together, which takes longer and is nicer.', zh: '一个背着背包、拿着纸质地图的人问你认不认得路。你不认得。你们一起研究，花的时间更长，却也更愉快。' },
    effects: [{ t: 'time', minutes: 6 }],
  },
  {
    id: 'g-photo-favour', chance: 0.14, once: true, if: { kinds: ['landmark', 'view'], slots: ['morning', 'afternoon', 'sunset'] },
    text: { en: 'A couple holds out a phone and mimes a camera. You take four pictures, to be safe. They check them and bow, wave, or nod, depending on where they are from.', zh: '一对情侣递来手机，比划了个拍照的动作。保险起见你拍了四张。他们看过照片，鞠躬、挥手或点头，取决于他们从哪里来。' },
  },
  {
    id: 'g-quiet-morning', chance: 0.3, once: false, if: { slots: ['dawn'], kinds: ['street', 'nature', 'view', 'landmark'] },
    text: { en: 'It is early enough that the place still belongs to the people who work here. A shutter goes up. Someone sweeps. You are the only visitor.', zh: '时间还早，这地方还属于在这里干活的人。一扇卷帘门拉了上去，有人在扫地。你是唯一的访客。' },
    effects: [{ t: 'note', text: { en: 'Up before the crowds. The city let me watch it wake.', zh: '赶在人群之前起床。这座城市让我看着它醒来。' } }],
  },
  {
    id: 'g-market-taste', chance: 0.25, if: { kinds: ['market'], slots: ['morning', 'afternoon'] },
    text: { en: 'A stallholder holds out something on a toothpick before you have even slowed down. Refusing would be rude.', zh: '你还没放慢脚步，摊主已经用牙签递过来一样东西。拒绝就不礼貌了。' },
    choices: [
      { label: { en: 'Try it', zh: '尝尝' }, result: { en: 'Better than expected, and you still have no idea what it was.', zh: '比想象的好吃，而你仍然不知道那是什么。' }, effects: [{ t: 'note', text: { en: 'Ate something at the market without knowing its name.', zh: '在市场吃了一样叫不出名字的东西。' } }] },
      { label: { en: 'Smile and keep going', zh: '笑一笑，接着走' } },
    ],
  },
  {
    id: 'g-delay', chance: 0.12, once: true, if: { kinds: ['transit'], slots: ['morning', 'afternoon', 'evening'] },
    text: { en: 'The board says the next departure is delayed. Around you, locals sigh in the particular way of people who expected this.', zh: '显示牌上说下一班晚点。周围的本地人叹了口气，是那种早就料到了的叹法。' },
    choices: [
      { label: { en: 'Wait on the platform and watch people', zh: '在站台等，顺便看人' }, effects: [{ t: 'time', minutes: 20 }, { t: 'note', text: { en: 'A delay. Watched a station go about its business.', zh: '车晚点了。看了一会儿车站自己忙活。' } }] },
      { label: { en: 'Never mind. Look around here instead', zh: '算了，就在附近转转' } },
    ],
  },
  {
    id: 'g-bench', chance: 0.18, once: false, if: { kinds: ['nature', 'view'], slots: ['afternoon'] },
    text: { en: 'There is an empty bench facing exactly the right direction. This does not happen often.', zh: '有一张空着的长椅，正好朝着最对的方向。这种事不常有。' },
    choices: [
      { label: { en: 'Sit for a while', zh: '坐一会儿' }, effects: [{ t: 'time', minutes: 20 }, { t: 'note', text: { en: 'Twenty minutes on a bench with nothing to do. Finally on holiday.', zh: '在长椅上无所事事地坐了二十分钟。总算是在度假了。' } }] },
      { label: { en: 'Not yet', zh: '先不坐' } },
    ],
  },
  {
    id: 'g-evening-lights', chance: 0.4, once: false, if: { slots: ['evening'], kinds: ['street', 'market', 'landmark'] },
    text: { en: 'The lamps come on one after another, not all at once, as if someone were walking ahead of you lighting them.', zh: '灯一盏接一盏地亮起来，不是同时亮的，像是有人走在你前面，一路点过去。' },
  },
  {
    id: 'g-night-walk', chance: 0.3, once: true, if: { slots: ['night'], kinds: ['street'] },
    text: { en: 'Late. The shutters are down and your footsteps are the loudest thing on the street. Somewhere above, one window is still lit and someone is washing dishes.', zh: '夜深了。卷帘门都拉下来了，街上最响的是你自己的脚步声。楼上有一扇窗还亮着，有人在洗碗。' },
    effects: [{ t: 'note', text: { en: 'Walked home late through empty streets.', zh: '深夜穿过空荡荡的街道走回住处。' } }],
  },
  {
    id: 'g-snow', chance: 0.4, once: true, if: { weather: ['snow'], kinds: ['street', 'nature', 'view', 'landmark'] },
    text: { en: 'It is snowing in the quiet way, big flakes with no wind. Sound drops out of the world a little.', zh: '雪下得很安静，大片的雪花，没有风。世界的声音小了一些。' },
    effects: [{ t: 'note', text: { en: 'Snow. Everything went quiet.', zh: '下雪了。一切都静了下来。' } }],
  },
  {
    id: 'g-dog', chance: 0.12, once: true, if: { kinds: ['street', 'nature'], slots: ['morning', 'afternoon'] },
    text: { en: 'A small dog on a long lead has decided you are interesting. Its owner apologises in a language you half follow. The dog does not apologise.', zh: '一只牵着长绳的小狗认定你很有意思。它的主人用一种你半懂不懂的语言道歉。狗并不道歉。' },
  },
  {
    id: 'g-postcard-rack', chance: 0.15, once: true, if: { kinds: ['shop', 'market', 'street'], slots: ['morning', 'afternoon'] },
    text: { en: 'A rack of postcards outside a shop, sun-faded on one side. The photographs are all slightly better than the real thing and slightly worse than what you are looking at now.', zh: '店门口有一架明信片，一面被太阳晒褪了色。照片都比实物好看一点，又都比你眼前看到的差一点。' },
  },
  {
    id: 'g-local-tip', chance: 0.14, once: true, if: { kinds: ['food', 'shop'], slots: ['morning', 'afternoon', 'evening'] },
    text: { en: 'The person at the next table sees your map and can’t help it. A finger lands on a street you hadn’t considered. “Here. Not there. Here.”', zh: '邻桌的人看见你的地图，实在忍不住。一根手指落在一条你没考虑过的街上：“这儿。不是那儿。这儿。”' },
    effects: [{ t: 'note', text: { en: 'A stranger corrected my map. They were right.', zh: '一个陌生人纠正了我的地图。他是对的。' } }],
  },
  {
    id: 'g-homesick', chance: 0.1, once: true, if: { minDay: 3, kinds: ['lodging'], slots: ['evening', 'night'] },
    text: { en: 'The room is quiet. For a moment you think of your own kitchen, your own cup. Then the feeling passes and you are glad to be exactly here.', zh: '房间很安静。有一瞬间你想起自己家的厨房、自己的杯子。然后这感觉过去了，你庆幸自己此刻就在这里。' },
  },
  {
    id: 'g-clear-after-cloud', chance: 0.25, if: { weather: ['cloudy'], slots: ['sunset'], kinds: ['view', 'nature', 'landmark', 'street'] },
    text: { en: 'The cloud breaks low in the west at the last possible moment, and the whole sky lights from underneath.', zh: '在最后一刻，西边低处的云裂开了，整片天空从下面被点亮。' },
    effects: [{ t: 'weather', w: 'clear' }],
  },
  {
    id: 'g-laundry', chance: 0.12, once: true, if: { kinds: ['street'], slots: ['morning'], weather: ['clear'] },
    text: { en: 'Washing is out on the balconies. A radio is on somewhere. This is a street where people live, and for a moment you are just a neighbour passing.', zh: '阳台上晾着洗好的衣服，不知哪家开着收音机。这是一条有人过日子的街，有那么一刻，你只是个路过的邻居。' },
  },
  {
    id: 'g-stars', chance: 0.3, once: true, if: { slots: ['night'], weather: ['clear'], kinds: ['nature', 'view'] },
    text: { en: 'Away from the lamps the sky is crowded. You had forgotten there were this many.', zh: '离开路灯，天上挤满了星星。你都忘了原来有这么多。' },
    effects: [{ t: 'note', text: { en: 'Stars. More than at home.', zh: '星星。比家里多。' } }],
  },
];
