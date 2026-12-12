import type { Poet } from '../../types';
import { R, REFS } from '../helpers';

/** 中唐诗人 */
export const ZHONG_POETS: Poet[] = [
  {
    id: 'baijuyi',
    name: '白居易',
    zi: '乐天',
    hao: '香山居士、醉吟先生',
    born: 772,
    died: 846,
    native: '祖籍太原，新郑（今河南新郑）人',
    birthplaceLoc: 'xinzheng',
    deathplaceLoc: 'luoyang',
    school: '新乐府运动领袖',
    style: '平易通俗，情真意切',
    status: '与元稹并称“元白”，与刘禹锡并称“刘白”',
    intro: '中唐新乐府运动领袖。元和十年贬江州司马，作《琵琶行》。历任杭州、苏州刺史，晚年以太子宾客分司东都，居洛阳履道里，自号香山居士。',
    representative: ['琵琶行', '长恨歌', '赋得古原草送别', '钱塘湖春行'],
    sources: REFS(R('jts', 'A', '卷一六六·白居易传'), R('xts', 'A', '卷一一九·白居易传'), R('bjyjc', 'B', '年谱')),
    events: [
      { id: 'baijuyi-e1', label: '出生', year: 772, loc: 'xinzheng', kind: 'birth', detail: '大历七年生于新郑。', credibility: 'A', sources: REFS(R('jts', 'A', '白居易传')) },
      { id: 'baijuyi-e2', label: '避乱越中', year: 787, yearUncertain: true, loc: 'yuezhou', kind: 'travel', detail: '约贞元三年避乱越中。', credibility: 'C', sources: REFS(R('bjyjc', 'C', '年谱')) },
      { id: 'baijuyi-e3', label: '进士及第', year: 800, loc: 'changan', kind: 'exam', detail: '贞元十六年进士及第。', credibility: 'A', sources: REFS(R('jts', 'A', '白居易传')) },
      { id: 'baijuyi-e4', label: '与元稹订交', year: 803, loc: 'changan', kind: 'meeting', detail: '贞元十九年与元稹同授秘书省校书郎，订交，终身为挚友。', credibility: 'A', sources: REFS(R('jts', 'A', '白居易传'), R('xts', 'A', '元稹传')) },
      { id: 'baijuyi-e5', label: '任盩厔县尉，作《长恨歌》', year: 806, loc: 'zhouzhi', kind: 'office', detail: '元和元年授盩厔县尉。冬，与陈鸿等游仙游寺，作《长恨歌》。', credibility: 'B', sources: REFS(R('bjyjc', 'B', '长恨歌编年')) },
      { id: 'baijuyi-e6', label: '拜左拾遗', year: 808, loc: 'changan', kind: 'office', detail: '元和三年拜左拾遗，直言敢谏，倡新乐府。', credibility: 'A', sources: REFS(R('jts', 'A', '白居易传')) },
      { id: 'baijuyi-e7', label: '贬江州司马', year: 815, loc: 'jiangzhou', kind: 'exile', detail: '元和十年因宰相武元衡遇刺上书言事，贬江州司马。', credibility: 'A', sources: REFS(R('jts', 'A', '白居易传'), R('zztj', 'A', '卷二三九')) },
      { id: 'baijuyi-e8', label: '作《琵琶行》', year: 816, loc: 'jiangzhou', kind: 'other', detail: '元和十一年秋，浔阳江头送客，作《琵琶行》。', credibility: 'A', sources: REFS(R('bjyjc', 'A', '琵琶行序')) },
      { id: 'baijuyi-e9', label: '移忠州刺史', year: 818, loc: 'zhongzhou', kind: 'office', detail: '元和十三年移忠州刺史。', credibility: 'A', sources: REFS(R('jts', 'A', '白居易传')) },
      { id: 'baijuyi-e10', label: '出任杭州刺史', year: 822, loc: 'hangzhou', kind: 'office', detail: '长庆二年出为杭州刺史，浚治西湖。', credibility: 'A', sources: REFS(R('jts', 'A', '白居易传')) },
      { id: 'baijuyi-e11', label: '任苏州刺史', year: 826, loc: 'suzhou', kind: 'office', detail: '宝历二年改苏州刺史。', credibility: 'A', sources: REFS(R('jts', 'A', '白居易传')) },
      { id: 'baijuyi-e12', label: '扬州初逢刘禹锡', year: 826, loc: 'yangzhou', kind: 'meeting', detail: '宝历二年归洛途中，与刘禹锡相遇于扬州，作《醉赠刘二十八使君》，刘禹锡以《酬乐天扬州初逢席上见赠》相和。', credibility: 'A', sources: REFS(R('lywz', 'A', '酬乐天扬州初逢席上见赠笺证')) },
      { id: 'baijuyi-e13', label: '分司东都，居洛阳', year: 829, loc: 'luoyang', kind: 'residence', detail: '大和三年以太子宾客分司东都，居洛阳履道里，自号香山居士。', credibility: 'A', sources: REFS(R('jts', 'A', '白居易传')) },
      { id: 'baijuyi-e14', label: '以刑部尚书致仕', year: 842, loc: 'luoyang', kind: 'office', detail: '会昌二年以刑部尚书致仕。', credibility: 'A', sources: REFS(R('jts', 'A', '白居易传')) },
      { id: 'baijuyi-e840b', label: '作《梦微之》悼元稹', year: 840, loc: 'luoyang', kind: 'meeting', detail: '元稹卒后九年，作《梦微之》「君埋泉下泥销骨，我寄人间雪满头」。', credibility: 'B', sources: [R('bjyjc', 'B', '系年')] },
      { id: 'baijuyi-e15', label: '卒于洛阳', year: 846, loc: 'luoyang', kind: 'death', detail: '会昌六年卒于洛阳，年七十五，葬龙门香山。', credibility: 'A', sources: REFS(R('jts', 'A', '白居易传')) },
    ],
  },
  {
    id: 'yuanzhen',
    name: '元稹',
    zi: '微之',
    born: 779,
    died: 831,
    native: '祖籍洛阳，长安人',
    birthplaceLoc: 'changan',
    deathplaceLoc: 'ezhou',
    school: '新乐府运动',
    style: '艳诗与悼亡诗尤工',
    status: '与白居易并称“元白”',
    intro: '与白居易同倡新乐府运动，并称“元白”。曾官至宰相，旋出为地方大吏。悼亡诗《离思》传诵千古。',
    representative: ['离思', '行宫', '闻乐天授江州司马'],
    sources: REFS(R('jts', 'A', '卷一六六·元稹传'), R('xts', 'A', '卷一七四·元稹传')),
    events: [
      { id: 'yuanzhen-e1', label: '出生', year: 779, loc: 'changan', kind: 'birth', detail: '大历十四年生于长安。', credibility: 'A', sources: REFS(R('jts', 'A', '元稹传')) },
      { id: 'yuanzhen-e2', label: '明经及第', year: 793, loc: 'changan', kind: 'exam', detail: '贞元九年十五岁明经及第。', credibility: 'B', sources: REFS(R('jts', 'B', '元稹传')) },
      { id: 'yuanzhen-e3', label: '与白居易订交', year: 803, loc: 'changan', kind: 'meeting', detail: '贞元十九年与白居易同授校书郎，订交。', credibility: 'A', sources: REFS(R('jts', 'A', '元稹传')) },
      { id: 'yuanzhen-e4', label: '举制科第一，拜左拾遗', year: 806, loc: 'changan', kind: 'exam', detail: '元和元年举才识兼茂明于体用科第一，拜左拾遗。', credibility: 'A', sources: REFS(R('jts', 'A', '元稹传')) },
      { id: 'yuanzhen-e5', label: '贬江陵士曹参军', year: 810, loc: 'jiangling', kind: 'exile', detail: '元和五年因与宦官争厅事，贬江陵士曹参军。', credibility: 'A', sources: REFS(R('jts', 'A', '元稹传')) },
      { id: 'yuanzhen-e6', label: '任通州司马', year: 815, loc: 'tongzhou', kind: 'exile', detail: '元和十年转通州司马。是年闻白居易贬江州，作《闻乐天授江州司马》。', credibility: 'A', sources: REFS(R('jts', 'A', '元稹传'), R('bjyjc', 'A', '年谱')) },
      { id: 'yuanzhen-e7', label: '拜相，旋罢', year: 822, loc: 'changan', kind: 'office', detail: '长庆二年同平章事，居相位三月，出为同州刺史。', credibility: 'A', sources: REFS(R('jts', 'A', '元稹传')) },
      { id: 'yuanzhen-e8', label: '浙东观察使', year: 824, loc: 'yuezhou', kind: 'office', detail: '长庆四年任浙东观察使，治越州。', credibility: 'A', sources: REFS(R('jts', 'A', '元稹传')) },
      { id: 'yuanzhen-e9', label: '武昌军节度使', year: 829, loc: 'ezhou', kind: 'office', detail: '大和三年任武昌军节度使。', credibility: 'A', sources: REFS(R('jts', 'A', '元稹传')) },
      { id: 'yuanzhen-e10', label: '卒于武昌', year: 831, loc: 'ezhou', kind: 'death', detail: '大和五年卒于武昌任所，年五十三。', credibility: 'A', sources: REFS(R('jts', 'A', '元稹传')) },
    ],
  },
  {
    id: 'hanyu',
    name: '韩愈',
    zi: '退之',
    hao: '昌黎先生',
    aliases: ['韩昌黎', '韩文公'],
    born: 768,
    died: 824,
    native: '河阳（今河南孟州）人，郡望昌黎',
    birthplaceLoc: 'heyang',
    deathplaceLoc: 'changan',
    school: '古文运动领袖、韩孟诗派',
    style: '奇崛雄豪，以文为诗',
    status: '“唐宋八大家”之首',
    intro: '古文运动领袖，与柳宗元并称“韩柳”。诗开“韩孟诗派”，风格奇崛。元和十四年谏迎佛骨，贬潮州。官终吏部侍郎。',
    representative: ['左迁至蓝关示侄孙湘', '早春呈水部张十八员外'],
    sources: REFS(R('jts', 'A', '卷一六〇·韩愈传'), R('xts', 'A', '卷一七六·韩愈传'), R('hjls', 'B', '年谱')),
    events: [
      { id: 'hanyu-e1', label: '出生', year: 768, loc: 'heyang', kind: 'birth', detail: '大历三年生于河阳。', credibility: 'A', sources: REFS(R('jts', 'A', '韩愈传')) },
      { id: 'hanyu-e2', label: '入长安求仕', year: 787, loc: 'changan', kind: 'travel', detail: '贞元三年赴长安应举。', credibility: 'C', sources: REFS(R('hjls', 'C', '年谱')) },
      { id: 'hanyu-e2b', label: '随兄避乱宣城', year: 786, yearUncertain: true, loc: 'xuanzhou', kind: 'residence', detail: '约贞元二年随兄韩会避乱宣城，寓居读书。', credibility: 'C', sources: REFS(R('hjls', 'C', '年谱')) },
      { id: 'hanyu-e3', label: '进士及第', year: 792, loc: 'changan', kind: 'exam', detail: '贞元八年进士及第。', credibility: 'A', sources: REFS(R('jts', 'A', '韩愈传')) },
      { id: 'hanyu-e806b', label: '作《醉留东野》', year: 806, loc: 'changan', kind: 'meeting', detail: '孟郊离京，作《醉留东野》「吾愿身为云，东野变为龙」。', credibility: 'C', sources: [R('hjls', 'C', '醉留东野系年')] },
      { id: 'hanyu-e4', label: '贬阳山令', year: 803, kind: 'exile', detail: '贞元十九年任监察御史，上《论天旱人饥状》，贬阳山令（今广东阳山）。', credibility: 'A', sources: REFS(R('jts', 'A', '韩愈传')) },
      { id: 'hanyu-e4b', label: '佐汴州董晋幕', year: 796, yearUncertain: true, loc: 'bianzhou', kind: 'office', detail: '约贞元十二年入宣武节度使董晋汴州幕府。', credibility: 'B', sources: REFS(R('hjls', 'B', '年谱')) },
      { id: 'hanyu-e4c', label: '佐徐州张建封幕', year: 799, yearUncertain: true, loc: 'xuzhou', kind: 'office', detail: '约贞元十五年入徐泗濠节度使张建封幕府。', credibility: 'B', sources: REFS(R('hjls', 'B', '年谱')) },
      { id: 'hanyu-e4d', label: '知制诰', year: 813, yearUncertain: true, loc: 'changan', kind: 'office', detail: '约元和八年以考功郎中知制诰。', credibility: 'B', sources: REFS(R('hjls', 'B', '年谱')) },
      { id: 'hanyu-e4e', label: '任中书舍人', year: 815, yearUncertain: true, loc: 'changan', kind: 'office', detail: '约元和十年迁中书舍人。', credibility: 'B', sources: REFS(R('hjls', 'B', '年谱')) },
      { id: 'hanyu-e5', label: '随裴度平淮西', year: 817, loc: 'changan', kind: 'war', detail: '元和十二年随宰相裴度征淮西吴元济，作《平淮西碑》。', credibility: 'A', sources: REFS(R('jts', 'A', '韩愈传')) },
      { id: 'hanyu-e6', label: '谏迎佛骨，贬潮州', year: 819, loc: 'chaozhou', kind: 'exile', detail: '元和十四年上《论佛骨表》谏迎佛骨，触怒宪宗，贬潮州刺史。途中作《左迁至蓝关示侄孙湘》。', credibility: 'A', sources: REFS(R('jts', 'A', '韩愈传'), R('zztj', 'A', '卷二四〇')) },
      { id: 'hanyu-e7', label: '移袁州刺史', year: 820, kind: 'office', detail: '元和十五年移袁州刺史（今江西宜春）。', credibility: 'A', sources: REFS(R('jts', 'A', '韩愈传')) },
      { id: 'hanyu-e7b', label: '任国子祭酒', year: 821, yearUncertain: true, loc: 'changan', kind: 'office', detail: '长庆元年还京，任国子祭酒。', credibility: 'B', sources: REFS(R('jts', 'B', '韩愈传')) },
      { id: 'hanyu-e7c', label: '宣慰镇州', year: 822, loc: 'zhenzhou', kind: 'office', detail: '长庆二年以兵部侍郎宣慰镇州王庭凑军，危言折之。', credibility: 'A', sources: REFS(R('jts', 'A', '韩愈传')) },
      { id: 'hanyu-e8', label: '官终吏部侍郎', year: 823, loc: 'changan', kind: 'office', detail: '长庆三年为吏部侍郎。', credibility: 'A', sources: REFS(R('jts', 'A', '韩愈传')) },
      { id: 'hanyu-e9', label: '卒于长安', year: 824, loc: 'changan', kind: 'death', detail: '长庆四年卒于长安，年五十七，谥“文”。', credibility: 'A', sources: REFS(R('jts', 'A', '韩愈传')) },
    ],
  },
  {
    id: 'liuzongyuan',
    name: '柳宗元',
    zi: '子厚',
    hao: '柳河东、柳柳州',
    born: 773,
    died: 819,
    native: '河东（今山西运城）人，生于长安',
    birthplaceLoc: 'changan',
    deathplaceLoc: 'liuzhou',
    school: '古文运动',
    style: '简古澹泊，山水诗峻洁',
    status: '“唐宋八大家”之一，与韩愈并称“韩柳”',
    intro: '永贞革新失败后贬永州司马十年，再贬柳州刺史，卒于任上。《江雪》为千古绝唱。',
    representative: ['江雪', '登柳州城楼寄漳汀封连四州刺史'],
    sources: REFS(R('jts', 'A', '卷一六〇·柳宗元传'), R('xts', 'A', '卷一六八·柳宗元传'), R('lszj', 'B', '年谱')),
    events: [
      { id: 'liuzongyuan-e1', label: '出生', year: 773, loc: 'changan', kind: 'birth', detail: '大历八年生于长安。', credibility: 'A', sources: REFS(R('jts', 'A', '柳宗元传')) },
      { id: 'liuzongyuan-e2', label: '进士及第', year: 793, loc: 'changan', kind: 'exam', detail: '贞元九年进士及第。', credibility: 'A', sources: REFS(R('jts', 'A', '柳宗元传')) },
      { id: 'liuzongyuan-e3', label: '参与永贞革新', year: 805, loc: 'changan', kind: 'office', detail: '永贞元年参与王叔文集团革新，官礼部员外郎。', credibility: 'A', sources: REFS(R('jts', 'A', '柳宗元传')) },
      { id: 'liuzongyuan-e2b', label: '中博学宏词科，任集贤殿正字', year: 796, yearUncertain: true, loc: 'changan', kind: 'exam', detail: '约贞元十二年举博学宏词科，任集贤殿书院正字。', credibility: 'B', sources: REFS(R('jts', 'B', '柳宗元传')) },
      { id: 'liuzongyuan-e2c', label: '任蓝田尉', year: 801, yearUncertain: true, loc: 'lantian', kind: 'office', detail: '约贞元十七年任蓝田尉。', credibility: 'B', sources: REFS(R('lszj', 'B', '年谱')) },
      { id: 'liuzongyuan-e2d', label: '任监察御史里行', year: 803, yearUncertain: true, loc: 'changan', kind: 'office', detail: '约贞元十九年任监察御史里行，结识刘禹锡等。', credibility: 'B', sources: REFS(R('jts', 'B', '柳宗元传')) },
      { id: 'liuzongyuan-e5b', label: '永州作《江雪》', year: 810, yearUncertain: true, loc: 'yongzhou', kind: 'other', detail: '约元和五年在永州作《江雪》。', credibility: 'C', sources: REFS(R('lszj', 'C', '江雪系年')) },
      { id: 'liuzongyuan-e4', label: '贬永州司马', year: 805, loc: 'yongzhou', kind: 'exile', detail: '革新失败，贬邵州刺史，再贬永州司马。', credibility: 'A', sources: REFS(R('jts', 'A', '柳宗元传'), R('zztj', 'A', '卷二三六')) },
      { id: 'liuzongyuan-e5', label: '永州十年，作《江雪》', year: 805, yearEnd: 815, loc: 'yongzhou', kind: 'residence', detail: '居永州十年，《江雪》约作于此期。', credibility: 'B', sources: REFS(R('lszj', 'B', '江雪系年')) },
      { id: 'liuzongyuan-e6', label: '再贬柳州刺史', year: 815, loc: 'liuzhou', kind: 'exile', detail: '元和十年奉诏回京，又出为柳州刺史。到任后作《登柳州城楼寄漳汀封连四州刺史》。', credibility: 'A', sources: REFS(R('jts', 'A', '柳宗元传')) },
      { id: 'liuzongyuan-e815b', label: '衡阳分路作《重别梦得》', year: 815, loc: 'hengzhou', kind: 'meeting', detail: '与刘禹锡分路赴柳、连二州，作《重别梦得》「晚岁当为邻舍翁」。', credibility: 'B', sources: [R('lszj', 'B', '系年')] },
      { id: 'liuzongyuan-e7', label: '卒于柳州', year: 819, loc: 'liuzhou', kind: 'death', detail: '元和十四年卒于柳州刺史任上，年四十七，人称“柳柳州”。', credibility: 'A', sources: REFS(R('jts', 'A', '柳宗元传')) },
    ],
  },
  {
    id: 'liuyuxi',
  funFact: '刘禹锡两游玄都观，两度赋诗讥时：「尽是刘郎去后栽」「前度刘郎今又来」。诗中一「刘郎」，宦海几沉浮。',
    name: '刘禹锡',
    zi: '梦得',
    hao: '诗豪',
    born: 772,
    died: 842,
    native: '洛阳（今河南洛阳）人，一说彭城',
    deathplaceLoc: 'luoyang',
    school: '新乐府运动同道',
    style: '刚健豪宕，深于哲理',
    status: '与柳宗元并称“刘柳”，与白居易并称“刘白”',
    intro: '永贞革新失败后贬朗州十年，复因诗获罪，贬连州，辗转夔州、和州。晚年与白居易唱和，号“诗豪”。',
    representative: ['酬乐天扬州初逢席上见赠', '乌衣巷', '竹枝词'],
    sources: REFS(R('jts', 'A', '卷一六〇·刘禹锡传'), R('xts', 'A', '卷一六八·刘禹锡传'), R('lywz', 'B', '年谱')),
    events: [
      { id: 'liuyuxi-e1', label: '出生', year: 772, kind: 'birth', detail: '大历七年生，籍贯洛阳（一说彭城）。', credibility: 'B', sources: REFS(R('jts', 'B', '刘禹锡传')) },
      { id: 'liuyuxi-e2', label: '进士及第', year: 793, loc: 'changan', kind: 'exam', detail: '贞元九年进士及第，与柳宗元同榜。', credibility: 'A', sources: REFS(R('jts', 'A', '刘禹锡传')) },
      { id: 'liuyuxi-e3', label: '参与永贞革新', year: 805, loc: 'changan', kind: 'office', detail: '永贞元年参与王叔文集团革新，官屯田员外郎。', credibility: 'A', sources: REFS(R('jts', 'A', '刘禹锡传')) },
      { id: 'liuyuxi-e4', label: '贬朗州司马', year: 805, loc: 'langzhouh', kind: 'exile', detail: '革新失败，贬朗州司马，居十年。', credibility: 'A', sources: REFS(R('jts', 'A', '刘禹锡传')) },
      { id: 'liuyuxi-e5', label: '因《看花诗》再贬连州', year: 815, loc: 'lianzhou', kind: 'exile', detail: '元和十年回京，因《元和十年自朗州至京戏赠看花诸君子》诗再贬连州刺史。', credibility: 'A', sources: REFS(R('jts', 'A', '刘禹锡传')) },
      { id: 'liuyuxi-e815b', label: '与柳宗元衡阳分路', year: 815, loc: 'hengzhou', kind: 'meeting', detail: '与柳宗元分路赴连、柳二州，柳宗元作《重别梦得》相赠。', credibility: 'B', sources: [R('lywz', 'B', '重别梦得笺证')] },
      { id: 'liuyuxi-e6', label: '转夔州刺史', year: 819, loc: 'kuizhou', kind: 'office', detail: '元和十四年转夔州刺史，作《竹枝词》。', credibility: 'A', sources: REFS(R('jts', 'A', '刘禹锡传')) },
      { id: 'liuyuxi-e7', label: '任和州刺史，途经西塞山作《西塞山怀古》', year: 824, loc: 'hezhou', kind: 'office', detail: '长庆四年由夔州调任和州刺史，沿江东下途经西塞山，作《西塞山怀古》。', credibility: 'A', sources: REFS(R('jts', 'A', '刘禹锡传'), R('lywz', 'B', '西塞山怀古系年')) },
      { id: 'liuyuxi-e8', label: '扬州初逢白居易', year: 826, loc: 'yangzhou', kind: 'meeting', detail: '宝历二年罢和州归洛，与白居易相遇于扬州，作《酬乐天扬州初逢席上见赠》。', credibility: 'A', sources: REFS(R('lywz', 'A', '酬乐天扬州初逢席上见赠笺证')) },
      { id: 'liuyuxi-e9', label: '任苏州刺史', year: 831, yearUncertain: true, loc: 'suzhou', kind: 'office', detail: '约大和五年出为苏州刺史。', credibility: 'B', sources: REFS(R('jts', 'B', '刘禹锡传')) },
      { id: 'liuyuxi-e10', label: '分司东都', year: 836, loc: 'luoyang', kind: 'office', detail: '开成元年以太子宾客分司东都，与白居易唱和。', credibility: 'A', sources: REFS(R('jts', 'A', '刘禹锡传')) },
      { id: 'liuyuxi-e11', label: '卒于洛阳', year: 842, loc: 'luoyang', kind: 'death', detail: '会昌二年卒于洛阳，年七十一。', credibility: 'A', sources: REFS(R('jts', 'A', '刘禹锡传')) },
    ],
  },
  {
    id: 'mengjiao',
    name: '孟郊',
    zi: '东野',
    born: 751,
    died: 814,
    native: '湖州武康（今浙江德清）人',
    school: '韩孟诗派',
    style: '苦吟奇涩，深情哀感',
    status: '与贾岛并称“郊寒岛瘦”',
    intro: '韩孟诗派代表。四十六岁始中进士，作《登科后》。任溧阳尉时迎母就养，作《游子吟》。',
    representative: ['游子吟', '登科后'],
    sources: REFS(R('jts', 'B', '卷一六〇·孟郊传'), R('xts', 'B', '卷一七六·孟郊传')),
    events: [
      { id: 'mengjiao-e1', label: '出生', year: 751, loc: 'huzhou', kind: 'birth', detail: '天宝十载生于湖州武康。', credibility: 'B', sources: REFS(R('jts', 'B', '孟郊传')) },
      { id: 'mengjiao-e2', label: '进士及第，作《登科后》', year: 796, loc: 'changan', kind: 'exam', detail: '贞元十二年四十六岁进士及第，作《登科后》。', credibility: 'B', sources: REFS(R('jts', 'B', '孟郊传')) },
      { id: 'mengjiao-e1b', label: '隐居嵩山', year: 786, yearUncertain: true, loc: 'songshan', kind: 'residence', detail: '约贞元初隐居嵩山，与李翱等交游。', credibility: 'C', sources: REFS(R('tsjs', 'C', '孟郊小传')) },
      { id: 'mengjiao-e1c', label: '应举不第', year: 791, yearUncertain: true, loc: 'changan', kind: 'exam', detail: '约贞元七年应进士举不第。', credibility: 'C', sources: REFS(R('tsjs', 'C', '孟郊小传')) },
      { id: 'mengjiao-e3', label: '任溧阳尉，作《游子吟》', year: 806, yearUncertain: true, loc: 'liyang', kind: 'office', detail: '约元和初任溧阳尉，迎母溧上，《游子吟》约作于此时。', credibility: 'C', sources: REFS(R('tsjs', 'C', '游子吟条目')) },
      { id: 'mengjiao-e4', label: '随郑余庆赴兴元', year: 813, yearUncertain: true, loc: 'hanzhong', kind: 'office', detail: '约元和八年郑余庆奏为水陆转运判官。', credibility: 'B', sources: REFS(R('jts', 'B', '孟郊传')) },
      { id: 'mengjiao-e5', label: '暴卒于赴任途中', year: 814, loc: 'guozhou', kind: 'death', detail: '元和九年赴兴元任途中，暴卒于阌乡（今河南灵宝西）。', credibility: 'B', sources: REFS(R('jts', 'B', '孟郊传')) },
    ],
  },
  {
    id: 'jiadao',
    name: '贾岛',
    zi: '浪仙（一作阆仙）',
    born: 779,
    died: 843,
    native: '范阳（今河北涿州）人',
    school: '韩孟诗派',
    style: '苦吟清瘦，“郊寒岛瘦”',
    status: '“苦吟”诗人的代表',
    intro: '早年出家为僧，法号无本，后还俗。以苦吟著称，“推敲”典故即出于其《题李凝幽居》。',
    representative: ['寻隐者不遇', '题李凝幽居'],
    sources: REFS(R('xts', 'B', '卷一七六·贾岛传'), R('tccz', 'B', '卷五')),
    events: [
      { id: 'jiadao-e1', label: '出生', year: 779, loc: 'youzhou', kind: 'birth', detail: '大历十四年生于范阳（今河北涿州一带）。', credibility: 'B', sources: REFS(R('xts', 'B', '贾岛传')) },
      { id: 'jiadao-e2', label: '出家为僧', year: 800, yearUncertain: true, loc: 'youzhou', kind: 'other', detail: '早年出家为僧，法号无本。', credibility: 'C', sources: REFS(R('xts', 'C', '贾岛传')) },
      { id: 'jiadao-e3', label: '谒韩愈于长安', year: 811, yearUncertain: true, loc: 'changan', kind: 'meeting', detail: '约元和六年在长安谒韩愈，受赏识，还俗应举。', credibility: 'B', sources: REFS(R('xts', 'B', '贾岛传')) },
      { id: 'jiadao-e3b', label: '还俗应举', year: 816, yearUncertain: true, loc: 'changan', kind: 'exam', detail: '约元和十一年还俗应进士举。', credibility: 'C', sources: REFS(R('xts', 'C', '贾岛传')) },
      { id: 'jiadao-e3c', label: '屡试不第', year: 825, yearUncertain: true, loc: 'changan', kind: 'exam', detail: '宝历前后屡试不第，苦吟以自遣。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷五')) },
      { id: 'jiadao-e4', label: '任长江县主簿', year: 837, loc: 'pengxi', kind: 'office', detail: '开成二年任普州长江县主簿。', credibility: 'B', sources: REFS(R('xts', 'B', '贾岛传')) },
      { id: 'jiadao-e5', label: '卒于普州', year: 843, loc: 'anyue', kind: 'death', detail: '会昌三年卒于普州官舍。', credibility: 'B', sources: REFS(R('xts', 'B', '贾岛传')) },
    ],
  },
  {
    id: 'zhangji',
    name: '张籍',
    zi: '文昌',
    born: 766,
    died: 830,
    bornUncertain: true,
    diedUncertain: true,
    native: '和州乌江（今安徽和县）人',
    school: '张王乐府',
    style: '乐府平易深刻',
    status: '与王建并称“张王”',
    intro: '与王建并称“张王”，乐府诗反映民生疾苦，开新乐府先声。官终国子司业。',
    representative: ['秋思'],
    sources: REFS(R('jts', 'C', '卷一六〇·张籍传'), R('xts', 'C', '卷一七六·张籍传')),
    events: [
      { id: 'zhangji-e1', label: '出生', year: 766, yearUncertain: true, loc: 'hezhou', kind: 'birth', detail: '约大历元年生于和州乌江。', credibility: 'C', sources: REFS(R('jts', 'C', '张籍传')) },
      { id: 'zhangji-e2', label: '进士及第', year: 798, loc: 'changan', kind: 'exam', detail: '贞元十五年进士及第。', credibility: 'B', sources: REFS(R('jts', 'B', '张籍传')) },
      { id: 'zhangji-e1b', label: '与王建订交', year: 785, yearUncertain: true, kind: 'meeting', detail: '约贞元初与王建结识订交，后并称“张王”。', credibility: 'C', sources: REFS(R('tsjs', 'C', '张王乐府说明')) },
      { id: 'zhangji-e2b', label: '与韩愈订交', year: 800, yearUncertain: true, loc: 'changan', kind: 'meeting', detail: '约贞元末与韩愈订交，韩愈《此日足可惜赠张籍》即赠之。', credibility: 'B', sources: REFS(R('hjls', 'B', '此日足可惜赠张籍系年')) },
      { id: 'zhangji-e3b', label: '韩愈赠《早春》诗', year: 823, loc: 'changan', kind: 'meeting', detail: '长庆三年韩愈作《早春呈水部张十八员外》赠张籍。', credibility: 'B', sources: REFS(R('hjls', 'B', '早春呈水部张十八员外系年')) },
      { id: 'zhangji-e3', label: '任太常寺太祝', year: 806, loc: 'changan', kind: 'office', detail: '元和初调补太常寺太祝，历十年。', credibility: 'B', sources: REFS(R('jts', 'B', '张籍传')) },
      { id: 'zhangji-e4', label: '官国子司业', year: 821, yearUncertain: true, loc: 'changan', kind: 'office', detail: '约长庆中任国子司业，与韩愈、白居易等交游。', credibility: 'C', sources: REFS(R('jts', 'C', '张籍传')) },
      { id: 'zhangji-e5', label: '卒', year: 830, yearUncertain: true, loc: 'changan', kind: 'death', detail: '约大和四年卒于长安。', credibility: 'C', sources: REFS(R('jts', 'C', '张籍传')) },
    ],
  },
  {
    id: 'wangjian',
    name: '王建',
    zi: '仲初',
    born: 767,
    died: 830,
    bornUncertain: true,
    diedUncertain: true,
    native: '颍川（今河南许昌）人',
    school: '张王乐府',
    style: '乐府清新浅近',
    status: '与张籍并称“张王”',
    intro: '与张籍并称“张王”。早年从军幽州，后官陕州司马。乐府诗与宫词均有名。',
    representative: ['十五夜望月寄杜郎中'],
    sources: REFS(R('tccz', 'C', '卷四'), R('tsjs', 'C', '王建小传')),
    events: [
      { id: 'wangjian-e1', label: '出生', year: 767, yearUncertain: true, loc: 'yingchuan', kind: 'birth', detail: '约大历二年生于颍川（今河南许昌）。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷四')) },
      { id: 'wangjian-e2', label: '从军幽州', year: 785, yearUncertain: true, loc: 'youzhou', kind: 'war', detail: '约贞元初从军幽州。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷四')) },
      { id: 'wangjian-e2b', label: '与张籍订交', year: 800, yearUncertain: true, kind: 'meeting', detail: '约贞元末与张籍结识订交，后并称“张王”。', credibility: 'C', sources: REFS(R('tsjs', 'C', '张王乐府说明')) },
      { id: 'wangjian-e2c', label: '任昭应县丞', year: 810, yearUncertain: true, loc: 'lishan', kind: 'office', detail: '约元和五年任昭应县丞（今陕西临潼）。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷四')) },
      { id: 'wangjian-e3', label: '任陕州司马', year: 828, yearUncertain: true, loc: 'shanzhou', kind: 'office', detail: '约大和中任陕州司马。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷四')) },
      { id: 'wangjian-e4', label: '卒', year: 830, yearUncertain: true, kind: 'death', detail: '约大和四年卒。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷四')) },
    ],
  },
  {
    id: 'weiyingwu',
    name: '韦应物',
    born: 737,
    died: 792,
    bornUncertain: true,
    diedUncertain: true,
    native: '京兆万年（今陕西西安）人',
    school: '山水田园诗派',
    style: '高雅闲淡，自成一家',
    status: '与王维、孟浩然、柳宗元并称“王孟韦柳”',
    intro: '早年曾任玄宗侍卫，后折节读书。历任滁州、江州、苏州刺史，人称“韦苏州”。诗风高雅闲淡。',
    representative: ['滁州西涧', '秋夜寄邱员外'],
    sources: REFS(R('tccz', 'B', '卷四'), R('tsjs', 'B', '韦应物小传')),
    events: [
      { id: 'weiyingwu-e1', label: '出生', year: 737, yearUncertain: true, loc: 'changan', kind: 'birth', detail: '约开元二十五年生于京兆万年。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷四')) },
      { id: 'weiyingwu-e2', label: '入太学，任玄宗侍卫', year: 755, yearUncertain: true, loc: 'changan', kind: 'office', detail: '约天宝末以门荫入太学，任三卫郎侍玄宗。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷四')) },
      { id: 'weiyingwu-e3', label: '任洛阳丞', year: 763, yearUncertain: true, loc: 'luoyang', kind: 'office', detail: '约广德中任洛阳丞。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷四')) },
      { id: 'weiyingwu-e3b', label: '任京兆府功曹', year: 775, yearUncertain: true, loc: 'changan', kind: 'office', detail: '约大历十年任京兆府功曹。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷四')) },
      { id: 'weiyingwu-e4', label: '任滁州刺史', year: 781, yearUncertain: true, loc: 'chuzhou', kind: 'office', detail: '约建中二年任滁州刺史，《滁州西涧》约作于任内。', credibility: 'B', sources: REFS(R('tsjs', 'B', '滁州西涧条目')) },
      { id: 'weiyingwu-e5', label: '任江州刺史', year: 785, yearUncertain: true, loc: 'jiangzhou', kind: 'office', detail: '约贞元元年任江州刺史。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷四')) },
      { id: 'weiyingwu-e6', label: '任苏州刺史', year: 788, yearUncertain: true, loc: 'suzhou', kind: 'office', detail: '约贞元四年任苏州刺史，人称“韦苏州”。', credibility: 'B', sources: REFS(R('tccz', 'B', '卷四')) },
      { id: 'weiyingwu-e7', label: '卒', year: 792, yearUncertain: true, kind: 'death', detail: '约贞元八年卒。', credibility: 'C', sources: REFS(R('tccz', 'C', '卷四')) },
    ],
  },
  {
    id: 'lihe',
  funFact: '李贺每日骑驴出门，得句即投锦囊，暮归整理。其母叹曰：是儿要呕出心乃已耳。',
    name: '李贺',
    zi: '长吉',
    hao: '诗鬼',
    born: 790,
    died: 816,
    native: '福昌昌谷（今河南宜阳）人',
    birthplaceLoc: 'yiyang',
    deathplaceLoc: 'yiyang',
    school: '韩孟诗派之外，独树一帜',
    style: '奇诡瑰丽，想象惊人',
    status: '“诗鬼”，唐代浪漫主义奇才',
    intro: '唐宗室远支。因父讳不得举进士，韩愈作《讳辩》为之鸣不平。诗风奇诡瑰丽，人称“诗鬼”。二十七岁病卒。',
    representative: ['雁门太守行', '金铜仙人辞汉歌'],
    sources: REFS(R('jts', 'B', '卷一三七·李贺传'), R('xts', 'B', '卷二〇三·文艺传下')),
    events: [
      { id: 'lihe-e1', label: '出生', year: 790, loc: 'yiyang', kind: 'birth', detail: '贞元六年生于福昌昌谷。', credibility: 'B', sources: REFS(R('jts', 'B', '李贺传')) },
      { id: 'lihe-e2', label: '谒韩愈，献《雁门太守行》', year: 806, yearUncertain: true, loc: 'luoyang', kind: 'meeting', detail: '约元和初以《雁门太守行》谒韩愈，大受赞赏。', credibility: 'C', sources: REFS(R('tsjs', 'C', '雁门太守行条目')) },
      { id: 'lihe-e2b', label: '作《高轩过》', year: 809, yearUncertain: true, loc: 'yiyang', kind: 'meeting', detail: '约元和四年韩愈、皇甫湜过访昌谷，李贺作《高轩过》。', credibility: 'B', sources: REFS(R('jts', 'B', '李贺传')) },
      { id: 'lihe-e4b', label: '入潞州幕', year: 814, yearUncertain: true, loc: 'luzhou', kind: 'office', detail: '约元和九年入潞州张彻幕府。', credibility: 'C', sources: REFS(R('tsjs', 'C', '李贺小传')) },
      { id: 'lihe-e3', label: '因父讳不得举进士', year: 810, kind: 'other', detail: '元和五年因父名晋肃，“晋”“进”谐音，被议不得应进士举，韩愈作《讳辩》为之辩。', credibility: 'A', sources: REFS(R('jts', 'A', '李贺传')) },
      { id: 'lihe-e4', label: '任奉礼郎', year: 811, yearUncertain: true, loc: 'changan', kind: 'office', detail: '约元和六年以荫任奉礼郎。', credibility: 'C', sources: REFS(R('jts', 'C', '李贺传')) },
      { id: 'lihe-e5', label: '辞官归昌谷', year: 813, loc: 'yiyang', kind: 'residence', detail: '元和八年辞官归昌谷，病中整理诗稿。', credibility: 'B', sources: REFS(R('tsjs', 'B', '李贺小传')) },
      { id: 'lihe-e6', label: '卒于昌谷', year: 816, loc: 'yiyang', kind: 'death', detail: '元和十一年病卒，年二十七。', credibility: 'A', sources: REFS(R('jts', 'A', '李贺传')) },
    ],
  },

   {
     "id": "zhangjixu",
     "name": "张继",
     "zi": "懿孙",
     "born": 715,
     "died": 779,
     "bornUncertain": true,
     "diedUncertain": true,
     "native": "襄州（今湖北襄阳）人",
     "birthplaceLoc": "xiangyang",
     "deathplaceLoc": "hongzhou",
     "school": "中唐名家",
     "style": "清迥深秀",
     "status": "《枫桥夜泊》为千古绝唱",
     "intro": "天宝十二载进士。安史乱中游历吴越，《枫桥夜泊》传诵千古。",
     "representative": [
       "枫桥夜泊"
     ],
     "sources": [
       {
         "source": "tccz",
         "credibility": "C",
         "detail": "卷三"
       },
       {
         "source": "tsjs",
         "credibility": "B",
         "detail": "枫桥夜泊条目"
       }
     ],
     "events": [
       {
         "id": "zhangjixu-e1",
         "label": "出生",
         "year": 715,
         "yearUncertain": true,
         "loc": "xiangyang",
         "kind": "birth",
         "detail": "约开元三年生于襄州。",
         "credibility": "C",
         "sources": [
           {
             "source": "tccz",
             "credibility": "C",
             "detail": "卷三"
           }
         ]
       },
       {
         "id": "zhangjixu-e2",
         "label": "进士及第",
         "year": 753,
         "loc": "changan",
         "kind": "exam",
         "detail": "天宝十二载进士及第。",
         "credibility": "B",
         "sources": [
           {
             "source": "tccz",
             "credibility": "B",
             "detail": "卷三"
           }
         ]
       },
       {
         "id": "zhangjixu-e3",
         "label": "避乱游吴越，作《枫桥夜泊》",
         "year": 758,
         "yearUncertain": true,
         "loc": "suzhou",
         "kind": "war",
         "detail": "安史乱中避地吴越，泊舟姑苏城外，作《枫桥夜泊》。",
         "credibility": "B",
         "sources": [
           {
             "source": "tsjs",
             "credibility": "B",
             "detail": "枫桥夜泊条目"
           }
         ]
       },
       {
         "id": "zhangjixu-e4",
         "label": "任洪州盐铁判官",
         "year": 770,
         "yearUncertain": true,
         "loc": "hongzhou",
         "kind": "office",
         "detail": "约大历中任洪州盐铁判官。",
         "credibility": "C",
         "sources": [
           {
             "source": "tccz",
             "credibility": "C",
             "detail": "卷三"
           }
         ]
       },
       {
         "id": "zhangjixu-e5",
         "label": "卒于洪州",
         "year": 779,
         "yearUncertain": true,
         "loc": "hongzhou",
         "kind": "death",
         "detail": "约大历末卒于洪州。",
         "credibility": "C",
         "sources": [
           {
             "source": "tccz",
             "credibility": "C",
             "detail": "卷三"
           }
         ]
       }
     ]
   },
   {
     "id": "qianqi",
     "name": "钱起",
     "zi": "仲文",
     "born": 722,
     "died": 780,
     "bornUncertain": true,
     "diedUncertain": true,
     "native": "吴兴（今浙江湖州）人",
     "birthplaceLoc": "huzhou",
     "school": "大历十才子",
     "style": "清丽工致",
     "status": "“大历十才子”之首",
     "intro": "“大历十才子”之一。《省试湘灵鼓瑟》“曲终人不见，江上数峰青”为传世名句。",
     "representative": [
       "省试湘灵鼓瑟"
     ],
     "sources": [
       {
         "source": "tccz",
         "credibility": "C",
         "detail": "卷四"
       },
       {
         "source": "tsjs",
         "credibility": "B",
         "detail": "省试湘灵鼓瑟条目"
       }
     ],
     "events": [
       {
         "id": "qianqi-e1",
         "label": "出生",
         "year": 722,
         "yearUncertain": true,
         "loc": "huzhou",
         "kind": "birth",
         "detail": "约开元十年生于吴兴。",
         "credibility": "C",
         "sources": [
           {
             "source": "tccz",
             "credibility": "C",
             "detail": "卷四"
           }
         ]
       },
       {
         "id": "qianqi-e2",
         "label": "进士及第",
         "year": 751,
         "loc": "changan",
         "kind": "exam",
         "detail": "天宝十载进士及第，省试作《湘灵鼓瑟》。",
         "credibility": "B",
         "sources": [
           {
             "source": "tccz",
             "credibility": "B",
             "detail": "卷四"
           }
         ]
       },
       {
         "id": "qianqi-e3",
         "label": "任蓝田尉",
         "year": 755,
         "yearUncertain": true,
         "loc": "lantian",
         "kind": "office",
         "detail": "约天宝末任蓝田尉，与王维唱和。",
         "credibility": "B",
         "sources": [
           {
             "source": "wmjz",
             "credibility": "B",
             "detail": "赠钱起系年"
           }
         ]
       },
       {
         "id": "qianqi-e4",
         "label": "与卢纶等并称“大历十才子”",
         "year": 766,
         "yearUncertain": true,
         "kind": "other",
         "detail": "约大历初与卢纶、韩翃、司空曙等并称“大历十才子”。",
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
         "id": "qianqi-e5",
         "label": "官终考功郎中",
         "year": 775,
         "yearUncertain": true,
         "loc": "changan",
         "kind": "office",
         "detail": "约大历末官终考功郎中。",
         "credibility": "C",
         "sources": [
           {
             "source": "tccz",
             "credibility": "C",
             "detail": "卷四"
           }
         ]
       },
       {
         "id": "qianqi-e6",
         "label": "卒",
         "year": 780,
         "yearUncertain": true,
         "kind": "death",
         "detail": "约建中元年卒。",
         "credibility": "C",
         "sources": [
           {
             "source": "tccz",
             "credibility": "C",
             "detail": "卷四"
           }
         ]
       }
     ]
   },
   {
     "id": "lulun",
     "name": "卢纶",
     "zi": "允言",
     "born": 739,
     "died": 799,
     "bornUncertain": true,
     "diedUncertain": true,
     "native": "河中蒲（今山西永济）人",
     "birthplaceLoc": "puzhou",
     "school": "大历十才子",
     "style": "边塞诗雄劲有力",
     "status": "“大历十才子”之一",
     "intro": "“大历十才子”之一，《塞下曲》组诗传诵千古。",
     "representative": [
       "塞下曲"
     ],
     "sources": [
       {
         "source": "jts",
         "credibility": "C",
         "detail": "卷一六三·卢简辞传附"
       },
       {
         "source": "tccz",
         "credibility": "C",
         "detail": "卷四"
       }
     ],
     "events": [
       {
         "id": "lulun-e1",
         "label": "出生",
         "year": 739,
         "yearUncertain": true,
         "loc": "puzhou",
         "kind": "birth",
         "detail": "约开元二十七年生于河中蒲。",
         "credibility": "C",
         "sources": [
           {
             "source": "tccz",
             "credibility": "C",
             "detail": "卷四"
           }
         ]
       },
       {
         "id": "lulun-e2",
         "label": "与钱起等并称“大历十才子”",
         "year": 766,
         "yearUncertain": true,
         "kind": "other",
         "detail": "约大历初与钱起、韩翃、司空曙等并称“大历十才子”。",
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
         "id": "lulun-e3",
         "label": "河中元帅府判官",
         "year": 782,
         "yearUncertain": true,
         "loc": "puzhou",
         "kind": "office",
         "detail": "约建中中入河中元帅浑瑊幕为判官。",
         "credibility": "B",
         "sources": [
           {
             "source": "jts",
             "credibility": "B",
             "detail": "卢简辞传附"
           }
         ]
       },
       {
         "id": "lulun-e4",
         "label": "官检校户部郎中",
         "year": 790,
         "yearUncertain": true,
         "loc": "changan",
         "kind": "office",
         "detail": "约贞元中官检校户部郎中。",
         "credibility": "C",
         "sources": [
           {
             "source": "jts",
             "credibility": "C",
             "detail": "卢简辞传附"
           }
         ]
       },
       {
         "id": "lulun-e5",
         "label": "卒",
         "year": 799,
         "yearUncertain": true,
         "kind": "death",
         "detail": "约贞元十五年卒。",
         "credibility": "C",
         "sources": [
           {
             "source": "tccz",
             "credibility": "C",
             "detail": "卷四"
           }
         ]
       }
     ]
   },
   {
     "id": "liyi",
     "name": "李益",
     "zi": "君虞",
     "born": 748,
     "died": 829,
     "bornUncertain": true,
     "native": "陇西姑臧（今甘肃武威）人",
     "school": "中唐名家",
     "style": "七绝边塞诗悲壮苍凉",
     "status": "与李贺齐名，“文章李益”",
     "intro": "大历四年进士。久佐戎幕，边塞诗多传于乐工歌妓。与李贺齐名，世称“文章李益”。",
     "representative": [
       "夜上受降城闻笛"
     ],
     "sources": [
       {
         "source": "jts",
         "credibility": "B",
         "detail": "卷一三七·李益传"
       },
       {
         "source": "xts",
         "credibility": "B",
         "detail": "卷二〇三·文艺传下"
       }
     ],
     "events": [
       {
         "id": "liyi-e1",
         "label": "出生",
         "year": 748,
         "yearUncertain": true,
         "kind": "birth",
         "detail": "约天宝七载生于陇西姑臧。",
         "credibility": "C",
         "sources": [
           {
             "source": "jts",
             "credibility": "C",
             "detail": "李益传"
           }
         ]
       },
       {
         "id": "liyi-e2",
         "label": "进士及第",
         "year": 769,
         "loc": "changan",
         "kind": "exam",
         "detail": "大历四年进士及第。",
         "credibility": "B",
         "sources": [
           {
             "source": "jts",
             "credibility": "B",
             "detail": "李益传"
           }
         ]
       },
       {
         "id": "liyi-e3",
         "label": "从军幽州",
         "year": 783,
         "yearUncertain": true,
         "loc": "youzhou",
         "kind": "war",
         "detail": "约建中中从军幽州，佐刘济幕，边塞诗多作于此期。",
         "credibility": "B",
         "sources": [
           {
             "source": "jts",
             "credibility": "B",
             "detail": "李益传"
           }
         ]
       },
       {
         "id": "liyi-e4",
         "label": "《夜上受降城闻笛》约作于此期",
         "year": 785,
         "yearUncertain": true,
         "kind": "other",
         "detail": "《夜上受降城闻笛》约作于从军塞上期间，具体年份待考。",
         "credibility": "C",
         "sources": [
           {
             "source": "tsjs",
             "credibility": "C",
             "detail": "夜上受降城闻笛条目"
           }
         ]
       },
       {
         "id": "liyi-e5",
         "label": "官终礼部尚书",
         "year": 820,
         "yearUncertain": true,
         "loc": "changan",
         "kind": "office",
         "detail": "约元和末官至礼部尚书。",
         "credibility": "B",
         "sources": [
           {
             "source": "jts",
             "credibility": "B",
             "detail": "李益传"
           }
         ]
       },
       {
         "id": "liyi-e6",
         "label": "卒",
         "year": 829,
         "loc": "changan",
         "kind": "death",
         "detail": "大和三年卒，年八十余。",
         "credibility": "B",
         "sources": [
           {
             "source": "jts",
             "credibility": "B",
             "detail": "李益传"
           }
         ]
       }
     ]
   },
   {
     "id": "hanhong",
     "name": "韩翃",
     "zi": "君平",
     "born": 719,
     "died": 788,
     "bornUncertain": true,
     "diedUncertain": true,
     "native": "南阳（今河南南阳）人",
     "birthplaceLoc": "nanyang",
     "school": "大历十才子",
     "style": "七绝婉丽，《寒食》传世",
     "status": "“大历十才子”之一",
     "intro": "“大历十才子”之一。《寒食》“春城无处不飞花”被德宗激赏，御笔点为中书舍人。",
     "representative": [
       "寒食"
     ],
     "sources": [
       {
         "source": "tccz",
         "credibility": "C",
         "detail": "卷四"
       },
       {
         "source": "tsjs",
         "credibility": "B",
         "detail": "寒食条目"
       }
     ],
     "events": [
       {
         "id": "hanhong-e1",
         "label": "出生",
         "year": 719,
         "yearUncertain": true,
         "loc": "nanyang",
         "kind": "birth",
         "detail": "约开元七年生于南阳。",
         "credibility": "C",
         "sources": [
           {
             "source": "tccz",
             "credibility": "C",
             "detail": "卷四"
           }
         ]
       },
       {
         "id": "hanhong-e2",
         "label": "进士及第",
         "year": 754,
         "loc": "changan",
         "kind": "exam",
         "detail": "天宝十三载进士及第。",
         "credibility": "B",
         "sources": [
           {
             "source": "tccz",
             "credibility": "B",
             "detail": "卷四"
           }
         ]
       },
       {
         "id": "hanhong-e3",
         "label": "入侯希逸淄青幕",
         "year": 760,
         "yearUncertain": true,
         "loc": "qingzhou",
         "kind": "office",
         "detail": "约上元中入淄青节度使侯希逸幕。",
         "credibility": "B",
         "sources": [
           {
             "source": "tccz",
             "credibility": "B",
             "detail": "卷四"
           }
         ]
       },
       {
         "id": "hanhong-e4",
         "label": "与钱起等并称“大历十才子”",
         "year": 766,
         "yearUncertain": true,
         "kind": "other",
         "detail": "约大历初与钱起、卢纶等并称“大历十才子”。",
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
         "id": "hanhong-e5",
         "label": "德宗御笔点中书舍人",
         "year": 781,
         "yearUncertain": true,
         "loc": "changan",
         "kind": "office",
         "detail": "建中初德宗赏识《寒食》诗，特点为中书舍人。",
         "credibility": "B",
         "sources": [
           {
             "source": "tccz",
             "credibility": "B",
             "detail": "卷四"
           }
         ]
       },
       {
         "id": "hanhong-e6",
         "label": "卒",
         "year": 788,
         "yearUncertain": true,
         "kind": "death",
         "detail": "约贞元四年卒。",
         "credibility": "C",
         "sources": [
           {
             "source": "tccz",
             "credibility": "C",
             "detail": "卷四"
           }
         ]
       }
     ]
   },
   {
     "id": "daishulun",
     "name": "戴叔伦",
     "zi": "幼公",
     "born": 732,
     "died": 789,
     "bornUncertain": true,
     "diedUncertain": true,
     "native": "润州金坛（今江苏金坛）人",
     "birthplaceLoc": "runzhou",
     "school": "中唐名家",
     "style": "清新明丽，颇多田园之作",
     "status": "《兰溪棹歌》传诵不衰",
     "intro": "历任抚州刺史、容管经略使。诗多写田园山水与民间生活。",
     "representative": [
       "兰溪棹歌"
     ],
     "sources": [
       {
         "source": "tccz",
         "credibility": "C",
         "detail": "卷四"
       },
       {
         "source": "tsjs",
         "credibility": "C",
         "detail": "戴叔伦小传"
       }
     ],
     "events": [
       {
         "id": "daishulun-e1",
         "label": "出生",
         "year": 732,
         "yearUncertain": true,
         "loc": "runzhou",
         "kind": "birth",
         "detail": "约开元二十年生于润州金坛。",
         "credibility": "C",
         "sources": [
           {
             "source": "tccz",
             "credibility": "C",
             "detail": "卷四"
           }
         ]
       },
       {
         "id": "daishulun-e2",
         "label": "任抚州刺史",
         "year": 782,
         "yearUncertain": true,
         "kind": "office",
         "detail": "约建中中任抚州刺史（今江西抚州）。",
         "credibility": "B",
         "sources": [
           {
             "source": "tccz",
             "credibility": "B",
             "detail": "卷四"
           }
         ]
       },
       {
         "id": "daishulun-e3",
         "label": "任容管经略使",
         "year": 786,
         "yearUncertain": true,
         "loc": "guangzhou",
         "kind": "office",
         "detail": "约贞元二年任容管经略使（今广西容县一带）。",
         "credibility": "C",
         "sources": [
           {
             "source": "tccz",
             "credibility": "C",
             "detail": "卷四"
           }
         ]
       },
       {
         "id": "daishulun-e4",
         "label": "卒",
         "year": 789,
         "yearUncertain": true,
         "kind": "death",
         "detail": "约贞元五年卒。",
         "credibility": "C",
         "sources": [
           {
             "source": "tccz",
             "credibility": "C",
             "detail": "卷四"
           }
         ]
       }
     ]
   },
   {
     "id": "sikongshu",
     "name": "司空曙",
     "zi": "文明",
     "born": 720,
     "died": 790,
     "bornUncertain": true,
     "diedUncertain": true,
     "native": "广平（今河北永年一带）人",
     "school": "大历十才子",
     "style": "清雅闲淡",
     "status": "“大历十才子”之一",
     "intro": "“大历十才子”之一。《江村即事》清新如画。",
     "representative": [
       "江村即事"
     ],
     "sources": [
       {
         "source": "tccz",
         "credibility": "C",
         "detail": "卷四"
       },
       {
         "source": "tsjs",
         "credibility": "C",
         "detail": "司空曙小传"
       }
     ],
     "events": [
       {
         "id": "sikongshu-e1",
         "label": "出生",
         "year": 720,
         "yearUncertain": true,
         "kind": "birth",
         "detail": "约开元八年生于广平。",
         "credibility": "C",
         "sources": [
           {
             "source": "tccz",
             "credibility": "C",
             "detail": "卷四"
           }
         ]
       },
       {
         "id": "sikongshu-e2",
         "label": "与钱起等并称“大历十才子”",
         "year": 766,
         "yearUncertain": true,
         "kind": "other",
         "detail": "约大历初与钱起、卢纶等并称“大历十才子”。",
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
         "id": "sikongshu-e3",
         "label": "任左拾遗",
         "year": 780,
         "yearUncertain": true,
         "loc": "changan",
         "kind": "office",
         "detail": "约建中初任左拾遗，官终虞部郎中。",
         "credibility": "C",
         "sources": [
           {
             "source": "tccz",
             "credibility": "C",
             "detail": "卷四"
           }
         ]
       },
       {
         "id": "sikongshu-e4",
         "label": "卒",
         "year": 790,
         "yearUncertain": true,
         "kind": "death",
         "detail": "约贞元六年卒。",
         "credibility": "C",
         "sources": [
           {
             "source": "tccz",
             "credibility": "C",
             "detail": "卷四"
           }
         ]
       }
     ]
   },
   {
     "id": "lishen",
     "name": "李绅",
     "zi": "公垂",
     "born": 772,
     "died": 846,
     "native": "无锡（今江苏无锡）人",
     "birthplaceLoc": "changzhou",
     "deathplaceLoc": "yangzhou",
     "school": "新乐府运动",
     "style": "乐府直切民生",
     "status": "《悯农》家喻户晓，首倡《新题乐府》",
     "intro": "首作《新题乐府》二十首，开元白新乐府先声。《悯农》二首家喻户晓。官至宰相。",
     "representative": [
       "悯农"
     ],
     "sources": [
       {
         "source": "jts",
         "credibility": "B",
         "detail": "卷一七三·李绅传"
       },
       {
         "source": "xts",
         "credibility": "B",
         "detail": "卷一八一·李绅传"
       }
     ],
     "events": [
       {
         "id": "lishen-e1",
         "label": "出生",
         "year": 772,
         "loc": "changzhou",
         "kind": "birth",
         "detail": "大历七年生于无锡（唐属常州）。",
         "credibility": "B",
         "sources": [
           {
             "source": "jts",
             "credibility": "B",
             "detail": "李绅传"
           }
         ]
       },
       {
         "id": "lishen-e2",
         "label": "首作《新题乐府》",
         "year": 808,
         "yearUncertain": true,
         "loc": "changan",
         "kind": "other",
         "detail": "约元和三年首作《新题乐府》二十首，元稹、白居易相继和作。",
         "credibility": "B",
         "sources": [
           {
             "source": "bjyjc",
             "credibility": "B",
             "detail": "新乐府序"
           }
         ]
       },
       {
         "id": "lishen-e3",
         "label": "任浙东观察使",
         "year": 830,
         "yearUncertain": true,
         "loc": "yuezhou",
         "kind": "office",
         "detail": "约大和中任浙东观察使。",
         "credibility": "B",
         "sources": [
           {
             "source": "jts",
             "credibility": "B",
             "detail": "李绅传"
           }
         ]
       },
       {
         "id": "lishen-e4",
         "label": "拜相",
         "year": 844,
         "loc": "changan",
         "kind": "office",
         "detail": "会昌四年同中书门下平章事。",
         "credibility": "A",
         "sources": [
           {
             "source": "jts",
             "credibility": "A",
             "detail": "李绅传"
           }
         ]
       },
       {
         "id": "lishen-e5",
         "label": "淮南节度使",
         "year": 845,
         "yearUncertain": true,
         "loc": "yangzhou",
         "kind": "office",
         "detail": "会昌末出为淮南节度使。",
         "credibility": "B",
         "sources": [
           {
             "source": "jts",
             "credibility": "B",
             "detail": "李绅传"
           }
         ]
       },
       {
         "id": "lishen-e6",
         "label": "卒于扬州",
         "year": 846,
         "loc": "yangzhou",
         "kind": "death",
         "detail": "会昌六年卒于扬州，年七十五。",
         "credibility": "A",
         "sources": [
           {
             "source": "jts",
             "credibility": "A",
             "detail": "李绅传"
           }
         ]
       }
     ]
   }
,
{
  "id": "liuchangqing",
  "name": "刘长卿",
  "zi": "文房",
  "born": 709,
  "died": 785,
  "bornUncertain": true,
  "diedUncertain": true,
  "native": "籍贯有争议（一说宣城，一说河间）",
  "school": "大历诗风",
  "style": "五言尤工，自许「五言长城」",
  "status": "大历名家，《逢雪宿芙蓉山主人》传诵千古",
  "intro": "开元、天宝间进士。安史乱中流寓江南，后任随州刺史，人称「刘随州」。五言诗清雅洗练，自许「五言长城」。",
  "representative": [
    "逢雪宿芙蓉山主人",
    "长沙过贾谊宅",
    "送灵澈上人"
  ],
  "sources": [
    {
      "source": "tccz",
      "credibility": "C",
      "detail": "卷二"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "刘长卿小传"
    }
  ],
  "events": [
    {
      "id": "liuchangqing-e1",
      "label": "出生",
      "year": 709,
      "yearUncertain": true,
      "kind": "birth",
      "detail": "约景龙三年生，籍贯有争议。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷二"
        }
      ]
    },
    {
      "id": "liuchangqing-e2",
      "label": "进士及第",
      "year": 733,
      "yearUncertain": true,
      "loc": "changan",
      "kind": "exam",
      "detail": "约开元二十一年进士及第。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷二"
        }
      ]
    },
    {
      "id": "liuchangqing-e3",
      "label": "任长洲尉",
      "year": 758,
      "yearUncertain": true,
      "loc": "suzhou",
      "kind": "office",
      "detail": "约至德中任长洲尉，因事下狱，后摄海盐令。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷二"
        }
      ]
    },
    {
      "id": "liuchangqing-e4",
      "label": "贬南巴尉",
      "year": 761,
      "yearUncertain": true,
      "loc": "guangzhou",
      "kind": "exile",
      "detail": "约上元中贬南巴尉（岭南）。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷二"
        }
      ]
    },
    {
      "id": "liuchangqing-e5",
      "label": "任随州刺史",
      "year": 779,
      "yearUncertain": true,
      "loc": "suizhou",
      "kind": "office",
      "detail": "约大历末任随州刺史，人称「刘随州」。",
      "credibility": "B",
      "sources": [
        {
          "source": "tccz",
          "credibility": "B",
          "detail": "卷二"
        }
      ]
    },
    {
      "id": "liuchangqing-e6",
      "label": "卒",
      "year": 785,
      "yearUncertain": true,
      "kind": "death",
      "detail": "约贞元元年卒。",
      "credibility": "C",
      "sources": [
        {
          "source": "tccz",
          "credibility": "C",
          "detail": "卷二"
        }
      ]
    }
  ]
},
{
  "id": "cuihu",
  "name": "崔护",
  "zi": "殷功",
  "native": "博陵（今河北定州一带）人",
  "school": "无固定流派",
  "style": "清丽婉转",
  "status": "贞元进士，官至岭南节度使",
  "intro": "博陵人。生卒年不详（一说772—846，卒年考订或在大和四五年之际）。贞元十二年（796）进士，大和三年（829）为京兆尹、岭南节度使。《题都城南庄》载《本事诗》，“人面桃花”传为美谈。",
  "representative": [
    "题都城南庄"
  ],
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
  ],
  "events": [
    {
      "id": "cuihu-e1",
      "label": "进士及第",
      "year": 796,
      "loc": "changan",
      "kind": "exam",
      "detail": "贞元十二年进士及第。",
      "credibility": "A",
      "sources": [
        {
          "source": "tsjs",
          "credibility": "A",
          "detail": "卷四〇·崔护条"
        }
      ]
    },
    {
      "id": "cuihu-e2",
      "label": "岭南节度使",
      "year": 829,
      "loc": "guangzhou",
      "kind": "office",
      "detail": "大和三年为京兆尹，同年七月任岭南节度使，卒于任上。",
      "credibility": "B",
      "sources": [
        {
          "source": "jts",
          "credibility": "B",
          "detail": "文宗本纪"
        }
      ]
    }
  ]
},
{
  "id": "yanzhenqing",
  "name": "颜真卿",
  "zi": "清臣",
  "born": 709,
  "died": 784,
  "native": "京兆万年（今陕西西安）人",
  "birthplaceLoc": "changan",
  "deathplaceLoc": "caizhou",
  "school": "书法大家，不以诗派名",
  "style": "刚健沉郁",
  "status": "唐代名臣、书法大家",
  "intro": "京兆万年人，祖籍琅邪临沂。开元二十二年（734）进士。安史之乱中守平原，河北十七郡响应。兴元元年（784）宣慰李希烈军，被缢杀于蔡州。书法世称“颜体”，与柳公权并称“颜柳”。",
  "representative": [
    "劝学"
  ],
  "sources": [
    {
      "source": "jts",
      "credibility": "A",
      "detail": "卷一二八·颜真卿传"
    },
    {
      "source": "xts",
      "credibility": "A",
      "detail": "卷一五三·颜真卿传"
    }
  ],
  "events": [
    {
      "id": "yanzhenqing-e1",
      "label": "出生",
      "year": 709,
      "loc": "changan",
      "kind": "birth",
      "detail": "景龙三年生于京兆万年。",
      "credibility": "A",
      "sources": [
        {
          "source": "jts",
          "credibility": "A",
          "detail": "卷一二八·颜真卿传"
        }
      ]
    },
    {
      "id": "yanzhenqing-e2",
      "label": "进士及第",
      "year": 734,
      "loc": "changan",
      "kind": "exam",
      "detail": "开元二十二年进士及第。",
      "credibility": "A",
      "sources": [
        {
          "source": "jts",
          "credibility": "A",
          "detail": "卷一二八·颜真卿传"
        }
      ]
    },
    {
      "id": "yanzhenqing-e3",
      "label": "守平原抗安史",
      "year": 755,
      "loc": "pingyuan",
      "kind": "war",
      "detail": "天宝十四载为平原太守，安史乱起首举义旗，河北十七郡响应。",
      "credibility": "A",
      "sources": [
        {
          "source": "zztj",
          "credibility": "A",
          "detail": "卷二一七"
        }
      ]
    },
    {
      "id": "yanzhenqing-e4",
      "label": "殉难蔡州",
      "year": 784,
      "loc": "caizhou",
      "kind": "death",
      "detail": "兴元元年奉使宣慰李希烈军，被缢杀于蔡州。",
      "credibility": "A",
      "sources": [
        {
          "source": "jts",
          "credibility": "A",
          "detail": "卷一二八·颜真卿传"
        }
      ]
    }
  ]
},
{
  "id": "lishe",
  "name": "李涉",
  "hao": "清溪子",
  "native": "洛阳（今河南洛阳）人",
  "school": "无固定流派",
  "style": "词意卓荦，长篇叙事如行云流水",
  "status": "元和、太和间诗人，世称李博士",
  "intro": "自号清溪子，洛阳人。生卒年不详。早岁与弟李渤隐于庐山白鹿洞。元和六年（811）贬峡州司仓参军，滞峡十年。存诗一卷，《题鹤林寺僧舍》传诵尤广。",
  "representative": [
    "题鹤林寺僧舍"
  ],
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷四七七"
    },
    {
      "source": "tccz",
      "credibility": "B",
      "detail": "卷五·李涉条"
    }
  ],
  "events": [
    {
      "id": "lishe-e1",
      "label": "贬峡州司仓参军",
      "year": 811,
      "loc": "xiazhou",
      "kind": "exile",
      "detail": "元和六年因言事获罪，贬峡州司仓参军，滞峡十年。",
      "credibility": "B",
      "sources": [
        {
          "source": "tccz",
          "credibility": "B",
          "detail": "卷五·李涉条"
        }
      ]
    }
  ]
},
{
  "id": "liuzao",
  "name": "刘皂",
  "native": "籍贯不详",
  "school": "无固定流派",
  "style": "清浅自然",
  "status": "中唐诗人，存诗五首",
  "intro": "生卒年不详，约贞元间在世。存诗五首，《渡桑干》《长门怨》传诵。",
  "representative": [
    "渡桑干"
  ],
  "sources": [
    {
      "source": "qts",
      "credibility": "B",
      "detail": "刘皂小传"
    }
  ],
  "events": []
},
{
  "id": "lvwen",
  "name": "吕温",
  "zi": "和叔",
  "born": 772,
  "died": 811,
  "native": "河中（今山西永济）人",
  "birthplaceLoc": "puzhou",
  "deathplaceLoc": "hengzhou",
  "school": "无固定流派",
  "style": "俊拔雄赡",
  "status": "贞元进士，曾使吐蕃",
  "intro": "河中府人。贞元十四年（798）进士，与柳宗元、刘禹锡交游。元和三年（808）出使吐蕃被留。元和六年（811）卒于衡州刺史任。",
  "representative": [
    "读小弟诗有感"
  ],
  "sources": [
    {
      "source": "jts",
      "credibility": "B",
      "detail": "卷一三七·吕温传"
    },
    {
      "source": "xts",
      "credibility": "B",
      "detail": "卷一六〇·吕温传"
    }
  ],
  "events": [
    {
      "id": "lvwen-e1",
      "label": "出生",
      "year": 772,
      "loc": "puzhou",
      "kind": "birth",
      "detail": "大历七年生于河中府。",
      "credibility": "B",
      "sources": [
        {
          "source": "jts",
          "credibility": "B",
          "detail": "卷一三七·吕温传"
        }
      ]
    },
    {
      "id": "lvwen-e2",
      "label": "进士及第",
      "year": 798,
      "loc": "changan",
      "kind": "exam",
      "detail": "贞元十四年进士及第。",
      "credibility": "B",
      "sources": [
        {
          "source": "jts",
          "credibility": "B",
          "detail": "卷一三七·吕温传"
        }
      ]
    },
    {
      "id": "lvwen-e3",
      "label": "出使吐蕃被留",
      "year": 808,
      "yearUncertain": true,
      "kind": "exile",
      "detail": "元和三年以侍御史副张荐使吐蕃，被留经年。",
      "credibility": "B",
      "sources": [
        {
          "source": "jts",
          "credibility": "B",
          "detail": "卷一三七·吕温传"
        }
      ]
    },
    {
      "id": "lvwen-e4",
      "label": "卒于衡州",
      "year": 811,
      "loc": "hengzhou",
      "kind": "death",
      "detail": "元和六年卒于衡州刺史任，年四十。",
      "credibility": "B",
      "sources": [
        {
          "source": "jts",
          "credibility": "B",
          "detail": "卷一三七·吕温传"
        }
      ]
    }
  ]
},
{
  "id": "zhangzhongsu",
  "name": "张仲素",
  "zi": "绘之",
  "native": "不详（一说河间人）",
  "school": "无固定流派",
  "style": "婉丽工致",
  "status": "贞元进士，官至中书舍人",
  "intro": "生卒年不详，约贞元元和间在世。贞元十四年（798）进士，与吕温同榜。官至中书舍人。",
  "representative": [
    "春闺思"
  ],
  "sources": [
    {
      "source": "qts",
      "credibility": "B",
      "detail": "张仲素小传"
    }
  ],
  "events": [
    {
      "id": "zhangzhongsu-e1",
      "label": "进士及第",
      "year": 798,
      "loc": "changan",
      "kind": "exam",
      "detail": "贞元十四年进士及第。",
      "credibility": "B",
      "sources": [
        {
          "source": "qts",
          "credibility": "B",
          "detail": "张仲素小传"
        }
      ]
    }
  ]
},
{
  "id": "dougong",
  "name": "窦巩",
  "zi": "友封",
  "native": "扶风平陵（今陕西咸阳西北）人",
  "school": "无固定流派",
  "style": "清雅有致",
  "status": "元和进士",
  "intro": "生卒年不详，约贞元大和间在世。窦氏五兄弟皆有文名，世称「窦氏五龙」。元和二年（807）进士。",
  "representative": [
    "洛中即事"
  ],
  "sources": [
    {
      "source": "qts",
      "credibility": "B",
      "detail": "窦巩小传"
    }
  ],
  "events": [
    {
      "id": "dougong-e1",
      "label": "进士及第",
      "year": 807,
      "loc": "changan",
      "kind": "exam",
      "detail": "元和二年进士及第。",
      "credibility": "B",
      "sources": [
        {
          "source": "qts",
          "credibility": "B",
          "detail": "窦巩小传"
        }
      ]
    }
  ]
},
{
  "id": "chenyu",
  "name": "陈羽",
  "native": "江东（今江苏南部）人",
  "school": "无固定流派",
  "style": "清远疏朗",
  "status": "贞元进士，与韩愈同榜",
  "intro": "生卒年不详。贞元八年（792）进士，与韩愈、李观等同榜，时号「龙虎榜」。",
  "representative": [
    "吴城览古"
  ],
  "sources": [
    {
      "source": "qts",
      "credibility": "B",
      "detail": "陈羽小传"
    }
  ],
  "events": [
    {
      "id": "chenyu-e1",
      "label": "进士及第",
      "year": 792,
      "loc": "changan",
      "kind": "exam",
      "detail": "贞元八年进士及第，与韩愈同榜。",
      "credibility": "B",
      "sources": [
        {
          "source": "qts",
          "credibility": "B",
          "detail": "陈羽小传"
        }
      ]
    }
  ]
},
{
  "id": "duguji",
  "name": "独孤及",
  "zi": "至之",
  "born": 725,
  "died": 777,
  "native": "河南洛阳人",
  "birthplaceLoc": "luoyang",
  "deathplaceLoc": "changzhou",
  "school": "古文运动先驱",
  "style": "为文尚古，诗亦雄健",
  "status": "古文运动先驱，世称独孤常州",
  "intro": "洛阳人。天宝末登进士第。历官至常州刺史，世称独孤常州。为韩柳古文运动先驱。大历十二年（777）卒。",
  "representative": [
    "和赠远"
  ],
  "sources": [
    {
      "source": "xts",
      "credibility": "B",
      "detail": "卷一六二·独孤及传"
    }
  ],
  "events": [
    {
      "id": "duguji-e1",
      "label": "出生",
      "year": 725,
      "loc": "luoyang",
      "kind": "birth",
      "detail": "开元十三年生于洛阳。",
      "credibility": "B",
      "sources": [
        {
          "source": "xts",
          "credibility": "B",
          "detail": "卷一六二·独孤及传"
        }
      ]
    },
    {
      "id": "duguji-e2",
      "label": "进士及第",
      "year": 751,
      "yearUncertain": true,
      "loc": "changan",
      "kind": "exam",
      "detail": "约天宝末登进士第。",
      "credibility": "C",
      "sources": [
        {
          "source": "xts",
          "credibility": "C",
          "detail": "卷一六二·独孤及传"
        }
      ]
    },
    {
      "id": "duguji-e3",
      "label": "卒于常州",
      "year": 777,
      "loc": "changzhou",
      "kind": "death",
      "detail": "大历十二年卒于常州刺史任，年五十三。",
      "credibility": "B",
      "sources": [
        {
          "source": "xts",
          "credibility": "B",
          "detail": "卷一六二·独孤及传"
        }
      ]
    }
  ]
},
{
  "id": "shijianwu",
  "name": "施肩吾",
  "zi": "希圣",
  "native": "睦州分水（今浙江桐庐西北）人",
  "school": "无固定流派",
  "style": "清俊自然",
  "status": "元和进士，后隐西山",
  "intro": "生卒年不详。元和十五年（820）进士，后隐居洪州西山修道，号栖真子。",
  "representative": [
    "夜笛词"
  ],
  "sources": [
    {
      "source": "qts",
      "credibility": "B",
      "detail": "施肩吾小传"
    }
  ],
  "events": [
    {
      "id": "shijianwu-e1",
      "label": "进士及第",
      "year": 820,
      "loc": "changan",
      "kind": "exam",
      "detail": "元和十五年进士及第。",
      "credibility": "B",
      "sources": [
        {
          "source": "qts",
          "credibility": "B",
          "detail": "施肩吾小传"
        }
      ]
    }
  ]
},
{
  "id": "chuanzi",
  "name": "船子德诚",
  "hao": "船子和尚",
  "native": "不详",
  "school": "禅宗",
  "style": "禅偈自然，机锋淡远",
  "status": "唐代禅僧",
  "intro": "生卒年不详，约元和至会昌间在世。药山惟俨弟子，后隐居华亭（今上海松江）吴江畔泛舟度日，世称船子和尚。《拨棹歌》传世，「满船空载月明归」传诵。",
  "representative": [
    "船子和尚偈"
  ],
  "sources": [
    {
      "source": "djdl",
      "credibility": "B",
      "detail": "卷十四·船子德诚"
    }
  ],
  "events": []
}
];
