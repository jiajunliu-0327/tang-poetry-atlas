import type { Poem } from '../../types';
import { R, REFS } from '../helpers';

/** 初唐诗歌 */
export const CHU_POEMS: Poem[] = [
  {
    id: 'wangbo-songdushao',
    title: '送杜少府之任蜀州',
    poetId: 'wangbo',
    genre: '五言律诗',
    themes: ['送别怀人'],
    text: '城阙辅三秦，风烟望五津。\n与君离别意，同是宦游人。\n海内存知己，天涯若比邻。\n无为在歧路，儿女共沾巾。',
    date: { note: '具体创作年份待考，约作于长安为官时期' },
    place: { loc: 'changan', uncertain: true, note: '一般认为作于长安，确切地点待考' },
    background: '送杜姓友人赴蜀州（今四川崇州）任县尉之作，一洗送别诗悲戚之气。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('zsh', 'B'), R('tsjs', 'B', '送杜少府之任蜀州条目')),
  },
  {
    id: 'wangbo-tengwangge',
    title: '滕王阁诗',
    poetId: 'wangbo',
    genre: '七言古诗',
    themes: ['登临游览', '咏史怀古'],
    text: '滕王高阁临江渚，佩玉鸣鸾罢歌舞。\n画栋朝飞南浦云，珠帘暮卷西山雨。\n闲云潭影日悠悠，物换星移几度秋。\n阁中帝子今何在？槛外长江空自流。',
    date: { year: 675 },
    place: { loc: 'hongzhou' },
    background: '上元二年（675）滕王阁宴后附于《滕王阁序》之作，慨叹时光流转、盛衰无常。',
    credibility: { date: 'A', place: 'A', text: 'A' },
    textVerified: false,
    sources: REFS(R('jts', 'A', '文苑传上'), R('qts', 'A'), R('tsjs', 'B', '滕王阁诗条目')),
  },
  {
    id: 'luobinwang-yonge',
    title: '咏鹅',
    poetId: 'luobinwang',
    genre: '五言古诗',
    themes: ['咏物'],
    text: '鹅，鹅，鹅，曲项向天歌。\n白毛浮绿水，红掌拨清波。',
    date: { note: '相传七岁所作，具体年份无确证' },
    place: { loc: 'yiwu', uncertain: true, note: '相传作于义乌，无文献确证' },
    background: '相传骆宾王七岁所作，形象鲜明，音韵流转，为后世传诵的启蒙名篇。',
    credibility: { date: 'D', place: 'D', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'C', '咏鹅条目')),
  },
  {
    id: 'luobinwang-yishui',
    title: '于易水送人',
    poetId: 'luobinwang',
    genre: '五言绝句',
    themes: ['送别怀人', '咏史怀古'],
    text: '此地别燕丹，壮士发冲冠。\n昔时人已没，今日水犹寒。',
    date: { note: '具体创作年份待考' },
    place: { loc: 'yishui' },
    background: '借荆轲刺秦易水送别之典，寄怀才不遇之愤。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '于易水送人条目')),
  },
  {
    id: 'yangjiong-congjun',
    title: '从军行',
    poetId: 'yangjiong',
    genre: '五言律诗',
    themes: ['边塞战争'],
    text: '烽火照西京，心中自不平。\n牙璋辞凤阙，铁骑绕龙城。\n雪暗凋旗画，风多杂鼓声。\n宁为百夫长，胜作一书生。',
    date: { note: '具体创作年份待考' },
    background: '初唐边塞诗名篇，抒写投笔从戎、建功立业的豪情。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '从军行条目')),
  },
  {
    id: 'luzhaolin-changan',
    title: '长安古意',
    poetId: 'luzhaolin',
    genre: '七言歌行',
    themes: ['社会现实', '咏史怀古'],
    text: '长安大道连狭斜，青牛白马七香车。\n玉辇纵横过主第，金鞭络绎向侯家。\n龙衔宝盖承朝日，凤吐流苏带晚霞。\n百尺游丝争绕树，一群娇鸟共啼花。\n啼花戏蝶千门侧，碧树银台万种色。\n复道交窗作合欢，双阙连甍垂凤翼。\n梁家画阁天中起，汉帝金茎云外直。\n楼前相望不相知，陌上相逢讵相识。\n借问吹箫向紫烟，曾经学舞度芳年。\n得成比目何辞死，愿作鸳鸯不羡仙。\n比目鸳鸯真可羡，双去双来君不见。\n生憎帐额绣孤鸾，好取门帘帖双燕。\n双燕双飞绕画梁，罗帏翠被郁金香。\n片片行云著蝉鬓，纤纤初月上鸦黄。\n鸦黄粉白车中出，含娇含态情非一。\n妖童宝马铁连钱，娼妇盘龙金屈膝。\n御史府中乌夜啼，廷尉门前雀欲栖。\n隐隐朱城临玉道，遥遥翠幰没金堤。\n挟弹飞鹰杜陵北，探丸借客渭桥西。\n俱邀侠客芙蓉剑，共宿娼家桃李蹊。\n娼家日暮紫罗裙，清歌一啭口氛氲。\n北堂夜夜人如月，南陌朝朝骑似云。\n南陌北堂连北里，五剧三条控三市。\n弱柳青槐拂地垂，佳气红尘暗天起。\n汉代金吾千骑来，翡翠屠苏鹦鹉杯。\n罗襦宝带为君解，燕歌赵舞为君开。\n别有豪华称将相，转日回天不相让。\n意气由来排灌夫，专权判不容萧相。\n专权意气本豪雄，青虬紫燕坐春风。\n自言歌舞长千载，自谓骄奢凌五公。\n节物风光不相待，桑田碧海须臾改。\n昔时金阶白玉堂，即今唯见青松在。\n寂寂寥寥扬子居，年年岁岁一床书。\n独有南山桂花发，飞来飞去袭人裾。',
    date: { year: 670, uncertain: true, note: '约作于唐高宗时期，具体年份待考' },
    place: { loc: 'changan' },
    background: '初唐七言歌行代表作，铺陈长安豪门奢华，寄讽于繁华之景。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: true,
    variantNote: '文本据维基文库（底本《乐府诗集》），百尺一作百丈、扬子一作杨子等异文从通行本',
    sources: REFS(R('qts', 'A', '卷四一'), R('tsjs', 'B', '长安古意条目')),
  },
  {
    id: 'chenziang-youzhoutai',
    title: '登幽州台歌',
    poetId: 'chenziang',
    genre: '杂言古诗',
    themes: ['咏史怀古', '人生感悟'],
    text: '前不见古人，后不见来者。\n念天地之悠悠，独怆然而涕下！',
    date: { year: 696 },
    place: { loc: 'youzhou' },
    background: '万岁通天元年随武攸宜征契丹，屡谏不用，登蓟北楼（幽州台）感怀而作。',
    credibility: { date: 'B', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '登幽州台歌条目')),
  },
  {
    id: 'chenziang-ganyu2',
    title: '感遇·其二',
    poetId: 'chenziang',
    genre: '五言古诗',
    themes: ['咏物', '人生感悟'],
    text: '兰若生春夏，芊蔚何青青。\n幽独空林色，朱蕤冒紫茎。\n迟迟白日晚，袅袅秋风生。\n岁华尽摇落，芳意竟何成。',
    date: { note: '《感遇》三十八首具体年份多待考' },
    background: '以香草兰若自喻，寄怀才不遇之慨，上承楚辞传统。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '感遇条目')),
  },
  {
    id: 'zhangruoxu-chunjiang',
    title: '春江花月夜',
    poetId: 'zhangruoxu',
    genre: '七言歌行',
    themes: ['山水田园', '人生感悟', '思乡思亲'],
    text: '春江潮水连海平，海上明月共潮生。\n滟滟随波千万里，何处春江无月明！\n江流宛转绕芳甸，月照花林皆似霰。\n空里流霜不觉飞，汀上白沙看不见。\n江天一色无纤尘，皎皎空中孤月轮。\n江畔何人初见月？江月何年初照人？\n人生代代无穷已，江月年年望相似。\n不知江月待何人？但见长江送流水。\n白云一片去悠悠，青枫浦上不胜愁。\n谁家今夜扁舟子？何处相思明月楼？\n可怜楼上月徘徊，应照离人妆镜台。\n玉户帘中卷不去，捣衣砧上拂还来。\n此时相望不相闻，愿逐月华流照君。\n鸿雁长飞光不度，鱼龙潜跃水成文。\n昨夜闲潭梦落花，可怜春半不还家。\n江水流春去欲尽，江潭落月复西斜。\n斜月沉沉藏海雾，碣石潇湘无限路。\n不知乘月几人归，落月摇情满江树。',
    date: { note: '创作年份待考，学界多定为初唐后期' },
    place: { uncertain: true, note: '创作地点待考（一说扬州一带江畔）' },
    background: '以春江月夜为背景，融宇宙之问、游子思妇之情于一体，被闻一多誉为“诗中的诗，顶峰上的顶峰”。',
    credibility: { date: 'D', place: 'D', text: 'A' },
    textVerified: true,
    variantNote: '文本据维基文库（底本《乐府诗集》《古今诗删》），江月年年望相似一作祗相似',
    funFact: '「不知江月待何人？」骆玉明老师说：「江上的月亮它在等待谁呢？每一个人，都是被这个世界所等待的人。」世界之所以有意义，是因为你用你的方法去认识了世界。',
    sources: REFS(R('qts', 'A', '卷一一七'), R('tsjs', 'B', '春江花月夜条目')),
  },
  {
    id: 'hezhizhang-huixiang',
    title: '回乡偶书·其一',
    poetId: 'hezhizhang',
    genre: '七言绝句',
    themes: ['思乡思亲', '人生感悟'],
    text: '少小离家老大回，乡音无改鬓毛衰。\n儿童相见不相识，笑问客从何处来。',
    date: { year: 744 },
    place: { loc: 'yuezhou' },
    background: '天宝三载（744）八十六岁辞官还乡（越州永兴）时作，感慨人生易老。',
    credibility: { date: 'B', place: 'B', text: 'A' },
    textVerified: false,
    funFact: '贺知章回越州时被笑问「客从何处来」——他成为故乡里的异乡人。',
    sources: REFS(R('qts', 'A'), R('jts', 'B', '文苑传中'), R('tsjs', 'B', '回乡偶书条目')),
  },
  {
    id: 'hezhizhang-yongliu',
    title: '咏柳',
    poetId: 'hezhizhang',
    genre: '七言绝句',
    themes: ['咏物'],
    text: '碧玉妆成一树高，万条垂下绿丝绦。\n不知细叶谁裁出，二月春风似剪刀。',
    date: { note: '具体创作年份待考' },
    background: '以“碧玉”“丝绦”状新柳，以“剪刀”拟春风，构思新巧。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '咏柳条目')),
  },
  {
    id: 'wanghan-liangzhou',
    title: '凉州词·其一',
    poetId: 'wanghan',
    genre: '七言绝句',
    themes: ['边塞战争'],
    text: '葡萄美酒夜光杯，欲饮琵琶马上催。\n醉卧沙场君莫笑，古来征战几人回？',
    date: { note: '具体创作年份待考' },
    background: '盛唐边塞名作，以豪饮之辞写征战之悲，气势豪迈。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    funFact: '王立群老师讲过：上战场就必然有牺牲，上了战场以后，能活着回来，那叫幸运。王翰在这里把「马革裹尸」换成了「醉卧沙场」，同样是在战场上牺牲了，东汉的马援可以说那叫马革裹尸，但唐代的王翰也可以说那叫醉卧沙场。死在战场上，光荣在战场上，就好像是自己在沙场上喝醉了，睡着了一样，请君不要笑话我。——这便是汉朝特有的雄壮，和唐朝独有的浪漫。',
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '凉州词条目')),
  },
  {
    id: 'wangzhihuan-dengguanquelou',
    title: '登鹳雀楼',
    poetId: 'wangzhihuan',
    genre: '五言绝句',
    themes: ['登临游览', '人生感悟'],
    text: '白日依山尽，黄河入海流。\n欲穷千里目，更上一层楼。',
    date: { note: '具体创作年份待考' },
    place: { loc: 'puzhou' },
    background: '登蒲州（今山西永济）鹳雀楼之作，气象宏阔，蕴含哲理。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '登鹳雀楼条目')),
  },
  {
    id: 'wangzhihuan-liangzhou',
    title: '凉州词·其一',
    poetId: 'wangzhihuan',
    genre: '七言绝句',
    themes: ['边塞战争', '思乡思亲'],
    text: '黄河远上白云间，一片孤城万仞山。\n羌笛何须怨杨柳，春风不度玉门关。',
    date: { note: '具体创作年份待考' },
    place: { uncertain: true, note: '诗歌中的玉门关为意象，不能视为实际到访记录' },
    background: '边塞名作，写边地苍凉与征人怨情，委婉深挚。',
    credibility: { date: 'D', place: 'D', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '凉州词条目')),
  },
{
  "id": "dushenyan-hejinling",
  "title": "和晋陵陆丞早春游望",
  "poetId": "dushenyan",
  "genre": "五言律诗",
  "themes": [
    "山水田园",
    "咏怀"
  ],
  "text": "独有宦游人，偏惊物候新。\n云霞出海曙，梅柳渡江春。\n淑气催黄鸟，晴光转绿蘋。\n忽闻歌古调，归思欲沾巾。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "晋陵（今江苏常州）友人陆丞寄诗，杜审言和之，创作地待考"
  },
  "background": "和友人陆丞《早春游望》之作，写宦游江南之思乡情。被后人推为初唐五律典范。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "和晋陵陆丞早春游望条目"
    }
  ]
},
{
  "id": "songzhiwen-duhanjiang",
  "title": "渡汉江",
  "poetId": "songzhiwen",
  "genre": "五言绝句",
  "themes": [
    "思乡思亲"
  ],
  "text": "岭外音书断，经冬复历春。\n近乡情更怯，不敢问来人。",
  "date": {
    "year": 706,
    "uncertain": true,
    "note": "约神龙二年自贬所逃归途中作"
  },
  "place": {
    "loc": "xiangyang",
    "uncertain": true,
    "note": "作于渡汉水途中，具体地点待考"
  },
  "background": "自岭南贬所逃归，渡汉水近乡，情怯不敢问，语浅而情深。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "渡汉江条目"
    }
  ]
},
{
  "id": "shenquanqi-dubujian",
  "title": "独不见",
  "poetId": "shenquanqi",
  "genre": "七言律诗",
  "themes": [
    "爱情与友情",
    "边塞战争"
  ],
  "text": "卢家少妇郁金堂，海燕双栖玳瑁梁。\n九月寒砧催木叶，十年征戍忆辽阳。\n白狼河北音书断，丹凤城南秋夜长。\n谁谓含愁独不见，更教明月照流黄。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "乐府旧题，写长安少妇对征人的思念，为早期七律成熟之作。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "独不见条目"
    }
  ]
},
{
  "id": "shenquanqi-zashi",
  "title": "杂诗·其三",
  "poetId": "shenquanqi",
  "genre": "五言律诗",
  "themes": [
    "边塞战争",
    "爱情与友情"
  ],
  "text": "闻道黄龙戍，频年不解兵。\n可怜闺里月，长在汉家营。\n少妇今春意，良人昨夜情。\n谁能将旗鼓，一为取龙城。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "写征夫思妇之怨，属对工稳。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "杂诗·其三条目"
    }
  ]
},
{
  "id": "songzhiwen-dayuling",
  "title": "题大庾岭北驿",
  "poetId": "songzhiwen",
  "genre": "五言律诗",
  "themes": [
    "思乡思亲"
  ],
  "text": "阳月南飞雁，传闻至此回。\n我行殊未已，何日复归来。\n江静潮初落，林昏瘴不开。\n明朝望乡处，应见陇头梅。",
  "date": {
    "year": 705,
    "uncertain": true,
    "note": "约神龙元年贬泷州途中作"
  },
  "place": {
    "loc": "guangzhou",
    "uncertain": true,
    "note": "大庾岭在岭南道上"
  },
  "background": "贬谪途中过大庾岭，望乡生悲。",
  "credibility": {
    "date": "C",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "题大庾岭北驿条目"
    }
  ]
},
// ═══════════ 李峤 ═══════════
{
  "id": "liqiao-feng",
  "title": "风",
  "poetId": "liqiao",
  "genre": "五言绝句",
  "themes": [
    "咏物"
  ],
  "text": "解落三秋叶，能开二月花。\n过江千尺浪，入竹万竿斜。",
  "date": {
    "note": "系年无考"
  },
  "background": "咏风而不见「风」字，四句分写叶、花、浪、竹，体物入微，为咏物名篇。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷六一（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷六一"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "风条目"
    }
  ]
},
// ═══════════ 骆宾王 ═══════════
{
  "id": "luobinwang-zaiyuyongchan",
  "title": "在狱咏蝉",
  "poetId": "luobinwang",
  "genre": "五言律诗",
  "themes": [
    "咏物",
    "咏怀"
  ],
  "text": "西陆蝉声唱，南冠客思侵。\n那堪玄鬓影，来对白头吟。\n露重飞难进，风多响易沉。\n无人信高洁，谁为表予心。",
  "date": {
    "year": 678,
    "uncertain": true,
    "note": "约仪凤三年（678）被诬下狱后作"
  },
  "place": {
    "loc": "changan",
    "uncertain": true,
    "note": "御史台狱在长安"
  },
  "background": "骆宾王被诬下狱，借蝉自况，申高洁之志。诗前有长序（通行本），为咏物名篇。",
  "credibility": {
    "date": "C",
    "place": "B",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷七八（维基文库影印底本）；《才调集》《文苑英华》题作《在狱咏蝉》。客思侵一作客思深，那堪一作不堪，白头吟一作白头瓮。通行本诗前有序文。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷七八"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "在狱咏蝉条目"
    }
  ]
},
// ═══════════ 王勃 ═══════════
{
  "id": "wangbo-tengwanggexu",
  "title": "滕王阁序",
  "poetId": "wangbo",
  "genre": "骈文·序（附诗）",
  "themes": [
    "登临游览",
    "咏怀"
  ],
  "text": "豫章故郡，洪都新府。星分翼轸，地接衡庐。襟三江而带五湖，控蛮荆而引瓯越。物华天宝，龙光射牛斗之墟；人杰地灵，徐孺下陈蕃之榻。雄州雾列，俊采星驰。台隍枕夷夏之交，宾主尽东南之美。都督阎公之雅望，棨戟遥临；宇文新州之懿范，襜帷暂驻。十旬休假，胜友如云。千里逢迎，高朋满座。腾蛟起凤，孟学士之词宗；紫电青霜，王将军之武库。家君作宰，路出名区。童子何知？躬逢胜饯。\n时维九月，序属三秋。潦水尽而寒潭清，烟光凝而暮山紫。俨骖騑于上路，访风景于崇阿。临帝子之长洲，得天人之旧馆。层台耸翠，上出重霄；飞阁流丹，下临无地。鹤汀凫渚，穷岛屿之萦回；桂殿兰宫，即冈峦之体势。\n披绣闼，俯雕甍。山原旷其盈视，川泽纡其骇瞩。闾阎扑地，钟鸣鼎食之家；舸舰弥津，青雀黄龙之舳。云销雨霁，彩彻区明。落霞与孤鹜齐飞，秋水共长天一色。渔舟唱晚，响穷彭蠡之滨；雁阵惊寒，声断衡阳之浦。\n遥襟甫畅，逸兴遄飞。爽籁发而清风生，纤歌凝而白云遏。睢园绿竹，气凌彭泽之樽；邺水朱华，光照临川之笔。四美具，二难并。穷睇眄于中天，极娱游于暇日。天高地迥，觉宇宙之无穷；兴尽悲来，识盈虚之有数。望长安于日下，目吴会于云间。地势极而南溟深，天柱高而北辰远。关山难越，谁悲失路之人；萍水相逢，尽是他乡之客。怀帝阍而不见，奉宣室以何年？\n嗟乎！时运不齐，命途多舛。冯唐易老，李广难封。屈贾谊于长沙，非无圣主；窜梁鸿于海曲，岂乏明时？所赖君子安贫，达人知命。老当益壮，宁移白首之心；穷且益坚，不坠青云之志。酌贪泉而觉爽，处涸辙以犹欢。北海虽赊，扶摇可接；东隅已逝，桑榆非晚。孟尝高洁，空余报国之情；阮籍猖狂，岂效穷途之哭？\n勃，三尺微命，一介书生。无路请缨，等终军之弱冠；有怀投笔，慕宗悫之长风。舍簪笏于百龄，奉晨昏于万里。非谢家之宝树，接孟氏之芳邻。他日趋庭，叨陪鲤对；今兹捧袂，喜托龙门。杨意不逢，抚凌云而自惜；钟期既遇，奏流水以何惭？\n呜乎！胜地不常，盛筵难再。兰亭已矣，梓泽丘墟。临别赠言，幸承恩于伟饯；登高作赋，是所望于群公。敢竭鄙怀，恭疏短引。一言均赋，四韵俱成。请洒潘江，各倾陆海云尔。\n附诗：滕王高阁临江渚，佩玉鸣鸾罢歌舞。画栋朝飞南浦云，珠帘暮卷西山雨。闲云潭影日悠悠，物换星移几度秋。阁中帝子今何在，槛外长江空自流。",
  "date": {
    "year": 675
  },
  "place": {
    "loc": "hongzhou"
  },
  "background": "上元二年（675）王勃南下省父途经洪州，九月九日滕王阁宴上即席作骈文《滕王阁序》并附《滕王阁诗》，「落霞与孤鹜齐飞，秋水共长天一色」千古传诵。",
  "credibility": {
    "date": "A",
    "place": "A",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据维基文库影印本（《全唐文》系统）；豫章故郡一作南昌故郡，时维九月一作时惟，孤鹜一作孤雾，呜乎通行作呜呼。",
  "sources": [
    {
      "source": "qtw",
      "credibility": "A",
      "detail": "卷一八一"
    },
    {
      "source": "jts",
      "credibility": "A",
      "detail": "卷一九〇·文苑传上"
    }
  ]
},
// ═══════════ 王勃 ═══════════
{
  "id": "wangbo-qiujiangsongbie2",
  "title": "秋江送别·其二",
  "poetId": "wangbo",
  "genre": "七言绝句",
  "themes": [
    "送别怀人"
  ],
  "text": "归舟归骑俨成行，江南江北互相望。\n谁谓波澜才一水，已觉山川是两乡。",
  "date": {
    "note": "系年无考"
  },
  "place": {
    "uncertain": true,
    "note": "送别地待考"
  },
  "background": "《秋江送别》二首其二，以「一水」之隔而「两乡」之情翻新送别境界，为唐人送别诗别调。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五六（维基文库影印底本）。",
  "funFact": "王勃叹「谁谓波澜才一水，已觉山川是两乡」——一水之隔，便是两个世界。上百年后，王昌龄送别友人时偏偏反过来说：「青山一道同云雨，明月何曾是两乡」。同一个水与月，唐人隔着一百多年，把离愁唱成了对答。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五六"
    }
  ]
}
];
