import type { SourceRecord } from '../types';

/**
 * 史料来源库
 * 依据项目标准：优先《旧唐书》《新唐书》《资治通鉴》《全唐诗》、
 * 诗人别集及可靠校注本、历史地理学研究成果。
 */
export const SOURCES: Record<string, SourceRecord> = {
  jts: {
    id: 'jts',
    title: '《旧唐书》',
    author: '五代·刘昫等',
    edition: '中华书局点校本',
    note: '正史，传记与史事的主要依据',
  },
  xts: {
    id: 'xts',
    title: '《新唐书》',
    author: '北宋·欧阳修、宋祁',
    edition: '中华书局点校本',
    note: '正史，传记与史事的主要依据',
  },
  zztj: {
    id: 'zztj',
    title: '《资治通鉴》',
    author: '北宋·司马光',
    edition: '中华书局点校本',
    note: '编年史，事件时间的主要依据',
  },
  qts: {
    id: 'qts',
    title: '《全唐诗》',
    author: '清·彭定求等编',
    edition: '中华书局 1960 年点校本',
    note: '唐诗总集，诗歌文本的主要依据',
  },
  tccz: {
    id: 'tccz',
    title: '《唐才子传》',
    author: '元·辛文房',
    note: '诗人传记资料',
  },
  dpsx: {
    id: 'dpsx',
    title: '《杜诗详注》',
    author: '清·仇兆鳌',
    edition: '中华书局',
    note: '杜甫诗重要整理本',
  },
  lbjz: {
    id: 'lbjz',
    title: '《李白集校注》',
    author: '瞿蜕园、朱金城',
    edition: '上海古籍出版社',
    note: '李白诗文重要整理本',
  },
  wmjz: {
    id: 'wmjz',
    title: '《王维集校注》',
    author: '陈铁民',
    edition: '中华书局',
    note: '王维诗文重要整理本',
  },
  bjyjc: {
    id: 'bjyjc',
    title: '《白居易集笺校》',
    author: '朱金城',
    edition: '上海古籍出版社',
    note: '白居易诗文重要整理本',
  },
  hjls: {
    id: 'hjls',
    title: '《韩昌黎诗系年集释》',
    author: '钱仲联',
    edition: '上海古籍出版社',
    note: '韩愈诗编年整理本',
  },
  lsjs: {
    id: 'lsjs',
    title: '《李商隐诗歌集解》',
    author: '刘学锴、余恕诚',
    edition: '中华书局',
    note: '李商隐诗整理与编年研究',
  },
  dmxj: {
    id: 'dmxj',
    title: '《杜牧集系年校注》',
    author: '吴在庆',
    edition: '中华书局',
    note: '杜牧诗文编年整理本',
  },
  lywz: {
    id: 'lywz',
    title: '《刘禹锡集笺证》',
    author: '瞿蜕园',
    edition: '上海古籍出版社',
    note: '刘禹锡诗文整理本',
  },
  lszj: {
    id: 'lszj',
    title: '《柳宗元集》',
    edition: '中华书局',
    note: '柳宗元诗文整理本',
  },
  zhdtj: {
    id: 'zhdtj',
    title: '《中国历史地图集》第五册（隋·唐·五代十国时期）',
    author: '谭其骧主编',
    edition: '中国地图出版社',
    note: '历史疆域与历史地理的参考依据；本项目的疆域图为学术简化示意',
  },
  tsjs: {
    id: 'tsjs',
    title: '《唐诗鉴赏辞典》',
    edition: '上海辞书出版社',
    note: '诗歌赏析与背景参考',
  },
  zsh: {
    id: 'zsh',
    title: '《唐诗三百首》',
    author: '清·蘅塘退士编',
    note: '通行选本，用于版本对照',
  },
  ywy: {
    id: 'ywy',
    title: '《杜甫》',
    author: '闻一多',
    note: '杜甫生平考证的重要学术论著（李杜交游考）',
  },
  tongxing: {
    id: 'tongxing',
    title: '通行选本与蒙学读物',
    author: '佚名',
    note: '《劝学》《夜宿山寺》等旧题唐诗的通行出处；作者归属存疑，引用时可信度一律标 D',
  },
  qtw: {
    id: 'qtw',
    title: '《全唐文》',
    author: '清·董诰等编',
    edition: '中华书局影印本',
    note: '唐文总集，骈文与序体文献（如《滕王阁序》）的主要依据',
  },
  djdl: {
    id: 'djdl',
    title: '《景德传灯录》',
    author: '北宋·释道原',
    edition: '《大正藏》本',
    note: '禅宗灯录，唐代禅僧传记与偈颂（如船子德诚）的主要依据',
  },
  jsxs: {
    id: 'jsxs',
    title: '江山时序 jiangshan-map',
    author: 'DeanChensj（GitHub 开源项目）',
    edition: 'GPL-3.0；polity 疆域层源自 aourednik/historical-basemaps 等',
    note: '唐朝疆域 31 期快照（618—907）与周边政权；历史边界为示意性近似，非测绘级边界',
  },
};
