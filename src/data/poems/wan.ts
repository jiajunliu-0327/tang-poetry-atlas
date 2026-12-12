import type { Poem } from '../../types';
import { R, REFS } from '../helpers';

/** 晚唐诗歌 */
export const WAN_POEMS: Poem[] = [
  // ═══════════ 李商隐 ═══════════
  {
    id: 'lishangyin-jinse',
    title: '锦瑟',
    poetId: 'lishangyin',
    genre: '七言律诗',
    themes: ['人生感悟', '爱情与友情'],
    text: '锦瑟无端五十弦，一弦一柱思华年。\n庄生晓梦迷蝴蝶，望帝春心托杜鹃。\n沧海月明珠有泪，蓝田日暖玉生烟。\n此情可待成追忆？只是当时已惘然。',
    date: { note: '创作年份待考，多以为晚年所作' },
    background: '题旨历来聚讼纷纭：或悼亡，或自伤身世，或序诗集。为中国诗歌史上解读最富争议的名篇之一。',
    credibility: { date: 'D', place: 'D', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('lsjs', 'B', '笺解'), R('tsjs', 'B', '锦瑟条目')),
  },
  {
    id: 'lishangyin-wuti',
    title: '无题（相见时难别亦难）',
    poetId: 'lishangyin',
    genre: '七言律诗',
    themes: ['爱情与友情'],
    text: '相见时难别亦难，东风无力百花残。\n春蚕到死丝方尽，蜡炬成灰泪始干。\n晓镜但愁云鬓改，夜吟应觉月光寒。\n蓬山此去无多路，青鸟殷勤为探看。',
    date: { note: '具体创作年份待考' },
    background: '无题诗名篇，写别情之深挚，或寓身世之感。',
    credibility: { date: 'D', place: 'D', text: 'A' },
    textVerified: false,
    funFact: '离别的第二重境界便是李商隐的「相见时难别亦难」，是明知重逢无望，而更不忍轻言别离。',
    sources: REFS(R('qts', 'A'), R('lsjs', 'B', '笺解'), R('tsjs', 'B', '无题条目')),
  },
  {
    id: 'lishangyin-yeyujibei',
    title: '夜雨寄北',
    poetId: 'lishangyin',
    genre: '七言绝句',
    themes: ['爱情与友情', '思乡思亲'],
    text: '君问归期未有期，巴山夜雨涨秋池。\n何当共剪西窗烛，却话巴山夜雨时。',
    date: { year: 851, uncertain: true, note: '约大中五年居东川（梓州）幕时作（一说巴蜀时期）' },
    place: { loc: 'zizhou', uncertain: true, note: '一般认为作于巴蜀，具体地点待考' },
    background: '寄内（或寄友）之作，以未来重逢之乐写眼前孤寂，虚实相生。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    funFact: '高盛元老师曾讲：「这首诗里面最最复杂的就是它的时间。『君问归期未有期』里面就包含了三个时态，曾经的问，现在的答，和未来的归。一开始抛进来的是一个问题，可是这个问题我不知道怎么回答。『何当共剪西窗烛，却话巴山夜雨时』，诗人的思绪一跃飞向未来的某个夜晚，在家乡的西窗下，在想象的未来欢聚中，聊起的竟是现在的巴山夜雨。」这就是中国诗人的《百年孤独》——多年以后，面对行刑队，奥雷里亚诺·布恩迪亚上校将会回想起父亲带他去见识冰块的那个遥远的下午。',
    sources: REFS(R('qts', 'A'), R('lsjs', 'B', '笺解'), R('tsjs', 'B', '夜雨寄北条目')),
  },
  {
    id: 'lishangyin-leyouyuan',
    title: '乐游原',
    poetId: 'lishangyin',
    genre: '五言绝句',
    themes: ['登临游览', '人生感悟'],
    text: '向晚意不适，驱车登古原。\n夕阳无限好，只是近黄昏。',
    date: { note: '具体创作年份待考' },
    place: { loc: 'changan' },
    background: '登长安乐游原而作，寓身世之感与时代之哀。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '乐游原条目')),
  },
  {
    id: 'lishangyin-change',
    title: '嫦娥',
    poetId: 'lishangyin',
    genre: '七言绝句',
    themes: ['咏怀', '爱情与友情'],
    text: '云母屏风烛影深，长河渐落晓星沉。\n嫦娥应悔偷灵药，碧海青天夜夜心。',
    date: { note: '具体创作年份待考' },
    background: '借嫦娥孤寂寄怀，含蓄深婉。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '嫦娥条目')),
  },
  {
    id: 'lishangyin-jiasheng',
    title: '贾生',
    poetId: 'lishangyin',
    genre: '七言绝句',
    themes: ['咏史怀古'],
    text: '宣室求贤访逐臣，贾生才调更无伦。\n可怜夜半虚前席，不问苍生问鬼神。',
    date: { note: '具体创作年份待考' },
    background: '借汉文帝问贾谊事讽时主不重国计，为咏史名篇。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '贾生条目')),
  },
  {
    id: 'lishangyin-mawei',
    title: '马嵬·其二',
    poetId: 'lishangyin',
    genre: '七言律诗',
    themes: ['咏史怀古'],
    text: '海外徒闻更九州，他生未卜此生休。\n空闻虎旅传宵柝，无复鸡人报晓筹。\n此日六军同驻马，当时七夕笑牵牛。\n如何四纪为天子，不及卢家有莫愁。',
    date: { note: '具体创作年份待考' },
    place: { loc: 'mawei', note: '咏马嵬之变，非作于马嵬' },
    background: '咏马嵬之变，讥唐玄宗身为天子而不能保全所爱，笔锋冷峻。',
    eventIds: ['mawei'],
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('lsjs', 'B', '笺解'), R('tsjs', 'B', '马嵬条目')),
  },

  // ═══════════ 杜牧 ═══════════
  {
    id: 'dumu-qingming',
    title: '清明',
    poetId: 'dumu',
    genre: '七言绝句',
    themes: ['山水田园', '思乡思亲'],
    text: '清明时节雨纷纷，路上行人欲断魂。\n借问酒家何处有？牧童遥指杏花村。',
    date: { start: 842, end: 848, uncertain: true, note: '一说池州任上（842—848）作，系年无确证' },
    place: { uncertain: true, note: '创作地点待考（一说池州杏花村，今安徽池州）' },
    background: '清明遇雨之作，家喻户晓。此诗不见于《樊川文集》，作者归属有学者存疑。',
    credibility: { date: 'C', place: 'D', text: 'C' },
    textVerified: false,
    sources: REFS(R('qts', 'C', '题下注“一作《清明日》”'), R('dmxj', 'C', '归属存疑说明')),
  },
  {
    id: 'dumu-shanxing',
    title: '山行',
    poetId: 'dumu',
    genre: '七言绝句',
    themes: ['山水田园'],
    text: '远上寒山石径斜，白云生处有人家。\n停车坐爱枫林晚，霜叶红于二月花。',
    date: { note: '具体创作年份待考' },
    background: '写深秋山行所见，色彩明丽如画。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '山行条目')),
  },
  {
    id: 'dumu-jiangnanchun',
    title: '江南春',
    poetId: 'dumu',
    genre: '七言绝句',
    themes: ['山水田园', '咏史怀古'],
    text: '千里莺啼绿映红，水村山郭酒旗风。\n南朝四百八十寺，多少楼台烟雨中。',
    date: { note: '具体创作年份待考' },
    place: { loc: 'jinling', uncertain: true, note: '一般认为写江南（金陵一带）之景' },
    background: '写江南春色，以烟雨楼台寄古今之慨。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '江南春条目')),
  },
  {
    id: 'dumu-boqinhuai',
    title: '泊秦淮',
    poetId: 'dumu',
    genre: '七言绝句',
    themes: ['咏史怀古'],
    text: '烟笼寒水月笼沙，夜泊秦淮近酒家。\n商女不知亡国恨，隔江犹唱后庭花。',
    date: { year: 833, uncertain: true, note: '约大和七年至九年游金陵时作' },
    place: { loc: 'jinling' },
    background: '夜泊秦淮，闻歌女唱《玉树后庭花》，兴亡之感油然而生。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '泊秦淮条目')),
  },
  {
    id: 'dumu-chibi',
    title: '赤壁',
    poetId: 'dumu',
    genre: '七言绝句',
    themes: ['咏史怀古'],
    text: '折戟沉沙铁未销，自将磨洗认前朝。\n东风不与周郎便，铜雀春深锁二乔。',
    date: { year: 842, uncertain: true, note: '约任黄州刺史时（842—844）作' },
    place: { loc: 'chibi', note: '黄州赤壁，非三国赤壁（今湖北黄冈）' },
    background: '于黄州赤壁（文赤壁）凭吊古迹，以反笔写史论，议论精警。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('dmxj', 'B', '系年'), R('tsjs', 'B', '赤壁条目')),
  },
  {
    id: 'dumu-guohuaqinggong',
    title: '过华清宫·其一',
    poetId: 'dumu',
    genre: '七言绝句',
    themes: ['咏史怀古'],
    text: '长安回望绣成堆，山顶千门次第开。\n一骑红尘妃子笑，无人知是荔枝来。',
    date: { note: '具体创作年份待考' },
    place: { loc: 'lishan', note: '咏华清宫，非必作于当地' },
    background: '过华清宫，讽玄宗为杨贵妃飞骑贡荔枝之事，含而不露。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '过华清宫条目')),
  },
  {
    id: 'dumu-qiuxi',
    title: '秋夕',
    poetId: 'dumu',
    genre: '七言绝句',
    themes: ['爱情与友情'],
    text: '银烛秋光冷画屏，轻罗小扇扑流萤。\n天阶夜色凉如水，卧看牵牛织女星。',
    date: { note: '具体创作年份待考' },
    background: '写宫中秋夜之寂寥，含蓄凄婉。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '秋夕条目')),
  },
  {
    id: 'dumu-qianhuai',
    title: '遣怀',
    poetId: 'dumu',
    genre: '七言绝句',
    themes: ['人生感悟'],
    text: '落魄江湖载酒行，楚腰纤细掌中轻。\n十年一觉扬州梦，赢得青楼薄幸名。',
    date: { year: 840, uncertain: true, note: '约开成五年回忆扬州幕府生活作' },
    place: { loc: 'yangzhou', note: '追忆扬州之作' },
    background: '追忆大和年间扬州幕府生活，自嘲中寓深沉感慨。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '遣怀条目')),
  },
  {
    id: 'dumu-jihanchuo',
    title: '寄扬州韩绰判官',
    poetId: 'dumu',
    genre: '七言绝句',
    themes: ['爱情与友情'],
    text: '青山隐隐水迢迢，秋尽江南草未凋。\n二十四桥明月夜，玉人何处教吹箫？',
    date: { year: 835, uncertain: true, note: '约大和九年离扬州后寄赠' },
    place: { loc: 'yangzhou', note: '寄赠扬州之作' },
    background: '离开扬州后寄赠同僚韩绰，写扬州风物与怀人之情。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '寄扬州韩绰判官条目')),
  },

  // ═══════════ 温庭筠 ═══════════
  {
    id: 'wentingyun-shangshan',
    title: '商山早行',
    poetId: 'wentingyun',
    genre: '五言律诗',
    themes: ['山水田园', '思乡思亲'],
    text: '晨起动征铎，客行悲故乡。\n鸡声茅店月，人迹板桥霜。\n槲叶落山路，枳花明驿墙。\n因思杜陵梦，凫雁满回塘。',
    date: { year: 859, uncertain: true, note: '约大中末年离长安经商山时作' },
    place: { loc: 'shangshan' },
    background: '商山早行之作，“鸡声茅店月，人迹板桥霜”为传世名联。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '商山早行条目')),
  },

  // ═══════════ 韦庄 ═══════════
  {
    id: 'weizhuang-taichen',
    title: '台城',
    poetId: 'weizhuang',
    genre: '七言绝句',
    themes: ['咏史怀古'],
    text: '江雨霏霏江草齐，六朝如梦鸟空啼。\n无情最是台城柳，依旧烟笼十里堤。',
    date: { year: 887, uncertain: true, note: '约光启三年途经金陵时作' },
    place: { loc: 'jinling' },
    background: '凭吊六朝遗迹，写古今沧桑。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '台城条目')),
  },
  {
    id: 'weizhuang-jinlingtu',
    title: '金陵图',
    poetId: 'weizhuang',
    genre: '七言绝句',
    themes: ['咏史怀古'],
    text: '谁谓伤心画不成？画人心逐世人情。\n君看六幅南朝事，老木寒云满故城。',
    date: { year: 887, uncertain: true, note: '约光启三年途经金陵时作' },
    place: { loc: 'jinling' },
    background: '题金陵画卷之作，寄六朝兴亡之感。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '金陵图条目')),
  },

  // ═══════════ 罗隐 ═══════════
  {
    id: 'luoyin-feng',
    title: '蜂',
    poetId: 'luoyin',
    genre: '七言绝句',
    themes: ['咏物', '社会现实'],
    text: '不论平地与山尖，无限风光尽被占。\n采得百花成蜜后，为谁辛苦为谁甜？',
    date: { note: '具体创作年份待考' },
    background: '借蜂讽世，语浅意深。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '蜂条目')),
  },

  // ═══════════ 皮日休 ═══════════
  {
    id: 'pirixiu-bianhe',
    title: '汴河怀古·其二',
    poetId: 'pirixiu',
    genre: '七言绝句',
    themes: ['咏史怀古'],
    text: '尽道隋亡为此河，至今千里赖通波。\n若无水殿龙舟事，共禹论功不较多。',
    date: { note: '具体创作年份待考' },
    background: '咏隋炀帝开凿大运河，立论翻新，评价客观。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '汴河怀古条目')),
  },

  // ═══════════ 杜荀鹤 ═══════════
  {
    id: 'duxunhe-xiaosong',
    title: '小松',
    poetId: 'duxunhe',
    genre: '七言绝句',
    themes: ['咏物', '咏怀'],
    text: '自小刺头深草里，而今渐觉出蓬蒿。\n时人不识凌云木，直待凌云始道高。',
    date: { note: '具体创作年份待考' },
    background: '借小松讽世俗不识才，寄怀才不遇之感。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '小松条目')),
  },
{
  "id": "xuhun-xianyangcheng",
  "title": "咸阳城东楼",
  "poetId": "xuhun",
  "genre": "七言律诗",
  "themes": [
    "登临游览",
    "咏史怀古"
  ],
  "text": "一上高城万里愁，蒹葭杨柳似汀洲。\n溪云初起日沉阁，山雨欲来风满楼。\n鸟下绿芜秦苑夕，蝉鸣黄叶汉宫秋。\n行人莫问当年事，故国东来渭水流。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "loc": "weicheng",
    "uncertain": true,
    "note": "咸阳城东楼，一说作于姑苏，有争议"
  },
  "background": "登咸阳城东楼怀古之作，“山雨欲来风满楼”传诵千古。",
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
      "detail": "咸阳城东楼条目"
    }
  ]
},
{
  "id": "zhenggu-huaishang",
  "title": "淮上与友人别",
  "poetId": "zhenggu",
  "genre": "七言绝句",
  "themes": [
    "送别怀人"
  ],
  "text": "扬子江头杨柳春，杨花愁杀渡江人。\n数声风笛离亭晚，君向潇湘我向秦。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "loc": "yangzhou",
    "uncertain": true,
    "note": "扬子江头，一说作于淮上"
  },
  "background": "江头送别之作，风调清婉。",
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
      "detail": "淮上与友人别条目"
    }
  ]
},
{
  "id": "chentao-longxixing",
  "title": "陇西行·其二",
  "poetId": "chentao",
  "genre": "七言绝句",
  "themes": [
    "边塞战争",
    "社会现实"
  ],
  "text": "誓扫匈奴不顾身，五千貂锦丧胡尘。\n可怜无定河边骨，犹是春闺梦里人！",
  "date": {
    "note": "《陇西行》四首，具体年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "无定河在今陕西北部，诗中地理或为泛指"
  },
  "background": "写边地征人白骨与闺中思妇之梦，对比惨烈，感人至深。",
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
      "detail": "陇西行条目"
    }
  ]
},
{
  "id": "zhangjie-fenshukeng",
  "title": "焚书坑",
  "poetId": "zhangjie",
  "genre": "七言绝句",
  "themes": [
    "咏史怀古"
  ],
  "text": "竹帛烟销帝业虚，关河空锁祖龙居。\n坑灰未冷山东乱，刘项原来不读书。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "loc": "lishan",
    "uncertain": true,
    "note": "焚书坑传在骊山一带，系传说，非确指"
  },
  "background": "讥秦始皇焚书坑儒之史，笔锋犀利。",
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
      "detail": "焚书坑条目"
    }
  ]
},
{
  "id": "qintaoyu-pinnv",
  "title": "贫女",
  "poetId": "qintaoyu",
  "genre": "七言律诗",
  "themes": [
    "社会现实",
    "咏怀"
  ],
  "text": "蓬门未识绮罗香，拟托良媒益自伤。\n谁爱风流高格调，共怜时世俭梳妆。\n敢将十指夸针巧，不把双眉斗画长。\n苦恨年年压金线，为他人作嫁衣裳。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "借贫女自伤，喻寒士不遇，“为他人作嫁衣裳”传诵千古。",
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
      "detail": "贫女条目"
    }
  ]
},
{
  "id": "jinchangxu-chunyuan",
  "title": "春怨",
  "poetId": "jinchangxu",
  "genre": "五言绝句",
  "themes": [
    "爱情与友情"
  ],
  "text": "打起黄莺儿，莫教枝上啼。\n啼时惊妾梦，不得到辽西。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "写思妇怨春，层层转折，为五绝名篇。",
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
      "detail": "春怨条目"
    }
  ]
},
{
  "id": "hanwo-yiliang",
  "title": "已凉",
  "poetId": "hanwo",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情"
  ],
  "text": "碧阑干外绣帘垂，猩血屏风画折枝。\n八尺龙须方锦褥，已凉天气未寒时。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "写闺阁秋景，含蓄蕴藉，为韩偓名篇。",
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
      "detail": "已凉条目"
    }
  ]
},
{
  "id": "xuetao-songyouren",
  "title": "送友人",
  "poetId": "xuetao",
  "genre": "七言绝句",
  "themes": [
    "送别怀人"
  ],
  "text": "水国蒹葭夜有霜，月寒山色共苍苍。\n谁言千里自今夕，离梦杳如关塞长。",
  "date": {
    "year": 810,
    "uncertain": true,
    "note": "约元和初居成都时作"
  },
  "place": {
    "loc": "chengdu",
    "uncertain": true
  },
  "background": "薛涛送别友人之作，清丽深婉。",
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
      "detail": "送友人条目"
    }
  ]
},
{
  "id": "zhangmi-jiren",
  "title": "寄人",
  "poetId": "zhangmi",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情"
  ],
  "text": "别梦依依到谢家，小廊回合曲阑斜。\n多情只有春庭月，犹为离人照落花。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "寄怀旧情之作，借月写思，深情绵邈。",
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
      "detail": "寄人条目"
    }
  ]
},
{
  "id": "lishangyin-chan",
  "title": "蝉",
  "poetId": "lishangyin",
  "genre": "五言律诗",
  "themes": [
    "咏物",
    "咏怀"
  ],
  "text": "本以高难饱，徒劳恨费声。\n五更疏欲断，一树碧无情。\n薄宦梗犹泛，故园芜已平。\n烦君最相警，我亦举家清。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "借蝉自喻清高困顿，为咏物名篇。",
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
      "detail": "蝉条目"
    }
  ]
},
{
  "id": "lishangyin-choubizyi",
  "title": "筹笔驿",
  "poetId": "lishangyin",
  "genre": "七言律诗",
  "themes": [
    "咏史怀古"
  ],
  "text": "猿鸟犹疑畏简书，风云常为护储胥。\n徒令上将挥神笔，终见降王走传车。\n管乐有才原不忝，关张无命欲何如。\n他年锦里经祠庙，梁父吟成恨有余。",
  "date": {
    "year": 855,
    "uncertain": true,
    "note": "约大中九年随柳仲郢还京途中作"
  },
  "place": {
    "loc": "jiange",
    "uncertain": true,
    "note": "筹笔驿在今四川广元北"
  },
  "background": "凭吊诸葛亮筹笔驿，深慨才命相妨。",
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
      "detail": "筹笔驿条目"
    }
  ]
},
{
  "id": "lishangyin-suigong",
  "title": "隋宫",
  "poetId": "lishangyin",
  "genre": "七言律诗",
  "themes": [
    "咏史怀古"
  ],
  "text": "紫泉宫殿锁烟霞，欲取芜城作帝家。\n玉玺不缘归日角，锦帆应是到天涯。\n于今腐草无萤火，终古垂杨有暮鸦。\n地下若逢陈后主，岂宜重问后庭花。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "loc": "yangzhou",
    "uncertain": true,
    "note": "芜城即扬州，诗中地理为历史背景"
  },
  "background": "咏隋炀帝南游亡国，以史为鉴。",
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
      "detail": "隋宫条目"
    }
  ]
},
{
  "id": "dumu-zengbie",
  "title": "赠别二首·其一",
  "poetId": "dumu",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情"
  ],
  "text": "娉娉袅袅十三余，豆蔻梢头二月初。\n春风十里扬州路，卷上珠帘总不如。",
  "date": {
    "year": 835,
    "uncertain": true,
    "note": "约大和九年离扬州时作"
  },
  "place": {
    "loc": "yangzhou",
    "uncertain": true
  },
  "background": "赠别扬州歌妓之作，风调清丽。",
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
      "detail": "赠别·其一条目"
    }
  ]
},
{
  "id": "dumu-lvsu",
  "title": "旅宿",
  "poetId": "dumu",
  "genre": "五言律诗",
  "themes": [
    "羁旅愁思"
  ],
  "text": "旅馆无良伴，凝情自悄然。\n寒灯思旧事，断雁警愁眠。\n远梦归侵晓，家书到隔年。\n沧江好烟月，门系钓鱼船。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "旅夜独宿，写尽羁愁。",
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
      "detail": "旅宿条目"
    }
  ]
},
{
  "id": "lishangyin-dusixun",
  "title": "杜司勋",
  "poetId": "lishangyin",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情",
    "咏怀"
  ],
  "text": "高楼风雨感斯文，短翼差池不及群。\n刻意伤春复伤别，人间惟有杜司勋。",
  "date": {
    "year": 848,
    "uncertain": true,
    "note": "约大中二年赠杜牧之作"
  },
  "place": {
    "loc": "changan",
    "uncertain": true
  },
  "background": "赠杜牧（时任司勋员外郎）之作，为小李杜交集的直接诗证。",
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
      "detail": "杜司勋条目"
    }
  ]
},
{
  "id": "huangchao-budihoufuju",
  "title": "不第后赋菊",
  "poetId": "huangchao",
  "genre": "七言绝句",
  "themes": [
    "咏物",
    "咏怀"
  ],
  "text": "待到秋来九月八，我花开后百花杀。\n冲天香阵透长安，满城尽带黄金甲。",
  "date": {
    "year": 874,
    "uncertain": true,
    "note": "不第年份无确载，据黄巢 875 年起兵前应试长安推定"
  },
  "place": {
    "loc": "changan",
    "uncertain": true,
    "note": "传为长安应试不第后作"
  },
  "eventIds": [
    "huangchao"
  ],
  "background": "黄巢应试不第后借菊明志之作；数年后起义攻陷长安，诗成谶语。《全唐诗》题下署黄巢，后世学者对是否确出其手或有存疑，通行选本多题黄巢作。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "B"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷七三三（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "B",
      "detail": "卷七三三"
    },
    {
      "source": "zztj",
      "credibility": "B",
      "detail": "卷二五二（屡举进士不第）"
    }
  ]
},
// ═══════════ 罗隐 ═══════════
{
  "id": "luoyin-ziqian",
  "title": "自遣",
  "poetId": "luoyin",
  "genre": "七言绝句",
  "themes": [
    "咏怀",
    "人生感悟"
  ],
  "text": "得即高歌失即休，多愁多恨亦悠悠。\n今朝有酒今朝醉，明日愁来明日愁。",
  "date": {
    "note": "系年无考"
  },
  "background": "旷达自嘲之作，「今朝有酒今朝醉」传诵千古。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷六五六（维基文库影印底本）。",
  "funFact": "罗隐十上不第，落榜十余次后写下「今朝有酒今朝醉」——不是看破，是看开了。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷六五六"
    }
  ]
},
// ═══════════ 高骈 ═══════════
{
  "id": "gaopian-shantingxiari",
  "title": "山亭夏日",
  "poetId": "gaopian",
  "genre": "七言绝句",
  "themes": [
    "山水田园",
    "咏物"
  ],
  "text": "绿树阴浓夏日长，楼台倒影入池塘。\n水晶帘动微风起，满架蔷薇一院香。",
  "date": {
    "note": "系年无考，或作于镇扬州时"
  },
  "place": {
    "uncertain": true,
    "note": "或作于扬州山亭"
  },
  "background": "夏日写景名篇，光影声色俱备，明丽如画。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五九八（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五九八"
    }
  ]
},
// ═══════════ 李商隐 ═══════════
{
  "id": "lishangyin-sanguanyuxue",
  "title": "悼伤后赴东蜀辟至散关遇雪",
  "poetId": "lishangyin",
  "genre": "五言绝句",
  "themes": [
    "爱情与友情",
    "思乡思亲"
  ],
  "text": "剑外从军远，无家与寄衣。\n散关三尺雪，回梦旧鸳机。",
  "date": {
    "year": 849,
    "uncertain": true,
    "note": "约大中三年（849）赴东川幕府途经大散关时作，悼亡妻王氏"
  },
  "place": {
    "uncertain": true,
    "note": "大散关（今陕西宝鸡西南）"
  },
  "background": "悼亡后赴蜀经大散关遇雪，「无家与寄衣」「回梦旧鸳机」以日常细事写失偶之痛。",
  "credibility": {
    "date": "C",
    "place": "B",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五三九（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五三九"
    },
    {
      "source": "lsjs",
      "credibility": "B",
      "detail": "系年"
    }
  ]
},
{
  "id": "lishangyin-muqiuduyouqujiang",
  "title": "暮秋独游曲江",
  "poetId": "lishangyin",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情",
    "人生感悟"
  ],
  "text": "荷叶生时春恨生，荷叶枯时秋恨成。\n深知身在情长在，怅望江头江水声。",
  "date": {
    "note": "系年无考，或为悼念而作"
  },
  "place": {
    "loc": "changan",
    "uncertain": true,
    "note": "曲江在长安"
  },
  "background": "借荷叶生枯写情之无尽，「深知身在情长在」为至情至痛之语。",
  "credibility": {
    "date": "D",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五四〇（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五四〇"
    }
  ]
},
{
  "id": "lishangyin-huaxiazui",
  "title": "花下醉",
  "poetId": "lishangyin",
  "genre": "七言绝句",
  "themes": [
    "咏怀",
    "咏物"
  ],
  "text": "寻芳不觉醉流霞，倚树沉眠日已斜。\n客散酒醒深夜后，更持红烛赏残花。",
  "date": {
    "note": "系年无考"
  },
  "background": "赏花之极致：日间醉眠，深夜复持烛独赏残花，痴情可见。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五四〇（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五四〇"
    }
  ]
},
{
  "id": "lishangyin-yue",
  "title": "月",
  "poetId": "lishangyin",
  "genre": "七言绝句",
  "themes": [
    "咏物",
    "咏怀"
  ],
  "text": "过水穿楼触处明，藏人带树远含清。\n初生欲缺虚惆怅，未必圆时即有情。",
  "date": {
    "note": "系年无考"
  },
  "background": "咏月而翻案：缺月固令人惆怅，圆月亦未必有情，为咏月诗之别调。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五四一（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五四一"
    }
  ]
},
{
  "id": "lishangyin-beiqingluo",
  "title": "北青萝",
  "poetId": "lishangyin",
  "genre": "五言律诗",
  "themes": [
    "山水田园",
    "人生感悟"
  ],
  "text": "残阳西入崦，茅屋访孤僧。\n落叶人何在，寒云路几层。\n独敲初夜磬，闲倚一枝藤。\n世界微尘里，吾宁爱与憎。",
  "date": {
    "note": "系年无考"
  },
  "place": {
    "uncertain": true,
    "note": "北青萝山待考"
  },
  "background": "访山中孤僧，写空寂之境，「世界微尘里，吾宁爱与憎」以佛语收束。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五四一（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五四一"
    }
  ]
},
// ═══════════ 吕温 ═══════════
{
  "id": "lvwen-duxiaodi",
  "title": "读小弟诗有感",
  "poetId": "lvwen",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情",
    "人生感悟"
  ],
  "text": "忆吾未冠赏年华，二十年间在咄嗟。\n今来羡汝看花岁，似汝追思昨日花。",
  "date": {
    "note": "系年无考"
  },
  "background": "读小弟诗，忆己未冠赏花之年，二十年间忽焉已过，由人及己，感慨自生。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷三七一（维基文库影印底本，题《读小弟诗有感因口号以示之》）；忆吾一作忆君。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷三七一"
    }
  ]
},
// ═══════════ 施肩吾 ═══════════
{
  "id": "shijianwu-yedici",
  "title": "夜笛词",
  "poetId": "shijianwu",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情",
    "边塞战争"
  ],
  "text": "皎洁西楼月未斜，笛声寥亮入东家。\n却令灯下裁衣妇，误剪同心一半花。",
  "date": {
    "note": "系年无考"
  },
  "background": "夜笛声入，裁衣妇误剪同心花，以细节写边地思妇之情，婉曲动人。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷四九四（维基文库影印底本）；一半花一作一片花。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷四九四"
    }
  ]
},
// ═══════════ 李咸用 ═══════════
{
  "id": "lixianyong-zijunzhichuyi",
  "title": "自君之出矣",
  "poetId": "lixianyong",
  "genre": "五言绝句",
  "themes": [
    "爱情与友情"
  ],
  "text": "自君之出矣，鸾镜空尘生。\n思君如明月，明月逐君行。",
  "date": {
    "note": "系年无考"
  },
  "background": "乐府古题，以明月逐君行写思念相随，与张九龄「思君如满月」同为古题新翻。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷六四四（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷六四四"
    }
  ]
},
// ═══════════ 张乔 ═══════════
{
  "id": "zhangqiao-hehuangjiuzu",
  "title": "河湟旧卒",
  "poetId": "zhangqiao",
  "genre": "七言绝句",
  "themes": [
    "边塞战争",
    "咏史怀古"
  ],
  "text": "少年随将讨河湟，头白时清返故乡。\n十万汉军零落尽，独吹边曲向残阳。",
  "date": {
    "note": "约咸通乾符间作"
  },
  "background": "写河湟老兵少年出征、头白归乡，「十万汉军零落尽」以一人之归衬万人之亡。",
  "credibility": {
    "date": "C",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷六三九（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷六三九"
    }
  ]
},
// ═══════════ 杜牧 ═══════════
{
  "id": "dumu-nanlingdaozhong",
  "title": "南陵道中",
  "poetId": "dumu",
  "genre": "七言绝句",
  "themes": [
    "思乡思亲",
    "山水田园"
  ],
  "text": "南陵水面漫悠悠，风紧云轻欲变秋。\n正是客心孤回处，谁家红袖凭江楼。",
  "date": {
    "note": "系年无考"
  },
  "place": {
    "uncertain": true,
    "note": "南陵（今安徽南陵）道中"
  },
  "background": "行旅途中见江楼红袖，客心之孤与人间之暖相映，余味悠长。",
  "credibility": {
    "date": "D",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五二四（维基文库影印底本，题一作《寄远》）；凭江楼一作倚江楼。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五二四"
    }
  ]
},
// ═══════════ 许浑 ═══════════
{
  "id": "xuhun-xietingsongbie",
  "title": "谢亭送别",
  "poetId": "xuhun",
  "genre": "七言绝句",
  "themes": [
    "送别怀人"
  ],
  "text": "劳歌一曲解行舟，红叶青山水急流。\n日暮酒醒人已远，满天风雨下西楼。",
  "date": {
    "note": "系年无考"
  },
  "place": {
    "uncertain": true,
    "note": "谢亭在宣城（今安徽宣城）北"
  },
  "background": "送别名篇：酒醒人远，风雨下楼，「满天风雨」写尽别后怅惘。",
  "credibility": {
    "date": "D",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五三八（维基文库影印底本）；红叶一作红树。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五三八"
    }
  ]
},
// ═══════════ 曹松 ═══════════
{
  "id": "caosong-jihaisui1",
  "title": "己亥岁二首·其一",
  "poetId": "caosong",
  "genre": "七言绝句",
  "themes": [
    "边塞战争",
    "社会现实"
  ],
  "text": "泽国江山入战图，生民何计乐樵苏。\n凭君莫话封侯事，一将功成万骨枯。",
  "date": {
    "year": 880,
    "note": "己亥岁（879）至广明元年（880）间作，题下注「僖宗广明元年」"
  },
  "background": "《己亥岁二首》其一，「一将功成万骨枯」以六字道尽战争之残酷，为晚唐战乱诗绝唱。",
  "credibility": {
    "date": "B",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷七一七（维基文库影印底本）；樵苏一作樵渔。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷七一七"
    }
  ]
},
// ═══════════ 韩偓 ═══════════
{
  "id": "hanwo-zuizhu",
  "title": "醉著",
  "poetId": "hanwo",
  "genre": "七言绝句",
  "themes": [
    "山水田园",
    "人生感悟"
  ],
  "text": "万里清江万里天，一村桑柘一村烟。\n渔翁醉著无人唤，过午醒来雪满船。",
  "date": {
    "note": "系年无考"
  },
  "background": "写渔翁醉眠江上，「过午醒来雪满船」以白描收束，闲淡之中有无限萧散。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷六八〇（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷六八〇"
    }
  ]
},
// ═══════════ 杜牧 ═══════════
{
  "id": "dumu-zengbie2",
  "title": "赠别二首·其二",
  "poetId": "dumu",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情",
    "送别怀人"
  ],
  "text": "多情却似总无情，唯觉尊前笑不成。\n蜡烛有心还惜别，替人垂泪到天明。",
  "date": {
    "year": 835,
    "uncertain": true,
    "note": "约大和九年（835）离扬州赴京时作，《赠别二首》其二"
  },
  "place": {
    "loc": "yangzhou",
    "uncertain": true,
    "note": "一说扬州别妓之作"
  },
  "background": "《赠别二首》其二，以蜡烛垂泪写离情，移情入物，为杜牧赠别名篇。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五二三（维基文库影印底本）；唯一作但。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五二三"
    }
  ]
},
// ═══════════ 罗邺 ═══════════
{
  "id": "luoye-qiuyuan",
  "title": "秋怨",
  "poetId": "luoye",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情"
  ],
  "text": "梦断南窗啼晓乌，新霜昨夜下庭梧。\n不知帘外如圭月，还照边城到晓无。",
  "date": {
    "note": "系年无考"
  },
  "background": "思妇秋夜之怨，心系边城而托问于月，与沈如筠《闺怨》「流照伏波营」同法。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷六五四（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷六五四"
    }
  ]
},
// ═══════════ 裴说 ═══════════
{
  "id": "peishuo-luanzhong",
  "title": "乱中偷路入故乡",
  "poetId": "peishuo",
  "genre": "七言绝句",
  "themes": [
    "社会现实",
    "思乡思亲"
  ],
  "text": "愁看贼火起诸烽，偷得余程怅望中。\n一国半为亡国烬，数城俱作古城空。",
  "date": {
    "note": "唐末兵乱间作，具体年份待考"
  },
  "background": "唐末兵乱中偷路还乡，所见唯余战火与空城，为乱世实录。",
  "credibility": {
    "date": "C",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷七二〇（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷七二〇"
    }
  ]
},
// ═══════════ 陈陶 ═══════════
{
  "id": "chentao-shuidiaoci1",
  "title": "水调词十首·其一",
  "poetId": "chentao",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情",
    "边塞战争"
  ],
  "text": "黠虏迢迢未肯和，五陵年少重横戈。\n谁家不结空闺恨，玉箸阑干妾最多。",
  "date": {
    "note": "系年无考"
  },
  "background": "《水调词十首》其一，写征战不休、空闺饮恨，与《陇西行》同为陈陶边塞名篇。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷七四六（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷七四六"
    }
  ]
},
// ═══════════ 陈玉兰 ═══════════
{
  "id": "chenyulan-jifu",
  "title": "寄夫",
  "poetId": "chenyulan",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情",
    "边塞战争"
  ],
  "text": "夫戍边关妾在吴，西风吹妾妾忧夫。\n一行书信千行泪，寒到君边衣到无。",
  "date": {
    "note": "系年无考"
  },
  "background": "《全唐诗》卷七九九题陈玉兰（王驾妻）作，通行本或题王驾《古意》。以递进句法写思妇寄寒衣之情，字字真挚。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "B"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷七九九（维基文库影印底本）；作者归属通行本或题王驾。",
  "sources": [
    {
      "source": "qts",
      "credibility": "B",
      "detail": "卷七九九（陈玉兰，王驾妻）"
    }
  ]
},
// ═══════════ 沈彬 ═══════════
{
  "id": "shenbin-diaobianren",
  "title": "吊边人",
  "poetId": "shenbin",
  "genre": "七言绝句",
  "themes": [
    "边塞战争",
    "咏史怀古"
  ],
  "text": "杀声沉后野风悲，汉月高时望不归。\n白骨已枯沙上草，家人犹自寄寒衣。",
  "date": {
    "note": "唐末五代间作"
  },
  "background": "以「白骨已枯」与「犹自寄寒衣」对照，写征人已殁而家人不知，凄恻入骨。",
  "credibility": {
    "date": "C",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷七四三（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷七四三"
    }
  ]
},
// ═══════════ 赵嘏 ═══════════
{
  "id": "zhaogu-jingfenyang",
  "title": "经汾阳旧宅",
  "poetId": "zhaogu",
  "genre": "七言绝句",
  "themes": [
    "咏史怀古"
  ],
  "text": "门前不改旧山河，破虏曾轻马伏波。\n今日独经歌舞地，古槐疏冷夕阳多。",
  "date": {
    "note": "系年无考"
  },
  "place": {
    "loc": "changan",
    "uncertain": true,
    "note": "汾阳旧宅在长安"
  },
  "background": "经郭子仪旧宅，「门前不改旧山河」以山河依旧衬人事全非，怀古而兼刺时。",
  "credibility": {
    "date": "D",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五五〇（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五五〇"
    }
  ]
},
{
  "id": "zhaogu-jianglouganjiu",
  "title": "江楼感旧",
  "poetId": "zhaogu",
  "genre": "七言绝句",
  "themes": [
    "咏怀",
    "人生感悟"
  ],
  "text": "独上江楼思渺然，月光如水水如天。\n同来望月人何处，风影依稀似去年。",
  "date": {
    "note": "系年无考"
  },
  "background": "独上江楼怀旧，「月光如水水如天」以叠映写境之空明，末句风景依稀而人已杳然。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五五〇（维基文库影印底本，题《江楼旧感》）；风影依稀，通行本多作风景依稀。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五五〇"
    }
  ]
},
// ═══════════ 崔橹 ═══════════
{
  "id": "cuilu-huaqinggong1",
  "title": "华清宫三首·其一",
  "poetId": "cuilu",
  "genre": "七言绝句",
  "themes": [
    "咏史怀古"
  ],
  "text": "草遮回磴绝鸣銮，云树深深碧殿寒。\n明月自来还自去，更无人倚玉栏干。",
  "date": {
    "note": "系年无考"
  },
  "place": {
    "uncertain": true,
    "note": "华清宫在骊山（今陕西西安临潼）"
  },
  "background": "《华清宫三首》其一，写骊宫荒废，「明月自来还自去」以无情衬人事全非。",
  "credibility": {
    "date": "D",
    "place": "B",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五六七（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五六七"
    }
  ]
},
{
  "id": "cuilu-huaqinggong3",
  "title": "华清宫三首·其三",
  "poetId": "cuilu",
  "genre": "七言绝句",
  "themes": [
    "咏史怀古"
  ],
  "text": "门横金锁悄无人，落日秋声渭水滨。\n红叶下山寒寂寂，湿云如梦雨如尘。",
  "date": {
    "note": "系年无考"
  },
  "place": {
    "uncertain": true,
    "note": "华清宫在骊山（今陕西西安临潼）"
  },
  "background": "《华清宫三首》其三，写骊宫门锁人空，「湿云如梦雨如尘」以景结情，余韵绵邈。",
  "credibility": {
    "date": "D",
    "place": "B",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五六七（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五六七"
    }
  ]
},
// ═══════════ 杜牧 ═══════════
{
  "id": "dumu-xuanzhoukaiyuansi",
  "title": "题宣州开元寺水阁阁下宛溪夹溪居人",
  "poetId": "dumu",
  "genre": "七言律诗",
  "themes": [
    "咏史怀古",
    "山水田园"
  ],
  "text": "六朝文物草连空，天淡云闲今古同。\n鸟去鸟来山色里，人歌人哭水声中。\n深秋帘幕千家雨，落日楼台一笛风。\n惆怅无因见范蠡，参差烟树五湖东。",
  "date": {
    "year": 838,
    "uncertain": true,
    "note": "约开成三年（838）任宣州团练判官时作"
  },
  "place": {
    "loc": "xuanzhou"
  },
  "background": "登宣州开元寺水阁览古，「鸟去鸟来山色里，人歌人哭水声中」以六朝兴亡融入寻常景致，为杜牧七律名篇。",
  "credibility": {
    "date": "C",
    "place": "A",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五二二（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五二二"
    },
    {
      "source": "dmxj",
      "credibility": "B",
      "detail": "年谱"
    }
  ]
},
// ═══════════ 李商隐·无题 ═══════════
{
  "id": "lishangyin-wuti-zuoyexingchen",
  "title": "无题（昨夜星辰昨夜风）",
  "poetId": "lishangyin",
  "genre": "七言律诗",
  "themes": [
    "爱情与友情",
    "咏怀"
  ],
  "text": "昨夜星辰昨夜风，画楼西畔桂堂东。\n身无彩凤双飞翼，心有灵犀一点通。\n隔座送钩春酒暖，分曹射覆蜡灯红。\n嗟余听鼓应官去，走马兰台类断蓬。",
  "date": {
    "note": "系年无考，或作于秘书省任职前后"
  },
  "place": {
    "uncertain": true,
    "note": "或作于长安"
  },
  "background": "《无题二首》其一，「身无彩凤双飞翼，心有灵犀一点通」写心有相通而身不能接，为无题诗中最传诵的警句。",
  "credibility": {
    "date": "D",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五三九（维基文库影印底本）；画楼一作画堂，类断蓬一作类转蓬。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五三九"
    },
    {
      "source": "lsjs",
      "credibility": "B",
      "detail": "笺解"
    }
  ]
},
{
  "id": "lishangyin-wuti-laishikongyan",
  "title": "无题（来是空言去绝踪）",
  "poetId": "lishangyin",
  "genre": "七言律诗",
  "themes": [
    "爱情与友情",
    "咏怀"
  ],
  "text": "来是空言去绝踪，月斜楼上五更钟。\n梦为远别啼难唤，书被催成墨未浓。\n蜡照半笼金翡翠，麝熏微度绣芙蓉。\n刘郎已恨蓬山远，更隔蓬山一万重。",
  "date": {
    "note": "系年无考"
  },
  "background": "《无题四首》其一，写梦别与书约皆空，「刘郎已恨蓬山远，更隔蓬山一万重」层层递进写绝望之深。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五三九（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五三九"
    },
    {
      "source": "lsjs",
      "credibility": "B",
      "detail": "笺解"
    }
  ]
},
{
  "id": "lishangyin-wuti-sasadongfeng",
  "title": "无题（飒飒东风细雨来）",
  "poetId": "lishangyin",
  "genre": "七言律诗",
  "themes": [
    "爱情与友情",
    "咏怀"
  ],
  "text": "飒飒东风细雨来，芙蓉塘外有轻雷。\n金蟾啮锁烧香入，玉虎牵丝汲井回。\n贾氏窥帘韩掾少，宓妃留枕魏王才。\n春心莫共花争发，一寸相思一寸灰。",
  "date": {
    "note": "系年无考"
  },
  "background": "《无题四首》其二，「春心莫共花争发，一寸相思一寸灰」以焚香为喻，写相思成灰之痛，警绝千古。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五三九（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五三九"
    },
    {
      "source": "lsjs",
      "credibility": "B",
      "detail": "笺解"
    }
  ]
},
{
  "id": "lishangyin-wuti-fengweixiangluo",
  "title": "无题（凤尾香罗薄几重）",
  "poetId": "lishangyin",
  "genre": "七言律诗",
  "themes": [
    "爱情与友情"
  ],
  "text": "凤尾香罗薄几重，碧文圆顶夜深缝。\n扇裁月魄羞难掩，车走雷声语未通。\n曾是寂寥金烬暗，断无消息石榴红。\n斑骓只系垂杨岸，何处西南任好风。",
  "date": {
    "note": "系年无考"
  },
  "background": "《无题二首》其一，写女子深夜缝罗、待约而人不至，「断无消息石榴红」以榴红似火衬消息断绝。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五四〇（维基文库影印底本）；何处西南任好风，通行本多作待好风。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五四〇"
    },
    {
      "source": "lsjs",
      "credibility": "B",
      "detail": "笺解"
    }
  ]
},
{
  "id": "lishangyin-wuti-chongweixianxia",
  "title": "无题（重帏深下莫愁堂）",
  "poetId": "lishangyin",
  "genre": "七言律诗",
  "themes": [
    "爱情与友情",
    "咏怀"
  ],
  "text": "重帷深下莫愁堂，卧后清宵细细长。\n神女生涯原是梦，小姑居处本无郎。\n风波不信菱枝弱，月露谁教桂叶香。\n直道相思了无益，未妨惆怅是清狂。",
  "date": {
    "note": "系年无考"
  },
  "background": "《无题二首》其二，「直道相思了无益，未妨惆怅是清狂」明知无益而甘愿清狂，为无题诗最深挚的自白。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷五四〇（维基文库影印底本）；重帷深下，通行本多作重帏深下。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷五四〇"
    },
    {
      "source": "lsjs",
      "credibility": "B",
      "detail": "笺解"
    }
  ]
}
];
