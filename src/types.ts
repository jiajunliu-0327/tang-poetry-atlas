/**
 * 中国诗歌时空志 · 数据实体模型
 * 设计原则：
 *  - 所有历史事实均可追溯（Ref → 史料来源）
 *  - 所有不确定信息必须标注可信度（Cred）
 *  - 结构不绑定任何朝代，可扩展至先秦—清朝
 */

/** 可信度体系 */
export type Cred = 'A' | 'B' | 'C' | 'D';

/** 可信度汉字简称（界面展示） */
export const CRED_SHORT: Record<Cred, string> = {
  A: '确信',
  B: '可信',
  C: '推断',
  D: '存疑',
};

export const CRED_LABEL: Record<Cred, string> = {
  A: '确信 · 文献明确记载',
  B: '可信 · 文献与学术研究支持',
  C: '推断 · 合理学术推定',
  D: '存疑 · 存疑待考',
};

/** 史料引用 */
export interface Ref {
  source: string; // SOURCES 中的 id
  detail?: string; // 卷次、篇目等
  credibility: Cred;
  note?: string;
}

export interface SourceRecord {
  id: string;
  title: string;
  author?: string;
  edition?: string;
  note?: string;
  link?: string;
}

/** 地点类型 */
export type LocKind =
  | 'capital' // 都城
  | 'zhou' // 州府
  | 'county' // 县镇
  | 'mountain' // 山岳
  | 'water' // 水域
  | 'pass' // 关隘
  | 'site' // 古迹胜迹
  | 'region'; // 区域（示意）

export interface HistLoc {
  id: string;
  name: string; // 历史名称（主要）
  modern: string; // 现代对应地点
  lon: number;
  lat: number;
  kind: LocKind;
  rank?: 1 | 2 | 3; // 城市等级（1=都城 2=大州 3=一般州县）
  circuit?: string; // 贞观十道
  aliases?: string[];
  note?: string;
  cred?: Cred; // 古今对应关系可信度（缺省 B）
}

/** 诗人生平事件类型 */
export type PoetEventKind =
  | 'birth' // 出生
  | 'study' // 读书求学
  | 'travel' // 漫游游历
  | 'residence' // 居住
  | 'office' // 任职
  | 'exam' // 科举
  | 'exile' // 贬谪
  | 'war' // 战乱经历
  | 'meeting' // 交游会面
  | 'death' // 去世
  | 'other';

export interface PoetEvent {
  id: string;
  label: string;
  year?: number;
  yearEnd?: number;
  yearUncertain?: boolean;
  loc?: string; // HistLoc id
  kind: PoetEventKind;
  detail: string;
  credibility: Cred;
  funFact?: string; // 彩蛋（亦取「喝彩」之意）
  sources: Ref[];
}

export interface Poet {
  id: string;
  name: string;
  zi?: string; // 字
  hao?: string; // 号
  aliases?: string[];
  born?: number;
  died?: number;
  bornUncertain?: boolean;
  diedUncertain?: boolean;
  native: string; // 籍贯
  birthplaceLoc?: string; // 出生地
  deathplaceLoc?: string; // 去世地
  school?: string; // 文学流派
  style?: string; // 创作风格
  status?: string; // 历史地位
  intro?: string;
  funFact?: string; // 彩蛋（亦取「喝彩」之意）
  representative?: string[];
  sources: Ref[];
  events: PoetEvent[];
}

/** 诗歌创作时间（支持年份、区间、待考） */
export interface PoemDate {
  year?: number;
  start?: number;
  end?: number;
  uncertain?: boolean;
  note?: string;
}

/** 诗歌创作地点 */
export interface PoemPlace {
  loc?: string;
  uncertain?: boolean;
  note?: string;
}

export interface Poem {
  id: string;
  title: string;
  poetId: string;
  genre: string; // 体裁
  themes: string[]; // 主题
  text: string; // 全文（简体，按句分行）
  date?: PoemDate;
  place?: PoemPlace;
  background?: string;
  eventIds?: string[];
  credibility: { date: Cred; place: Cred; text: Cred };
  textVerified?: boolean; // 文本是否已对照原始文献核校
  variantNote?: string; // 版本异文说明
  funFact?: string; // 彩蛋（亦取「喝彩」之意；雅谑，与学术内容严格分开展示）
  sources: Ref[];
}

export interface HistEvent {
  id: string;
  name: string;
  year?: number;
  endYear?: number;
  yearUncertain?: boolean;
  locIds?: string[];
  summary: string;
  relatedPoets?: string[];
  relatedPoems?: string[];
  credibility: Cred;
  sources: Ref[];
}

export type RelationType =
  | 'friendship' // 挚友
  | 'teacher' // 师生/知遇
  | 'relative' // 亲属
  | 'changhe' // 唱和
  | 'literary' // 文学交往/并称
  | 'contemporary'; // 仅同时代

export interface PoetRelation {
  id: string;
  a: string;
  b: string;
  type: RelationType;
  label: string;
  evidence: string;
  credibility: Cred;
  sources: Ref[];
}

/** 疆域特殊区域 */
export interface SpecialZone {
  name: string;
  polygons: [number, number][][]; // 可能跨多块（多环）
  type: 'jimi' | 'nominal' | 'fanzhen' | 'occupied' | 'rival' | 'neighbor'; // 羁縻 | 名义控制 | 藩镇割据 | 敌方占领 | 敌对政权 | 周边政权
  note: string;
}

export interface Territory {
  id: string;
  name: string;
  start: number;
  end: number;
  polygons: [number, number][][]; // 示意性边界（虚线渲染），可能为多块飞地
  zones?: SpecialZone[];
  note: string;
  credibility: Cred;
  sources: Ref[];
}

export interface Period {
  id: string;
  name: string;
  short: string;
  start: number;
  end: number;
  color: string;
}
