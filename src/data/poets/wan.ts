import type { Poet } from '../../types';
import { R, REFS } from '../helpers';

/** 晚唐诗人 */
export const WAN_POETS: Poet[] = [
  {
    id: 'lishangyin',
    name: '李商隐',
    zi: '义山',
    hao: '玉溪生、樊南生',
    born: 813,
    died: 858,
    native: '怀州河内（今河南沁阳）人',
    birthplaceLoc: 'qinyang',
    deathplaceLoc: 'zhengzhou',
    school: '晚唐诗歌大家',
    style: '深婉绵邈，寄托遥深，无题诗尤工',
    status: '与杜牧并称“小李杜”',
    intro: '晚唐诗歌高峰。受知于令狐楚，入王茂元幕并娶其女，卷入牛李党争，一生困顿。诗风深情绵邈，无题诗为千古之谜。',
    representative: ['锦瑟', '无题·相见时难别亦难', '夜雨寄北', '乐游原'],
    sources: REFS(R('jts', 'B', '卷一九〇·文苑传下'), R('xts', 'A', '卷二〇三·文艺传下'), R('lsjs', 'B', '年谱')),
    events: [
      { id: 'lishangyin-e1', label: '出生', year: 813, loc: 'qinyang', kind: 'birth', detail: '元和八年生于怀州河内。', credibility: 'B', sources: REFS(R('jts', 'B', '文苑传下')) },
      { id: 'lishangyin-e2', label: '受知于令狐楚', year: 830, yearUncertain: true, loc: 'luoyang', kind: 'meeting', detail: '约大和四年受天平军节度使令狐楚赏识，从其学骈文。', credibility: 'B', sources: REFS(R('xts', 'B', '文艺传下')) },
      { id: 'lishangyin-e3', label: '进士及第', year: 837, loc: 'changan', kind: 'exam', detail: '开成二年进士及第。', credibility: 'A', sources: REFS(R('xts', 'A', '文艺传下')) },
      { id: 'lishangyin-e4', label: '入王茂元幕，娶王氏', year: 838, loc: 'jingzhou', kind: 'office', detail: '开成三年入泾原节度使王茂元幕，娶其女，从此卷入牛李党争。', credibility: 'A', sources: REFS(R('jts', 'A', '文苑传下')) },
      { id: 'lishangyin-e5', label: '秘书省校书郎', year: 839, loc: 'changan', kind: 'office', detail: '开成四年除秘书省校书郎，旋调弘农尉。', credibility: 'B', sources: REFS(R('jts', 'B', '文苑传下')) },
      { id: 'lishangyin-e5b', label: '再入秘书省', year: 842, yearUncertain: true, loc: 'changan', kind: 'office', detail: '约会昌二年以书判拔萃，再入秘书省为正字。', credibility: 'B', sources: REFS(R('lsjs', 'B', '年谱')) },
      { id: 'lishangyin-e6b', label: '入徐州卢弘止幕', year: 849, yearUncertain: true, loc: 'xuzhou', kind: 'office', detail: '约大中三年入徐州卢弘止幕府。', credibility: 'B', sources: REFS(R('lsjs', 'B', '年谱')) },
      { id: 'lishangyin-e6', label: '随郑亚赴桂州', year: 847, loc: 'guizhou', kind: 'office', detail: '大中元年随郑亚赴桂州幕。', credibility: 'A', sources: REFS(R('lsjs', 'A', '年谱')) },
      { id: 'lishangyin-e7', label: '入东川柳仲郢幕', year: 851, loc: 'zizhou', kind: 'office', detail: '大中五年入东川节度使柳仲郢幕，居梓州，《夜雨寄北》约作于此后。', credibility: 'A', sources: REFS(R('lsjs', 'A', '年谱')) },
      { id: 'lishangyin-e8', label: '盐铁推官', year: 855, yearUncertain: true, kind: 'office', detail: '约大中九年随柳仲郢还京，任盐铁推官。', credibility: 'B', sources: REFS(R('jts', 'B', '文苑传下')) },
      { id: 'lishangyin-e848b', label: '赠杜牧《杜司勋》', year: 848, loc: 'changan', kind: 'meeting', detail: '作《杜司勋》「人间惟有杜司勋」赠杜牧。', credibility: 'C', sources: [R('lsjs', 'C', '杜司勋笺解')] },
      { id: 'lishangyin-e9', label: '卒于郑州', year: 858, loc: 'zhengzhou', kind: 'death', detail: '大中十二年卒于郑州（一说荥阳），年四十六。', credibility: 'B', sources: REFS(R('jts', 'B', '文苑传下')) },
    ],
  },
  {
    id: 'dumu',
    name: '杜牧',
    zi: '牧之',
    hao: '樊川居士',
    born: 803,
    died: 852,
    native: '京兆万年（今陕西西安）人',
    birthplaceLoc: 'changan',
    deathplaceLoc: 'changan',
    school: '晚唐诗歌大家',
    style: '俊爽清丽，七绝尤工',
    status: '与李商隐并称“小李杜”',
    intro: '宰相杜佑之孙。长于七绝，咏史、写景俱佳。曾任黄、池、睦等州刺史，官终中书舍人。',
    representative: ['清明', '山行', '泊秦淮', '赤壁'],
    sources: REFS(R('jts', 'B', '卷一四七·杜牧传'), R('xts', 'A', '卷一六六·杜牧传'), R('dmxj', 'B', '年谱')),
    events: [
      { id: 'dumu-e1', label: '出生', year: 803, loc: 'changan', kind: 'birth', detail: '贞元十九年生于长安。', credibility: 'B', sources: REFS(R('jts', 'B', '杜牧传')) },
      { id: 'dumu-e2', label: '进士及第', year: 828, loc: 'luoyang', kind: 'exam', detail: '大和二年进士及第，同年中贤良方正能直言极谏科。', credibility: 'A', sources: REFS(R('jts', 'A', '杜牧传')) },
      { id: 'dumu-e3', label: '入沈传师江西幕', year: 829, loc: 'hongzhou', kind: 'office', detail: '大和三年入江西观察使沈传师幕。', credibility: 'B', sources: REFS(R('dmxj', 'B', '年谱')) },
      { id: 'dumu-e4', label: '扬州幕掌书记', year: 833, loc: 'yangzhou', kind: 'office', detail: '大和七年入淮南节度使牛僧孺幕，掌书记，居扬州，《遣怀》忆此段生活。', credibility: 'A', sources: REFS(R('jts', 'A', '杜牧传')) },
      { id: 'dumu-e4b', label: '回京任监察御史', year: 835, yearUncertain: true, loc: 'changan', kind: 'office', detail: '约大和九年回京任监察御史。', credibility: 'B', sources: REFS(R('dmxj', 'B', '年谱')) },
      { id: 'dumu-e4c', label: '宣州团练判官', year: 837, yearUncertain: true, loc: 'xuanzhou', kind: 'office', detail: '约开成二年任宣州团练判官。', credibility: 'B', sources: REFS(R('dmxj', 'B', '年谱')) },
      { id: 'dumu-e6b', label: '司勋员外郎、史馆修撰', year: 849, yearUncertain: true, loc: 'changan', kind: 'office', detail: '约大中三年回京任司勋员外郎、史馆修撰。', credibility: 'B', sources: REFS(R('jts', 'B', '杜牧传')) },
      { id: 'dumu-e5', label: '历任黄、池、睦州刺史', year: 842, yearEnd: 848, loc: 'fucheng', kind: 'office', detail: '会昌二年至大中二年历任黄州、池州、睦州刺史，《赤壁》《清明》约作于此期。', credibility: 'B', sources: REFS(R('jts', 'B', '杜牧传')) },
      { id: 'dumu-e6', label: '官终中书舍人', year: 850, yearUncertain: true, loc: 'changan', kind: 'office', detail: '大中中入朝为司勋员外郎、史馆修撰，官终中书舍人。', credibility: 'B', sources: REFS(R('jts', 'B', '杜牧传')) },
      { id: 'dumu-e7', label: '卒于长安', year: 852, loc: 'changan', kind: 'death', detail: '大中六年卒于长安，年五十。', credibility: 'A', sources: REFS(R('jts', 'A', '杜牧传'), R('xts', 'A', '杜牧传')) },
    ],
  },
  {
    id: 'wentingyun',
    name: '温庭筠',
    zi: '飞卿',
    born: 812,
    died: 866,
    bornUncertain: true,
    diedUncertain: true,
    native: '太原祁（今山西祁县）人',
    school: '花间词派先驱',
    style: '浓艳精工，词更胜诗',
    status: '“温李”并称，花间词派鼻祖',
    intro: '才思敏捷，人称“温八叉”。仕途坎坷，官终国子助教。与李商隐并称“温李”。其词开“花间词派”。',
    representative: ['商山早行'],
    sources: REFS(R('jts', 'C', '卷一九〇·文苑传下'), R('xts', 'C', '卷九一·温大雅传附')),
    events: [
      { id: 'wentingyun-e1', label: '出生', year: 812, yearUncertain: true, loc: 'taiyuan', kind: 'birth', detail: '约元和七年生于太原祁。', credibility: 'C', sources: REFS(R('jts', 'C', '文苑传下')) },
      { id: 'wentingyun-e2', label: '屡试不第', year: 840, yearUncertain: true, loc: 'changan', kind: 'exam', detail: '约开成中应试不第，一生困顿。', credibility: 'C', sources: REFS(R('jts', 'C', '文苑传下')) },
      { id: 'wentingyun-e2b', label: '游江淮', year: 845, yearUncertain: true, loc: 'yangzhou', kind: 'travel', detail: '约会昌中游江淮间，与士子交游。', credibility: 'C', sources: REFS(R('tccz', 'C', '温庭筠条')) },
      { id: 'wentingyun-e3', label: '贬隋县尉', year: 855, yearUncertain: true, loc: 'suizhou', kind: 'exile', detail: '约大中中因搅扰科场，贬隋县尉（今湖北随州）。', credibility: 'C', sources: REFS(R('xts', 'C', '温大雅传附')) },
      { id: 'wentingyun-e4', label: '任国子助教', year: 866, yearUncertain: true, loc: 'changan', kind: 'office', detail: '咸通末任国子助教。', credibility: 'C', sources: REFS(R('xts', 'C', '温大雅传附')) },
      { id: 'wentingyun-e5', label: '卒', year: 866, yearUncertain: true, kind: 'death', detail: '约咸通七年卒。', credibility: 'C', sources: REFS(R('jts', 'C', '文苑传下')) },
    ],
  },
  {
    id: 'weizhuang',
    name: '韦庄',
    zi: '端己',
    born: 836,
    died: 910,
    bornUncertain: true,
    native: '京兆杜陵（今陕西西安）人',
    deathplaceLoc: 'chengdu',
    school: '花间词派',
    style: '清丽疏淡',
    status: '前蜀宰相，“秦妇吟秀才”',
    intro: '黄巢乱中作长诗《秦妇吟》，时人号“秦妇吟秀才”。晚年入蜀佐王建，劝其称帝，为前蜀宰相。',
    representative: ['台城'],
    sources: REFS(R('tccz', 'B', '卷十'), R('tsjs', 'B', '韦庄小传')),
    events: [
      { id: 'weizhuang-e1', label: '出生', year: 836, yearUncertain: true, loc: 'changan', kind: 'birth', detail: '约开成元年生于京兆杜陵。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷十')) },
      { id: 'weizhuang-e2', label: '困居长安，作《秦妇吟》', year: 883, yearUncertain: true, loc: 'changan', kind: 'war', detail: '黄巢乱中困居长安，约中和年间作《秦妇吟》，名动一时。', credibility: 'B', sources: REFS(R('tsjs', 'B', '韦庄小传')) },
      { id: 'weizhuang-e2b', label: '游金陵作《台城》', year: 887, yearUncertain: true, loc: 'jinling', kind: 'travel', detail: '约光启三年游金陵，作《台城》《金陵图》。', credibility: 'C', sources: REFS(R('tsjs', 'C', '台城条目')) },
      { id: 'weizhuang-e4b', label: '劝王建称帝', year: 907, yearUncertain: true, loc: 'chengdu', kind: 'other', detail: '约开平元年劝王建称帝，为前蜀定开国制度。', credibility: 'B', sources: REFS(R('tccz', 'B', '卷十')) },
      { id: 'weizhuang-e3', label: '进士及第', year: 894, loc: 'changan', kind: 'exam', detail: '乾宁元年进士及第，任校书郎。', credibility: 'B', sources: REFS(R('tccz', 'B', '卷十')) },
      { id: 'weizhuang-e4', label: '入蜀佐王建', year: 901, yearUncertain: true, loc: 'chengdu', kind: 'office', detail: '约天复元年入蜀，为王建掌书记。', credibility: 'B', sources: REFS(R('tccz', 'B', '卷十')) },
      { id: 'weizhuang-e5', label: '为前蜀宰相', year: 908, loc: 'chengdu', kind: 'office', detail: '前蜀武成元年劝王建称帝，任门下侍郎、同平章事。', credibility: 'A', sources: REFS(R('tccz', 'A', '卷十')) },
      { id: 'weizhuang-e6', label: '卒于成都', year: 910, loc: 'chengdu', kind: 'death', detail: '前蜀武成三年卒于成都。', credibility: 'B', sources: REFS(R('tccz', 'B', '卷十')) },
    ],
  },
  {
    id: 'luoyin',
    name: '罗隐',
    zi: '昭谏',
    born: 833,
    died: 909,
    native: '杭州新城（今浙江富阳）人',
    deathplaceLoc: 'hangzhou',
    school: '晚唐讽刺诗派',
    style: '讽刺犀利，通俗有力',
    status: '晚唐讽刺诗代表',
    intro: '十上不第，后归依钱镠，为钱塘令等。诗多讽刺时政，通俗犀利。',
    representative: ['蜂'],
    sources: REFS(R('tccz', 'B', '卷九'), R('tsjs', 'B', '罗隐小传')),
    events: [
      { id: 'luoyin-e1', label: '出生', year: 833, loc: 'hangzhou', kind: 'birth', detail: '大和七年生于杭州新城（今浙江富阳）。', credibility: 'B', sources: REFS(R('tccz', 'B', '卷九')) },
      { id: 'luoyin-e2', label: '十上不第', year: 859, yearEnd: 879, loc: 'changan', kind: 'exam', detail: '咸通、乾符间屡试不第，世称“十上不第”。', credibility: 'B', sources: REFS(R('tccz', 'B', '卷九')) },
      { id: 'luoyin-e2b', label: '任钱塘令', year: 895, yearUncertain: true, loc: 'hangzhou', kind: 'office', detail: '约乾宁中依钱镠，任钱塘令。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷九')) },
      { id: 'luoyin-e3', label: '归依钱镠', year: 887, yearUncertain: true, loc: 'hangzhou', kind: 'office', detail: '约光启三年归依杭州刺史钱镠，历任钱塘令、节度判官等。', credibility: 'B', sources: REFS(R('tccz', 'B', '卷九')) },
      { id: 'luoyin-e4', label: '卒于杭州', year: 909, loc: 'hangzhou', kind: 'death', detail: '开平三年卒于杭州。', credibility: 'B', sources: REFS(R('tccz', 'B', '卷九')) },
    ],
  },
  {
    id: 'pirixiu',
    name: '皮日休',
    zi: '袭美',
    born: 838,
    died: 883,
    bornUncertain: true,
    diedUncertain: true,
    native: '襄阳（今湖北襄阳）人',
    school: '皮陆唱和、晚唐小品文',
    style: '乐府讽谕，小品犀利',
    status: '与陆龟蒙并称“皮陆”',
    intro: '咸通八年进士。曾入黄巢军中为翰林学士，后死因不明，诸说不一。',
    representative: ['汴河怀古'],
    sources: REFS(R('tccz', 'C', '卷八'), R('tsjs', 'C', '皮日休小传')),
    events: [
      { id: 'pirixiu-e1', label: '出生', year: 838, yearUncertain: true, loc: 'xiangyang', kind: 'birth', detail: '约开成三年生于襄阳。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷八')) },
      { id: 'pirixiu-e2', label: '进士及第', year: 867, loc: 'changan', kind: 'exam', detail: '咸通八年进士及第。', credibility: 'B', sources: REFS(R('tccz', 'B', '卷八')) },
      { id: 'pirixiu-e3', label: '苏州从事，与陆龟蒙唱和', year: 869, yearUncertain: true, loc: 'suzhou', kind: 'meeting', detail: '约咸通十年任苏州从事，与陆龟蒙唱和，世称“皮陆”。', credibility: 'B', sources: REFS(R('tccz', 'B', '卷八')) },
      { id: 'pirixiu-e3b', label: '任太常博士', year: 872, yearUncertain: true, loc: 'changan', kind: 'office', detail: '约咸通十三年入朝任太常博士。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷八')) },
      { id: 'pirixiu-e4', label: '入黄巢军', year: 879, yearUncertain: true, kind: 'war', detail: '约乾符末入黄巢军中，为翰林学士。', credibility: 'B', sources: REFS(R('tccz', 'B', '卷八')) },
      { id: 'pirixiu-e5', label: '卒，死因不明', year: 883, yearUncertain: true, kind: 'death', detail: '约中和三年卒。或为黄巢所杀，或流落江南，诸说无确证。', credibility: 'D', sources: REFS(R('tccz', 'D', '卷八')) },
    ],
  },
  {
    id: 'luguimeng',
    name: '陆龟蒙',
    zi: '鲁望',
    hao: '甫里先生、天随子',
    born: 835,
    died: 881,
    bornUncertain: true,
    diedUncertain: true,
    native: '长洲（今江苏苏州）人',
    school: '皮陆唱和、晚唐小品文',
    style: '清丽闲逸',
    status: '与皮日休并称“皮陆”',
    intro: '隐居松江甫里，自号甫里先生。与皮日休唱和，并称“皮陆”。小品文成就亦高。',
    representative: [],
    sources: REFS(R('tccz', 'C', '卷八'), R('tsjs', 'C', '陆龟蒙小传')),
    events: [
      { id: 'luguimeng-e1', label: '出生', year: 835, yearUncertain: true, loc: 'suzhou', kind: 'birth', detail: '约大和九年生于长洲。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷八')) },
      { id: 'luguimeng-e2', label: '隐居甫里', year: 860, yearUncertain: true, loc: 'suzhou', kind: 'residence', detail: '约咸通中隐居松江甫里（今江苏甪直），躬耕著书。', credibility: 'B', sources: REFS(R('tccz', 'B', '卷八')) },
      { id: 'luguimeng-e3', label: '与皮日休唱和', year: 869, yearUncertain: true, loc: 'suzhou', kind: 'meeting', detail: '约咸通十年与皮日休在苏州唱和，世称“皮陆”。', credibility: 'B', sources: REFS(R('tccz', 'B', '卷八')) },
      { id: 'luguimeng-e3b', label: '编《松陵集》', year: 876, yearUncertain: true, loc: 'suzhou', kind: 'other', detail: '约乾符中与皮日休唱和诗编为《松陵集》。', credibility: 'B', sources: REFS(R('tccz', 'B', '卷八')) },
      { id: 'luguimeng-e4', label: '卒', year: 881, yearUncertain: true, loc: 'suzhou', kind: 'death', detail: '约中和元年卒于隐居地。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷八')) },
    ],
  },
  {
    id: 'duxunhe',
    name: '杜荀鹤',
    zi: '彦之',
    born: 846,
    died: 904,
    bornUncertain: true,
    diedUncertain: true,
    native: '池州石埭（今安徽石台一带）人',
    school: '晚唐现实主义诗派',
    style: '通俗晓畅，直面乱世民生',
    status: '晚唐现实主义诗人代表',
    intro: '大顺二年进士。唐末入梁，为朱温所用，授翰林学士，旋卒。诗多写乱世疾苦。',
    representative: ['小松'],
    sources: REFS(R('tccz', 'C', '卷九'), R('tsjs', 'C', '杜荀鹤小传')),
    events: [
      { id: 'duxunhe-e1', label: '出生', year: 846, yearUncertain: true, loc: 'qiupu', kind: 'birth', detail: '约会昌六年生于池州石埭。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷九')) },
      { id: 'duxunhe-e2', label: '进士及第', year: 891, loc: 'changan', kind: 'exam', detail: '大顺二年进士及第。', credibility: 'B', sources: REFS(R('tccz', 'B', '卷九')) },
      { id: 'duxunhe-e1b', label: '读书九华山', year: 865, yearUncertain: true, loc: 'qiupu', kind: 'study', detail: '约咸通中读书九华山、池州一带。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷九')) },
      { id: 'duxunhe-e3', label: '入梁授翰林学士', year: 904, yearUncertain: true, loc: 'bianzhou', kind: 'office', detail: '约天祐元年入梁，为朱温所用，授翰林学士。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷九')) },
      { id: 'duxunhe-e4', label: '卒', year: 904, yearUncertain: true, kind: 'death', detail: '约天祐元年卒。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷九')) },
    ],
  },
{
  "id": "xuhun",
  "name": "许浑",
  "zi": "用晦",
  "born": 788,
  "died": 860,
  "bornUncertain": true,
  "diedUncertain": true,
  "native": "润州丹阳（今江苏丹阳）人",
  "birthplaceLoc": "runzhou",
  "school": "晚唐名家",
  "style": "格律精整，水乡诗尤工",
  "status": "“山雨欲来风满楼”作者",
  "intro": "晚唐诗人，与杜牧齐名。其诗多写水乡之景与怀古之情。",
  "representative": [
    "咸阳城东楼"
  ],
  "sources": [
    {
      "source": "tccz",
      "credibility": "C",
      "detail": "卷七"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "咸阳城东楼条目"
    }
  ],
  "events": [
    {
      "id": "xuhun-e1",
      "label": "出生",
      "year": 788,
      "yearUncertain": true,
      "loc": "runzhou",
      "kind": "birth",
      "detail": "约贞元四年生于润州丹阳。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷七"
        }
      ]
    },
    {
      "id": "xuhun-e2",
      "label": "进士及第",
      "year": 832,
      "loc": "changan",
      "kind": "exam",
      "detail": "大和六年进士及第。",
      "credibility": "B",
      "sources": [
        {
          "source": "tccz",
          "credibility": "B",
          "detail": "卷七"
        }
      ]
    },
    {
      "id": "xuhun-e3",
      "label": "任睦州刺史",
      "year": 850,
      "yearUncertain": true,
      "loc": "jiande",
      "kind": "office",
      "detail": "约大中中任睦州刺史。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷七"
        }
      ]
    },
    {
      "id": "xuhun-e4",
      "label": "官终郢州刺史",
      "year": 858,
      "yearUncertain": true,
      "kind": "office",
      "detail": "约大中末任郢州刺史（今湖北钟祥）。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷七"
        }
      ]
    },
    {
      "id": "xuhun-e5",
      "label": "卒",
      "year": 860,
      "yearUncertain": true,
      "kind": "death",
      "detail": "约咸通初卒。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷七"
        }
      ]
    }
  ]
},
{
  "id": "zhenggu",
  "name": "郑谷",
  "zi": "守愚",
  "born": 851,
  "died": 910,
  "bornUncertain": true,
  "diedUncertain": true,
  "native": "袁州宜春（今江西宜春）人",
  "birthplaceLoc": "yichun",
  "school": "晚唐名家",
  "style": "清婉明白",
  "status": "世称“郑鹧鸪”",
  "intro": "光启三年进士。因《鹧鸪》诗得名“郑鹧鸪”，唐末五代间诗名颇著。",
  "representative": [
    "淮上与友人别"
  ],
  "sources": [
    {
      "source": "tccz",
      "credibility": "C",
      "detail": "卷九"
    },
    {
      "source": "tsjs",
      "credibility": "C",
      "detail": "郑谷小传"
    }
  ],
  "events": [
    {
      "id": "zhenggu-e1",
      "label": "出生",
      "year": 851,
      "yearUncertain": true,
      "loc": "yichun",
      "kind": "birth",
      "detail": "约大中五年生于袁州宜春。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷九"
        }
      ]
    },
    {
      "id": "zhenggu-e2",
      "label": "进士及第",
      "year": 887,
      "loc": "changan",
      "kind": "exam",
      "detail": "光启三年进士及第。",
      "credibility": "B",
      "sources": [
        {
          "source": "tccz",
          "credibility": "B",
          "detail": "卷九"
        }
      ]
    },
    {
      "id": "zhenggu-e3",
      "label": "任都官郎中",
      "year": 895,
      "yearUncertain": true,
      "loc": "changan",
      "kind": "office",
      "detail": "约乾宁中任都官郎中，世称“郑都官”。",
      "credibility": "B",
      "sources": [
        {
          "source": "tccz",
          "credibility": "B",
          "detail": "卷九"
        }
      ]
    },
    {
      "id": "zhenggu-e4",
      "label": "唐亡后归隐宜春",
      "year": 907,
      "yearUncertain": true,
      "loc": "yichun",
      "kind": "residence",
      "detail": "唐亡后归隐故乡宜春。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷九"
        }
      ]
    },
    {
      "id": "zhenggu-e5",
      "label": "卒",
      "year": 910,
      "yearUncertain": true,
      "kind": "death",
      "detail": "约后梁开平四年卒。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷九"
        }
      ]
    }
  ]
},
{
  "id": "chentao",
  "name": "陈陶",
  "zi": "嵩伯",
  "born": 812,
  "died": 885,
  "bornUncertain": true,
  "diedUncertain": true,
  "native": "籍贯有争议（一说岭南，一说鄱阳）",
  "school": "晚唐名家",
  "style": "边塞诗悲凉慷慨",
  "status": "《陇西行》传诵千古",
  "intro": "曾游学长安，后隐居洪州西山。边塞诗《陇西行》为千古名篇。",
  "representative": [
    "陇西行"
  ],
  "sources": [
    {
      "source": "tccz",
      "credibility": "C",
      "detail": "卷八"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "陇西行条目"
    }
  ],
  "events": [
    {
      "id": "chentao-e1",
      "label": "出生",
      "year": 812,
      "yearUncertain": true,
      "kind": "birth",
      "detail": "约元和七年生，籍贯有争议。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷八"
        }
      ]
    },
    {
      "id": "chentao-e2",
      "label": "游学长安",
      "year": 845,
      "yearUncertain": true,
      "loc": "changan",
      "kind": "travel",
      "detail": "约会昌中游学长安，屡试不第。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷八"
        }
      ]
    },
    {
      "id": "chentao-e3",
      "label": "隐居洪州西山",
      "year": 855,
      "yearUncertain": true,
      "loc": "hongzhou",
      "kind": "residence",
      "detail": "约大中末隐居洪州西山。",
      "credibility": "B",
      "sources": [
        {
          "source": "tccz",
          "credibility": "B",
          "detail": "卷八"
        }
      ]
    },
    {
      "id": "chentao-e4",
      "label": "卒",
      "year": 885,
      "yearUncertain": true,
      "kind": "death",
      "detail": "约中和五年卒。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷八"
        }
      ]
    }
  ]
},
{
  "id": "zhangjie",
  "name": "章碣",
  "zi": "丽山",
  "born": 836,
  "died": 905,
  "bornUncertain": true,
  "diedUncertain": true,
  "native": "桐庐（今浙江桐庐）人",
  "birthplaceLoc": "jiande",
  "school": "晚唐名家",
  "style": "咏史犀利",
  "status": "《焚书坑》为咏史名篇",
  "intro": "乾符中进士。《焚书坑》讥秦始皇焚书，犀利传神。",
  "representative": [
    "焚书坑"
  ],
  "sources": [
    {
      "source": "tccz",
      "credibility": "C",
      "detail": "卷九"
    },
    {
      "source": "tsjs",
      "credibility": "C",
      "detail": "焚书坑条目"
    }
  ],
  "events": [
    {
      "id": "zhangjie-e1",
      "label": "出生",
      "year": 836,
      "yearUncertain": true,
      "loc": "jiande",
      "kind": "birth",
      "detail": "约开成元年生于桐庐。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷九"
        }
      ]
    },
    {
      "id": "zhangjie-e2",
      "label": "进士及第",
      "year": 877,
      "yearUncertain": true,
      "loc": "changan",
      "kind": "exam",
      "detail": "约乾符四年进士及第。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷九"
        }
      ]
    },
    {
      "id": "zhangjie-e3",
      "label": "后流落不知所终",
      "year": 900,
      "yearUncertain": true,
      "kind": "death",
      "detail": "唐末流落，不知所终。",
      "credibility": "D",
      "sources": [
        {
          "source": "tccz",
          "credibility": "D",
          "detail": "卷九"
        }
      ]
    }
  ]
},
{
  "id": "qintaoyu",
  "name": "秦韬玉",
  "zi": "中明",
  "born": 838,
  "died": 895,
  "bornUncertain": true,
  "diedUncertain": true,
  "native": "京兆（今陕西西安）人",
  "birthplaceLoc": "changan",
  "school": "晚唐名家",
  "style": "七律流丽，《贫女》讽世",
  "status": "《贫女》“为他人作嫁衣裳”传诵千古",
  "intro": "中和二年赐进士及第。《贫女》借咏贫女讽士不遇。",
  "representative": [
    "贫女"
  ],
  "sources": [
    {
      "source": "tccz",
      "credibility": "C",
      "detail": "卷九"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "贫女条目"
    }
  ],
  "events": [
    {
      "id": "qintaoyu-e1",
      "label": "出生",
      "year": 838,
      "yearUncertain": true,
      "loc": "changan",
      "kind": "birth",
      "detail": "约开成三年生于京兆。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷九"
        }
      ]
    },
    {
      "id": "qintaoyu-e2",
      "label": "赐进士及第",
      "year": 882,
      "loc": "changan",
      "kind": "exam",
      "detail": "中和二年赐进士及第。",
      "credibility": "B",
      "sources": [
        {
          "source": "tccz",
          "credibility": "B",
          "detail": "卷九"
        }
      ]
    },
    {
      "id": "qintaoyu-e3",
      "label": "官至工部侍郎",
      "year": 888,
      "yearUncertain": true,
      "loc": "changan",
      "kind": "office",
      "detail": "约文德中官至工部侍郎。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷九"
        }
      ]
    },
    {
      "id": "qintaoyu-e4",
      "label": "卒",
      "year": 895,
      "yearUncertain": true,
      "kind": "death",
      "detail": "约乾宁二年卒。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷九"
        }
      ]
    }
  ]
},
{
  "id": "jinchangxu",
  "name": "金昌绪",
  "zi": "不详",
  "born": 725,
  "died": 790,
  "bornUncertain": true,
  "diedUncertain": true,
  "native": "余杭（今浙江杭州）人",
  "birthplaceLoc": "hangzhou",
  "school": "盛唐名家",
  "style": "五绝深情宛转",
  "status": "存诗仅《春怨》一首，而传诵千古",
  "intro": "生平事迹不详，约开元、天宝间人。存诗仅《春怨》一首，为五绝名篇。",
  "representative": [
    "春怨"
  ],
  "sources": [
    {
      "source": "qts",
      "credibility": "C",
      "detail": "卷七六八"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "春怨条目"
    }
  ],
  "events": [
    {
      "id": "jinchangxu-e1",
      "label": "约开元天宝间人",
      "year": 750,
      "yearUncertain": true,
      "loc": "hangzhou",
      "kind": "other",
      "detail": "生平事迹不详，约开元、天宝间在世。",
      "credibility": "C",
      "sources": [
        {
          "source": "qts",
          "credibility": "C",
          "detail": "卷七六八"
        }
      ]
    }
  ]
},
{
  "id": "hanwo",
  "name": "韩偓",
  "zi": "致光",
  "born": 844,
  "died": 923,
  "bornUncertain": true,
  "diedUncertain": true,
  "native": "京兆万年（今陕西西安）人",
  "birthplaceLoc": "changan",
  "deathplaceLoc": "fuzhou",
  "school": "晚唐名家",
  "style": "诗风清丽，伤时感事",
  "status": "昭宗朝翰林学士，唐末重要诗人",
  "intro": "龙纪元年进士，昭宗朝为翰林学士。因朱温专权弃官入闽，依王审知而终。",
  "representative": [
    "已凉"
  ],
  "sources": [
    {
      "source": "xts",
      "credibility": "B",
      "detail": "卷一八三·韩偓传"
    },
    {
      "source": "tsjs",
      "credibility": "C",
      "detail": "韩偓小传"
    }
  ],
  "events": [
    {
      "id": "hanwo-e1",
      "label": "出生",
      "year": 844,
      "yearUncertain": true,
      "loc": "changan",
      "kind": "birth",
      "detail": "约会昌四年生于京兆万年。",
      "credibility": "C",
      "sources": [
        {
          "source": "xts",
          "credibility": "C",
          "detail": "韩偓传"
        }
      ]
    },
    {
      "id": "hanwo-e2",
      "label": "进士及第",
      "year": 889,
      "loc": "changan",
      "kind": "exam",
      "detail": "龙纪元年进士及第。",
      "credibility": "B",
      "sources": [
        {
          "source": "xts",
          "credibility": "B",
          "detail": "韩偓传"
        }
      ]
    },
    {
      "id": "hanwo-e3",
      "label": "昭宗朝翰林学士",
      "year": 901,
      "yearUncertain": true,
      "loc": "changan",
      "kind": "office",
      "detail": "约天复元年入翰林，极受昭宗信任。",
      "credibility": "B",
      "sources": [
        {
          "source": "xts",
          "credibility": "B",
          "detail": "韩偓传"
        }
      ]
    },
    {
      "id": "hanwo-e4",
      "label": "弃官入闽",
      "year": 906,
      "yearUncertain": true,
      "loc": "fuzhou",
      "kind": "other",
      "detail": "因朱温专权，弃官入闽依王审知。",
      "credibility": "B",
      "sources": [
        {
          "source": "xts",
          "credibility": "B",
          "detail": "韩偓传"
        }
      ]
    },
    {
      "id": "hanwo-e5",
      "label": "卒于闽中",
      "year": 923,
      "yearUncertain": true,
      "loc": "fuzhou",
      "kind": "death",
      "detail": "约后唐同光元年卒于闽中。",
      "credibility": "C",
      "sources": [
        {
          "source": "xts",
          "credibility": "C",
          "detail": "韩偓传"
        }
      ]
    }
  ]
},
{
  "id": "xuetao",
  "name": "薛涛",
  "zi": "洪度",
  "born": 770,
  "died": 832,
  "bornUncertain": true,
  "diedUncertain": true,
  "native": "长安（今陕西西安）人",
  "birthplaceLoc": "changan",
  "deathplaceLoc": "chengdu",
  "school": "唐代女诗人",
  "style": "清丽婉转，造笺闻名",
  "status": "唐代四大女诗人之一",
  "intro": "幼随父入蜀，后为西川节度使幕中女校书。自制薛涛笺，与元稹、白居易等唱和。",
  "representative": [
    "送友人"
  ],
  "sources": [
    {
      "source": "tccz",
      "credibility": "B",
      "detail": "卷六"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "薛涛小传"
    }
  ],
  "events": [
    {
      "id": "xuetao-e1",
      "label": "出生",
      "year": 770,
      "yearUncertain": true,
      "loc": "changan",
      "kind": "birth",
      "detail": "约大历五年生于长安。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷六"
        }
      ]
    },
    {
      "id": "xuetao-e2",
      "label": "随父入蜀",
      "year": 785,
      "yearUncertain": true,
      "loc": "chengdu",
      "kind": "residence",
      "detail": "约贞元初随父入蜀，父卒后寓居成都。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷六"
        }
      ]
    },
    {
      "id": "xuetao-e3",
      "label": "为西川幕中女校书",
      "year": 790,
      "yearUncertain": true,
      "loc": "chengdu",
      "kind": "office",
      "detail": "约贞元中入西川节度使韦皋幕，人称“女校书”。",
      "credibility": "B",
      "sources": [
        {
          "source": "tccz",
          "credibility": "B",
          "detail": "卷六"
        }
      ]
    },
    {
      "id": "xuetao-e4",
      "label": "与元稹、白居易等唱和",
      "year": 810,
      "yearUncertain": true,
      "loc": "chengdu",
      "kind": "meeting",
      "detail": "约元和初与元稹、白居易、刘禹锡等唱和，名动一时。",
      "credibility": "B",
      "sources": [
        {
          "source": "tccz",
          "credibility": "B",
          "detail": "卷六"
        }
      ]
    },
    {
      "id": "xuetao-e5",
      "label": "卒于成都",
      "year": 832,
      "yearUncertain": true,
      "loc": "chengdu",
      "kind": "death",
      "detail": "约大和六年卒于成都。",
      "credibility": "B",
      "sources": [
        {
          "source": "tccz",
          "credibility": "B",
          "detail": "卷六"
        }
      ]
    }
  ]
},
{
  "id": "zhangmi",
  "name": "张泌",
  "zi": "不详",
  "born": 860,
  "died": 930,
  "bornUncertain": true,
  "diedUncertain": true,
  "native": "生平不详（唐末五代人）",
  "school": "唐末五代诗人",
  "style": "婉丽深情",
  "status": "《寄人》传诵不衰",
  "intro": "唐末五代人，生平事迹不详。存诗不多，《寄人》为传世名篇。",
  "representative": [
    "寄人"
  ],
  "sources": [
    {
      "source": "qts",
      "credibility": "C",
      "detail": "卷七四二"
    },
    {
      "source": "tsjs",
      "credibility": "C",
      "detail": "寄人条目"
    }
  ],
  "events": [
    {
      "id": "zhangmi-e1",
      "label": "约唐末五代间人",
      "year": 890,
      "yearUncertain": true,
      "kind": "other",
      "detail": "生平事迹不详，约唐末五代间在世。",
      "credibility": "D",
      "sources": [
        {
          "source": "qts",
          "credibility": "D",
          "detail": "卷七四二"
        }
      ]
    }
  ]
},
{
  "id": "huangchao",
  "name": "黄巢",
  "born": 820,
  "died": 884,
  "bornUncertain": true,
  "native": "曹州冤句（今山东菏泽西南）人",
  "birthplaceLoc": "yuanju",
  "deathplaceLoc": "langhugu",
  "school": "无固定流派（传诗三首）",
  "style": "咏物言志，气魄雄奇",
  "status": "唐末农民起义领袖",
  "intro": "曹州冤句人，盐贩出身。屡举进士不第，乾符二年（875）聚众响应王仙芝起义，广明元年（880）攻陷长安称帝，国号大齐。中和四年（884）兵败身亡。《全唐诗》卷七三三存诗三首，《不第后赋菊》传诵最广。",
  "representative": [
    "不第后赋菊"
  ],
  "sources": [
    {
      "source": "jts",
      "credibility": "A",
      "detail": "卷二〇〇·黄巢传"
    },
    {
      "source": "xts",
      "credibility": "A",
      "detail": "卷二二五下·黄巢传"
    },
    {
      "source": "zztj",
      "credibility": "A",
      "detail": "卷二五二至二五六"
    },
    {
      "source": "qts",
      "credibility": "B",
      "detail": "卷七三三·黄巢小传"
    }
  ],
  "events": [
    {
      "id": "huangchao-e1",
      "label": "出生",
      "year": 820,
      "yearUncertain": true,
      "loc": "yuanju",
      "kind": "birth",
      "detail": "约长庆年间生于曹州冤句。生年史书无明文，820 系通行辞书推定。",
      "credibility": "C",
      "sources": [
        {
          "source": "xts",
          "credibility": "C",
          "detail": "卷二二五下·黄巢传（籍贯）"
        }
      ]
    },
    {
      "id": "huangchao-e2",
      "label": "屡举进士不第",
      "year": 874,
      "yearUncertain": true,
      "loc": "changan",
      "kind": "exam",
      "detail": "屡应进士举不第，具体年份无确载，此取其起兵前不久应试长安推定。",
      "credibility": "B",
      "sources": [
        {
          "source": "zztj",
          "credibility": "B",
          "detail": "卷二五二"
        },
        {
          "source": "qts",
          "credibility": "B",
          "detail": "卷七三三·黄巢小传"
        }
      ]
    },
    {
      "id": "huangchao-e3",
      "label": "聚众响应王仙芝起义",
      "year": 875,
      "loc": "yuanju",
      "kind": "war",
      "detail": "乾符二年（875），王仙芝起兵长垣，黄巢聚众数千响应于冤句。",
      "credibility": "A",
      "sources": [
        {
          "source": "zztj",
          "credibility": "A",
          "detail": "卷二五二"
        },
        {
          "source": "jts",
          "credibility": "A",
          "detail": "卷二〇〇·黄巢传"
        }
      ]
    },
    {
      "id": "huangchao-e4",
      "label": "攻占广州",
      "year": 879,
      "loc": "guangzhou",
      "kind": "war",
      "detail": "乾符六年（879）攻陷广州，旋弃城北还。",
      "credibility": "A",
      "sources": [
        {
          "source": "zztj",
          "credibility": "A",
          "detail": "卷二五三"
        }
      ]
    },
    {
      "id": "huangchao-e5",
      "label": "攻陷长安，称帝建大齐",
      "year": 880,
      "loc": "changan",
      "kind": "war",
      "detail": "广明元年十二月（西历 881 年 1 月）攻入长安，即皇帝位，国号大齐，改元金统。",
      "credibility": "A",
      "sources": [
        {
          "source": "zztj",
          "credibility": "A",
          "detail": "卷二五四"
        },
        {
          "source": "jts",
          "credibility": "A",
          "detail": "卷二〇〇·黄巢传"
        }
      ]
    },
    {
      "id": "huangchao-e6",
      "label": "兵败身亡",
      "year": 884,
      "loc": "langhugu",
      "kind": "death",
      "detail": "中和四年（884）六月兵败退至泰山狼虎谷，自杀（一说为其甥林言所杀）。",
      "credibility": "A",
      "sources": [
        {
          "source": "zztj",
          "credibility": "A",
          "detail": "卷二五六"
        },
        {
          "source": "xts",
          "credibility": "A",
          "detail": "卷二二五下·黄巢传"
        }
      ]
    }
  ]
},
{
  "id": "gaopian",
  "name": "高骈",
  "zi": "千里",
  "born": 821,
  "died": 887,
  "native": "幽州（今北京）人",
  "birthplaceLoc": "youzhou",
  "deathplaceLoc": "yangzhou",
  "school": "无固定流派",
  "style": "写景明丽，晚年寄情方术",
  "status": "唐末名将、诗人",
  "intro": "幽州人，禁军世家出身。乾符六年（879）为淮南节度使，镇扬州。黄巢陷长安时坐拥重兵不勤王。光启三年（887）为部将所杀。《山亭夏日》写景传诵。",
  "representative": [
    "山亭夏日"
  ],
  "sources": [
    {
      "source": "jts",
      "credibility": "A",
      "detail": "卷一八二·高骈传"
    },
    {
      "source": "xts",
      "credibility": "A",
      "detail": "卷二二四下·高骈传"
    }
  ],
  "events": [
    {
      "id": "gaopian-e1",
      "label": "出生",
      "year": 821,
      "loc": "youzhou",
      "kind": "birth",
      "detail": "长庆元年生于幽州。",
      "credibility": "A",
      "sources": [
        {
          "source": "jts",
          "credibility": "A",
          "detail": "卷一八二·高骈传"
        }
      ]
    },
    {
      "id": "gaopian-e2",
      "label": "淮南节度使",
      "year": 879,
      "loc": "yangzhou",
      "kind": "office",
      "detail": "乾符六年迁淮南节度使，镇扬州。",
      "credibility": "A",
      "sources": [
        {
          "source": "zztj",
          "credibility": "A",
          "detail": "卷二五三"
        }
      ]
    },
    {
      "id": "gaopian-e3",
      "label": "为部将所杀",
      "year": 887,
      "loc": "yangzhou",
      "kind": "death",
      "detail": "光启三年部将毕师铎陷扬州，高骈被囚杀。",
      "credibility": "A",
      "sources": [
        {
          "source": "jts",
          "credibility": "A",
          "detail": "卷一八二·高骈传"
        }
      ]
    }
  ]
},
{
  "id": "lixianyong",
  "name": "李咸用",
  "native": "不详（一说陇西人）",
  "school": "无固定流派",
  "style": "清新流利",
  "status": "唐末诗人",
  "intro": "生卒年不详，约咸通乾符间在世。工诗，与来鹏等交游，存诗三卷。",
  "representative": [
    "自君之出矣"
  ],
  "sources": [
    {
      "source": "qts",
      "credibility": "B",
      "detail": "李咸用小传"
    }
  ],
  "events": []
},
{
  "id": "zhangqiao",
  "name": "张乔",
  "native": "池州（今安徽贵池）人",
  "school": "无固定流派",
  "style": "清雅淡远",
  "status": "唐末诗人，咸通十哲之一",
  "intro": "生卒年不详。咸通末应举不第，隐居九华山。与许棠、郑谷等并称「咸通十哲」。",
  "representative": [
    "河湟旧卒"
  ],
  "sources": [
    {
      "source": "qts",
      "credibility": "B",
      "detail": "张乔小传"
    }
  ],
  "events": [
    {
      "id": "zhangqiao-e1",
      "label": "应举不第",
      "year": 879,
      "yearUncertain": true,
      "loc": "changan",
      "kind": "exam",
      "detail": "约咸通末应进士举不第，后隐九华山。",
      "credibility": "C",
      "sources": [
        {
          "source": "qts",
          "credibility": "C",
          "detail": "张乔小传"
        }
      ]
    }
  ]
},
{
  "id": "luoye",
  "name": "罗邺",
  "native": "余杭（今浙江杭州）人",
  "school": "无固定流派",
  "style": "清丽沉郁",
  "status": "唐末诗人，与罗隐罗虬并称三罗",
  "intro": "生卒年不详，约咸通乾符间在世。屡举不第，与罗隐、罗虬并称「三罗」。",
  "representative": [
    "秋怨"
  ],
  "sources": [
    {
      "source": "qts",
      "credibility": "B",
      "detail": "罗邺小传"
    }
  ],
  "events": []
},
{
  "id": "peishuo",
  "name": "裴说",
  "native": "桂州（今广西桂林）人",
  "school": "无固定流派",
  "style": "凄清感人",
  "status": "唐末进士",
  "intro": "生卒年不详。天祐三年（906）进士。乱离之际诗多故国之思。",
  "representative": [
    "乱中偷路入故乡"
  ],
  "sources": [
    {
      "source": "qts",
      "credibility": "B",
      "detail": "裴说小传"
    }
  ],
  "events": [
    {
      "id": "peishuo-e1",
      "label": "进士及第",
      "year": 906,
      "loc": "changan",
      "kind": "exam",
      "detail": "天祐三年进士及第。",
      "credibility": "B",
      "sources": [
        {
          "source": "qts",
          "credibility": "B",
          "detail": "裴说小传"
        }
      ]
    }
  ]
},
{
  "id": "caosong",
  "name": "曹松",
  "native": "舒州（今安徽潜山）人",
  "school": "无固定流派",
  "style": "沉郁悲慨",
  "status": "唐末进士，五老榜之一",
  "intro": "生卒年不详，约830—903年间在世。光化四年（901）进士，年七十余，与王希羽等四人同年登第，时号「五老榜」。",
  "representative": [
    "己亥岁"
  ],
  "sources": [
    {
      "source": "qts",
      "credibility": "B",
      "detail": "曹松小传"
    }
  ],
  "events": [
    {
      "id": "caosong-e1",
      "label": "进士及第",
      "year": 901,
      "loc": "changan",
      "kind": "exam",
      "detail": "光化四年进士及第，年七十余，号「五老榜」。",
      "credibility": "B",
      "sources": [
        {
          "source": "qts",
          "credibility": "B",
          "detail": "曹松小传"
        }
      ]
    }
  ]
},
{
  "id": "chenyulan",
  "name": "陈玉兰",
  "native": "不详",
  "school": "无固定流派",
  "style": "朴实深挚",
  "status": "唐末诗人（王驾之妻）",
  "intro": "生卒年不详，王驾之妻。《寄夫》通行题陈玉兰作，一作王驾《古意》，作者归属存疑。",
  "representative": [
    "寄夫"
  ],
  "sources": [
    {
      "source": "qts",
      "credibility": "D",
      "detail": "卷七九九·陈玉兰《寄夫》题注"
    }
  ],
  "events": []
},
{
  "id": "shenbin",
  "name": "沈彬",
  "native": "筠州高安（今江西高安）人",
  "school": "无固定流派",
  "style": "清苦可诵",
  "status": "唐末五代诗人",
  "intro": "生卒年不详，约唐末至南唐间在世。唐末乱离，后入南唐为秘书郎。",
  "representative": [
    "吊边人"
  ],
  "sources": [
    {
      "source": "qts",
      "credibility": "B",
      "detail": "沈彬小传"
    }
  ],
  "events": []
},
{
  "id": "zhaogu",
  "name": "赵嘏",
  "zi": "承祐",
  "native": "楚州山阳（今江苏淮安）人",
  "school": "无固定流派",
  "style": "清圆流美",
  "status": "会昌进士，世称赵渭南",
  "intro": "生卒年不详（约806—853）。会昌四年（844）进士。官渭南尉，世称「赵渭南」。「长笛一声人倚楼」传为绝唱。",
  "representative": [
    "江楼感旧"
  ],
  "sources": [
    {
      "source": "qts",
      "credibility": "B",
      "detail": "赵嘏小传"
    }
  ],
  "events": [
    {
      "id": "zhaogu-e1",
      "label": "进士及第",
      "year": 844,
      "loc": "changan",
      "kind": "exam",
      "detail": "会昌四年进士及第。",
      "credibility": "B",
      "sources": [
        {
          "source": "qts",
          "credibility": "B",
          "detail": "赵嘏小传"
        }
      ]
    }
  ]
},
{
  "id": "cuilu",
  "name": "崔橹",
  "native": "荆南（今湖北江陵）人",
  "school": "无固定流派",
  "style": "华艳工丽",
  "status": "唐末诗人",
  "intro": "生卒年不详，唐末人，大中间举进士（一说广明中）。《华清宫》三首传世。",
  "representative": [
    "华清宫"
  ],
  "sources": [
    {
      "source": "qts",
      "credibility": "B",
      "detail": "崔橹小传"
    }
  ],
  "events": []
}
];
