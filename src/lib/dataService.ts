import {
  CIRCUIT_15_OVERRIDES,
  CIRCUITS,
  EVENTS,
  LOCATIONS,
  MEETINGS,
  POEM_MENTIONS,
  POEMS,
  POETS,
  RELATIONS,
  SOURCES,
  TERRITORIES,
  litPeriodForYear,
} from '../data';
import type { Meeting } from '../data';
import type { HistEvent, HistLoc, Poem, Poet, PoetEvent, PoetRelation, SourceRecord } from '../types';

/** 数据查询服务：前端与数据之间的唯一接口（未来可替换为 API / 数据库层） */

const POET_BY_ID = new Map<string, Poet>(POETS.map((p) => [p.id, p]));
const POEM_BY_ID = new Map<string, Poem>(POEMS.map((p) => [p.id, p]));
const LOC_BY_ID = new Map<string, HistLoc>(LOCATIONS.map((l) => [l.id, l]));
const EVENT_BY_ID = new Map<string, HistEvent>(EVENTS.map((e) => [e.id, e]));

export const getPoet = (id: string) => POET_BY_ID.get(id);

/** 地点所属道（校正为开元十五道） */
export function effectiveCircuit(loc: HistLoc): string {
  return CIRCUIT_15_OVERRIDES[loc.id] ?? loc.circuit ?? '未考';
}

export const getCircuit = (id: string) => CIRCUITS.find((c) => c.id === id);

/** 某道下辖地点 */
export function locsOfCircuit(circuitName: string): HistLoc[] {
  return LOCATIONS.filter((l) => effectiveCircuit(l) === circuitName);
}
export const getPoem = (id: string) => POEM_BY_ID.get(id);
export const getLoc = (id: string) => LOC_BY_ID.get(id);
export const getEvent = (id: string) => EVENT_BY_ID.get(id);
export const getSource = (id: string): SourceRecord | undefined => SOURCES[id];

export const poemsOfPoet = (poetId: string): Poem[] =>
  POEMS.filter((p) => p.poetId === poetId);

export const poetsOfSchool = (school: string): Poet[] =>
  POETS.filter((p) => p.school?.includes(school) || p.style?.includes(school));

/**
 * 事件文字中点名的诗作（本诗人 + 跨作者）。
 * 用于诗人事件面板「相关诗作」链接：生平轨迹明确记载了某诗即给出跳转入口。
 * 跨作者命中须保守：仅当事件文字中同时出现该作者姓名（如「韩愈赠《早春》诗」）才链接，
 * 避免同名异诗误配（如杜甫事件提及自己未收录的《遣怀》误链到杜牧《遣怀》）。
 */
export function poemsMentionedInEvent(event: PoetEvent, ownerPoetId: string): Poem[] {
  const text = `${event.label}${event.detail}`;
  const titles = [...text.matchAll(/《([^》]{2,24})》/g)].map((m) => m[1]);
  if (!titles.length) return [];
  const matchTitle = (title: string, t: string) =>
    title === t ||
    title.startsWith(`${t}·`) ||
    title.startsWith(`${t}（`) ||
    title.startsWith(t) ||
    title.endsWith(t);
  const out: Poem[] = [];
  for (const t of titles) {
    for (const pm of POEMS) {
      if (!matchTitle(pm.title, t)) continue;
      if (out.some((x) => x.id === pm.id)) continue;
      if (pm.poetId !== ownerPoetId && !text.includes(POET_BY_ID.get(pm.poetId)?.name ?? '')) continue;
      out.push(pm);
    }
  }
  return out;
}

/** 诗歌年份（确定性优先；区间取中点；待考返回 null） */
export function poemBestYear(p: Poem): number | null {
  if (p.date?.year) return p.date.year;
  if (p.date?.start && p.date.end) return Math.round((p.date.start + p.date.end) / 2);
  if (p.date?.start) return p.date.start;
  return null;
}

/** 某年创作（仅“有明确/推定年份”者；区间内含该年也算） */
export function poemsInYear(year: number): Poem[] {
  return POEMS.filter((p) => {
    const d = p.date;
    if (!d) return false;
    if (d.year) return d.year === year;
    if (d.start !== undefined && d.end !== undefined) return year >= d.start && year <= d.end;
    return false;
  });
}

/** 某年仍可能在世的诗人 */
export function poetsAliveInYear(year: number): Poet[] {
  return POETS.filter((p) => {
    // 兜底值刻意「反向」：生卒年待考者宁缺毋滥——无法确认其在世，则不进入任何年份的在世列表。
    // （历史上所有诗人均应有可靠生卒年；新增朝代数据时生卒待考者请单独标 bornUncertain/diedUncertain，不要留空）
    const born = p.born ?? 99999;
    const died = p.died ?? -1;
    return year >= born && year <= died;
  });
}

/** 某年诗人年龄（生年待考时返回 null） */
export function poetAgeAt(poet: Poet, year: number): number | null {
  if (poet.born === undefined || year < poet.born) return null;
  return year - poet.born + 1;
}

/** 诗人某年所在位置：取该年之前最近一条有地点的生平事件（20 年内），否则出生地 */
export function poetLocAtYear(poet: Poet, year: number): { loc?: HistLoc; note?: string; unknown?: boolean } {
  const evs = poet.events
    .filter((e) => e.loc && e.year !== undefined && e.year <= year)
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
  const best = evs[0];
  if (best && year - (best.year ?? 0) <= 25) {
    return { loc: LOC_BY_ID.get(best.loc!) };
  }
  if (poet.birthplaceLoc) {
    return { loc: LOC_BY_ID.get(poet.birthplaceLoc), note: '据出生地推定（当年行踪无可靠记载）' };
  }
  return { unknown: true, note: '当年行踪暂无可靠资料' };
}

/** 诗歌创作地点（仅地理有据者） */
export function poemLoc(p: Poem): HistLoc | null {
  return p.place?.loc ? LOC_BY_ID.get(p.place.loc) ?? null : null;
}

/** 诗中提及的地点（与创作地严格区分，仅为意象或途经之地） */
export function mentionedLocs(p: Poem): HistLoc[] {
  return (POEM_MENTIONS[p.id] ?? [])
    .map((id) => LOC_BY_ID.get(id))
    .filter((l): l is HistLoc => !!l);
}

/** 提及某地点的诗歌 */
export function poemsMentioning(locId: string): Poem[] {
  return POEMS.filter((p) => (POEM_MENTIONS[p.id] ?? []).includes(locId));
}

/** 热力图统计：按创作地点聚合 */
export interface HeatCell {
  loc: HistLoc;
  count: number;
  poems: Poem[];
}

export function heatmapData(litPeriodId?: string): HeatCell[] {
  const cells = new Map<string, HeatCell>();
  for (const p of POEMS) {
    const loc = poemLoc(p);
    if (!loc) continue;
    if (p.place?.uncertain) continue; // 地点待考者不计入统计
    if (litPeriodId && litPeriodId !== 'all') {
      const y = poemBestYear(p);
      if (y === null) continue;
      const period = litPeriodForYear(y);
      if (period.id !== litPeriodId) continue;
    }
    const cell = cells.get(loc.id) ?? { loc, count: 0, poems: [] };
    cell.count += 1;
    cell.poems.push(p);
    cells.set(loc.id, cell);
  }
  return [...cells.values()].sort((a, b) => b.count - a.count);
}

/** 某年历史事件 */
export function eventsInYear(year: number): HistEvent[] {
  return EVENTS.filter((e) => {
    if (e.year !== undefined && e.endYear !== undefined) return year >= e.year && year <= e.endYear;
    if (e.year !== undefined) return e.year === year;
    return false;
  });
}

/** 轨迹播放到某时空节点时，判断是否有诗人相遇：时间必须满足（区间内 / 年份±1），地点是附加约束（双方都有地点且不一致则不算） */
export function meetingsAtStop(poetId: string, year: number, locId?: string): Meeting[] {
  return MEETINGS.filter((m) => {
    if (!m.poets.includes(poetId)) return false;
    // 时间条件：区间内，或年份 ±1（兼容系年差异）
    const inTime = m.yearEnd ? year >= m.year && year <= m.yearEnd : Math.abs(m.year - year) <= 1;
    if (!inTime) return false;
    // 空间条件：站点地点与相遇地点不一致时不显示；任一方无地点则仅按时间匹配
    if (m.loc && locId && m.loc !== locId) return false;
    return true;
  });
}

/** 诗人关系（含该诗人的所有关系） */
export function relationsOfPoet(poetId: string): PoetRelation[] {
  return RELATIONS.filter((r) => r.a === poetId || r.b === poetId);
}

export function relationPartner(r: PoetRelation, poetId: string): string {
  return r.a === poetId ? r.b : r.a;
}

/** 搜索：诗人 / 诗歌 / 地点 / 年份 / 事件 / 流派 */
export type SearchGroup = 'poet' | 'poem' | 'loc' | 'year' | 'event' | 'school';

export interface SearchHit {
  group: SearchGroup;
  id: string;
  title: string;
  subtitle: string;
}

export function searchAll(q: string): SearchHit[] {
  const s = q.trim();
  if (!s) return [];
  const hits: SearchHit[] = [];
  const match = (text: string) => text.toLowerCase().includes(s.toLowerCase());

  for (const p of POETS) {
    const names = [p.name, p.zi ?? '', p.hao ?? '', ...(p.aliases ?? [])];
    if (names.some(match)) {
      hits.push({
        group: 'poet', id: p.id, title: p.name,
        subtitle: `${p.zi ? '字' + p.zi + ' · ' : ''}${p.born ?? '？'}—${p.died ?? '？'} · ${p.school ?? ''}`,
      });
    }
  }
  // 地点先于诗歌：搜「长安」等高频地名词时，地点入口不应被诗句命中挤出前 12 条
  for (const l of LOCATIONS) {
    if (match(l.name) || match(l.modern) || (l.aliases ?? []).some(match)) {
      hits.push({ group: 'loc', id: l.id, title: l.name, subtitle: l.modern });
    }
  }
  for (const p of POEMS) {
    if (match(p.title)) {
      const poet = POET_BY_ID.get(p.poetId);
      hits.push({ group: 'poem', id: p.id, title: p.title, subtitle: poet?.name ?? '' });
      continue;
    }
    // 诗句检索：命中诗句全文
    if (match(p.text)) {
      const poet = POET_BY_ID.get(p.poetId);
      const line = p.text
        .split('\n')
        .find((l) => l.toLowerCase().includes(s.toLowerCase()))
        ?.trim();
      hits.push({
        group: 'poem', id: p.id, title: `《${p.title}》`,
        subtitle: `${poet?.name ?? ''}${line ? ` · 「${line}」` : ''}`,
      });
    }
  }
  for (const e of EVENTS) {
    if (match(e.name)) {
      hits.push({ group: 'event', id: e.id, title: e.name, subtitle: `${e.year ?? '?'}${e.endYear ? '—' + e.endYear : ''}年` });
    }
  }
  if (/^\d{3,4}$/.test(s)) {
    const y = parseInt(s, 10);
    if (y >= 618 && y <= 907) {
      hits.push({ group: 'year', id: String(y), title: `公元 ${y} 年`, subtitle: '打开「年度诗歌」视图' });
    }
  }
  const schools = ['边塞诗派', '山水田园', '韩孟诗派', '新乐府', '张王乐府', '花间词派', '古文运动'];
  for (const sch of schools) {
    if (match(sch)) {
      hits.push({ group: 'school', id: sch, title: sch, subtitle: `查看${sch}相关诗人` });
    }
  }
  return hits.slice(0, 12);
}

/** 某诗人有确定地点的人生事件（按时间排序） */
export function locatedEvents(poet: Poet): PoetEvent[] {
  return poet.events
    .filter((e) => e.loc && e.year !== undefined)
    .sort((a, b) => (a.year ?? 0) - (b.year ?? 0));
}

/** 疆域分期说明 */
export function territoryForYearNote(year: number): string {
  const t = TERRITORIES.find((t) => year >= t.start && year <= t.end);
  return t ? `${t.name}（${t.start}—${t.end}）` : '';
}
