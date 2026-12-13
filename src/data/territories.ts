import type { Territory } from '../types';
import { R, REFS } from './helpers';
import tang31 from './tang-territories31.json';

/**
 * 唐朝疆域（31 期快照，618—907）
 *
 * 数据来源：江山时序 jiangshan-map（GitHub: DeanChensj/jiangshan-map，GPL-3.0），
 * 其 polity 疆域层源自 aourednik/historical-basemaps 等，由 scripts/build-tang-territories.mjs
 * 抽取生成 tang-territories31.json（prefecture 州级层因 CHGIS 许可未纳入）。
 *
 * 重要说明：
 *  - 历史边界为示意性近似（虚线渲染），非测绘级精确边界；快照分期与事件说明来自 jiangshan-map。
 *  - 敌对方（rival）与周边政权（neighbor）以 zones 呈现，色彩区分，悬停显示说明。
 *  - 都护府/羁縻区域（jimi）为唐势力范围，与内地直接统治性质不同。
 */

interface TangPhase {
  start: number;
  end: number;
  caption: string;
  main: [number, number][][];
  zones: { name: string; type: 'rival' | 'neighbor' | 'jimi'; rings: [number, number][][] }[];
}

/** 从说明文字生成短名：去掉年份前缀与冒号后的细节 */
function shortName(caption: string): string {
  const s = caption.replace(/^\d{3,4}\s*[—–-]\s*\d{3,4}\s*年\s*[·:：]?\s*/, '');
  const i = s.search(/[：:]/);
  return i > 0 ? s.slice(0, i) : s;
}

const src = () => REFS(R('jsxs', 'B', '唐朝疆域快照'));

export const TERRITORIES: Territory[] = (tang31.phases as TangPhase[]).map((ph) => ({
  id: `terr_${ph.start}`,
  name: shortName(ph.caption),
  start: ph.start,
  end: ph.end,
  credibility: 'B',
  note: ph.caption,
  sources: src(),
  polygons: ph.main,
  zones: ph.zones.map((z) => ({
    name: z.name,
    type: z.type,
    note: ph.caption,
    polygons: z.rings,
  })),
}));

export function territoryForYear(year: number): Territory | undefined {
  return TERRITORIES.find((t) => year >= t.start && year <= t.end);
}
