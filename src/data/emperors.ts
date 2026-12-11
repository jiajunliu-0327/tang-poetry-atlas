/**
 * 唐朝帝王与年号（618—907）
 * 依据《旧唐书》《新唐书》本纪、《资治通鉴》；可信度 A。
 * 注意：重叠或同日易主的年份按惯例归入新君（如 712 年归玄宗、805 年归顺宗），
 * 分段不重叠以便时间轴展示。
 */
export interface Emperor {
  id: string;
  title: string; // 庙号（武后称帝时用「周·则天」）
  name: string;
  short: string; // 时间轴短标签
  start: number;
  end: number;
  reign: string; // 年号（或年号区间）
}

export const EMPERORS: Emperor[] = [
  { id: 'gaozu', title: '唐高祖', name: '李渊', short: '高祖', start: 618, end: 626, reign: '武德' },
  { id: 'taizong', title: '唐太宗', name: '李世民', short: '太宗', start: 626, end: 649, reign: '贞观' },
  { id: 'gaozong', title: '唐高宗', name: '李治', short: '高宗', start: 649, end: 683, reign: '永徽—弘道' },
  { id: 'wuhou', title: '周·则天', name: '武曌', short: '武后', start: 684, end: 704, reign: '光宅—长安' },
  { id: 'zhongzong', title: '唐中宗', name: '李显', short: '中宗', start: 705, end: 710, reign: '神龙—景龙' },
  { id: 'ruizong', title: '唐睿宗', name: '李旦', short: '睿宗', start: 710, end: 711, reign: '景云—太极' },
  { id: 'xuanzong', title: '唐玄宗', name: '李隆基', short: '玄宗', start: 712, end: 756, reign: '先天、开元、天宝' },
  { id: 'suzong', title: '唐肃宗', name: '李亨', short: '肃宗', start: 756, end: 762, reign: '至德—宝应' },
  { id: 'daizong', title: '唐代宗', name: '李豫', short: '代宗', start: 762, end: 779, reign: '广德—大历' },
  { id: 'dezong', title: '唐德宗', name: '李适', short: '德宗', start: 779, end: 805, reign: '建中—贞元' },
  { id: 'shunzong', title: '唐顺宗', name: '李诵', short: '顺宗', start: 805, end: 805, reign: '永贞' },
  { id: 'xianzong', title: '唐宪宗', name: '李纯', short: '宪宗', start: 806, end: 820, reign: '元和' },
  { id: 'muzong', title: '唐穆宗', name: '李恒', short: '穆宗', start: 820, end: 824, reign: '长庆' },
  { id: 'jingzong', title: '唐敬宗', name: '李湛', short: '敬宗', start: 824, end: 826, reign: '宝历' },
  { id: 'wenzong', title: '唐文宗', name: '李昂', short: '文宗', start: 826, end: 840, reign: '大和—开成' },
  { id: 'wuzong', title: '唐武宗', name: '李炎', short: '武宗', start: 840, end: 846, reign: '会昌' },
  { id: 'xuanzong2', title: '唐宣宗', name: '李忱', short: '宣宗', start: 846, end: 859, reign: '大中' },
  { id: 'yizong', title: '唐懿宗', name: '李漼', short: '懿宗', start: 859, end: 873, reign: '咸通' },
  { id: 'xizong', title: '唐僖宗', name: '李儇', short: '僖宗', start: 873, end: 888, reign: '乾符—文德' },
  { id: 'zhaozong', title: '唐昭宗', name: '李晔', short: '昭宗', start: 888, end: 904, reign: '龙纪—天祐' },
  { id: 'aidi', title: '唐哀帝', name: '李柷', short: '哀帝', start: 904, end: 907, reign: '天祐' },
];

export function emperorOfYear(year: number): Emperor | undefined {
  return EMPERORS.find((e) => year >= e.start && year <= e.end);
}
