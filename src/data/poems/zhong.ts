import type { Poem } from '../../types';
import { R, REFS } from '../helpers';

/** 中唐诗歌 */
export const ZHONG_POEMS: Poem[] = [
  // ═══════════ 白居易 ═══════════
  {
    id: 'baijuyi-fudeguyuancao',
  funFact: '白居易初入长安，顾况见其名而戏曰：长安米贵，居大不易。及读「野火烧不尽」，改容曰：有句如此，居亦易矣。',
    title: '赋得古原草送别',
    poetId: 'baijuyi',
    genre: '五言律诗',
    themes: ['送别怀人', '咏物'],
    text: '离离原上草，一岁一枯荣。\n野火烧不尽，春风吹又生。\n远芳侵古道，晴翠接荒城。\n又送王孙去，萋萋满别情。',
    date: { year: 788, uncertain: true, note: '约贞元四年（一说贞元三年）' },
    place: { loc: 'changan', uncertain: true, note: '一说作于长安干谒时' },
    background: '应试习作，相传白居易以“野火烧不尽，春风吹又生”受顾况赏识。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('bjyjc', 'B', '系年'), R('tsjs', 'B', '赋得古原草送别条目')),
  },
  {
    id: 'baijuyi-qiantanghu',
    title: '钱塘湖春行',
    poetId: 'baijuyi',
    genre: '七言律诗',
    themes: ['山水田园'],
    text: '孤山寺北贾亭西，水面初平云脚低。\n几处早莺争暖树，谁家新燕啄春泥。\n乱花渐欲迷人眼，浅草才能没马蹄。\n最爱湖东行不足，绿杨阴里白沙堤。',
    date: { year: 823, uncertain: true, note: '约长庆三年杭州刺史任上春游时作' },
    place: { loc: 'hangzhou' },
    background: '杭州刺史任上春游西湖之作，写早春湖景细致入微。',
    credibility: { date: 'B', place: 'A', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('bjyjc', 'B', '系年'), R('tsjs', 'B', '钱塘湖春行条目')),
  },
  {
    id: 'baijuyi-mujiangyin',
    title: '暮江吟',
    poetId: 'baijuyi',
    genre: '七言绝句',
    themes: ['山水田园'],
    text: '一道残阳铺水中，半江瑟瑟半江红。\n可怜九月初三夜，露似真珠月似弓。',
    date: { note: '具体创作年份待考' },
    background: '写秋江暮色，色彩明丽。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '暮江吟条目')),
  },
  {
    id: 'baijuyi-wenliushijiu',
    title: '问刘十九',
    poetId: 'baijuyi',
    genre: '五言绝句',
    themes: ['爱情与友情'],
    text: '绿蚁新醅酒，红泥小火炉。\n晚来天欲雪，能饮一杯无？',
    date: { note: '具体创作年份待考（一说晚年居洛阳时）' },
    place: { loc: 'luoyang', uncertain: true },
    background: '雪夜邀友小酌之作，亲切温馨。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '问刘十九条目')),
  },
  {
    id: 'baijuyi-dalinsi',
    title: '大林寺桃花',
    poetId: 'baijuyi',
    genre: '七言绝句',
    themes: ['山水田园'],
    text: '人间四月芳菲尽，山寺桃花始盛开。\n长恨春归无觅处，不知转入此中来。',
    date: { year: 817 },
    place: { loc: 'dalinsi' },
    background: '元和十二年游庐山大林寺，见山寺桃花盛开，作此诗。',
    credibility: { date: 'B', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('bjyjc', 'B', '系年'), R('tsjs', 'B', '大林寺桃花条目')),
  },
  {
    id: 'baijuyi-pipaxing',
    title: '琵琶行',
    poetId: 'baijuyi',
    genre: '七言歌行',
    themes: ['社会现实', '人生感悟'],
    text: '浔阳江头夜送客，枫叶荻花秋瑟瑟。\n主人下马客在船，举酒欲饮无管弦。\n醉不成欢惨将别，别时茫茫江浸月。\n忽闻水上琵琶声，主人忘归客不发。\n寻声暗问弹者谁，琵琶声停欲语迟。\n移船相近邀相见，添酒回灯重开宴。\n千呼万唤始出来，犹抱琵琶半遮面。\n转轴拨弦三两声，未成曲调先有情。\n弦弦掩抑声声思，似诉平生不得志。\n低眉信手续续弹，说尽心中无限事。\n轻拢慢捻抹复挑，初为霓裳后六幺。\n大弦嘈嘈如急雨，小弦切切如私语。\n嘈嘈切切错杂弹，大珠小珠落玉盘。\n间关莺语花底滑，幽咽泉流冰下难。\n冰泉冷涩弦凝绝，凝绝不通声暂歇。\n别有幽愁暗恨生，此时无声胜有声。\n银瓶乍破水浆迸，铁骑突出刀枪鸣。\n曲终收拨当心画，四弦一声如裂帛。\n东船西舫悄无言，唯见江心秋月白。\n沉吟放拨插弦中，整顿衣裳起敛容。\n自言本是京城女，家在虾蟆陵下住。\n十三学得琵琶成，名属教坊第一部。\n曲罢曾教善才服，妆成每被秋娘妒。\n五陵年少争缠头，一曲红绡不知数。\n钿头银篦击节碎，血色罗裙翻酒污。\n今年欢笑复明年，秋月春风等闲度。\n弟走从军阿姨死，暮去朝来颜色故。\n门前冷落鞍马稀，老大嫁作商人妇。\n商人重利轻别离，前月浮梁买茶去。\n去来江口守空船，绕船月明江水寒。\n夜深忽梦少年事，梦啼妆泪红阑干。\n我闻琵琶已叹息，又闻此语重唧唧。\n同是天涯沦落人，相逢何必曾相识。\n我从去年辞帝京，谪居卧病浔阳城。\n浔阳地僻无音乐，终岁不闻丝竹声。\n住近湓江地低湿，黄芦苦竹绕宅生。\n其间旦暮闻何物，杜鹃啼血猿哀鸣。\n春江花朝秋月夜，往往取酒还独倾。\n岂无山歌与村笛，呕哑嘲哳难为听。\n今夜闻君琵琶语，如听仙乐耳暂明。\n莫辞更坐弹一曲，为君翻作琵琶行。\n感我此言良久立，却坐促弦弦转急。\n凄凄不似向前声，满座重闻皆掩泣。\n座中泣下谁最多，江州司马青衫湿。',
    date: { year: 816 },
    place: { loc: 'jiangzhou', note: '作于浔阳江头（今江西九江）' },
    background: '元和十一年秋，白居易贬江州司马，浔阳江头送客，闻长安倡女琵琶声，感同沦落，作此长篇。诗序：“元和十年，予左迁九江郡司马……”',
    eventIds: ['wuyuanheng'],
    credibility: { date: 'A', place: 'A', text: 'A' },
    textVerified: true,
    variantNote: '文本据维基文库汇校（底本《全唐诗》卷四三五）；序“元和十年”金泽本等作“元和十五年”；幽咽泉流冰下难各本异文颇多',
    sources: REFS(R('qts', 'A', '卷四三五'), R('bjyjc', 'A', '琵琶行并序'), R('tsjs', 'B', '琵琶行条目')),
  },
  {
    id: 'baijuyi-changhenge',
    title: '长恨歌',
    poetId: 'baijuyi',
    genre: '七言歌行',
    themes: ['爱情与友情', '咏史怀古'],
    text: '汉皇重色思倾国，御宇多年求不得。\n杨家有女初长成，养在深闺人未识。\n天生丽质难自弃，一朝选在君王侧。\n回眸一笑百媚生，六宫粉黛无颜色。\n春寒赐浴华清池，温泉水滑洗凝脂。\n侍儿扶起娇无力，始是新承恩泽时。\n云鬓花颜金步摇，芙蓉帐暖度春宵。\n春宵苦短日高起，从此君王不早朝。\n承欢侍宴无闲暇，春从春游夜专夜。\n后宫佳丽三千人，三千宠爱在一身。\n金屋妆成娇侍夜，玉楼宴罢醉和春。\n姊妹弟兄皆列土，可怜光彩生门户。\n遂令天下父母心，不重生男重生女。\n骊宫高处入青云，仙乐风飘处处闻。\n缓歌慢舞凝丝竹，尽日君王看不足。\n渔阳鼙鼓动地来，惊破霓裳羽衣曲。\n九重城阙烟尘生，千乘万骑西南行。\n翠华摇摇行复止，西出都门百余里。\n六军不发无奈何，宛转蛾眉马前死。\n花钿委地无人收，翠翘金雀玉搔头。\n君王掩面救不得，回看血泪相和流。\n黄埃散漫风萧索，云栈萦纡登剑阁。\n峨嵋山下少人行，旌旗无光日色薄。\n蜀江水碧蜀山青，圣主朝朝暮暮情。\n行宫见月伤心色，夜雨闻铃肠断声。\n天旋地转回龙驭，到此踌躇不能去。\n马嵬坡下泥土中，不见玉颜空死处。\n君臣相顾尽沾衣，东望都门信马归。\n归来池苑皆依旧，太液芙蓉未央柳。\n芙蓉如面柳如眉，对此如何不泪垂。\n春风桃李花开日，秋雨梧桐叶落时。\n西宫南内多秋草，落叶满阶红不扫。\n梨园弟子白发新，椒房阿监青娥老。\n夕殿萤飞思悄然，孤灯挑尽未成眠。\n迟迟钟鼓初长夜，耿耿星河欲曙天。\n鸳鸯瓦冷霜华重，翡翠衾寒谁与共。\n悠悠生死别经年，魂魄不曾来入梦。\n临邛道士鸿都客，能以精诚致魂魄。\n为感君王辗转思，遂教方士殷勤觅。\n排空驭气奔如电，升天入地求之遍。\n上穷碧落下黄泉，两处茫茫皆不见。\n忽闻海上有仙山，山在虚无缥缈间。\n楼阁玲珑五云起，其中绰约多仙子。\n中有一人字太真，雪肤花貌参差是。\n金阙西厢叩玉扃，转教小玉报双成。\n闻道汉家天子使，九华帐里梦魂惊。\n揽衣推枕起徘徊，珠箔银屏迤逦开。\n云鬓半偏新睡觉，花冠不整下堂来。\n风吹仙袂飘飘举，犹似霓裳羽衣舞。\n玉容寂寞泪阑干，梨花一枝春带雨。\n含情凝睇谢君王，一别音容两渺茫。\n昭阳殿里恩爱绝，蓬莱宫中日月长。\n回头下望人寰处，不见长安见尘雾。\n惟将旧物表深情，钿合金钗寄将去。\n钗留一股合一扇，钗擘黄金合分钿。\n但令心似金钿坚，天上人间会相见。\n临别殷勤重寄词，词中有誓两心知。\n七月七日长生殿，夜半无人私语时。\n在天愿作比翼鸟，在地愿为连理枝。\n天长地久有时尽，此恨绵绵无绝期。',
    date: { year: 806 },
    place: { loc: 'xianyousi', note: '与陈鸿、王质夫游盩厔仙游寺时作' },
    background: '元和元年冬，白居易任盩厔县尉，与陈鸿、王质夫游仙游寺，话及唐玄宗、杨贵妃故事，作此叙事长诗，陈鸿作《长恨歌传》。',
    eventIds: ['anshi', 'mawei'],
    credibility: { date: 'B', place: 'B', text: 'A' },
    textVerified: true,
    variantNote: '文本据维基文库（底本《白氏长庆集》）；天旋地转一作天旋日转；春风桃李花开日一作夜',
    sources: REFS(R('qts', 'A', '卷四三五'), R('bjyjc', 'A', '长恨歌'), R('tsjs', 'B', '长恨歌条目')),
  },
  {
    id: 'baijuyi-maitanweng',
    title: '卖炭翁',
    poetId: 'baijuyi',
    genre: '七言古诗（新乐府）',
    themes: ['社会现实'],
    text: '卖炭翁，伐薪烧炭南山中。\n满面尘灰烟火色，两鬓苍苍十指黑。\n卖炭得钱何所营？身上衣裳口中食。\n可怜身上衣正单，心忧炭贱愿天寒！\n夜来城外一尺雪，晓驾炭车辗冰辙。\n牛困人饥日已高，市南门外泥中歇。\n翩翩两骑来是谁？黄衣使者白衫儿。\n手把文书口称敕，回车叱牛牵向北。\n一车炭重千余斤，宫使驱将惜不得！\n半匹红纱一丈绫，系向牛头充炭直！',
    date: { year: 809, uncertain: true, note: '约元和四年《新乐府》五十首之一' },
    place: { loc: 'changan', uncertain: true },
    background: '《新乐府》组诗之一，题下自注“苦宫市也”，揭露宫市掠夺民财之弊。',
    credibility: { date: 'B', place: 'C', text: 'A' },
    textVerified: true,
    variantNote: '文本据维基文库（底本《新乐府》）',
    sources: REFS(R('qts', 'A'), R('bjyjc', 'A', '新乐府·卖炭翁'), R('tsjs', 'B', '卖炭翁条目')),
  },

  // ═══════════ 元稹 ═══════════
  {
    id: 'yuanzhen-lisi',
    title: '离思·其四',
    poetId: 'yuanzhen',
    genre: '七言绝句',
    themes: ['爱情与友情'],
    text: '曾经沧海难为水，除却巫山不是云。\n取次花丛懒回顾，半缘修道半缘君。',
    date: { year: 809, uncertain: true, note: '约元和四年悼亡妻韦丛后作' },
    background: '悼亡之作，以沧海、巫山为喻，情深之至。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '离思条目')),
  },
  {
    id: 'yuanzhen-xinggong',
    title: '行宫',
    poetId: 'yuanzhen',
    genre: '五言绝句',
    themes: ['咏史怀古'],
    text: '寥落古行宫，宫花寂寞红。\n白头宫女在，闲坐说玄宗。',
    date: { note: '具体创作年份待考' },
    background: '以二十字写尽盛衰之感，含蓄隽永。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '行宫条目')),
  },
  {
    id: 'yuanzhen-wenletian',
  funFact: '元稹卧病通州，闻白居易贬江州，惊坐而起，题诗寄之。病中惊坐，只为故人。',
    title: '闻乐天授江州司马',
    poetId: 'yuanzhen',
    genre: '七言绝句',
    themes: ['爱情与友情'],
    text: '残灯无焰影幢幢，此夕闻君谪九江。\n垂死病中惊坐起，暗风吹雨入寒窗。',
    date: { year: 815 },
    place: { loc: 'tongzhou' },
    background: '元和十年，元稹贬通州司马，病中闻白居易贬江州，惊坐而起，作此诗。',
    credibility: { date: 'A', place: 'A', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '闻乐天授江州司马条目')),
  },
  {
    id: 'yuanzhen-juhua',
    title: '菊花',
    poetId: 'yuanzhen',
    genre: '七言绝句',
    themes: ['咏物'],
    text: '秋丛绕舍似陶家，遍绕篱边日渐斜。\n不是花中偏爱菊，此花开尽更无花。',
    date: { note: '具体创作年份待考' },
    background: '咏菊之作，爱其傲霜晚节。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '菊花条目')),
  },

  // ═══════════ 韩愈 ═══════════
  {
    id: 'hanyu-zaochun',
    title: '早春呈水部张十八员外·其一',
    poetId: 'hanyu',
    genre: '七言绝句',
    themes: ['山水田园', '爱情与友情'],
    text: '天街小雨润如酥，草色遥看近却无。\n最是一年春好处，绝胜烟柳满皇都。',
    date: { year: 823 },
    place: { loc: 'changan' },
    background: '长庆三年春呈张籍之作，写早春草色，观察入微。',
    credibility: { date: 'B', place: 'A', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('hjls', 'B', '系年'), R('tsjs', 'B', '早春呈水部张十八员外条目')),
  },
  {
    id: 'hanyu-zuoqian',
  funFact: '韩愈谏迎佛骨，触怒宪宗，一日之间贬谪八千里。行至蓝关，风雪满天，犹对侄孙道：好收吾骨瘴江边。倔强如此。',
    title: '左迁至蓝关示侄孙湘',
    poetId: 'hanyu',
    genre: '七言律诗',
    themes: ['咏怀', '送别怀人'],
    text: '一封朝奏九重天，夕贬潮州路八千。\n欲为圣明除弊事，肯将衰朽惜残年！\n云横秦岭家何在？雪拥蓝关马不前。\n知汝远来应有意，好收吾骨瘴江边。',
    date: { year: 819 },
    place: { loc: 'languan' },
    background: '元和十四年谏迎佛骨，贬潮州刺史，行至蓝关，侄孙韩湘赶来相送，作此诗。',
    eventIds: ['yingfogu'],
    credibility: { date: 'A', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('hjls', 'B', '系年'), R('tsjs', 'B', '左迁至蓝关示侄孙湘条目')),
  },
  {
    id: 'hanyu-chunxue',
    title: '春雪',
    poetId: 'hanyu',
    genre: '七言绝句',
    themes: ['咏物'],
    text: '新年都未有芳华，二月初惊见草芽。\n白雪却嫌春色晚，故穿庭树作飞花。',
    date: { note: '具体创作年份待考' },
    background: '写春雪之趣，拟人巧妙。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '春雪条目')),
  },
  {
    id: 'hanyu-wanchun',
    title: '晚春',
    poetId: 'hanyu',
    genre: '七言绝句',
    themes: ['咏物', '人生感悟'],
    text: '草树知春不久归，百般红紫斗芳菲。\n杨花榆荚无才思，惟解漫天作雪飞。',
    date: { note: '具体创作年份待考' },
    background: '写晚春争艳之景，语含谐趣。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '晚春条目')),
  },
  {
    id: 'hanyu-tiaozhangji',
    title: '调张籍',
    poetId: 'hanyu',
    genre: '五言古诗',
    themes: ['咏怀', '人生感悟'],
    text: '李杜文章在，光焰万丈长。\n不知群儿愚，那用故谤伤。\n蚍蜉撼大树，可笑不自量。\n伊我生其后，举颈遥相望。\n夜梦多见之，昼思反微茫。\n徒观斧凿痕，不瞩治水航。\n想当施手时，巨刃磨天扬。\n垠崖划崩豁，乾坤摆雷硠。\n惟此两夫子，家居率荒凉。\n帝欲长吟哦，故遣起且僵。\n剪翎送笼中，使看百鸟翔。\n平生千万篇，金薤垂琳琅。\n仙官敕六丁，雷电下取将。\n流落人间者，太山一毫芒。\n我愿生两翅，捕逐出八荒。\n精诚忽交通，百怪入我肠。\n刺手拔鲸牙，举瓢酌天浆。\n腾身跨汗漫，不着织女襄。\n顾语地上友，经营无太忙。\n乞君飞霞佩，与我高颉颃。',
    date: { start: 797, end: 816, uncertain: true, note: '系年诸说纷纭：方成珪系元和元年，钱仲联系元和十一年，当代学者或主贞元十三、十四年（797—798）汴州时期' },
    place: { uncertain: true, note: '或作于汴州（贞元说）或长安（元和说），无定论' },
    background: '韩愈以诗论诗，盛赞李杜、讥斥谤伤者；或谓因元白「尊杜抑李」之论而发，亦有学者主为汴州时期指点张籍学诗之作。',
    credibility: { date: 'D', place: 'D', text: 'A' },
    textVerified: true,
    variantNote: '文本据《全唐诗》卷三四〇（维基文库影印底本）',
    funFact: '韩愈骂起人来也文雅：讥讽谤伤李杜的人是「蚍蜉撼大树」。蚍蜉没有被撼动，这个成语倒是传了一千多年。',
    sources: REFS(R('qts', 'A', '卷三四〇'), R('hjls', 'B', '系年诸说'), R('tsjs', 'B', '调张籍条目')),
  },

  // ═══════════ 柳宗元 ═══════════
  {
    id: 'liuzongyuan-jiangxue',
    title: '江雪',
    poetId: 'liuzongyuan',
    genre: '五言绝句',
    themes: ['山水田园', '人生感悟'],
    text: '千山鸟飞绝，万径人踪灭。\n孤舟蓑笠翁，独钓寒江雪。',
    date: { note: '约作于永州司马任上（805—815），具体年份待考' },
    place: { loc: 'yongzhou' },
    background: '贬居永州时作，以寒江独钓之景寄孤傲之怀，为五绝绝唱。',
    credibility: { date: 'B', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('lszj', 'B', '系年'), R('tsjs', 'B', '江雪条目')),
  },
  {
    id: 'liuzongyuan-dengliuzhou',
    title: '登柳州城楼寄漳汀封连四州刺史',
    poetId: 'liuzongyuan',
    genre: '七言律诗',
    themes: ['咏怀', '爱情与友情'],
    text: '城上高楼接大荒，海天愁思正茫茫。\n惊风乱飐芙蓉水，密雨斜侵薜荔墙。\n岭树重遮千里目，江流曲似九回肠。\n共来百越文身地，犹自音书滞一乡。',
    date: { year: 815 },
    place: { loc: 'liuzhou' },
    background: '元和十年夏到柳州任所后，登楼远望，寄赠同贬南荒的刘禹锡（连州）等四位友人。',
    credibility: { date: 'A', place: 'A', text: 'A' },
    textVerified: true,
    variantNote: '文本据维基文库（底本《全唐诗》卷三五二）',
    sources: REFS(R('qts', 'A', '卷三五二'), R('lszj', 'A', '系年'), R('tsjs', 'B', '登柳州城楼寄漳汀封连四州刺史条目')),
  },
  {
    id: 'liuzongyuan-yuweng',
    title: '渔翁',
    poetId: 'liuzongyuan',
    genre: '七言古诗',
    themes: ['山水田园', '人生感悟'],
    text: '渔翁夜傍西岩宿，晓汲清湘燃楚竹。\n烟销日出不见人，欸乃一声山水绿。\n回看天际下中流，岩上无心云相逐。',
    date: { note: '约作于永州司马任上（805—815），具体年份待考' },
    place: { loc: 'yongzhou' },
    background: '写湘江渔翁超然物外之趣。',
    credibility: { date: 'B', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('lszj', 'B', '系年'), R('tsjs', 'B', '渔翁条目')),
  },
  {
    id: 'liuzongyuan-yuhaochu',
    title: '与浩初上人同看山寄京华亲故',
    poetId: 'liuzongyuan',
    genre: '七言绝句',
    themes: ['思乡思亲', '咏怀'],
    text: '海畔尖山似剑铓，秋来处处割愁肠。\n若为化得身千亿，散上峰头望故乡。',
    date: { note: '约作于柳州任上，具体年份待考' },
    place: { loc: 'liuzhou' },
    background: '与僧浩初看山，望乡情切，想象奇绝。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '与浩初上人同看山寄京华亲故条目')),
  },

  // ═══════════ 刘禹锡 ═══════════
  {
    id: 'liuyuxi-wuyixiang',
    title: '乌衣巷',
    poetId: 'liuyuxi',
    genre: '七言绝句',
    themes: ['咏史怀古'],
    text: '朱雀桥边野草花，乌衣巷口夕阳斜。\n旧时王谢堂前燕，飞入寻常百姓家。',
    date: { year: 826, uncertain: true, note: '《金陵五题》之一，约宝历二年' },
    place: { loc: 'jinling' },
    background: '借王谢旧宅写沧桑之感，为咏史名篇。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('lywz', 'B', '系年'), R('tsjs', 'B', '乌衣巷条目')),
  },
  {
    id: 'liuyuxi-wangdongting',
    title: '望洞庭',
    poetId: 'liuyuxi',
    genre: '七言绝句',
    themes: ['山水田园'],
    text: '湖光秋月两相和，潭面无风镜未磨。\n遥望洞庭山水翠，白银盘里一青螺。',
    date: { year: 824, uncertain: true, note: '约长庆四年（一说宝历二年）' },
    place: { loc: 'dongtinghu' },
    background: '月夜望洞庭之作，比喻精妙。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '望洞庭条目')),
  },
  {
    id: 'liuyuxi-zhuzhici',
    title: '竹枝词·其一',
    poetId: 'liuyuxi',
    genre: '七言绝句（民歌体）',
    themes: ['爱情与友情'],
    text: '杨柳青青江水平，闻郎江上唱歌声。\n东边日出西边雨，道是无晴却有晴。',
    date: { year: 821, uncertain: true, note: '约夔州刺史任上（819—821）作' },
    place: { loc: 'kuizhou' },
    background: '学习巴渝民歌之作，以“晴”谐“情”，双关巧妙。',
    credibility: { date: 'B', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('lywz', 'B', '系年'), R('tsjs', 'B', '竹枝词条目')),
  },
  {
    id: 'liuyuxi-langtaosha',
    title: '浪淘沙·其一',
    poetId: 'liuyuxi',
    genre: '七言绝句（民歌体）',
    themes: ['咏怀'],
    text: '九曲黄河万里沙，浪淘风簸自天涯。\n如今直上银河去，同到牵牛织女家。',
    date: { note: '具体创作年份待考' },
    background: '写黄河气势，想象直上银河，豪迈浪漫。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '浪淘沙条目')),
  },
  {
    id: 'liuyuxi-chouletian',
    title: '酬乐天扬州初逢席上见赠',
    poetId: 'liuyuxi',
    genre: '七言律诗',
    themes: ['咏怀', '爱情与友情'],
    text: '巴山楚水凄凉地，二十三年弃置身。\n怀旧空吟闻笛赋，到乡翻似烂柯人。\n沉舟侧畔千帆过，病树前头万木春。\n今日听君歌一曲，暂凭杯酒长精神。',
    date: { year: 826 },
    place: { loc: 'yangzhou' },
    background: '宝历二年罢和州刺史归洛阳，与白居易初逢于扬州，白有《醉赠刘二十八使君》，刘以此诗相酬。',
    credibility: { date: 'A', place: 'A', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('lywz', 'A', '笺证'), R('tsjs', 'B', '酬乐天扬州初逢席上见赠条目')),
  },
  {
    id: 'liuyuxi-qiuci',
    title: '秋词·其一',
    poetId: 'liuyuxi',
    genre: '七言绝句',
    themes: ['咏怀'],
    text: '自古逢秋悲寂寥，我言秋日胜春朝。\n晴空一鹤排云上，便引诗情到碧霄。',
    date: { note: '具体创作年份待考（一说贬朗州时作）' },
    background: '一反悲秋传统，格调昂扬。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '秋词条目')),
  },

  // ═══════════ 孟郊 ═══════════
  {
    id: 'mengjiao-youziyin',
    title: '游子吟',
    poetId: 'mengjiao',
    genre: '乐府·五言古诗',
    themes: ['思乡思亲'],
    text: '慈母手中线，游子身上衣。\n临行密密缝，意恐迟迟归。\n谁言寸草心，报得三春晖。',
    date: { year: 806, uncertain: true, note: '约任溧阳尉时迎母就养所作' },
    place: { loc: 'liyang' },
    background: '题下自注“迎母溧上作”。以寸草春晖喻母爱，传诵千古。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '游子吟条目')),
  },
  {
    id: 'mengjiao-dengkehou',
    title: '登科后',
    poetId: 'mengjiao',
    genre: '七言绝句',
    themes: ['咏怀'],
    text: '昔日龌龊不足夸，今朝放荡思无涯。\n春风得意马蹄疾，一日看尽长安花。',
    date: { year: 796 },
    place: { loc: 'changan' },
    background: '贞元十二年四十六岁进士及第后作，欢快之情溢于言表。',
    credibility: { date: 'B', place: 'A', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '登科后条目')),
  },

  // ═══════════ 贾岛 ═══════════
  {
    id: 'jiadao-xunyinzhe',
    title: '寻隐者不遇',
    poetId: 'jiadao',
    genre: '五言绝句',
    themes: ['山水田园'],
    text: '松下问童子，言师采药去。\n只在此山中，云深不知处。',
    date: { note: '具体创作年份待考' },
    background: '以问答体写寻隐不遇，言简意丰。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '寻隐者不遇条目')),
  },
  {
    id: 'jiadao-tilining',
    title: '题李凝幽居',
    poetId: 'jiadao',
    genre: '五言律诗',
    themes: ['山水田园'],
    text: '闲居少邻并，草径入荒园。\n鸟宿池边树，僧敲月下门。\n过桥分野色，移石动云根。\n暂去还来此，幽期不负言。',
    date: { note: '具体创作年份待考' },
    background: '“推敲”典故即出于此诗“僧敲月下门”一句。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '题李凝幽居条目')),
  },

  // ═══════════ 张籍 ═══════════
  {
    id: 'zhangji-qiusi',
    title: '秋思',
    poetId: 'zhangji',
    genre: '七言绝句',
    themes: ['思乡思亲'],
    text: '洛阳城里见秋风，欲作家书意万重。\n复恐匆匆说不尽，行人临发又开封。',
    date: { note: '具体创作年份待考' },
    place: { loc: 'luoyang', uncertain: true },
    background: '客居洛阳作，写寄家书之心理，细腻入微。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '秋思条目')),
  },

  // ═══════════ 王建 ═══════════
  {
    id: 'wangjian-shiwuye',
    title: '十五夜望月寄杜郎中',
    poetId: 'wangjian',
    genre: '七言绝句',
    themes: ['思乡思亲'],
    text: '中庭地白树栖鸦，冷露无声湿桂花。\n今夜月明人尽望，不知秋思落谁家。',
    date: { note: '具体创作年份待考' },
    background: '中秋望月怀人之作，含蓄蕴藉。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '十五夜望月条目')),
  },

  // ═══════════ 韦应物 ═══════════
  {
    id: 'weiyingwu-chuzhou',
    title: '滁州西涧',
    poetId: 'weiyingwu',
    genre: '七言绝句',
    themes: ['山水田园'],
    text: '独怜幽草涧边生，上有黄鹂深树鸣。\n春潮带雨晚来急，野渡无人舟自横。',
    date: { year: 781, uncertain: true, note: '约任滁州刺史时（781—784）作' },
    place: { loc: 'chuzhou' },
    background: '写滁州西涧暮春之景，清幽如画。',
    credibility: { date: 'B', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '滁州西涧条目')),
  },
  {
    id: 'weiyingwu-qiuye',
    title: '秋夜寄邱员外',
    poetId: 'weiyingwu',
    genre: '五言绝句',
    themes: ['爱情与友情'],
    text: '怀君属秋夜，散步咏凉天。\n空山松子落，幽人应未眠。',
    date: { year: 783, uncertain: true, note: '约任滁州刺史时作' },
    place: { loc: 'chuzhou', uncertain: true },
    background: '秋夜怀人之作，空灵淡远。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '秋夜寄邱员外条目')),
  },

  // ═══════════ 李贺 ═══════════
  {
    id: 'lihe-yanmen',
    title: '雁门太守行',
    poetId: 'lihe',
    genre: '乐府·七言古诗',
    themes: ['边塞战争'],
    text: '黑云压城城欲摧，甲光向日金鳞开。\n角声满天秋色里，塞上燕脂凝夜紫。\n半卷红旗临易水，霜重鼓寒声不起。\n报君黄金台上意，提携玉龙为君死。',
    date: { year: 806, uncertain: true, note: '约元和初（一说元和六年游潞州时）' },
    place: { uncertain: true, note: '创作地点待考' },
    background: '以浓墨重彩写边城战事，相传为谒韩愈所献之作。',
    credibility: { date: 'C', place: 'D', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '雁门太守行条目')),
  },
  {
    id: 'lihe-mashi',
    title: '马诗·其五',
    poetId: 'lihe',
    genre: '五言绝句',
    themes: ['咏物', '咏怀'],
    text: '大漠沙如雪，燕山月似钩。\n何当金络脑，快走踏清秋。',
    date: { note: '《马诗》二十三首，具体年份待考' },
    background: '借马喻才，抒报国之志。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '马诗条目')),
  },
  {
    id: 'lihe-liping',
    title: '李凭箜篌引',
    poetId: 'lihe',
    genre: '七言古诗',
    themes: ['咏物'],
    text: '吴丝蜀桐张高秋，空山凝云颓不流。\n江娥啼竹素女愁，李凭中国弹箜篌。\n昆山玉碎凤凰叫，芙蓉泣露香兰笑。\n十二门前融冷光，二十三丝动紫皇。\n女娲炼石补天处，石破天惊逗秋雨。\n梦入神山教神妪，老鱼跳波瘦蛟舞。\n吴质不眠倚桂树，露脚斜飞湿寒兔。',
    date: { year: 811, uncertain: true, note: '约元和六年任奉礼郎时（一说离京后）' },
    place: { loc: 'changan', uncertain: true },
    background: '写李凭弹箜篌之妙，想象奇诡，为李贺音乐诗代表作。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '李凭箜篌引条目')),
  },
  {
    id: 'lihe-jintong',
    title: '金铜仙人辞汉歌',
    poetId: 'lihe',
    genre: '七言古诗',
    themes: ['咏史怀古'],
    text: '茂陵刘郎秋风客，夜闻马嘶晓无迹。\n画栏桂树悬秋香，三十六宫土花碧。\n魏官牵车指千里，东关酸风射眸子。\n空将汉月出宫门，忆君清泪如铅水。\n衰兰送客咸阳道，天若有情天亦老。\n携盘独出月荒凉，渭城已远波声小。',
    date: { year: 813, uncertain: true, note: '约元和八年辞官归昌谷后作' },
    place: { loc: 'yiyang', uncertain: true },
    background: '借魏明帝拆迁汉金铜仙人故事，寄兴亡之慨，“天若有情天亦老”为千古名句。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '金铜仙人辞汉歌条目')),
  },
  {
    id: 'lihe-nanyuan',
    title: '南园·其五',
    poetId: 'lihe',
    genre: '七言绝句',
    themes: ['咏怀'],
    text: '男儿何不带吴钩，收取关山五十州。\n请君暂上凌烟阁，若个书生万户侯？',
    date: { note: '辞官归昌谷后作，具体年份待考' },
    place: { loc: 'yiyang' },
    background: '抒投笔从戎之志，豪情勃发。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '南园条目')),
  },
{
  "id": "zhangjixu-fengqiaoyebo",
  "title": "枫桥夜泊",
  "poetId": "zhangjixu",
  "genre": "七言绝句",
  "themes": [
    "山水田园",
    "羁旅愁思"
  ],
  "text": "月落乌啼霜满天，江枫渔火对愁眠。\n姑苏城外寒山寺，夜半钟声到客船。",
  "date": {
    "year": 758,
    "uncertain": true,
    "note": "约安史乱中游吴越时作"
  },
  "place": {
    "loc": "suzhou"
  },
  "background": "夜泊姑苏城外枫桥，写羁旅愁思，寒山寺因诗而名扬天下。",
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
      "detail": "枫桥夜泊条目"
    }
  ]
},
{
  "id": "qianqi-xianglingguse",
  "title": "省试湘灵鼓瑟",
  "poetId": "qianqi",
  "genre": "五言排律",
  "themes": [
    "咏物",
    "音乐"
  ],
  "text": "善鼓云和瑟，常闻帝子灵。\n冯夷空自舞，楚客不堪听。\n苦调凄金石，清音入杳冥。\n苍梧来怨慕，白芷动芳馨。\n流水传潇浦，悲风过洞庭。\n曲终人不见，江上数峰青。",
  "date": {
    "year": 751
  },
  "place": {
    "loc": "changan",
    "uncertain": true,
    "note": "天宝十载省试（尚书省）之作"
  },
  "background": "进士省试题。“曲终人不见，江上数峰青”被推为神来之笔。",
  "credibility": {
    "date": "B",
    "place": "B",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷二三八（维基文库影印底本，题《省试湘灵鼓瑟》）；善鼓一作善拊，冯夷空一作冯夷徒，苍梧来一作苍梧成，流水传潇一作流水传湘。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "省试湘灵鼓瑟条目"
    }
  ]
},
{
  "id": "lulun-saixiaqu3",
  "title": "塞下曲·其三",
  "poetId": "lulun",
  "genre": "五言绝句",
  "themes": [
    "边塞战争"
  ],
  "text": "月黑雁飞高，单于夜遁逃。\n欲将轻骑逐，大雪满弓刀。",
  "date": {
    "note": "《塞下曲》六首，具体年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "边塞题材，非实地纪实，地点待考"
  },
  "background": "《塞下曲》六首之一，写雪夜追敌之景，气势雄浑。",
  "credibility": {
    "date": "C",
    "place": "D",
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
      "detail": "塞下曲条目"
    }
  ]
},
{
  "id": "lulun-saixiaqu2",
  "title": "塞下曲·其二",
  "poetId": "lulun",
  "genre": "五言绝句",
  "themes": [
    "边塞战争"
  ],
  "text": "林暗草惊风，将军夜引弓。\n平明寻白羽，没在石棱中。",
  "date": {
    "note": "《塞下曲》六首，具体年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "边塞题材，地点待考"
  },
  "background": "借李广射虎之典写将军神勇。",
  "credibility": {
    "date": "C",
    "place": "D",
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
      "detail": "塞下曲条目"
    }
  ]
},
{
  "id": "liyi-shouxiangcheng",
  "title": "夜上受降城闻笛",
  "poetId": "liyi",
  "genre": "七言绝句",
  "themes": [
    "边塞战争",
    "思乡思亲"
  ],
  "text": "回乐峰前沙似雪，受降城外月如霜。\n不知何处吹芦管，一夜征人尽望乡。",
  "date": {
    "year": 785,
    "uncertain": true,
    "note": "约从军塞上期间作"
  },
  "place": {
    "loc": "lingwu",
    "uncertain": true,
    "note": "受降城在今河套一带，具体位置学界有争议"
  },
  "background": "写征人闻笛望乡，为中唐边塞诗绝唱。",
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
      "detail": "夜上受降城闻笛条目"
    }
  ]
},
{
  "id": "hanhong-hanshi",
  "title": "寒食",
  "poetId": "hanhong",
  "genre": "七言绝句",
  "themes": [
    "节令",
    "社会现实"
  ],
  "text": "春城无处不飞花，寒食东风御柳斜。\n日暮汉宫传蜡烛，轻烟散入五侯家。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "loc": "changan",
    "uncertain": true,
    "note": "一般认为写长安寒食之景"
  },
  "background": "写寒食节长安景象，暗讽宦官专权。德宗因赏此诗点韩翃为中书舍人。",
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
      "detail": "寒食条目"
    }
  ]
},
{
  "id": "daishulun-lanxizhaoge",
  "title": "兰溪棹歌",
  "poetId": "daishulun",
  "genre": "七言绝句",
  "themes": [
    "山水田园"
  ],
  "text": "凉月如眉挂柳湾，越中山色镜中看。\n兰溪三日桃花雨，半夜鲤鱼来上滩。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "loc": "lanxi"
  },
  "background": "写兰溪（今浙江兰溪）春夜渔景，清新如画。",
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
      "detail": "兰溪棹歌条目"
    }
  ]
},
{
  "id": "sikongshu-jiangcunjishi",
  "title": "江村即事",
  "poetId": "sikongshu",
  "genre": "七言绝句",
  "themes": [
    "山水田园"
  ],
  "text": "钓罢归来不系船，江村月落正堪眠。\n纵然一夜风吹去，只在芦花浅水边。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "写江村闲适之趣，语淡味永。",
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
      "detail": "江村即事条目"
    }
  ]
},
{
  "id": "lishen-minnong1",
  "title": "悯农·其一",
  "poetId": "lishen",
  "genre": "五言古诗",
  "themes": [
    "社会现实"
  ],
  "text": "春种一粒粟，秋收万颗子。\n四海无闲田，农夫犹饿死。",
  "date": {
    "note": "《悯农》二首，具体年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "悯农组诗之一，直写农民疾苦，家喻户晓。",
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
      "detail": "悯农条目"
    }
  ]
},
{
  "id": "lishen-minnong2",
  "title": "悯农·其二",
  "poetId": "lishen",
  "genre": "五言古诗",
  "themes": [
    "社会现实"
  ],
  "text": "锄禾日当午，汗滴禾下土。\n谁知盘中餐，粒粒皆辛苦。",
  "date": {
    "note": "《悯农》二首，具体年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "悯农组诗之二，“谁知盘中餐，粒粒皆辛苦”传诵千古。",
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
      "detail": "悯农条目"
    }
  ]
},
{
  "id": "liuyuxi-xisaishan",
  "title": "西塞山怀古",
  "poetId": "liuyuxi",
  "genre": "七言律诗",
  "themes": [
    "咏史怀古"
  ],
  "text": "王濬楼船下益州，金陵王气黯然收。\n千寻铁锁沉江底，一片降幡出石头。\n人世几回伤往事，山形依旧枕寒流。\n今逢四海为家日，故垒萧萧芦荻秋。",
  "date": {
    "year": 824,
    "uncertain": true,
    "note": "长庆四年由夔州赴和州任，途经西塞山作"
  },
  "place": {
    "loc": "xisaishan",
    "uncertain": true,
    "note": "诗题即西塞山（今湖北黄石），系途经之作"
  },
  "background": "长庆四年（824）刘禹锡由夔州调任和州，沿江东下途经西塞山，凭吊晋灭吴旧事，怀古伤今。",
  "credibility": {
    "date": "B",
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
      "source": "lywz",
      "credibility": "B",
      "detail": "西塞山怀古系年"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "西塞山怀古条目"
    }
  ]
},
{
  "id": "hanyu-shanshi",
  "title": "山石",
  "poetId": "hanyu",
  "genre": "七言古诗",
  "themes": [
    "山水田园"
  ],
  "text": "山石荦确行径微，黄昏到寺蝙蝠飞。\n升堂坐阶新雨足，芭蕉叶大栀子肥。\n僧言古壁佛画好，以火来照所见稀。\n铺床拂席置羹饭，疏粝亦足饱我饥。\n夜深静卧百虫绝，清月出岭光入扉。\n天明独去无道路，出入高下穷烟霏。\n山红涧碧纷烂漫，时见松枥皆十围。\n当流赤足踏涧石，水声激激风吹衣。\n人生如此自可乐，岂必局束为人鞿。\n嗟哉吾党二三子，安得至老不更归。",
  "date": {
    "year": 801,
    "uncertain": true,
    "note": "贞元十七年（801）七月，一说作于洛阳惠林寺"
  },
  "place": {
    "loc": "luoyang",
    "uncertain": true,
    "note": "一说作于洛阳惠林寺"
  },
  "background": "以游记笔法写山寺夜宿，为韩愈以文为诗的代表作。",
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
      "detail": "山石条目"
    }
  ]
},
{
  "id": "hanyu-bayue",
  "title": "八月十五夜赠张功曹",
  "poetId": "hanyu",
  "genre": "七言古诗",
  "themes": [
    "咏怀",
    "爱情与友情"
  ],
  "text": "纤云四卷天无河，清风吹空月舒波。\n沙平水息声影绝，一杯相属君当歌。\n君歌声酸辞且苦，不能听终泪如雨。\n洞庭连天九疑高，蛟龙出没猩鼯号。\n十生九死到官所，幽居默默如藏逃。\n下床畏蛇食畏药，海气湿蛰熏腥臊。\n昨者州前捶大鼓，嗣皇继圣登夔皋。\n赦书一日行万里，罪从大辟皆除死。\n迁者追回流者还，涤瑕荡垢清朝班。\n州家申名使家抑，坎轲只得移荆蛮。\n判司卑官不堪说，未免捶楚尘埃间。\n同时辈流多上道，天路幽险难追攀。\n君歌且休听我歌，我歌今与君殊科。\n一年明月今宵多，人生由命非由他，有酒不饮奈明何。",
  "date": {
    "year": 805,
    "uncertain": true,
    "note": "永贞元年（805）八月，郴州"
  },
  "place": {
    "uncertain": true,
    "note": "郴州（今湖南郴州）"
  },
  "background": "中秋夜与张署对饮赠别之作，抒迁谪之愤。",
  "credibility": {
    "date": "B",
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
      "detail": "八月十五夜赠张功曹条目"
    }
  ]
},
{
  "id": "yuanzhen-qianbei",
  "title": "遣悲怀三首·其二",
  "poetId": "yuanzhen",
  "genre": "七言律诗",
  "themes": [
    "爱情与友情"
  ],
  "text": "昔日戏言身后意，今朝皆到眼前来。\n衣裳已施行看尽，针线犹存未忍开。\n尚想旧情怜婢仆，也曾因梦送钱财。\n诚知此恨人人有，贫贱夫妻百事哀。",
  "date": {
    "year": 809,
    "uncertain": true,
    "note": "约元和四年（809）悼亡妻韦丛后作"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "《遣悲怀三首》其二，以家常琐事写悼亡之痛，「贫贱夫妻百事哀」传诵千古。",
  "credibility": {
    "date": "C",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷四〇四（维基文库影印底本）；今朝皆到，通行本多作今朝都到。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷四〇四"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "遣悲怀条目"
    }
  ]
},
{
  "id": "yuanzhen-qianbeihuai1",
  "title": "遣悲怀三首·其一",
  "poetId": "yuanzhen",
  "genre": "七言律诗",
  "themes": [
    "爱情与友情"
  ],
  "text": "谢公最小偏怜女，嫁与黔娄百事乖。\n顾我无衣搜荩箧，泥他沽酒拔金钗。\n野蔬充膳甘长藿，落叶添薪仰古槐。\n今日俸钱过十万，与君营奠复营斋。",
  "date": {
    "year": 809,
    "uncertain": true,
    "note": "约元和四年（809）悼亡妻韦丛后作"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "《遣悲怀三首》其一，追忆韦丛出身名门而甘守贫贱，以「泥他沽酒拔金钗」等琐事写尽贫贱夫妻深情。",
  "credibility": {
    "date": "C",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷四〇四（维基文库影印底本）；嫁与一作自嫁，荩箧一作画箧，与君一作为君。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷四〇四"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "遣悲怀条目"
    }
  ]
},
{
  "id": "yuanzhen-qianbeihuai3",
  "title": "遣悲怀三首·其三",
  "poetId": "yuanzhen",
  "genre": "七言律诗",
  "themes": [
    "爱情与友情",
    "人生感悟"
  ],
  "text": "闲坐悲君亦自悲，百年都是几多时？\n邓攸无子寻知命，潘岳悼亡犹费词。\n同穴窅冥何所望？他生缘会更难期。\n惟将终夜长开眼，报答平生未展眉。",
  "date": {
    "year": 809,
    "uncertain": true,
    "note": "约元和四年（809）悼亡妻韦丛后作"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "《遣悲怀三首》其三，以「终夜长开眼」写鳏居之痛，报答妻子平生未展之眉，为悼亡诗绝唱。",
  "credibility": {
    "date": "C",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷四〇四（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷四〇四"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "遣悲怀条目"
    }
  ]
},
{
  "id": "liuchangqing-songlingche",
  "title": "送灵澈上人",
  "poetId": "liuchangqing",
  "genre": "五言绝句",
  "themes": [
    "送别怀人"
  ],
  "text": "苍苍竹林寺，杳杳钟声晚。\n荷笠带斜阳，青山独归远。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "送僧友归山，清远如画。",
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
      "detail": "送灵澈上人条目"
    }
  ]
},
{
  "id": "liuchangqing-jiaoyizhai",
  "title": "长沙过贾谊宅",
  "poetId": "liuchangqing",
  "genre": "七言律诗",
  "themes": [
    "咏史怀古"
  ],
  "text": "三年谪宦此栖迟，万古惟留楚客悲。\n秋草独寻人去后，寒林空见日斜时。\n汉文有道恩犹薄，湘水无情吊岂知。\n寂寂江山摇落处，怜君何事到天涯。",
  "date": {
    "year": 769,
    "uncertain": true,
    "note": "约大历中贬谪南行途经长沙时作"
  },
  "place": {
    "loc": "tanzhou",
    "uncertain": true
  },
  "background": "凭吊贾谊故宅，借古人酒杯浇自己块垒。",
  "credibility": {
    "date": "B",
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
      "detail": "长沙过贾谊宅条目"
    }
  ]
},
{
  "id": "liuchangqing-furongshan",
  "title": "逢雪宿芙蓉山主人",
  "poetId": "liuchangqing",
  "genre": "五言绝句",
  "themes": [
    "山水田园"
  ],
  "text": "日暮苍山远，天寒白屋贫。\n柴门闻犬吠，风雪夜归人。",
  "date": {
    "year": 765,
    "uncertain": true,
    "note": "约大历初，具体年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "芙蓉山所在有争议（一说湖南，一说福建）"
  },
  "background": "雪夜投宿之作，以极简笔墨写尽苍茫。",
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
      "detail": "逢雪宿芙蓉山主人条目"
    }
  ]
},
{
  "id": "weiyingwu-quanjiao",
  "title": "寄全椒山中道士",
  "poetId": "weiyingwu",
  "genre": "五言律诗",
  "themes": [
    "爱情与友情"
  ],
  "text": "今朝郡斋冷，忽念山中客。\n涧底束荆薪，归来煮白石。\n欲持一瓢酒，远慰风雨夕。\n落叶满空山，何处寻行迹。",
  "date": {
    "year": 783,
    "uncertain": true,
    "note": "约任滁州刺史时作"
  },
  "place": {
    "loc": "chuzhou",
    "uncertain": true,
    "note": "全椒属滁州"
  },
  "background": "寄山中道士之作，冲淡深远。",
  "credibility": {
    "date": "B",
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
      "detail": "寄全椒山中道士条目"
    }
  ]
},
{
  "id": "lulun-wanciezhou",
  "title": "晚次鄂州",
  "poetId": "lulun",
  "genre": "七言律诗",
  "themes": [
    "羁旅愁思"
  ],
  "text": "云开远见汉阳城，犹是孤帆一日程。\n估客昼眠知浪静，舟人夜语觉潮生。\n三湘愁鬓逢秋色，万里归心对月明。\n旧业已随征战尽，更堪江上鼓鼙声。",
  "date": {
    "year": 766,
    "uncertain": true,
    "note": "约大历初安史乱平后东归途中作"
  },
  "place": {
    "loc": "ezhou",
    "uncertain": true
  },
  "background": "舟行晚泊鄂州，写乱后归思。",
  "credibility": {
    "date": "B",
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
      "detail": "晚次鄂州条目"
    }
  ]
},
{
  "id": "sikongshu-xilulun",
  "title": "喜外弟卢纶见宿",
  "poetId": "sikongshu",
  "genre": "五言律诗",
  "themes": [
    "爱情与友情"
  ],
  "text": "静夜四无邻，荒居旧业贫。\n雨中黄叶树，灯下白头人。\n以我独沉久，愧君相见频。\n平生自有分，况是蔡家亲。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "表弟卢纶来访同宿，感慨身世，情真意切。",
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
      "detail": "喜外弟卢纶见宿条目"
    }
  ]
},
{
  "id": "baijuyi-mengweizhi",
  "title": "梦微之",
  "poetId": "baijuyi",
  "genre": "七言律诗",
  "themes": [
    "爱情与友情",
    "咏怀"
  ],
  "text": "夜来携手梦同游，晨起盈巾泪莫收。\n漳浦老身三度病，咸阳宿草八回秋。\n君埋泉下泥销骨，我寄人间雪满头。\n阿卫韩郎相次去，夜台茫昧得知不。",
  "date": {
    "year": 840,
    "uncertain": true,
    "note": "约开成五年，元稹卒（831）后九年追悼之作"
  },
  "place": {
    "loc": "luoyang",
    "uncertain": true
  },
  "background": "元稹逝世后追悼之作，「君埋泉下泥销骨，我寄人间雪满头」为元白生死之交的千古名句。",
  "credibility": {
    "date": "B",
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
      "detail": "梦微之条目"
    }
  ]
},
{
  "id": "baijuyi-zuiu",
  "title": "醉赠刘二十八使君",
  "poetId": "baijuyi",
  "genre": "七言律诗",
  "themes": [
    "爱情与友情"
  ],
  "text": "为我引杯添酒饮，与君把箸击盘歌。\n诗称国手徒为尔，命压人头不奈何。\n举眼风光长寂寞，满朝官职独蹉跎。\n亦知合被才名折，二十三年折太多。",
  "date": {
    "year": 826,
    "uncertain": true,
    "note": "宝历二年扬州初逢时赠刘禹锡"
  },
  "place": {
    "loc": "yangzhou",
    "uncertain": true
  },
  "background": "扬州初逢刘禹锡时赠诗，刘禹锡以《酬乐天扬州初逢席上见赠》相和，为刘白交往的直接诗证。",
  "credibility": {
    "date": "A",
    "place": "A",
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
      "detail": "醉赠刘二十八使君条目"
    }
  ]
},
{
  "id": "lihe-gaoxuanguo",
  "title": "高轩过",
  "poetId": "lihe",
  "genre": "七言古诗",
  "themes": [
    "爱情与友情",
    "咏怀"
  ],
  "text": "华裾织翠青如葱，金环压辔摇玲珑。\n马蹄隐耳声隆隆，入门下马气如虹。\n云是东京才子，文章巨公。\n二十八宿罗心胸，九精耿耿贯当中。\n殿前作赋声摩空，笔补造化天无功。\n庞眉书客感秋蓬，谁知死草生华风。\n我今垂翅附冥鸿，他日不羞蛇作龙。",
  "date": {
    "year": 809,
    "uncertain": true,
    "note": "约元和四年韩愈、皇甫湜过访昌谷时作"
  },
  "place": {
    "loc": "yiyang",
    "uncertain": true
  },
  "background": "韩愈、皇甫湜联骑过访，李贺作此诗，为李贺受知于韩愈的直接诗证。",
  "credibility": {
    "date": "B",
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
      "detail": "高轩过条目"
    }
  ]
},
{
  "id": "hanyu-zuiliu",
  "title": "醉留东野",
  "poetId": "hanyu",
  "genre": "杂言古诗",
  "themes": [
    "爱情与友情"
  ],
  "text": "昔年因读李白杜甫诗，长恨二人不相从。\n吾与东野生并世，如何复蹑二子踪。\n东野不得官，白首夸龙钟。\n韩子稍奸黠，自惭青蒿倚长松。\n低头拜东野，愿得终始如駏蛩。\n东野不回头，有如寸筳撞钜钟。\n吾愿身为云，东野变为龙。\n四方上下逐东野，虽有离别无由逢。",
  "date": {
    "year": 806,
    "uncertain": true,
    "note": "约元和元年孟郊离京时作"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "留别孟郊之作，「吾愿身为云，东野变为龙」为韩孟深交的直接诗证。",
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
      "detail": "醉留东野条目"
    }
  ]
},
{
  "id": "liuzongyuan-chongbie",
  "title": "重别梦得",
  "poetId": "liuzongyuan",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情"
  ],
  "text": "二十年来万事同，今朝岐路忽西东。\n皇恩若许归田去，晚岁当为邻舍翁。",
  "date": {
    "year": 815,
    "uncertain": true,
    "note": "元和十年与刘禹锡再度分路赴贬所时作"
  },
  "place": {
    "loc": "hengzhou",
    "uncertain": true,
    "note": "衡阳分路之地"
  },
  "background": "与刘禹锡分路赴柳州、连州时作，「晚岁当为邻舍翁」为刘柳患难之交的感人诗证。",
  "credibility": {
    "date": "B",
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
      "detail": "重别梦得条目"
    }
  ]
},
// ═══════════ 贾岛 ═══════════
{
  "id": "jiadao-jianke",
  "title": "剑客",
  "poetId": "jiadao",
  "genre": "五言绝句",
  "themes": [
    "咏怀"
  ],
  "text": "十年磨一剑，霜刃未曾试。\n今日把似君，谁为不平事？",
  "date": {
    "note": "系年无考"
  },
  "background": "托剑客自喻，寓十年苦读、待一试锋芒之志。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五七一（题一作《述剑》）；把似一作把示，谁为一作谁有。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五七一"
    }
  ]
},
// ═══════════ 崔护 ═══════════
{
  "id": "cuihu-tiduchengnanzhuang",
  "title": "题都城南庄",
  "poetId": "cuihu",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情",
    "人生感悟"
  ],
  "text": "去年今日此门中，人面桃花相映红。\n人面不知何处去，桃花依旧笑春风。",
  "date": {
    "year": 796,
    "uncertain": true,
    "note": "据《本事诗》所载本事，约贞元十二年前后"
  },
  "place": {
    "loc": "changan",
    "uncertain": true,
    "note": "长安城南"
  },
  "background": "《本事诗》载崔护长安城南遇绛娘，次年题诗于门，「人面桃花」因成千古爱情典故。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷三六八；人面不知何处去一作祗今何处去。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷三六八"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "卷四〇·崔护条"
    }
  ]
},
// ═══════════ 颜真卿 ═══════════
{
  "id": "yanzhenqing-quanxue",
  "title": "劝学",
  "poetId": "yanzhenqing",
  "genre": "七言绝句",
  "themes": [
    "人生感悟"
  ],
  "text": "三更灯火五更鸡，正是男儿读书时。\n黑发不知勤学早，白首方悔读书迟。",
  "date": {
    "note": "系年无考"
  },
  "background": "劝学名篇，旧题颜真卿作；然《全唐诗》颜真卿名下无此诗，出处与作者归属尚待考索，依通行题署收录。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "D"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "tongxing",
      "credibility": "D",
      "detail": "旧题颜真卿《劝学》，出处待考"
    }
  ]
},
// ═══════════ 李涉 ═══════════
{
  "id": "lishe-tihelinsisengshe",
  "title": "题鹤林寺僧舍",
  "poetId": "lishe",
  "genre": "七言绝句",
  "themes": [
    "人生感悟",
    "山水田园"
  ],
  "text": "终日昏昏醉梦间，忽闻春尽强登山。\n因过竹院逢僧话，又得浮生半日闲。",
  "date": {
    "note": "系年无考"
  },
  "place": {
    "uncertain": true,
    "note": "鹤林寺在润州（今江苏镇江）"
  },
  "background": "写忙中得闲之趣，「偷得浮生半日闲」传诵千古。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷四七七；又得浮生半日闲，通行本多作偷得浮生半日闲。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷四七七"
    },
    {
      "source": "tccz",
      "credibility": "B",
      "detail": "李涉条"
    }
  ]
},
// ═══════════ 王维 ═══════════
{
  "id": "wangwei-ningbishi",
  "title": "凝碧诗",
  "poetId": "wangwei",
  "genre": "七言绝句",
  "themes": [
    "咏史怀古",
    "社会现实"
  ],
  "text": "万户伤心生野烟，百僚何日更朝天。\n秋槐叶落空宫里，凝碧池头奏管弦。",
  "date": {
    "year": 756,
    "note": "至德元载（756）安禄山陷长安后，被拘菩提寺时作"
  },
  "place": {
    "loc": "changan",
    "uncertain": true,
    "note": "被拘菩提寺时作于长安"
  },
  "background": "安史乱中王维被拘，闻凝碧池宴乐而作，暗寓故国之思；乱平后此诗与其弟王缙之请，使王维得免伪职之罪。",
  "credibility": {
    "date": "B",
    "place": "B",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷一二八（维基文库影印底本）；原题甚长（菩提寺禁裴迪来相看说逆贼等凝碧池上作音乐供奉人等举声便一时泪下私成口号诵示裴迪），通行简称《凝碧诗》。百僚一作百官。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷一二八"
    },
    {
      "source": "jts",
      "credibility": "A",
      "detail": "卷一九〇下·王维传"
    }
  ]
},
// ═══════════ 韦应物 ═══════════
{
  "id": "weiyingwu-jiquanjiao",
  "title": "寄全椒山中道士",
  "poetId": "weiyingwu",
  "genre": "五言古诗",
  "themes": [
    "山水田园",
    "爱情与友情"
  ],
  "text": "今朝郡斋冷，忽念山中客。\n涧底束荆薪，归来煮白石。\n欲持一瓢酒，远慰风雨夕。\n落叶满空山，何处寻行迹。",
  "date": {
    "note": "约任滁州刺史时作，具体年份待考"
  },
  "place": {
    "loc": "chuzhou",
    "uncertain": true,
    "note": "全椒山在滁州"
  },
  "background": "韦应物任滁州刺史时寄赠全椒山中道士，「落叶满空山，何处寻行迹」空灵高妙，为韦诗清韵之最。",
  "credibility": {
    "date": "C",
    "place": "B",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷一八八（维基文库影印底本）；束荆薪一作采荆薪，远慰一作远寄，满空山一作遍空山。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷一八八"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "寄全椒山中道士条目"
    }
  ]
},
// ═══════════ 李益 ═══════════
{
  "id": "liyi-gongyuan",
  "title": "宫怨",
  "poetId": "liyi",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情"
  ],
  "text": "露湿晴花春殿香，月明歌吹在昭阳。\n似将海水添宫漏，共滴长门一夜长。",
  "date": {
    "note": "系年无考"
  },
  "background": "以海水添漏喻长门夜永，写失宠宫人之怨，设想奇警。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷二八三（维基文库影印底本）；春殿一作宫殿，共滴一作共作。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷二八三"
    }
  ]
},
{
  "id": "liyi-suigongyan",
  "title": "隋宫燕",
  "poetId": "liyi",
  "genre": "七言绝句",
  "themes": [
    "咏史怀古"
  ],
  "text": "燕语如伤旧国春，宫花一落已成尘。\n自从一闭风光后，几度飞来不见人。",
  "date": {
    "note": "系年无考"
  },
  "background": "借燕子视角写隋宫荒废，怀古而含沧桑之感。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷二八三（维基文库影印底本）；宫花一落，一一作旋。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷二八三"
    }
  ]
},
// ═══════════ 刘禹锡 ═══════════
{
  "id": "liuyuxi-shitoucheng",
  "title": "石头城",
  "poetId": "liuyuxi",
  "genre": "七言绝句",
  "themes": [
    "咏史怀古"
  ],
  "text": "山围故国周遭在，潮打空城寂寞回。\n淮水东边旧时月，夜深还过女墙来。",
  "date": {
    "year": 826,
    "uncertain": true,
    "note": "约宝历二年（826）罢和州刺史游金陵时作，《金陵五题》之一"
  },
  "place": {
    "loc": "jinling",
    "uncertain": true,
    "note": "金陵"
  },
  "background": "《金陵五题》之一，写石头城之空寂，以旧时月见证兴亡，为怀古绝唱。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷三六五（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷三六五"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "石头城条目"
    }
  ]
},
{
  "id": "liuyuxi-zaiyouxuandu",
  "title": "再游玄都观",
  "poetId": "liuyuxi",
  "genre": "七言绝句",
  "themes": [
    "咏怀",
    "咏史怀古"
  ],
  "text": "百亩庭中半是苔，桃花净尽菜花开。\n种桃道士归何处，前度刘郎今又来。",
  "date": {
    "year": 828,
    "note": "大和二年（828）再游玄都观作"
  },
  "place": {
    "loc": "changan"
  },
  "background": "距元和十年玄都观诗十四年后，刘禹锡再游玄都观，「前度刘郎今又来」以不屈之姿自嘲自傲。",
  "credibility": {
    "date": "B",
    "place": "A",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷三六五（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷三六五"
    },
    {
      "source": "jts",
      "credibility": "A",
      "detail": "卷一六〇·刘禹锡传"
    }
  ]
},
{
  "id": "liuyuxi-xuanduguan",
  "title": "元和十年自朗州至京戏赠看花诸君子",
  "poetId": "liuyuxi",
  "genre": "七言绝句",
  "themes": [
    "咏怀"
  ],
  "text": "紫陌红尘拂面来，无人不道看花回。\n玄都观里桃千树，尽是刘郎去后栽。",
  "date": {
    "year": 815,
    "note": "元和十年（815）自朗州召还长安时作；《全唐诗》题作元和十一年，据《旧唐书》本传作元和十年"
  },
  "place": {
    "loc": "changan"
  },
  "background": "刘禹锡贬朗州十年后召还，借玄都观桃花讥刺新贵，执政不悦，复出为连州刺史。",
  "credibility": {
    "date": "A",
    "place": "A",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷三六五（维基文库影印底本，题作《元和十一年自朗州召至京戏赠看花诸君子》）；通行题名从《旧唐书》作元和十年。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷三六五"
    },
    {
      "source": "jts",
      "credibility": "A",
      "detail": "卷一六〇·刘禹锡传"
    }
  ]
},
{
  "id": "liuyuxi-yugezhehekan",
  "title": "与歌者何戡",
  "poetId": "liuyuxi",
  "genre": "七言绝句",
  "themes": [
    "咏史怀古",
    "人生感悟"
  ],
  "text": "二十余年别帝京，重闻天乐不胜情。\n旧人唯有何戡在，更与殷勤唱渭城。",
  "date": {
    "year": 828,
    "uncertain": true,
    "note": "约大和初再至长安时作"
  },
  "place": {
    "loc": "changan",
    "uncertain": true
  },
  "background": "别京二十余年后重闻旧曲，旧人零落，唯歌者犹在，唱《渭城》一曲而盛衰之感尽出。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷三六五（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷三六五"
    }
  ]
},
{
  "id": "liuyuxi-yangliuzhi",
  "title": "杨柳枝词·其六",
  "poetId": "liuyuxi",
  "genre": "七言绝句",
  "themes": [
    "咏史怀古"
  ],
  "text": "炀帝行宫汴水滨，数枝杨柳不胜春。\n晚来风起花如雪，飞入宫墙不见人。",
  "date": {
    "note": "系年无考"
  },
  "place": {
    "uncertain": true,
    "note": "汴水之滨（炀帝行宫故址一带）"
  },
  "background": "《杨柳枝词九首》之一，借杨柳飞絮写隋宫荒废，怀古而婉约。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷三六五（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷三六五"
    }
  ]
},
// ═══════════ 白居易 ═══════════
{
  "id": "baijuyi-handan",
  "title": "邯郸冬至夜思家",
  "poetId": "baijuyi",
  "genre": "七言绝句",
  "themes": [
    "思乡思亲"
  ],
  "text": "邯郸驿里逢冬至，抱膝灯前影伴身。\n想得家中夜深坐，还应说着远行人。",
  "date": {
    "note": "约贞元末旅次邯郸时作，具体年份待考"
  },
  "place": {
    "loc": "handan",
    "uncertain": true
  },
  "background": "冬至旅次邯郸，不写己之思家，反写家人围坐说远行人，笔法新巧，为思亲名篇。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷四三六（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷四三六"
    }
  ]
},
{
  "id": "baijuyi-yanzilou1",
  "title": "燕子楼三首·其一",
  "poetId": "baijuyi",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情",
    "咏史怀古"
  ],
  "text": "满窗明月满帘霜，被冷灯残拂卧床。\n燕子楼中霜月夜，秋来只为一人长。",
  "date": {
    "year": 815,
    "uncertain": true,
    "note": "约元和十年（815）作，《燕子楼三首》其一"
  },
  "place": {
    "uncertain": true,
    "note": "燕子楼在徐州"
  },
  "background": "张愔爱妾盼盼居徐州燕子楼十余年不嫁，白居易作诗叹之，此为其一。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷四三八（维基文库影印底本）；满窗明月，通行本多作满床明月。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷四三八"
    },
    {
      "source": "bjyjc",
      "credibility": "B",
      "detail": "燕子楼诗序"
    }
  ]
},
{
  "id": "baijuyi-yanzilou2",
  "title": "燕子楼三首·其二",
  "poetId": "baijuyi",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情",
    "咏史怀古"
  ],
  "text": "钿晕罗衫色似烟，几回欲著即潸然。\n自从不舞霓裳曲，叠在空箱十一年。",
  "date": {
    "year": 815,
    "uncertain": true,
    "note": "约元和十年（815）作，《燕子楼三首》其二"
  },
  "place": {
    "uncertain": true,
    "note": "燕子楼在徐州"
  },
  "background": "《燕子楼三首》其二，写盼盼收起舞衣、十一年不舞霓裳，以物写情。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷四三八（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷四三八"
    },
    {
      "source": "bjyjc",
      "credibility": "B",
      "detail": "燕子楼诗序"
    }
  ]
},
{
  "id": "baijuyi-yanzilou3",
  "title": "燕子楼三首·其三",
  "poetId": "baijuyi",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情",
    "咏史怀古"
  ],
  "text": "今春有客洛阳回，曾到尚书墓上来。\n见说白杨堪作柱，争教红粉不成灰。",
  "date": {
    "year": 815,
    "uncertain": true,
    "note": "约元和十年（815）作，《燕子楼三首》其三"
  },
  "place": {
    "uncertain": true,
    "note": "燕子楼在徐州"
  },
  "background": "《燕子楼三首》其三，以张愔墓木成柱衬红粉成灰之悲，收束三首。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷四三八（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷四三八"
    },
    {
      "source": "bjyjc",
      "credibility": "B",
      "detail": "燕子楼诗序"
    }
  ]
},
// ═══════════ 戴叔伦 ═══════════
{
  "id": "daishulun-chuyesutou",
  "title": "除夜宿石头驿",
  "poetId": "daishulun",
  "genre": "五言律诗",
  "themes": [
    "思乡思亲",
    "人生感悟"
  ],
  "text": "旅馆谁相问，寒灯独可亲。\n一年将尽夜，万里未归人。\n寥落悲前事，支离笑此身。\n愁颜与衰鬓，明日又逢春。",
  "date": {
    "note": "系年无考"
  },
  "place": {
    "uncertain": true,
    "note": "石头驿（一说在江西）"
  },
  "background": "除夜旅宿，「一年将尽夜，万里未归人」为羁旅除夕绝唱。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷二七三（维基文库影印底本）；支离一作羁离，愁颜与衰鬓一作衰颜与愁鬓，又逢春一作去逢春。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷二七三"
    }
  ]
},
{
  "id": "daishulun-biezhenggu",
  "title": "别郑谷",
  "poetId": "daishulun",
  "genre": "七言绝句",
  "themes": [
    "送别怀人",
    "爱情与友情"
  ],
  "text": "朝阳斋前桃李树，手栽清荫接比邻。\n明年此地看花发，愁向东风忆故人。",
  "date": {
    "note": "系年无考"
  },
  "background": "借手栽桃李预写来年花发忆别之愁，送别而不作悲声。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷二七四（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷二七四"
    }
  ]
},
// ═══════════ 张籍 ═══════════
{
  "id": "zhangji-ganchun",
  "title": "感春",
  "poetId": "zhangji",
  "genre": "七言绝句",
  "themes": [
    "咏怀",
    "人生感悟"
  ],
  "text": "远客悠悠任病身，谢家池上又逢春。\n明年各自东西去，此地看花是别人。",
  "date": {
    "note": "系年无考"
  },
  "background": "病中逢春，预想来年花前已各奔东西，「此地看花是别人」语淡而情悲。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷三八六（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷三八六"
    }
  ]
},
{
  "id": "zhangji-faxiongsidonglou",
  "title": "法雄寺东楼",
  "poetId": "zhangji",
  "genre": "七言绝句",
  "themes": [
    "咏史怀古"
  ],
  "text": "汾阳旧宅今为寺，犹有当时歌舞楼。\n四十年来车马绝，古槐深巷暮蝉愁。",
  "date": {
    "note": "约汾阳王郭子仪卒（781）四十年后作"
  },
  "place": {
    "loc": "changan",
    "uncertain": true
  },
  "background": "郭子仪汾阳旧宅变为佛寺，四十年间车马绝迹，以古槐暮蝉写盛衰之感。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷三八六（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷三八六"
    }
  ]
},
// ═══════════ 刘皂 ═══════════
{
  "id": "liuzao-dusanggan",
  "title": "渡桑干",
  "poetId": "liuzao",
  "genre": "七言绝句",
  "themes": [
    "思乡思亲"
  ],
  "text": "客舍并州数十霜，归心日夜忆咸阳。\n无端又渡桑乾水，却望并州似故乡。",
  "date": {
    "note": "系年无考"
  },
  "background": "客居并州十年，反把他乡认作故乡，一「却」字写尽归思之无奈。此诗《全唐诗》题刘皂作，题下注「一作贾岛诗」，作者归属存疑。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "B"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷四七二（维基文库影印底本，题《旅次朔方》，题下注一作贾岛诗）；客舍并州数十霜，通行本多作已十霜；桑乾水通行作桑干水。",
  "funFact": "刘皂离并州时却说「却望并州似故乡」——他乡，终究熬成了故乡。",
  "sources": [
    {
      "source": "qts",
      "credibility": "B",
      "detail": "卷四七二（一作贾岛诗）"
    }
  ]
},
{
  "id": "liuzao-changmenyuan1",
  "title": "长门怨三首·其一",
  "poetId": "liuzao",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情"
  ],
  "text": "雨滴长门秋夜长，愁心和雨到昭阳。\n泪痕不学君恩断，拭却千行更万行。",
  "date": {
    "note": "系年无考"
  },
  "background": "《长门怨三首》其一，写宫人夜雨愁思，「泪痕不学君恩断」对比警绝。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷四七二（维基文库影印底本）；雨滴一作泪滴，不学一作不共。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷四七二"
    }
  ]
},
{
  "id": "liuzao-changmenyuan3",
  "title": "长门怨三首·其三",
  "poetId": "liuzao",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情"
  ],
  "text": "蝉鬓慵梳倚帐门，蛾眉不扫惯承恩。\n旁人未必知心事，一面残妆空泪痕。",
  "date": {
    "note": "系年无考"
  },
  "background": "《长门怨三首》其三，失宠宫人无心梳妆，「旁人未必知心事」写深宫心事之无人可诉。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷四七二（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷四七二"
    }
  ]
},
// ═══════════ 张仲素 ═══════════
{
  "id": "zhangzhongsu-chunguisi",
  "title": "春闺思",
  "poetId": "zhangzhongsu",
  "genre": "五言绝句",
  "themes": [
    "爱情与友情"
  ],
  "text": "袅袅城边柳，青青陌上桑。\n提笼忘采叶，昨夜梦渔阳。",
  "date": {
    "note": "系年无考"
  },
  "background": "采桑女子因昨夜梦见渔阳征人而忘采叶，不言思而思之深婉已极。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷三六七（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷三六七"
    }
  ]
},
// ═══════════ 窦巩 ═══════════
{
  "id": "dougong-luozhong",
  "title": "洛中即事",
  "poetId": "dougong",
  "genre": "七言绝句",
  "themes": [
    "咏史怀古"
  ],
  "text": "高梧叶尽鸟巢空，洛水潺湲夕照中。\n寂寂天桥车马绝，寒鸦飞入上阳宫。",
  "date": {
    "note": "系年无考"
  },
  "place": {
    "loc": "luoyang"
  },
  "background": "写洛阳上阳宫荒废之景，寒鸦飞入宫墙，兴亡之感尽在不言中。",
  "credibility": {
    "date": "D",
    "place": "A",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷二七一（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷二七一"
    }
  ]
},
// ═══════════ 陈羽 ═══════════
{
  "id": "chenyu-wuchenglangu",
  "title": "吴城览古",
  "poetId": "chenyu",
  "genre": "七言绝句",
  "themes": [
    "咏史怀古"
  ],
  "text": "吴王旧国水烟空，香径无人兰叶红。\n春色似怜歌舞地，年年先发馆娃宫。",
  "date": {
    "note": "系年无考"
  },
  "place": {
    "loc": "suzhou",
    "uncertain": true,
    "note": "吴城故址在苏州一带"
  },
  "background": "写吴宫故地春色如旧、人事已非，以「春色似怜」拟人写怀古之思。",
  "credibility": {
    "date": "D",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷三四八（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷三四八"
    }
  ]
},
// ═══════════ 独孤及 ═══════════
{
  "id": "duguji-hezengyuan",
  "title": "和赠远",
  "poetId": "duguji",
  "genre": "七言古诗",
  "themes": [
    "爱情与友情",
    "人生感悟"
  ],
  "text": "忆得去年春风至，中庭桃李映琐窗。\n美人挟瑟对芳树，玉颜亭亭与花双。\n今年新花如旧时，去年美人不在兹。\n借问离居恨深浅，祗应独有庭花知。",
  "date": {
    "note": "系年无考"
  },
  "background": "以去年花前美人对照今年花开人杳，「祗应独有庭花知」写离恨无人可诉。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷二四七（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷二四七"
    }
  ]
},
// ═══════════ 白居易 ═══════════
{
  "id": "baijuyi-hougongci",
  "title": "后宫词·其一",
  "poetId": "baijuyi",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情"
  ],
  "text": "泪湿罗巾梦不成，夜深前殿按歌声。\n红颜未老恩先断，斜倚薰笼坐到明。",
  "date": {
    "note": "系年无考"
  },
  "background": "《后宫词》二首其一，写宫人失宠之怨，「红颜未老恩先断」语浅而痛深。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷四四四（维基文库影印底本）；薰笼一作熏笼。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷四四四"
    }
  ]
},
// ═══════════ 船子德诚 ═══════════
{
  "id": "chuanzi-bozhaoge",
  "title": "拨棹歌·其一",
  "poetId": "chuanzi",
  "genre": "禅偈",
  "themes": [
    "山水田园",
    "人生感悟"
  ],
  "text": "千尺丝纶直下垂，一波才动万波随。\n夜静水寒鱼不食，满船空载月明归。",
  "date": {
    "note": "系年无考"
  },
  "place": {
    "uncertain": true,
    "note": "华亭（今上海松江）吴江畔"
  },
  "background": "船子德诚和尚《拨棹歌》其一（世称船子和尚偈），以垂钓喻参禅，「满船空载月明归」空灵澈悟，为禅偈名篇。",
  "credibility": {
    "date": "D",
    "place": "C",
    "text": "B"
  },
  "textVerified": true,
  "variantNote": "文本据《景德传灯录》卷十四德诚传（《大正藏》本）及《五灯会元》卷五；鱼不食一作鱼不饵。",
  "sources": [
    {
      "source": "djdl",
      "credibility": "B",
      "detail": "卷十四·德诚传"
    }
  ]
}
];
