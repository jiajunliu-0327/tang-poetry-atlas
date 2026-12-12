import type { Ref } from '../types';
import { R, REFS } from './helpers';

/**
 * 诗人相遇（有史料依据的时空交点）
 * 仅收录有文献/学术依据的会面；用于轨迹播放时在相遇时空同时显示双方头像。
 */
export interface Meeting {
  id: string;
  poets: string[];
  year: number;
  yearEnd?: number;
  yearUncertain?: boolean;
  loc?: string;
  label: string;
  evidence: string;
  funFact?: string; // 彩蛋（亦取「喝彩」之意）
  credibility: 'A' | 'B' | 'C' | 'D';
  sources: Ref[];
}

export const MEETINGS: Meeting[] = [
  {
    id: 'm-libai-dufu-luoyang',
    poets: ['libai', 'dufu'],
    year: 744,
    loc: 'luoyang',
    label: '李杜初会于洛阳',
    evidence: '天宝三载（744）夏，李白与杜甫相遇于洛阳，结为挚友。杜甫《赠李白》二首作于相会后。闻一多《杜甫》考证，学界公认。',
    credibility: 'A',
    sources: REFS(R('ywy', 'A', '《杜甫》'), R('dpsx', 'A', '年谱')),
  },
  {
    id: 'm-libai-dufu-gaoshi-liangsong',
  funFact: '访名山、找仙人、采仙草、炼仙丹——三人自夏徂秋，蓬头垢面，一无所获。杜甫晚年忆及，犹觉好笑。',
    poets: ['libai', 'dufu', 'gaoshi'],
    year: 744,
    loc: 'suiyang',
    label: '李杜高适同游梁宋',
    evidence: '天宝三载秋，李白、杜甫、高适同游梁宋。杜甫《赠李白》「亦有梁宋游，方期拾瑶草」、晚年《遣怀》「忆与高李辈」可证。',
    credibility: 'B',
    sources: REFS(R('ywy', 'B', '《杜甫》'), R('dpsx', 'B', '年谱')),
  },
  {
    id: 'm-libai-dufu-shimen',
    poets: ['libai', 'dufu'],
    year: 745,
    loc: 'shimen',
    label: '李杜石门分别',
    evidence: '天宝四载秋，李白、杜甫分别于东鲁石门（李白《鲁郡东石门送杜二甫》可证），此后终生未再相见。',
    credibility: 'B',
    sources: REFS(R('ywy', 'B', '《杜甫》'), R('lbjz', 'B', '年谱')),
  },
  {
    id: 'm-libai-menghaoran-xiangyang',
    poets: ['libai', 'menghaoran'],
    year: 728,
    yearUncertain: true,
    loc: 'xiangyang',
    label: '李白访孟浩然于襄阳',
    evidence: '约开元十六年，李白游襄阳访孟浩然，作《赠孟浩然》「吾爱孟夫子」。',
    credibility: 'C',
    sources: [{ source: 'lbjz', credibility: 'C', detail: '系年' }, { source: 'tsjs', credibility: 'B', detail: '赠孟浩然条目' }],
  },
  {
    id: 'm-libai-menghaoran-huanghelou',
    poets: ['libai', 'menghaoran'],
    year: 728,
    yearUncertain: true,
    loc: 'huanghelou',
    label: '黄鹤楼送孟浩然之广陵',
    evidence: '约开元十六年，李白于江夏黄鹤楼送孟浩然东下扬州。',
    credibility: 'C',
    sources: REFS(R('lbjz', 'C', '系年'), R('tsjs', 'B', '黄鹤楼送孟浩然之广陵条目')),
  },
  {
    id: 'm-menghaoran-wangchangling-xiangyang',
  funFact: '王昌龄过襄阳，孟浩然背疽初愈，与之欢饮食鲜，旧疾复发而卒。老友之会，竟成永诀。',
    poets: ['menghaoran', 'wangchangling'],
    year: 740,
    loc: 'xiangyang',
    label: '襄阳相会（孟浩然卒）',
    evidence: '开元二十八年王昌龄游襄阳，与孟浩然相会欢饮，孟浩然食鲜疾动而卒（《新唐书·孟浩然传》）。',
    credibility: 'A',
    sources: REFS(R('xts', 'A', '孟浩然传')),
  },
  {
    id: 'm-baijuyi-yuanzhen-changan',
    poets: ['baijuyi', 'yuanzhen'],
    year: 803,
    loc: 'changan',
    label: '元白订交',
    evidence: '贞元十九年，白居易与元稹同授秘书省校书郎，订交，终身为挚友。',
    credibility: 'A',
    sources: REFS(R('jts', 'A', '白居易传'), R('jts', 'A', '元稹传')),
  },
  {
    id: 'm-baijuyi-liuyuxi-yangzhou',
    poets: ['baijuyi', 'liuyuxi'],
    year: 826,
    loc: 'yangzhou',
    label: '刘白扬州初逢',
    evidence: '宝历二年，刘禹锡、白居易初逢于扬州，白居易《醉赠刘二十八使君》与刘禹锡《酬乐天扬州初逢席上见赠》互答，开启“刘白”晚年交游。',
    credibility: 'A',
    sources: REFS(R('lywz', 'A', '酬乐天扬州初逢席上见赠笺证')),
  },
  {
    id: 'm-lihe-hanyu-changgu',
    poets: ['lihe', 'hanyu'],
    year: 809,
    yearUncertain: true,
    loc: 'yiyang',
    label: '韩愈皇甫湜过访昌谷',
    evidence: '约元和四年，韩愈、皇甫湜联骑过访昌谷，李贺作《高轩过》记之。',
    credibility: 'B',
    sources: [{ source: 'jts', credibility: 'B', detail: '李贺传' }, { source: 'tsjs', credibility: 'B', detail: '高轩过条目' }],
  },
  {
    id: 'm-lihe-hanyu-luoyang',
    poets: ['lihe', 'hanyu'],
    year: 806,
    yearUncertain: true,
    loc: 'luoyang',
    label: '李贺谒韩愈',
    evidence: '约元和初，李贺以《雁门太守行》谒韩愈，大受赏识。',
    credibility: 'C',
    sources: REFS(R('tsjs', 'C', '雁门太守行条目')),
  },
  {
    id: 'm-dufu-gaoshi-chengdu',
    poets: ['dufu', 'gaoshi'],
    year: 760,
    yearEnd: 764,
    loc: 'chengdu',
    label: '杜甫高适成都交往',
    evidence: '杜甫居成都期间，时任彭州、蜀州刺史的高适多有接济，杜甫《酬高使君相赠》「故人供禄米」为证。',
    credibility: 'A',
    sources: REFS(R('dpsx', 'A', '年谱'), R('jts', 'A', '高适传')),
  },
  {
    id: 'm-dufu-censen-changan',
    poets: ['dufu', 'censen'],
    year: 757,
    yearEnd: 758,
    loc: 'changan',
    label: '杜甫岑参同朝为谏官',
    evidence: '至德年间岑参任右补阙、杜甫任左拾遗，唱和赠答：岑参《寄左省杜拾遗》与杜甫《奉答岑参补阙见赠》互答可证。',
    credibility: 'A',
    sources: REFS(R('dpsx', 'A', '卷六'), R('tccz', 'B', '岑参条')),
  },
  {
    id: 'm-wangwei-menghaoran-changan',
    poets: ['wangwei', 'menghaoran'],
    year: 728,
    yearUncertain: true,
    loc: 'changan',
    label: '王维孟浩然长安交游',
    evidence: '开元中孟浩然赴长安应试，与王维交游：孟浩然《留别王侍御维》与王维《送孟六归襄阳》互为赠答。',
    credibility: 'B',
    sources: REFS(R('xts', 'B', '孟浩然传'), R('tsjs', 'B', '王孟并称说明')),
  },
  {
    id: 'm-jiadao-hanyu-changan',
  funFact: '贾岛骑驴斟酌「推」「敲」二字，不觉冲撞韩愈车驾。韩愈沉吟良久，曰：「敲」字佳。一桩诗坛公案，遂成千古字眼。',
    poets: ['jiadao', 'hanyu'],
    year: 811,
    yearUncertain: true,
    loc: 'changan',
    label: '“推敲”相逢',
    evidence: '贾岛骑驴得句“僧敲月下门”，与韩愈车骑相逢于长安，韩愈为定“敲”字。此典故或属传说。',
    credibility: 'C',
    sources: REFS(R('tccz', 'C', '贾岛条'), R('xts', 'B', '贾岛传')),
  },
  {
    id: 'm-zuyong-wangwei-changan',
    poets: ['zuyong', 'wangwei'],
    year: 735,
    yearUncertain: true,
    loc: 'changan',
    label: '祖咏与王维长安交游',
    evidence: '约开元中祖咏客长安，与王维交游，王维有《喜祖三至留宿》。',
    credibility: 'B',
    sources: REFS(R('wmjz', 'B', '喜祖三至留宿')),
  },
];
