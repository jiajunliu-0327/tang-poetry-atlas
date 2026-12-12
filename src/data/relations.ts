import type { PoetRelation } from '../types';
import { R, REFS } from './helpers';

/**
 * 诗人关系网络
 * 原则：仅收录有文献依据或学界公认的交往关系；
 * 仅同时代而无交往记载者，以 contemporary 类型标注，不作虚构。
 */
export const RELATIONS: PoetRelation[] = [
  {
    id: 'rel-libai-dufu',
    a: 'libai', b: 'dufu', type: 'friendship',
    label: '挚友 · 天宝三载洛阳初会',
    evidence: '天宝三载（744）夏相遇于洛阳，同游梁宋、齐鲁，天宝四载秋分别于东鲁石门。杜甫《与李十二白同寻范十隐居》《春日忆李白》等诗为证。',
    credibility: 'A',
    sources: REFS(R('ywy', 'A', '《杜甫》'), R('dpsx', 'A', '年谱')),
  },
  {
    id: 'rel-libai-menghaoran',
    a: 'libai', b: 'menghaoran', type: 'friendship',
    label: '好友 · 江夏送别',
    evidence: '李白《黄鹤楼送孟浩然之广陵》《赠孟浩然》等诗为证，二人交往多见于开元年间。',
    credibility: 'B',
    sources: REFS(R('lbjz', 'B', '系年'), R('tsjs', 'B', '黄鹤楼送孟浩然之广陵条目')),
  },
  {
    id: 'rel-libai-hezhizhang',
    a: 'libai', b: 'hezhizhang', type: 'teacher',
    label: '知遇 · “谪仙人”之誉',
    evidence: '天宝初贺知章见李白诗，叹为“谪仙人”，解金龟换酒。《新唐书·李白传》有载。',
    credibility: 'B',
    sources: REFS(R('xts', 'B', '李白传'), R('tccz', 'B', '李白条')),
  },
  {
    id: 'rel-libai-gaoshi',
    a: 'libai', b: 'gaoshi', type: 'friendship',
    label: '同游 · 梁宋之会',
    evidence: '天宝三载秋与杜甫、高适同游梁宋（杜甫《遣怀》诗可证）。',
    credibility: 'B',
    sources: REFS(R('ywy', 'B', '《杜甫》'), R('dpsx', 'B', '年谱')),
  },
  {
    id: 'rel-libai-wangchangling',
    a: 'libai', b: 'wangchangling', type: 'literary',
    label: '文学交往 · 遥寄龙标',
    evidence: '王昌龄贬龙标尉，李白作《闻王昌龄左迁龙标遥有此寄》相赠。',
    credibility: 'B',
    sources: REFS(R('lbjz', 'B', '系年')),
  },
  {
    id: 'rel-dufu-gaoshi',
    a: 'dufu', b: 'gaoshi', type: 'friendship',
    label: '挚友 · 成都接济',
    evidence: '天宝三载相识；杜甫居成都期间，时任彭州、蜀州刺史的高适多有接济，杜甫《酬高使君相赠》等诗为证。',
    credibility: 'A',
    sources: REFS(R('dpsx', 'A', '年谱'), R('jts', 'A', '高适传')),
  },
  {
    id: 'rel-dufu-censen',
    a: 'dufu', b: 'censen', type: 'changhe',
    label: '同僚 · 谏官唱和',
    evidence: '至德年间同朝为谏官（岑参右补阙、杜甫左拾遗），岑参《寄左省杜拾遗》与杜甫《奉答岑参补阙见赠》唱和为证。',
    credibility: 'A',
    sources: REFS(R('dpsx', 'A', '卷六'), R('tccz', 'B', '岑参条')),
  },
  {
    id: 'rel-wangwei-menghaoran',
    a: 'wangwei', b: 'menghaoran', type: 'friendship',
    label: '挚友 · 并称“王孟”',
    evidence: '开元中孟浩然赴长安应试，与王维交游（孟浩然《留别王侍御维》等诗为证）。',
    credibility: 'A',
    sources: REFS(R('xts', 'B', '孟浩然传'), R('tsjs', 'B', '王孟并称说明')),
  },
  {
    id: 'rel-wangwei-chuguangxi',
    a: 'wangwei', b: 'chuguangxi', type: 'literary',
    label: '同僚 · 山水田园同道',
    evidence: '同为盛唐山水田园诗派成员，有交往记载，王维有诗赠储光羲。',
    credibility: 'B',
    sources: REFS(R('tsjs', 'B', '储光羲小传')),
  },
  {
    id: 'rel-menghaoran-wangchangling',
    a: 'menghaoran', b: 'wangchangling', type: 'friendship',
    label: '好友 · 襄阳相会',
    evidence: '开元二十八年王昌龄游襄阳，孟浩然相会欢饮，食鲜疾动而卒（《新唐书·孟浩然传》）。',
    credibility: 'A',
    sources: REFS(R('xts', 'A', '孟浩然传')),
  },
  {
    id: 'rel-gaoshi-censen',
    a: 'gaoshi', b: 'censen', type: 'literary',
    label: '并称“高岑”',
    evidence: '二人并为盛唐边塞诗代表，文学史并称“高岑”。',
    credibility: 'B',
    sources: REFS(R('tsjs', 'B', '高岑并称说明')),
  },
  {
    id: 'rel-baijuyi-yuanzhen',
    a: 'baijuyi', b: 'yuanzhen', type: 'changhe',
    label: '挚友 · 并称“元白”',
    evidence: '贞元十九年订交，唱和诗作数百篇，并倡新乐府运动。元稹《闻乐天授江州司马》、白居易《与元九书》等为证。',
    credibility: 'A',
    sources: REFS(R('jts', 'A', '白居易传'), R('bjyjc', 'A', '与元九书')),
  },
  {
    id: 'rel-baijuyi-liuyuxi',
    a: 'baijuyi', b: 'liuyuxi', type: 'changhe',
    label: '唱和 · 并称“刘白”',
    evidence: '宝历二年（826）扬州初逢唱和，晚年同居洛阳，唱和编为《刘白唱和集》。',
    credibility: 'A',
    sources: REFS(R('lywz', 'A', '酬乐天扬州初逢席上见赠笺证'), R('jts', 'A', '刘禹锡传')),
  },
  {
    id: 'rel-liuyuxi-liuzongyuan',
    a: 'liuyuxi', b: 'liuzongyuan', type: 'friendship',
    label: '挚友 · 同科同贬',
    evidence: '贞元九年同榜进士，同参永贞革新，同遭贬谪。柳宗元临终以遗稿托付刘禹锡，柳有《重别梦得》等诗。',
    credibility: 'A',
    sources: REFS(R('lszj', 'A', '刘禹锡序'), R('jts', 'A', '柳宗元传')),
  },
  {
    id: 'rel-hanyu-liuzongyuan',
    a: 'hanyu', b: 'liuzongyuan', type: 'literary',
    label: '古文运动盟友',
    evidence: '二人并倡古文运动，并称“韩柳”，书信往还论学论文。',
    credibility: 'A',
    sources: REFS(R('jts', 'A', '韩愈传'), R('lszj', 'B', '与韩愈论史官书等')),
  },
  {
    id: 'rel-hanyu-mengjiao',
    a: 'hanyu', b: 'mengjiao', type: 'friendship',
    label: '挚友 · 韩孟诗派',
    evidence: '韩愈《荐士》荐孟郊，二人诗派并称“韩孟”。',
    credibility: 'A',
    sources: REFS(R('jts', 'A', '孟郊传'), R('hjls', 'B', '荐士系年')),
  },
  {
    id: 'rel-hanyu-jiadao',
    a: 'hanyu', b: 'jiadao', type: 'teacher',
    label: '知遇 · “推敲”典故',
    evidence: '贾岛骑驴得句“僧敲月下门”，于“推”“敲”间未定，冲犯韩愈车骑，韩愈为定“敲”字。此典故载《唐诗纪事》等，或属传说。',
    credibility: 'C',
    sources: REFS(R('tccz', 'C', '贾岛条'), R('xts', 'B', '贾岛传')),
  },
  {
    id: 'rel-hanyu-lihe',
    a: 'hanyu', b: 'lihe', type: 'teacher',
    label: '知遇 · 《讳辩》力挺',
    evidence: '李贺以《雁门太守行》谒韩愈，大受赏识；后李贺因父讳不得举进士，韩愈作《讳辩》为之鸣不平。',
    credibility: 'A',
    sources: REFS(R('jts', 'A', '李贺传'), R('hjls', 'B', '讳辩系年')),
  },
  {
    id: 'rel-mengjiao-jiadao',
    a: 'mengjiao', b: 'jiadao', type: 'literary',
    label: '并称“郊寒岛瘦”',
    evidence: '二人诗风苦吟清寒，苏轼评“郊寒岛瘦”，文学史并称。',
    credibility: 'B',
    sources: REFS(R('tsjs', 'B', '郊寒岛瘦说明')),
  },
  {
    id: 'rel-zhangji-wangjian',
    a: 'zhangji', b: 'wangjian', type: 'changhe',
    label: '挚友 · 并称“张王”',
    evidence: '二人乐府并称“张王乐府”，唱和颇多。',
    credibility: 'B',
    sources: REFS(R('tsjs', 'B', '张王乐府说明')),
  },
  {
    id: 'rel-hanyu-zhangji',
    a: 'hanyu', b: 'zhangji', type: 'friendship',
    label: '挚友 · 水部唱和',
    evidence: '韩愈《早春呈水部张十八员外》等诗即赠张籍（张籍曾任水部员外郎）；《调张籍》或以李杜高境相劝勉（一说汴州时期指点张籍学诗之作）。',
    credibility: 'A',
    sources: REFS(R('hjls', 'B', '早春呈水部张十八员外系年')),
  },
  {
    id: 'rel-lishangyin-dumu',
    a: 'lishangyin', b: 'dumu', type: 'literary',
    label: '并称“小李杜”',
    evidence: '二人并为晚唐诗歌代表，文学史并称“小李杜”。李商隐有《杜司勋》赠杜牧，直接交往记载有限。',
    credibility: 'B',
    sources: REFS(R('lsjs', 'B', '杜司勋笺解'), R('tsjs', 'B', '小李杜并称说明')),
  },
  {
    id: 'rel-wentingyun-lishangyin',
    a: 'wentingyun', b: 'lishangyin', type: 'literary',
    label: '并称“温李”',
    evidence: '二人诗风皆丽，文学史并称“温李”。',
    credibility: 'B',
    sources: REFS(R('tsjs', 'B', '温李并称说明')),
  },
  {
    id: 'rel-pirixiu-luguimeng',
    a: 'pirixiu', b: 'luguimeng', type: 'changhe',
    label: '唱和 · 并称“皮陆”',
    evidence: '咸通中在苏州唱和，编为《松陵集》，世称“皮陆”。',
    credibility: 'A',
    sources: REFS(R('tccz', 'A', '皮日休条、陆龟蒙条')),
  },
  {
    id: 'rel-dufu-wangwei',
    a: 'dufu', b: 'wangwei', type: 'contemporary',
    label: '同朝诗人（直接交往记载有限）',
    evidence: '二人同时生活于长安诗坛，杜甫有《奉赠王中允维》赠王维，并对王维绘画有诗评（《解闷》），但密切交往记载有限，不宜推定深交。',
    credibility: 'B',
    sources: REFS(R('dpsx', 'B', '解闷诗注')),
  },
  {
    id: 'rel-huangchao-pirixiu',
    a: 'huangchao', b: 'pirixiu', type: 'contemporary',
    label: '同时代 · 皮日休曾入黄巢军',
    evidence: '皮日休约乾符末入黄巢军中，为翰林学士，后死因不明，诸说无确证。二人为同时代人，其余交往无史料记载。',
    credibility: 'B',
    sources: REFS(R('tccz', 'B', '卷八·皮日休条')),
  },
  {
    id: 'rel-liqiao-dushenyan',
    a: 'liqiao', b: 'dushenyan', type: 'literary',
    label: '并称 · 文章四友',
    evidence: '李峤与崔融、苏味道、杜审言并称「文章四友」，同为武后朝宫廷文学领袖。',
    credibility: 'A',
    sources: REFS(R('xts', 'A', '卷二〇一·杜审言传')),
  },
  {
    id: 'rel-lvwen-liuzongyuan',
    a: 'lvwen', b: 'liuzongyuan', type: 'friendship',
    label: '挚友 · 永贞革新同侪',
    evidence: '同为王叔文集团成员，贞元末共参革新，后同遭贬谪。吕温卒，柳宗元有《哭吕衡州》等诗文悼之。',
    credibility: 'A',
    sources: REFS(R('jts', 'A', '卷一三七·吕温传'), R('lszj', 'B', '哭吕衡州')),
  },
  {
    id: 'rel-lvwen-liuyuxi',
    a: 'lvwen', b: 'liuyuxi', type: 'friendship',
    label: '挚友 · 永贞革新同侪',
    evidence: '同为王叔文集团成员，交谊深厚。吕温卒，刘禹锡有《哭吕衡州时予方谪居》悼之。',
    credibility: 'B',
    sources: REFS(R('jts', 'B', '卷一三七·吕温传'), R('lywz', 'B', '哭吕衡州时予方谪居')),
  },
  {
    id: 'rel-chenyu-hanyu',
    a: 'chenyu', b: 'hanyu', type: 'contemporary',
    label: '同榜进士 · 龙虎榜',
    evidence: '贞元八年（792）与韩愈、李观等同年登第，时号「龙虎榜」。',
    credibility: 'B',
    sources: REFS(R('xts', 'B', '卷一七六·韩愈传')),
  },
  {
    id: 'rel-gaopian-huangchao',
    a: 'gaopian', b: 'huangchao', type: 'contemporary',
    label: '同时代 · 高骈拥兵不勤王',
    evidence: '黄巢陷长安时，高骈坐镇淮南，拥重兵而不勤王；二人为同时代人，其余交往无史料记载。',
    credibility: 'A',
    sources: REFS(R('zztj', 'A', '卷二五四')),
  },
  {
    id: 'rel-luoyin-luoye',
    a: 'luoyin', b: 'luoye', type: 'contemporary',
    label: '并称 · 三罗',
    evidence: '罗邺与罗隐、罗虬并称「三罗」，同为唐末诗人，屡举不第。',
    credibility: 'B',
    sources: REFS(R('qts', 'B', '罗邺小传')),
  },
  {
    id: 'rel-zhenggu-zhangqiao',
    a: 'zhenggu', b: 'zhangqiao', type: 'contemporary',
    label: '并称 · 咸通十哲',
    evidence: '郑谷、张乔与许棠等同为「咸通十哲」成员，唐末诗坛并称。',
    credibility: 'B',
    sources: REFS(R('qts', 'B', '郑谷小传')),
  },
  {
    id: 'rel-zuyong-wangwei',
    a: 'zuyong', b: 'wangwei', type: 'friendship',
    label: '挚友 · 王维赠诗',
    evidence: '王维《赠祖三咏》有「结交二十载，不得一日展」之句，又有《喜祖三至留宿》；二人同为洛阳人，交谊笃厚。',
    credibility: 'A',
    sources: REFS(R('wmjz', 'A', '赠祖三咏'), R('wmjz', 'B', '喜祖三至留宿')),
  },
{
  "id": "rel-dushenyan-dufu",
  "a": "dushenyan",
  "b": "dufu",
  "type": "relative",
  "label": "祖孙",
  "evidence": "杜审言为杜甫祖父，杜甫“诗是吾家事”之家学即源于审言。",
  "credibility": "A",
  "sources": [
    {
      "source": "jts",
      "credibility": "A",
      "detail": "杜甫传"
    },
    {
      "source": "dpsx",
      "credibility": "A",
      "detail": "年谱"
    }
  ]
},
{
  "id": "rel-shenquanqi-songzhiwen",
  "a": "shenquanqi",
  "b": "songzhiwen",
  "type": "literary",
  "label": "并称“沈宋”",
  "evidence": "二人并称“沈宋”，于律诗体制定型贡献卓著。",
  "credibility": "B",
  "sources": [
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "沈宋并称说明"
    }
  ]
},
{
  "id": "rel-zhangjiuling-wangwei",
  "a": "zhangjiuling",
  "b": "wangwei",
  "type": "teacher",
  "label": "知遇 · 献诗求荐",
  "evidence": "王维献诗张九龄求荐，受其赏识擢右拾遗（王维《献始兴公》）。",
  "credibility": "B",
  "sources": [
    {
      "source": "wmjz",
      "credibility": "B",
      "detail": "献始兴公系年"
    }
  ]
},
{
  "id": "rel-qianqi-lulun",
  "a": "qianqi",
  "b": "lulun",
  "type": "literary",
  "label": "并称“大历十才子”",
  "evidence": "钱起、卢纶、韩翃、司空曙等并称“大历十才子”。",
  "credibility": "B",
  "sources": [
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "大历十才子说明"
    }
  ]
},
{
  "id": "rel-lulun-sikongshu",
  "a": "lulun",
  "b": "sikongshu",
  "type": "literary",
  "label": "并称“大历十才子”",
  "evidence": "卢纶、司空曙与钱起等并称“大历十才子”。",
  "credibility": "B",
  "sources": [
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "大历十才子说明"
    }
  ]
},
{
  "id": "rel-lishen-baijuyi",
  "a": "lishen",
  "b": "baijuyi",
  "type": "literary",
  "label": "新乐府同道",
  "evidence": "李绅首作《新题乐府》二十首，元稹、白居易相继和作，为新乐府运动先声。",
  "credibility": "B",
  "sources": [
    {
      "source": "bjyjc",
      "credibility": "B",
      "detail": "新乐府序"
    }
  ]
}
];
