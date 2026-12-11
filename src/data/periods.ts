import type { Period } from '../types';

/** 疆域分期（用于地图按年份切换）——五色色相分离明显，便于一眼识别疆域变化 */
export const TERRITORY_PERIODS: Period[] = [
  { id: 't1', name: '初唐 · 武德至贞观', short: '武德—贞观', start: 618, end: 649, color: '#9aa06b' },
  { id: 't2', name: '盛唐前期 · 高宗武周至开元', short: '高宗—开元', start: 650, end: 741, color: '#c29255' },
  { id: 't3', name: '盛唐后期 · 天宝', short: '天宝', start: 742, end: 755, color: '#bc7a4d' },
  { id: 't4', name: '中唐 · 安史之乱后至德宗', short: '肃代德宗', start: 756, end: 805, color: '#8a8268' },
  { id: 't5', name: '晚唐 · 宪宗至唐亡', short: '宪宗—唐亡', start: 806, end: 907, color: '#9c6350' },
];

/** 文学史分期（用于热力图等统计筛选） */
export const LIT_PERIODS: Period[] = [
  { id: 'l1', name: '初唐', short: '初唐', start: 618, end: 712, color: '#9c8b6f' },
  { id: 'l2', name: '盛唐', short: '盛唐', start: 713, end: 765, color: '#b08d4f' },
  { id: 'l3', name: '中唐', short: '中唐', start: 766, end: 835, color: '#8a7f68' },
  { id: 'l4', name: '晚唐', short: '晚唐', start: 836, end: 907, color: '#a45a4a' },
];

/** 按年份取得疆域分期 */
export function territoryPeriodForYear(year: number): Period {
  return (
    TERRITORY_PERIODS.find((p) => year >= p.start && year <= p.end) ??
    TERRITORY_PERIODS[0]
  );
}

/** 按年份取得文学分期 */
export function litPeriodForYear(year: number): Period {
  return (
    LIT_PERIODS.find((p) => year >= p.start && year <= p.end) ?? LIT_PERIODS[0]
  );
}
