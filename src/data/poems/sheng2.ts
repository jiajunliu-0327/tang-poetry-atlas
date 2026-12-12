import type { Poem } from '../../types';
import { R, REFS } from '../helpers';

/** 盛唐诗歌·孟浩然、王昌龄、高适、岑参等 */
export const SHENG_POEMS_2: Poem[] = [
  // ═══════════ 孟浩然 ═══════════
  {
    id: 'menghaoran-chunxiao',
    title: '春晓',
    poetId: 'menghaoran',
    genre: '五言绝句',
    themes: ['山水田园'],
    text: '春眠不觉晓，处处闻啼鸟。\n夜来风雨声，花落知多少。',
    date: { note: '具体创作年份待考（一说隐居鹿门时作）' },
    place: { loc: 'lumenshan', uncertain: true, note: '一说作于鹿门，待考' },
    background: '以晓起闻啼写惜春之情，语浅意深，家喻户晓。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '春晓条目')),
  },
  {
    id: 'menghaoran-guogurenzhuang',
    title: '过故人庄',
    poetId: 'menghaoran',
    genre: '五言律诗',
    themes: ['山水田园', '爱情与友情'],
    text: '故人具鸡黍，邀我至田家。\n绿树村边合，青山郭外斜。\n开轩面场圃，把酒话桑麻。\n待到重阳日，还来就菊花。',
    date: { year: 730, uncertain: true, note: '约开元中隐居襄阳时作' },
    place: { loc: 'xiangyang' },
    background: '写田家之乐与故人情谊，语淡味醇，为孟诗代表作。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '过故人庄条目')),
  },
  {
    id: 'menghaoran-sujiande',
    title: '宿建德江',
    poetId: 'menghaoran',
    genre: '五言绝句',
    themes: ['山水田园', '思乡思亲'],
    text: '移舟泊烟渚，日暮客愁新。\n野旷天低树，江清月近人。',
    date: { year: 730, uncertain: true, note: '约开元中漫游吴越时作' },
    place: { loc: 'jiande' },
    background: '夜泊建德江（今浙江建德新安江）之作，写旅愁与江景。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '宿建德江条目')),
  },
  {
    id: 'menghaoran-dongting',
    title: '望洞庭湖赠张丞相',
    poetId: 'menghaoran',
    genre: '五言律诗',
    themes: ['山水田园', '咏怀'],
    text: '八月湖水平，涵虚混太清。\n气蒸云梦泽，波撼岳阳城。\n欲济无舟楫，端居耻圣明。\n坐观垂钓者，徒有羡鱼情。',
    date: { year: 733, uncertain: true, note: '约开元二十一年（一说开元十三年）' },
    place: { loc: 'baling' },
    background: '干谒张九龄之作，前写洞庭气象，后表出仕之意。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '望洞庭湖赠张丞相条目')),
  },
  {
    id: 'menghaoran-lumen',
    title: '夜归鹿门歌',
    poetId: 'menghaoran',
    genre: '七言古诗',
    themes: ['山水田园', '人生感悟'],
    text: '山寺钟鸣昼已昏，渔梁渡头争渡喧。\n人随沙岸向江村，余亦乘舟归鹿门。\n鹿门月照开烟树，忽到庞公栖隐处。\n岩扉松径长寂寥，惟有幽人自来去。',
    date: { note: '隐居鹿门山时期作，具体年份待考' },
    place: { loc: 'lumenshan' },
    background: '夜归鹿门山隐所之作，追慕庞德公隐逸高风。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '夜归鹿门歌条目')),
  },
  {
    id: 'menghaoran-nanting',
    title: '夏日南亭怀辛大',
    poetId: 'menghaoran',
    genre: '五言古诗',
    themes: ['山水田园', '爱情与友情'],
    text: '山光忽西落，池月渐东上。\n散发乘夕凉，开轩卧闲敞。\n荷风送香气，竹露滴清响。\n欲取鸣琴弹，恨无知音赏。\n感此怀故人，中宵劳梦想。',
    date: { note: '隐居襄阳时期作，具体年份待考' },
    place: { loc: 'xiangyang', uncertain: true },
    background: '夏夜纳凉怀友之作，清幽淡远。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '夏日南亭怀辛大条目')),
  },
  {
    id: 'menghaoran-suimu',
  funFact: '孟浩然献诗有句「不才明主弃」，玄宗不悦：卿自不求仕，朕未尝弃卿，奈何诬我。一句诗，断送了一段仕途。',
    title: '岁暮归南山',
    poetId: 'menghaoran',
    genre: '五言律诗',
    themes: ['咏怀'],
    text: '北阙休上书，南山归敝庐。\n不才明主弃，多病故人疏。\n白发催年老，青阳逼岁除。\n永怀愁不寐，松月夜窗虚。',
    date: { year: 728, uncertain: true, note: '约开元十六年应试不第后作' },
    place: { loc: 'changan', uncertain: true, note: '一说作于襄阳' },
    background: '应试不第归隐之作，自伤身世，语含怨怼。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '岁暮归南山条目')),
  },
  {
    id: 'menghaoran-xianshan',
    title: '与诸子登岘山',
    poetId: 'menghaoran',
    genre: '五言律诗',
    themes: ['登临游览', '咏史怀古'],
    text: '人事有代谢，往来成古今。\n江山留胜迹，我辈复登临。\n水落鱼梁浅，天寒梦泽深。\n羊公碑尚在，读罢泪沾襟。',
    date: { year: 730, uncertain: true, note: '约开元中隐居襄阳时作' },
    place: { loc: 'xianshan' },
    background: '登襄阳岘山凭吊羊祜，感怀千古兴废。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '与诸子登岘山条目')),
  },

  // ═══════════ 王昌龄 ═══════════
  {
    id: 'wangchangling-chusai',
    title: '出塞·其一',
    poetId: 'wangchangling',
    genre: '七言绝句（乐府）',
    themes: ['边塞战争', '咏史怀古'],
    text: '秦时明月汉时关，万里长征人未还。\n但使龙城飞将在，不教胡马度阴山。',
    date: { note: '具体创作年份待考' },
    background: '被誉为唐人七绝压卷之作，思慕良将，寄寓边患之慨。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '出塞条目')),
  },
  {
    id: 'wangchangling-furonglou',
    title: '芙蓉楼送辛渐·其一',
    poetId: 'wangchangling',
    genre: '七言绝句',
    themes: ['送别怀人'],
    text: '寒雨连江夜入吴，平明送客楚山孤。\n洛阳亲友如相问，一片冰心在玉壶。',
    date: { year: 741, uncertain: true, note: '约任江宁丞时（约开元末天宝初）作' },
    place: { loc: 'runzhou' },
    background: '于润州芙蓉楼送辛渐北上洛阳，以“冰心玉壶”自明心志。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '芙蓉楼送辛渐条目')),
  },
  {
    id: 'wangchangling-congjunxing',
    title: '从军行·其四',
    poetId: 'wangchangling',
    genre: '七言绝句（乐府）',
    themes: ['边塞战争'],
    text: '青海长云暗雪山，孤城遥望玉门关。\n黄沙百战穿金甲，不破楼兰终不还。',
    date: { note: '具体创作年份待考；王昌龄是否亲历青海一线学界有争议' },
    place: { uncertain: true, note: '诗中地理为边塞意象，不能视为实际到访记录' },
    background: '写戍边将士之壮志，气概豪迈。',
    credibility: { date: 'C', place: 'D', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '从军行条目')),
  },
  {
    id: 'wangchangling-cailianqu',
    title: '采莲曲·其二',
    poetId: 'wangchangling',
    genre: '七言绝句',
    themes: ['爱情与友情', '山水田园'],
    text: '荷叶罗裙一色裁，芙蓉向脸两边开。\n乱入池中看不见，闻歌始觉有人来。',
    date: { note: '具体创作年份待考' },
    background: '写采莲少女之活泼情态，清新明快。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '采莲曲条目')),
  },
  {
    id: 'wangchangling-guiyuan',
    title: '闺怨',
    poetId: 'wangchangling',
    genre: '七言绝句',
    themes: ['爱情与友情'],
    text: '闺中少妇不知愁，春日凝妆上翠楼。\n忽见陌头杨柳色，悔教夫婿觅封侯。',
    date: { note: '具体创作年份待考' },
    background: '写少妇春怨，心理刻画细腻传神。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '闺怨条目')),
  },

  // ═══════════ 高适 ═══════════
  {
    id: 'gaoshi-biedongda',
    title: '别董大·其一',
    poetId: 'gaoshi',
    genre: '七言绝句',
    themes: ['送别怀人'],
    text: '千里黄云白日曛，北风吹雁雪纷纷。\n莫愁前路无知己，天下谁人不识君。',
    date: { year: 747, uncertain: true, note: '约天宝六载（一说游梁宋时）' },
    place: { loc: 'suiyang', uncertain: true },
    background: '送琴师董庭兰之作，豪迈豁达，为送别名篇。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '别董大条目')),
  },
  {
    id: 'gaoshi-yangexing',
    title: '燕歌行',
    poetId: 'gaoshi',
    genre: '七言歌行（乐府）',
    themes: ['边塞战争', '社会现实'],
    text: '汉家烟尘在东北，汉将辞家破残贼。\n男儿本自重横行，天子非常赐颜色。\n摐金伐鼓下榆关，旌旆逶迤碣石间。\n校尉羽书飞瀚海，单于猎火照狼山。\n山川萧条极边土，胡骑凭陵杂风雨。\n战士军前半死生，美人帐下犹歌舞。\n大漠穷秋塞草腓，孤城落日斗兵稀。\n身当恩遇恒轻敌，力尽关山未解围。\n铁衣远戍辛勤久，玉箸应啼别离后。\n少妇城南欲断肠，征人蓟北空回首。\n边庭飘飖那可度，绝域苍茫无所有。\n杀气三时作阵云，寒声一夜传刁斗。\n相看白刃血纷纷，死节从来岂顾勋。\n君不见沙场征战苦，至今犹忆李将军。',
    date: { year: 738 },
    place: { loc: 'youzhou', uncertain: true, note: '序称开元二十六年，作于燕地' },
    background: '诗序：“开元二十六年，客有从御史大夫张公出塞而还者，作《燕歌行》以示适，感征戍之事，因而和焉。”为边塞诗压卷之作。',
    credibility: { date: 'B', place: 'C', text: 'A' },
    textVerified: true,
    variantNote: '文本据维基文库（底本《全唐诗》卷二一三）；绝域苍茫无所有，一作更何有',
    sources: REFS(R('qts', 'A', '卷二一三'), R('tsjs', 'B', '燕歌行条目')),
  },
  {
    id: 'gaoshi-chuyezuo',
    title: '除夜作',
    poetId: 'gaoshi',
    genre: '七言绝句',
    themes: ['思乡思亲'],
    text: '旅馆寒灯独不眠，客心何事转凄然。\n故乡今夜思千里，霜鬓明朝又一年。',
    date: { note: '具体创作年份待考' },
    background: '客中度除夕之作，写游子思乡之切。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '除夜作条目')),
  },
  {
    id: 'gaoshi-saishang',
    title: '塞上听吹笛',
    poetId: 'gaoshi',
    genre: '七言绝句',
    themes: ['边塞战争'],
    text: '雪净胡天牧马还，月明羌笛戍楼间。\n借问梅花何处落，风吹一夜满关山。',
    date: { note: '具体创作年份待考' },
    background: '写边塞月夜闻笛，思乡之情婉转悠远。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '塞上听吹笛条目')),
  },

  // ═══════════ 岑参 ═══════════
  {
    id: 'censen-baixuege',
    title: '白雪歌送武判官归京',
    poetId: 'censen',
    genre: '七言歌行',
    themes: ['边塞战争', '送别怀人'],
    text: '北风卷地白草折，胡天八月即飞雪。\n忽如一夜春风来，千树万树梨花开。\n散入珠帘湿罗幕，狐裘不暖锦衾薄。\n将军角弓不得控，都护铁衣冷难着。\n瀚海阑干百丈冰，愁云惨淡万里凝。\n中军置酒饮归客，胡琴琵琶与羌笛。\n纷纷暮雪下辕门，风掣红旗冻不翻。\n轮台东门送君去，去时雪满天山路。\n山回路转不见君，雪上空留马行处。',
    date: { year: 754, uncertain: true, note: '约天宝十三四载居北庭轮台时作' },
    place: { loc: 'luntai' },
    background: '北庭幕府中送武判官归京之作，以奇喻写雪景，为边塞诗名篇。',
    credibility: { date: 'B', place: 'B', text: 'A' },
    textVerified: true,
    variantNote: '文本据维基文库（底本《全唐诗》卷一九九）；瀚海阑干百丈冰，一作千尺冰',
    sources: REFS(R('qts', 'A', '卷一九九'), R('tsjs', 'B', '白雪歌送武判官归京条目')),
  },
  {
    id: 'censen-fengrujingshi',
    title: '逢入京使',
    poetId: 'censen',
    genre: '七言绝句',
    themes: ['边塞战争', '思乡思亲'],
    text: '故园东望路漫漫，双袖龙钟泪不干。\n马上相逢无纸笔，凭君传语报平安。',
    date: { year: 749 },
    place: { uncertain: true, note: '赴安西途中作' },
    background: '天宝八载赴安西途中逢入京使者，托其传语报平安，情真意切。',
    credibility: { date: 'B', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '逢入京使条目')),
  },
  {
    id: 'censen-zoumachuan',
    title: '走马川行奉送出师西征',
    poetId: 'censen',
    genre: '七言歌行',
    themes: ['边塞战争'],
    text: '君不见走马川行雪海边，平沙莽莽黄入天。\n轮台九月风夜吼，一川碎石大如斗，随风满地石乱走。\n匈奴草黄马正肥，金山西见烟尘飞。\n汉家大将西出师，将军金甲夜不脱。\n半夜军行戈相拨，风头如刀面如割。\n马毛带雪汗气蒸，五花连钱旋作冰。\n幕中草檄砚水凝，虏骑闻之应胆慑。\n料知短兵不敢接，车师西门伫献捷。',
    date: { year: 754, uncertain: true, note: '约天宝十三四载居北庭时作' },
    place: { loc: 'luntai' },
    background: '北庭幕中送封常清出师西征之作，写边地严寒与军威。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: true,
    variantNote: '文本据维基文库（底本《全唐诗》卷一九九）',
    sources: REFS(R('qts', 'A', '卷一九九'), R('tsjs', 'B', '走马川行奉送出师西征条目')),
  },
  {
    id: 'censen-xingjun',
    title: '行军九日思长安故园',
    poetId: 'censen',
    genre: '五言绝句',
    themes: ['思乡思亲', '边塞战争'],
    text: '强欲登高去，无人送酒来。\n遥怜故园菊，应傍战场开。',
    date: { year: 757, uncertain: true, note: '约至德二载重阳行军途中作' },
    background: '安史乱中行军途中重阳思乡之作。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '行军九日思长安故园条目')),
  },
  {
    id: 'censen-qizhongzuo',
    title: '碛中作',
    poetId: 'censen',
    genre: '七言绝句',
    themes: ['边塞战争'],
    text: '走马西来欲到天，辞家见月两回圆。\n今夜不知何处宿，平沙万里绝人烟。',
    date: { note: '出塞途中作，具体年份待考' },
    background: '写大漠行军之苍凉。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '碛中作条目')),
  },
  {
    id: 'censen-shanfangchunshi2',
    title: '山房春事·其二',
    poetId: 'censen',
    genre: '七言绝句',
    themes: ['咏史怀古'],
    text: '梁园日暮乱飞鸦，极目萧条三两家。\n庭树不知人死尽，春来还发旧时花。',
    date: { note: '系年无考' },
    place: { loc: 'bianzhou', uncertain: true, note: '梁园故址在汴州（今河南开封）东南' },
    background: '《山房春事》二首其二，梁园怀古，以庭树无情反衬人世沧桑，与《越中览古》同法。',
    credibility: { date: 'D', place: 'C', text: 'A' },
    textVerified: true,
    variantNote: '文本据《全唐诗》卷二〇一（维基文库影印底本）；人死尽一作人去尽。',
    sources: REFS(R('qts', 'A', '卷二〇一'), R('tsjs', 'B', '山房春事条目')),
  },
  // ═══════════ 王昌龄 ═══════════
  {
    id: 'wangchangling-songchaishiyu',
    title: '送柴侍御',
    poetId: 'wangchangling',
    genre: '七言绝句',
    themes: ['送别怀人'],
    text: '流水通波接武冈，送君不觉有离伤。\n青山一道同云雨，明月何曾是两乡。',
    date: { note: '系年无考，或作于贬龙标尉时' },
    place: { uncertain: true, note: '或作于龙标（今湖南黔阳一带）' },
    background: '送别诗中的旷达之作，「明月何曾是两乡」以共月消解离愁，与《送魏二》为昌龄送别名篇。',
    credibility: { date: 'D', place: 'C', text: 'A' },
    textVerified: true,
    variantNote: '文本据《全唐诗》卷一四三（维基文库影印底本）；流水通波，通行本多作沅水通波。',
    funFact: '王昌龄这句「明月何曾是两乡」，像是对初唐王勃「已觉山川是两乡」的一声隔代回应——王勃说山川无情、一水即两乡；王昌龄却说青山同云雨、明月共一乡。相隔上百年，两位姓王的诗人完成了一场没有见面的对话。',
    sources: REFS(R('qts', 'A', '卷一四三'), R('tsjs', 'B', '送柴侍御条目')),
  },
  {
    id: 'wangchangling-songweier',
    title: '送魏二',
    poetId: 'wangchangling',
    genre: '七言绝句',
    themes: ['送别怀人'],
    text: '醉别江楼橘柚香，江风引雨入舟凉。\n忆君遥在潇湘月，愁听清猿梦里长。',
    date: { note: '系年无考' },
    place: { uncertain: true, note: '送别地待考' },
    background: '以「橘柚香」写秋别，末二句悬想友人在潇湘月下听猿，愁情绵渺。',
    credibility: { date: 'D', place: 'D', text: 'A' },
    textVerified: true,
    variantNote: '文本据《全唐诗》卷一四三（维基文库影印底本）；潇湘月一作湘山月。',
    sources: REFS(R('qts', 'A', '卷一四三'), R('tsjs', 'B', '送魏二条目')),
  },

  // ═══════════ 崔颢 ═══════════
  {
    id: 'cuihao-huanghelou',
  funFact: '相传李白登黄鹤楼欲题诗，见崔颢诗在壁，叹曰：眼前有景道不得，崔颢题诗在上头。遂搁笔而去。',
    title: '黄鹤楼',
    poetId: 'cuihao',
    genre: '七言律诗',
    themes: ['登临游览', '思乡思亲'],
    text: '昔人已乘黄鹤去，此地空余黄鹤楼。\n黄鹤一去不复返，白云千载空悠悠。\n晴川历历汉阳树，芳草萋萋鹦鹉洲。\n日暮乡关何处是？烟波江上使人愁。',
    date: { note: '具体创作年份待考' },
    place: { loc: 'huanghelou' },
    background: '登黄鹤楼怀古思乡之作，被严羽《沧浪诗话》推为唐人七律第一。',
    credibility: { date: 'C', place: 'A', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '黄鹤楼条目')),
  },
  {
    id: 'cuihao-changganxing',
    title: '长干曲·其一',
    poetId: 'cuihao',
    genre: '五言绝句（乐府）',
    themes: ['爱情与友情'],
    text: '君家何处住？妾住在横塘。\n停船暂借问，或恐是同乡。',
    date: { note: '具体创作年份待考' },
    place: { loc: 'jinling', uncertain: true, note: '长干、横塘皆在金陵，具体创作地点待考' },
    background: '以船家女口吻写萍水相逢之问，情态宛然。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: true,
    variantNote: '文本据《全唐诗》卷一三〇《长干曲四首》其一（维基文库影印底本，题一作《江南曲》）；或恐一作或可。',
    sources: REFS(R('qts', 'A', '卷一三〇'), R('tsjs', 'B', '长干曲条目')),
  },
  {
    id: 'cuihao-changganqu2',
    title: '长干曲·其二',
    poetId: 'cuihao',
    genre: '五言绝句（乐府）',
    themes: ['爱情与友情'],
    text: '家临九江水，来去九江侧。\n同是长干人，自小不相识。',
    date: { note: '具体创作年份待考' },
    place: { loc: 'jinling', uncertain: true, note: '长干在金陵，具体创作地点待考' },
    background: '《长干曲四首》其二，紧承上首一问作答：同是长干人而自小不识，萍水相逢之憾尽在其中。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: true,
    variantNote: '文本据《全唐诗》卷一三〇（维基文库影印底本）；自小一作生小。',
    sources: REFS(R('qts', 'A', '卷一三〇'), R('tsjs', 'B', '长干曲条目')),
  },

  // ═══════════ 李颀 ═══════════
  {
    id: 'liqi-gucongjunxing',
    title: '古从军行',
    poetId: 'liqi',
    genre: '七言歌行（乐府）',
    themes: ['边塞战争', '社会现实'],
    text: '白日登山望烽火，黄昏饮马傍交河。\n行人刁斗风沙暗，公主琵琶幽怨多。\n野云万里无城郭，雨雪纷纷连大漠。\n胡雁哀鸣夜夜飞，胡儿眼泪双双落。\n闻道玉门犹被遮，应将性命逐轻车。\n年年战骨埋荒外，空见蒲桃入汉家。',
    date: { note: '具体创作年份待考' },
    background: '以汉武帝开边事讽时，反对黩武，思想深刻。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '古从军行条目')),
  },

  // ═══════════ 常建 ═══════════
  {
    id: 'changjian-poshansi',
    title: '题破山寺后禅院',
    poetId: 'changjian',
    genre: '五言律诗',
    themes: ['山水田园'],
    text: '清晨入古寺，初日照高林。\n曲径通幽处，禅房花木深。\n山光悦鸟性，潭影空人心。\n万籁此都寂，但余钟磬音。',
    date: { note: '具体创作年份待考' },
    place: { loc: 'runzhou', note: '破山寺在今江苏常熟' },
    background: '游破山寺（今常熟兴福寺）之作，“曲径通幽”一联千古传诵。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '题破山寺后禅院条目')),
  },

  // ═══════════ 祖咏 ═══════════
  {
    id: 'zuyong-zhongnan',
    title: '终南望余雪',
    poetId: 'zuyong',
    genre: '五言绝句',
    themes: ['山水田园'],
    text: '终南阴岭秀，积雪浮云端。\n林表明霁色，城中增暮寒。',
    date: { year: 724, uncertain: true, note: '约开元十二年应试时作' },
    place: { loc: 'changan', uncertain: true },
    background: '应试之作，按规定应作六韵十二句，祖咏意尽而止，传为佳话。',
    credibility: { date: 'B', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '终南望余雪条目'), R('tccz', 'C', '卷二')),
  },

  // ═══════════ 綦毋潜 ═══════════
  {
    id: 'qiwuqian-ruoyexi',
    title: '春泛若耶溪',
    poetId: 'qiwuqian',
    genre: '五言古诗',
    themes: ['山水田园'],
    text: '幽意无断绝，此去随所偶。\n晚风吹行舟，花路入溪口。\n际夜转西壑，隔山望南斗。\n潭烟飞溶溶，林月低向后。\n生事且弥漫，愿为持竿叟。',
    date: { note: '隐居江东时期作，具体年份待考' },
    place: { loc: 'ruoyexi' },
    background: '春夜泛舟若耶溪之作，写归隐之志。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '春泛若耶溪条目')),
  },
{
  "id": "menghaoran-liubie",
  "title": "留别王维",
  "poetId": "menghaoran",
  "genre": "五言律诗",
  "themes": [
    "送别怀人",
    "咏怀"
  ],
  "text": "寂寂竟何待，朝朝空自归。\n欲寻芳草去，惜与故人违。\n当路谁相假，知音世所稀。\n只应守索寞，还掩故园扉。",
  "date": {
    "year": 728,
    "uncertain": true,
    "note": "约开元十六年应举不第后作"
  },
  "place": {
    "loc": "changan",
    "uncertain": true
  },
  "background": "应试不第留别王维之作，感激知音而失意归隐。",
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
      "detail": "留别王维条目"
    }
  ]
},
{
  "id": "menghaoran-zaohan",
  "title": "早寒江上有怀",
  "poetId": "menghaoran",
  "genre": "五言律诗",
  "themes": [
    "思乡思亲"
  ],
  "text": "木落雁南渡，北风江上寒。\n我家襄水曲，遥隔楚云端。\n乡泪客中尽，孤帆天际看。\n迷津欲有问，平海夕漫漫。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考（一说漫游吴越时）"
  },
  "background": "江上早寒，望乡兴叹。",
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
      "detail": "早寒江上有怀条目"
    }
  ]
},
{
  "id": "wangchangling-changxin",
  "title": "长信秋词·其三",
  "poetId": "wangchangling",
  "genre": "七言绝句（乐府）",
  "themes": [
    "爱情与友情"
  ],
  "text": "奉帚平明金殿开，且将团扇共徘徊。\n玉颜不及寒鸦色，犹带昭阳日影来。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "宫怨题材，非纪实"
  },
  "background": "写失宠宫人之怨，以寒鸦反衬，哀婉入骨。一作《长信怨》。",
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
      "detail": "长信秋词·其三条目"
    }
  ]
},
{
  "id": "wangchangling-changxin1",
  "title": "长信秋词·其一",
  "poetId": "wangchangling",
  "genre": "七言绝句（乐府）",
  "themes": [
    "爱情与友情"
  ],
  "text": "金井梧桐秋叶黄，珠帘不卷夜来霜。\n熏笼玉枕无颜色，卧听南宫清漏长。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "宫怨题材，非纪实"
  },
  "background": "《长信秋词五首》其一，写长信宫秋夜：霜重帘垂，卧听清漏，一夜无眠而君恩已断。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷一四三（维基文库影印底本）；熏笼一作金笼、熏炉。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷一四三"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "长信秋词条目"
    }
  ]
},
{
  "id": "liqi-songweiwan",
  "title": "送魏万之京",
  "poetId": "liqi",
  "genre": "七言律诗",
  "themes": [
    "送别怀人"
  ],
  "text": "朝闻游子唱离歌，昨夜微霜初渡河。\n鸿雁不堪愁里听，云山况是客中过。\n关城树色催寒近，御苑砧声向晚多。\n莫见长安行乐处，空令岁月易蹉跎。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "送魏万入京，叮咛珍惜光阴。",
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
      "detail": "送魏万之京条目"
    }
  ]
},
{
  "id": "menghaoran-songwangchangling",
  "title": "送王昌龄之岭南",
  "poetId": "menghaoran",
  "genre": "五言古诗",
  "themes": [
    "送别怀人",
    "爱情与友情"
  ],
  "text": "洞庭去远近，枫叶早惊秋。\n岘首羊公爱，长沙贾谊愁。\n土毛无缟纻，乡味有槎头。\n已抱沉痼疾，更贻魑魅忧。\n数年同笔砚，兹夕间衾裯。\n意气今何在，相思望斗牛。",
  "date": {
    "year": 738,
    "uncertain": true,
    "note": "约开元二十六年王昌龄贬岭南时送行之作"
  },
  "place": {
    "loc": "xiangyang",
    "uncertain": true
  },
  "background": "送王昌龄贬岭南之作，「数年同笔砚」为孟王交谊的直接诗证。",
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
      "detail": "送王昌龄之岭南条目"
    }
  ]
},
{
  "id": "censen-jizuosheng",
  "title": "寄左省杜拾遗",
  "poetId": "censen",
  "genre": "五言律诗",
  "themes": [
    "爱情与友情"
  ],
  "text": "联步趋丹陛，分曹限紫微。\n晓随天仗入，暮惹御香归。\n白发悲花落，青云羡鸟飞。\n圣朝无阙事，自觉谏书稀。",
  "date": {
    "year": 757,
    "uncertain": true,
    "note": "约至德二载与杜甫同朝为谏官时"
  },
  "place": {
    "loc": "changan",
    "uncertain": true
  },
  "background": "赠杜甫之作，杜甫有《奉答岑参补阙见赠》相酬，为岑杜交往的直接诗证。",
  "credibility": {
    "date": "B",
    "place": "B",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷二〇〇（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "寄左省杜拾遗条目"
    }
  ]
}
];
