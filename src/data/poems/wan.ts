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
    date: { note: '具体创作年份待考；一说作于池州任上' },
    place: { uncertain: true, note: '创作地点待考（一说池州）' },
    background: '清明遇雨之作，家喻户晓。此诗不见于《樊川文集》，作者归属有学者存疑。',
    credibility: { date: 'D', place: 'D', text: 'C' },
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
  "title": "赠别·其一",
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
}
];
