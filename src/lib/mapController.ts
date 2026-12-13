import L from 'leaflet';
import {
  CIRCUITS,
  COASTLINES,
  LOCATIONS,
  MEETINGS,
  MODERN_NEIGHBORS,
  NEIGHBORS,
  POEMS,
  RIDGES,
  RIVERS,
  SEAS,
  TERRITORIES,
  territoryPeriodForYear,
} from '../data';
import { CHINA_PROVINCES } from '../data/chinaProvinces';
import { portraitOf, sealChar } from '../data/portraits';
import type { Meeting } from '../data';
import { CRED_SHORT } from '../types';
import {
  getLoc,
  getPoet,
  heatmapData,
  poemLoc,
  poemsInYear,
  poetLocAtYear,
  poetsAliveInYear,
} from './dataService';
import type { HeatCell } from './dataService';
import type { Poem } from '../types';

/**
 * 地图引擎：以 Leaflet 为底，全部图层为自绘矢量（无外部瓦片依赖）。
 * 古风底图 + 疆域/城市/山川/诗人/诗歌/事件/轨迹/热力 多图层管理。
 */

export type MapMode = 'ancient' | 'modern';

export interface TrailItem {
  poetId: string;
  name: string;
  color: string;
  born?: number;
  died?: number;
}

interface TrailRecord extends TrailItem {
  events: { year: number; latlng: [number, number]; label: string; detail: string; locId: string }[];
  line?: L.Polyline;
  nodes: L.Marker[];
  cursor?: L.Marker;
  /** 地点→合并后的序号圆点（同地点的多个里程碑共用一个圆点，序号随播放递增） */
  locNodes?: Map<string, { marker: L.Marker; firstIdx: number; lastIdx: number }>;
}

const TRAIL_COLORS = ['#a83a2b', '#2e5e4e', '#7a5ca8', '#b0792a', '#3b6ea5', '#8a4a63'];

/** 数据坐标为 [经度, 纬度]（GeoJSON 惯例），Leaflet 需要 [纬度, 经度] */
const toLL = (p: [number, number]): [number, number] => [p[1], p[0]];

/**
 * Chaikin 角切平滑：将折线圆滑为曲线（仅影响显示，数据保持原始示意顶点）。
 * closed 为真时按闭合环处理（多边形），为假时保持两端点（河流、山系）。
 */
function smooth(pts: [number, number][], closed: boolean, iters = 2): [number, number][] {
  let cur = pts;
  for (let i = 0; i < iters; i++) {
    const n = cur.length;
    if (n < 3) break;
    const next: [number, number][] = closed ? [] : [cur[0]];
    const edges = closed ? n : n - 1;
    for (let j = 0; j < edges; j++) {
      const a = cur[j];
      const b = cur[(j + 1) % n];
      next.push([0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]]);
      next.push([0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1]]);
    }
    if (!closed) next.push(cur[n - 1]);
    cur = next;
  }
  return cur;
}

export class MapController {
  map: L.Map | null = null;
  onCityClick: (locId: string) => void = () => {};
  onPoemClick: (poemId: string) => void = () => {};
  onEventClick: (eventId: string) => void = () => {};
  onPoetDotClick: (poetId: string) => void = () => {};
  onHeatClick: (cell: HeatCell) => void = () => {};
  onCircuitClick: (circuitId: string) => void = () => {};
  onTrailNodeClick: (poetId: string, idx: number) => void = () => {};

  private year = 618; // 默认从唐朝建立之年起
  private layersOn = new Set<string>(['circuits', 'territory', 'cities', 'rivers', 'mountains', 'neighbors']);
  private mode: MapMode = 'ancient';
  private yearMode = false; // 年度诗歌模式下，诗歌/事件图层按年过滤
  private heatPeriod = 'all';
  private groups: Record<string, L.LayerGroup> = {};
  private trails: TrailRecord[] = [];
  private highlightMarker: L.Marker | null = null;
  private meetingMarker: L.Marker | null = null;
  private cursorAnim = 0;

  init(container: HTMLDivElement) {
    if (this.map) return;
    const map = L.map(container, {
      zoomControl: false,
      minZoom: 3.3,
      maxZoom: 8,
      zoomSnap: 0.5, // 允许半级缩放
      center: [33.6, 106.5], // 对准唐朝腹地（关中—中原—江淮—巴蜀）
      zoom: 4.85, // 原 5.0 的 90% 比例（新版图西至咸海、北含漠北，默认视角稍广）
      maxBounds: L.latLngBounds([8, 60], [56, 142]),
      maxBoundsViscosity: 0.8,
      attributionControl: false,
    });
    this.map = map;
    // 轨迹专用窗格：里程碑序号等轨迹标注永远压在其他地图标注之上
    // （缩放结束后山川/城市标注会重建，若同处 markerPane 会被后建 DOM 盖住）
    const trailPane = map.createPane('trailPane');
    trailPane.style.zIndex = '620'; // 高于 markerPane(600)，低于 tooltipPane(650)
    L.control.zoom({ position: 'bottomright', zoomInTitle: '放大', zoomOutTitle: '缩小' }).addTo(map);

    // 图层组
    for (const key of ['grid', 'circuits', 'territory', 'modern', 'cities', 'rivers', 'mountains', 'poets', 'poems', 'events', 'trails', 'heat', 'neighbors']) {
      this.groups[key] = L.layerGroup().addTo(map);
    }

    this.renderGrid();
    this.renderCoast();
    this.renderCircuits();
    this.renderRivers();
    this.renderMountains();
    this.renderCities();
    this.applyYear(this.year, true);

    // 缩放级别变化时防抖重建标注（避免飞行/滚轮缩放过程中频繁重建导致卡顿）
    let zoomTimer = 0;
    map.on('zoomend', () => {
      window.clearTimeout(zoomTimer);
      zoomTimer = window.setTimeout(() => {
        this.renderCities();
        this.renderMountains();
        this.renderCircuits();
        this.renderNeighbors();
        if (this.mode === 'modern') this.renderModernProvinces();
      }, 220);
    });
  }

  // ── 基础图层 ──
  private renderGrid() {
    const g = this.groups.grid;
    g.clearLayers();
    // 仅每 10° 一条淡网格线，降低视觉噪声
    const style: L.PolylineOptions = { color: '#c9b98f', weight: 0.5, opacity: 0.3, interactive: false };
    for (let lon = 70; lon <= 130; lon += 10) {
      L.polyline([[14, lon], [52, lon]], style).addTo(g);
    }
    for (let lat = 20; lat <= 50; lat += 10) {
      L.polyline([[lat, 68], [lat, 136]], style).addTo(g);
    }
  }

  /** 海岸线（极简示意，淡虚线，营造陆海分明的舆图感） */
  private renderCoast() {
    for (const line of COASTLINES) {
      L.polyline(smooth(line, false).map(toLL), {
        color: '#6e7f76',
        weight: 1,
        opacity: 0.45,
        dashArray: '2 3',
        interactive: false,
      }).addTo(this.groups.grid);
    }
  }

  /** 周边政权与海域标注（古代：随年份切换；现代：现代国家名） */
  private renderNeighbors() {
    const g = this.groups.neighbors;
    g.clearLayers();
    if (!this.layersOn.has('neighbors')) return;
    const s = this.labelScale();
    if (this.mode === 'modern') {
      for (const n of MODERN_NEIGHBORS) {
        const icon = L.divIcon({
          className: 'map-neighbor-label',
          html: `<span style="font-size:${(12 * s).toFixed(1)}px">${n.name}</span>`,
          iconSize: [Math.round(120 * s), Math.round(20 * s)],
          iconAnchor: [Math.round(60 * s), Math.round(10 * s)],
        });
        const mk = L.marker([n.lat, n.lon], { icon, interactive: true });
        mk.bindTooltip(`<b>${n.name}</b><br/>${n.note}`, { direction: 'top', opacity: 0.96 });
        mk.addTo(g);
      }
      for (const sea of SEAS) {
        const icon = L.divIcon({
          className: 'map-sea-label',
          html: `<span>${sea.name}</span>`,
          iconSize: [100, 18],
          iconAnchor: [50, 9],
        });
        L.marker([sea.lat, sea.lon], { icon, interactive: false }).addTo(g);
      }
      return;
    }
    for (const n of NEIGHBORS) {
      const v = [...n.variants].reverse().find(
        (vv) => (vv.start ?? 0) <= this.year && (vv.end ?? 9999) >= this.year
      );
      if (!v || !v.name) continue;
      const icon = L.divIcon({
        className: 'map-neighbor-label',
        html: `<span style="font-size:${(12.5 * s).toFixed(1)}px">${v.name}</span>`,
        iconSize: [Math.round(110 * s), Math.round(20 * s)],
        iconAnchor: [Math.round(55 * s), Math.round(10 * s)],
      });
      const mk = L.marker([n.lat, n.lon], { icon, interactive: true });
      mk.bindTooltip(`<b>${v.name}</b><br/>${n.note}`, { direction: 'top', opacity: 0.96 });
      mk.addTo(g);
    }
    for (const s of SEAS) {
      const icon = L.divIcon({
        className: 'map-sea-label',
        html: `<span>${s.name}</span>`,
        iconSize: [100, 18],
        iconAnchor: [50, 9],
      });
      L.marker([s.lat, s.lon], { icon, interactive: false }).addTo(g);
    }
  }

  private renderRivers() {
    const g = this.groups.rivers;
    g.clearLayers();
    const isCanal = (id: string) => id === 'tongjiqu' || id === 'yongjiqu';
    for (const r of RIVERS) {
      const line = L.polyline(smooth(r.pts, false).map(toLL), {
        color: isCanal(r.id) ? '#9aa886' : '#7c8f74',
        weight: r.id === 'changjiang' || r.id === 'huanghe' ? 2.0 : 1.2,
        opacity: isCanal(r.id) ? 0.5 : 0.62,
        dashArray: isCanal(r.id) ? '4 8' : undefined,
        interactive: false,
      }).addTo(g);
      if (isCanal(r.id)) line.bindTooltip(r.name + '（示意线路）', { sticky: true });
      // 河流名（宽容器 + 居中，避免换行）
      const mid = r.pts[Math.floor(r.pts.length / 2)];
      L.marker([mid[1], mid[0]], {
        icon: L.divIcon({ className: 'map-river-label', html: `<span>${r.name}</span>`, iconSize: [170, 18], iconAnchor: [85, 9] }),
        interactive: false,
      }).addTo(g);
    }
    for (const rd of RIDGES) {
      L.polyline(smooth(rd.pts, false).map(toLL), {
        color: '#a3906c', weight: 1.2, opacity: 0.8, dashArray: '2 5', interactive: false,
      }).addTo(g);
      const mid = rd.pts[Math.floor(rd.pts.length / 2)];
      L.marker([mid[1], mid[0]], {
        icon: L.divIcon({ className: 'map-ridge-label', html: `<span>${rd.name}</span>`, iconSize: [120, 16], iconAnchor: [60, 8] }),
        interactive: false,
      }).addTo(g);
    }
  }

  private renderMountains() {
    const g = this.groups.mountains;
    g.clearLayers();
    const ms = LOCATIONS.filter((l) => l.kind === 'mountain' || l.kind === 'pass' || l.kind === 'site');
    // 低缩放只显示山形符号，放大后显示山名，避免标注堆叠
    const zoom = this.map?.getZoom() ?? 5;
    const showName = zoom >= 5.8;
    const s = this.labelScale();
    for (const m of ms) {
      const icon = L.divIcon({
        className: 'map-mountain',
        html: `<div class="mt-tri"></div>${showName ? `<div class="mt-name" style="font-size:${(11 * s).toFixed(1)}px">${m.name}</div>` : ''}`,
        iconSize: [Math.round(56 * s), Math.round(34 * s)],
        iconAnchor: [Math.round(28 * s), Math.round(8 * s)],
      });
      const mk = L.marker([m.lat, m.lon], { icon, interactive: true });
      mk.bindTooltip(`${m.name} · ${m.modern}`, { direction: 'top', offset: [0, -6] });
      mk.on('click', () => this.onCityClick(m.id));
      mk.addTo(g);
    }
    // 湖泊水域标注
    const waters = LOCATIONS.filter((l) => l.kind === 'water');
    for (const w of waters) {
      const icon = L.divIcon({
        className: 'map-water-label',
        html: `<span>${w.name}</span>`,
        iconSize: [80, 16],
        iconAnchor: [40, 8],
      });
      L.marker([w.lat, w.lon], { icon, interactive: false }).addTo(g);
    }
  }

  /** 标注随缩放的放大系数（基准 1.0，每放大一级 +12%，最高 1.55 封顶） */
  private labelScale(): number {
    const z = this.map?.getZoom() ?? 5;
    return Math.min(1.55, Math.max(1, 1 + (z - 5) * 0.12));
  }

  private cityIcon(loc: { name: string; modern: string; rank?: number }, ancient: boolean) {
    const rank = loc.rank ?? 3;
    const cls = rank === 1 ? 'city-l1' : rank === 2 ? 'city-l2' : 'city-l3';
    const label = ancient ? loc.name : loc.modern.replace(/^今/, '');
    // 圆点必须落在真实坐标点上（高亮波纹以坐标点为圆心），名称向右延伸
    const s = this.labelScale();
    const dotSize = (rank === 1 ? 12 : rank === 2 ? 10 : 8) * s;
    const nameSize = (rank === 1 ? 13.5 : rank === 2 ? 12.5 : 11) * s;
    return L.divIcon({
      className: 'map-city-wrap',
      html: `<div class="${cls}"><span class="city-dot" style="width:${dotSize}px;height:${dotSize}px"></span><span class="city-name" style="font-size:${nameSize}px">${label}</span></div>`,
      iconSize: [Math.round(96 * s), Math.round(20 * s)],
      iconAnchor: [dotSize / 2, Math.round(10 * s)],
    });
  }

  renderCities() {
    const g = this.groups.cities;
    g.clearLayers();
    if (!this.map) return;
    const ancient = this.mode === 'ancient';
    const zoom = this.map.getZoom();
    const cands: { loc: (typeof LOCATIONS)[number]; rank: number; pt: L.Point }[] = [];
    for (const loc of LOCATIONS) {
      if (loc.kind !== 'capital' && loc.kind !== 'zhou' && loc.kind !== 'county') continue;
      const rank = loc.rank ?? 3;
      // 低缩放仅显示都城与大州，放大后再显示一般州县
      if (rank >= 3 && zoom < 5.2) continue;
      if (rank === 2 && zoom < 4.2) continue;
      cands.push({ loc, rank, pt: this.map.latLngToContainerPoint([loc.lat, loc.lon]) });
    }
    // 防重叠：按等级优先，屏幕距离过近者隐藏标注（标注自坐标点向右延伸，故横向阈值需覆盖标注宽度并随缩放联动）
    cands.sort((a, b) => a.rank - b.rank);
    const kept: L.Point[] = [];
    const minDX = (zoom >= 6 ? 52 : 86) * this.labelScale();
    for (const c of cands) {
      const overlaps = kept.some(
        (k) => Math.abs(k.x - c.pt.x) < minDX && Math.abs(k.y - c.pt.y) < 17
      );
      if (overlaps) continue;
      kept.push(c.pt);
      const mk = L.marker([c.loc.lat, c.loc.lon], {
        icon: this.cityIcon(c.loc, ancient),
        interactive: true,
      });
      mk.bindTooltip(`${c.loc.name}（${c.loc.modern}）`, { direction: 'top', offset: [0, -8] });
      mk.on('click', () => this.onCityClick(c.loc.id));
      mk.addTo(g);
    }
  }

  // ── 道级区划（开元十五道，示意） ──
  private renderCircuits() {
    const g = this.groups.circuits;
    g.clearLayers();
    for (const c of CIRCUITS) {
      const poly = L.polygon(smooth(c.polygon, true).map(toLL), {
        color: c.color,
        weight: 1.2,
        opacity: 0.65,
        // 道界用圆滑实线，与疆域虚线形成层级区分
        fillColor: c.color,
        fillOpacity: 0.2,
        interactive: true,
      });
      poly.bindTooltip(`${c.name}（示意区划 · 可信度：${CRED_SHORT[c.credibility]}）`, { sticky: true, opacity: 0.96 });
      poly.on('click', () => this.onCircuitClick(c.id));
      poly.addTo(g);
      const b = poly.getBounds();
      if (b.isValid() || c.labelPos) {
        const center = c.labelPos ? L.latLng(c.labelPos[1], c.labelPos[0]) : b.getCenter();
        const s = this.labelScale();
        L.marker(center, {
          icon: L.divIcon({
            className: 'map-circuit-label',
            html: `<span style="color:${c.color};font-size:${(13 * s).toFixed(1)}px">${c.short}</span>`,
            iconSize: [Math.round(90 * s), Math.round(22 * s)],
            iconAnchor: [Math.round(45 * s), Math.round(11 * s)],
          }),
          interactive: false,
        }).addTo(g);
      }
    }
  }

  // ── 疆域 ──
  applyYear(year: number, force = false) {
    if (!this.map || (year === this.year && !force)) return;
    this.year = year;
    this.renderTerritory();
    this.renderNeighbors();
    this.renderPoetsLayer();
    if (this.yearMode) this.renderPoemLayer();
  }

  private renderTerritory() {
    const g = this.groups.territory;
    g.clearLayers();
    if (this.mode === 'modern') {
      // 现代省界底图由 renderModernProvinces 绘制（真实行政区划数据）；数据来源说明由右下角角标呈现
      return;
    }
    const terr = TERRITORIES.find((t) => this.year >= t.start && this.year <= t.end);
    const period = territoryPeriodForYear(this.year);
    if (!terr) return;
    // 主疆域可能由多块飞地组成（如西域四镇、剑南岭南），逐环绘制
    for (const ring of terr.polygons) {
      const smoothRing = smooth(ring, true).map(toLL);
      // 套边画法：填充 → 浅色外晕 → 深色虚线内边，疆域轮廓更醒目
      L.polygon(smoothRing, {
        stroke: false,
        fillColor: period.color,
        fillOpacity: 0.22,
        interactive: false,
      }).addTo(g);
      L.polygon(smoothRing, {
        stroke: true, weight: 5, color: '#f7efdd', opacity: 0.95, fill: false, interactive: false,
      }).addTo(g);
      L.polygon(smoothRing, {
        stroke: true,
        weight: 1.8,
        color: '#6b4f2e',
        opacity: 0.95,
        dashArray: '7 5', // 不确定边界以虚线表达
        fill: false,
        interactive: false,
      }).addTo(g);
    }
    for (const zone of terr.zones ?? []) {
      const fill =
        zone.type === 'jimi' ? '#b08d4f'
        : zone.type === 'fanzhen' ? '#a83a2b'
        : zone.type === 'occupied' ? '#8a6a5a'
        : zone.type === 'rival' ? '#5a6b8c'
        : zone.type === 'neighbor' ? '#5f8a7d'
        : '#8a7f68';
      for (const ring of zone.polygons) {
        const poly = L.polygon(smooth(ring, true).map(toLL), {
          color: fill,
          weight: 1.4,
          opacity: 0.9,
          dashArray: '4 5',
          fillColor: fill,
          fillOpacity: zone.type === 'fanzhen' ? 0.24 : zone.type === 'occupied' ? 0.2 : 0.14,
          interactive: true,
        });
        poly.bindTooltip(`${zone.name}｜${zone.note}`, { direction: 'top', opacity: 0.96 });
        poly.addTo(g);
      }
    }
    // 疆域分期说明改由地图顶部横幅显示（terr-banner），不再于图中央标注
  }

  // ── 诗人活动（按年） ──
  private renderPoetsLayer() {
    const g = this.groups.poets;
    g.clearLayers();
    if (!this.layersOn.has('poets')) return;
    const alive = poetsAliveInYear(this.year);
    for (const p of alive) {
      const { loc, note } = poetLocAtYear(p, this.year);
      if (!loc) continue;
      const icon = L.divIcon({
        className: 'map-poet-dot',
        html: `<span class="poet-dot-core"></span>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });
      const mk = L.marker([loc.lat, loc.lon], { icon });
      mk.bindTooltip(`${p.name}${note ? '｜' + note : ''}`, {
        direction: 'top', offset: [0, -4], opacity: 0.95,
      });
      mk.on('click', () => this.onPoetDotClick(p.id));
      mk.addTo(g);
    }
  }

  // ── 诗歌创作地点 ──
  renderPoemLayer() {
    const g = this.groups.poems;
    g.clearLayers();
    if (!this.layersOn.has('poems')) return;
    const list = this.yearMode ? poemsInYear(this.year) : undefined;
    const poems = list ?? this.allPoemsWithLoc();
    if (this.yearMode && list && list.length === 0) return;
    for (const p of poems) {
      const loc = poemLoc(p);
      if (!loc) continue;
      const icon = L.divIcon({
        className: 'map-poem-mark',
        html: `<span class="poem-mark-core"></span>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });
      const mk = L.marker([loc.lat, loc.lon], { icon });
      mk.bindTooltip(p.title, { direction: 'top', offset: [0, -4] });
      mk.on('click', () => this.onPoemClick(p.id));
      mk.addTo(g);
    }
  }

  private allPoemsWithLoc(): Poem[] {
    return POEMS.filter((p) => poemLoc(p) !== null);
  }

  // ── 历史事件：不以符号上图，点击地点后在右侧面板查看该地相关事件 ──

  private locById(id: string) {
    return getLoc(id);
  }

  // ── 热力图 ──
  renderHeat(periodId: string) {
    const g = this.groups.heat;
    g.clearLayers();
    this.heatPeriod = periodId;
    const cells = heatmapData(periodId);
    const max = Math.max(1, ...cells.map((c) => c.count));
    for (const c of cells) {
      const r = 6 + Math.sqrt(c.count / max) * 22;
      const cm = L.circleMarker([c.loc.lat, c.loc.lon], {
        radius: r,
        color: '#a83a2b',
        weight: 1,
        opacity: 0.85,
        fillColor: '#b5442f',
        fillOpacity: 0.3,
      });
      cm.bindTooltip(`${c.loc.name}（${c.loc.modern}）· 库内可考创作 ${c.count} 首`, { direction: 'top' });
      cm.on('click', () => this.onHeatClick(c));
      cm.addTo(g);
    }
  }

  clearHeat() {
    this.groups.heat.clearLayers();
  }

  // ── 诗人轨迹 ──
  /** nodes: 'cursor'=仅一个移动头像（单诗人播放）| 'all'=所有节点画像（对比模式） */
  showTrails(items: TrailItem[], opts?: { nodes?: 'all' | 'cursor' }) {
    this.clearTrails();
    // 确保轨迹图层组在地图上（图层同步可能将其移除，绘制轨迹时必须挂回）
    if (this.map && !this.map.hasLayer(this.groups.trails)) {
      this.groups.trails.addTo(this.map);
    }
    const showAll = opts?.nodes === 'all';
    for (const it of items) {
      const poet = this.poetById(it.poetId);
      if (!poet) continue;
      const evs = poet.events
        .filter((e) => e.loc && e.year !== undefined)
        .sort((a, b) => (a.year ?? 0) - (b.year ?? 0))
        .map((e) => {
          const loc = this.locById(e.loc!);
          return {
            year: e.year as number,
            latlng: [loc!.lat, loc!.lon] as [number, number],
            label: e.label,
            detail: e.detail,
            locId: e.loc!,
          };
        });
      if (evs.length < 2) continue;
      const rec: TrailRecord = {
        ...it,
        events: evs,
        nodes: [],
      };
      rec.line = L.polyline(evs.map((e) => e.latlng), {
        color: it.color,
        weight: 2.4,
        opacity: 0.7,
        dashArray: '6 5',
      }).addTo(this.groups.trails);
      // 单诗人模式：里程碑以带序号的数字圆点保留（动线可辨，不喧宾夺主），当前所在地显示头像
      if (!showAll) {
        // 同地点的多个里程碑合并为一个序号圆点（避免同坐标堆叠只露出最大序号），
        // 播放经过该地点时序号随里程碑递增：1、2、3……
        const locNodes = new Map<string, { marker: L.Marker; firstIdx: number; lastIdx: number }>();
        evs.forEach((e, i) => {
          const prev = locNodes.get(e.locId);
          if (prev) {
            prev.lastIdx = i;
            return;
          }
          const mk = L.marker(e.latlng, { icon: this.trailDotIcon(it.color, i + 1), pane: 'trailPane' });
          mk.bindTooltip(`${it.name} · ${e.year}年 · ${e.label}`, { direction: 'top' });
          mk.on('click', () => this.onTrailNodeClick(it.poetId, i));
          mk.addTo(this.groups.trails);
          rec.nodes.push(mk);
          locNodes.set(e.locId, { marker: mk, firstIdx: i, lastIdx: i });
        });
        rec.locNodes = locNodes;
      }
      if (showAll) {
        const img = portraitOf(it.poetId);
        evs.forEach((e) => {
          const icon = L.divIcon({
            className: 'map-trail-node',
            html: img
              ? `<span class="trail-node-img-wrap" style="box-shadow: 0 0 0 3px ${it.color}, 0 2px 6px rgba(0,0,0,0.35)"><img src="${img}" alt=""/></span>`
              : `<span class="trail-node-seal" style="border-color:${it.color}">${sealChar(poet)}</span>`,
            iconSize: [42, 42],
            iconAnchor: [21, 46], // 头像悬于地点上方，避免遮挡地名
          });
          const mk = L.marker(e.latlng, { icon, pane: 'trailPane' });
          mk.bindTooltip(`${it.name} · ${e.year}年 · ${e.label}`, { direction: 'top' });
          mk.on('click', () => this.onPoetDotClick(it.poetId));
          mk.addTo(this.groups.trails);
          rec.nodes.push(mk);
        });
      }
      this.trails.push(rec);
    }
    if (showAll && this.trails.length) {
      const all = this.trails.flatMap((t) => t.events.map((e) => L.latLng(e.latlng[0], e.latlng[1])));
      if (all.length) this.map?.fitBounds(L.latLngBounds(all).pad(0.25), { animate: true });
      // 对比模式：在相遇时空标注双方头像（环色用各自轨迹色）
      const ids = new Set(items.map((i) => i.poetId));
      const trailColors = Object.fromEntries(items.map((i) => [i.poetId, i.color]));
      for (const m of MEETINGS) {
        if (!m.loc || !m.poets.every((p) => ids.has(p))) continue;
        const loc = this.locById(m.loc);
        if (!loc) continue;
        const icon = this.meetingIcon(m, trailColors);
        const mk = L.marker([loc.lat, loc.lon], { icon, zIndexOffset: 950, pane: 'trailPane' });
        mk.bindTooltip(
          `<b>${m.label}</b><br/>${m.poets.map((p) => this.poetById(p)?.name ?? p).join(' · ')}<br/>${m.year}${m.yearEnd ? '—' + m.yearEnd : ''}年${m.funFact ? `<br/><span class="tip-fun">彩 · ${m.funFact}</span>` : ''}`,
          { direction: 'top', opacity: 0.96 }
        );
        mk.addTo(this.groups.trails);
      }
    } else {
      // 单诗人模式：初始显示一个头像于第一个节点，不改变用户缩放
      const first = this.trails[0];
      if (first) this.setTrailCursor(first.poetId, 0, false);
    }
  }

  /** 相遇标记：并排头像，左侧为主人（朱砂圈），右侧友人（其他色圈），顶部“会”字小徽 */
  private meetingIcon(m: Meeting, colors: Record<string, string>, mainPoetId?: string) {
    const ordered =
      mainPoetId && m.poets.includes(mainPoetId)
        ? [mainPoetId, ...m.poets.filter((p) => p !== mainPoetId)]
        : m.poets;
    const show = ordered.slice(0, 3);
    const size = 40;
    const gap = 4;
    const step = size + gap;
    const html =
      `<div class="meet-wrap" style="width:${show.length * step}px">` +
      show
        .map((pid, i) => {
          const img = portraitOf(pid);
          const nm = this.poetById(pid)?.name ?? pid;
          const color = colors[pid] ?? '#a83a2b';
          return img
            ? `<span class="meet-portrait" style="left:${i * step}px; box-shadow: 0 0 0 3px ${color}, 0 2px 6px rgba(0,0,0,0.35)"><img src="${img}" alt=""/></span>`
            : `<span class="meet-seal" style="left:${i * step}px; box-shadow: 0 0 0 3px ${color}">${nm.charAt(0)}</span>`;
        })
        .join('') +
      `<span class="meet-badge">会</span></div>`;
    const w = show.length * step;
    return L.divIcon({ className: 'map-meet', html, iconSize: [w, 52], iconAnchor: [w / 2, 68] });
  }

  /** 播放到某时空节点时渲染相遇头像（无相遇则清除） */
  renderMeeting(meeting: Meeting | null, currentPoetId?: string) {
    // 恢复主人头像显示
    const rec = currentPoetId ? this.trails.find((t) => t.poetId === currentPoetId) : undefined;
    if (rec?.cursor) {
      const el = rec.cursor.getElement() as HTMLElement | undefined;
      if (el) el.style.display = '';
    }
    if (this.meetingMarker) {
      this.meetingMarker.remove();
      this.meetingMarker = null;
    }
    if (!meeting || !meeting.loc || !this.map) return;
    const loc = this.locById(meeting.loc);
    if (!loc) return;
    const palette = ['#a83a2b', '#2e5e4e', '#b0792a', '#7a5ca8', '#3b6ea5'];
    const colors: Record<string, string> = {};
    meeting.poets.forEach((pid, i) => {
      colors[pid] = pid === currentPoetId ? '#a83a2b' : palette[(i + 1) % palette.length];
    });
    const icon = this.meetingIcon(meeting, colors, currentPoetId);
    const mk = L.marker([loc.lat, loc.lon], { icon, zIndexOffset: 1000, pane: 'trailPane' });
    mk.bindTooltip(
      `<b>${meeting.label}</b><br/>${meeting.poets.map((p) => this.poetById(p)?.name ?? p).join(' · ')}<br/>${meeting.year}${meeting.yearEnd ? '—' + meeting.yearEnd : ''}年 · 可信度：${CRED_SHORT[meeting.credibility]}${meeting.funFact ? `<br/><span class="tip-fun">彩 · ${meeting.funFact}</span>` : ''}`,
      { direction: 'top', opacity: 0.96 }
    );
    this.meetingMarker = mk.addTo(this.groups.trails);
    // 隐藏单独的主人头像，与相遇头像并排显示，避免遮挡
    if (rec?.cursor) {
      const el = rec.cursor.getElement() as HTMLElement | undefined;
      if (el) el.style.display = 'none';
    }
  }

  /** 移动当前头像；保持用户选定的缩放比例，只平移镜头 */
  setTrailCursor(poetId: string, idx: number, pan = true) {
    if (this.cursorAnim) {
      cancelAnimationFrame(this.cursorAnim);
      this.cursorAnim = 0;
    }
    const rec = this.trails.find((t) => t.poetId === poetId);
    if (!rec || !rec.events[idx]) return;
    if (rec.cursor) rec.cursor.remove();
    const e = rec.events[idx];
    const img = portraitOf(rec.poetId);
    const icon = L.divIcon({
      className: 'map-trail-cursor',
      html: img
        ? `<span class="trail-node-img-wrap trail-cursor-img" style="box-shadow: 0 0 0 3px ${rec.color}, 0 2px 8px rgba(0,0,0,0.4)"><img src="${img}" alt=""/></span>`
        : `<span class="trail-node-seal" style="border-color:${rec.color}">${rec.name.charAt(0)}</span>`,
      iconSize: [42, 42],
      iconAnchor: [21, 58], // 头像悬于地点上方（底部与地名标注盒之间留出空隙）
    });
    rec.cursor = L.marker(e.latlng, { icon, zIndexOffset: 1000, pane: 'trailPane' }).addTo(this.groups.trails);
    this.updateTrailDot(poetId, idx);
    if (pan && this.map) {
      this.map.panTo(e.latlng, { animate: true, duration: 0.8 });
    }
  }

  /** 里程碑序号圆点 */
  private trailDotIcon(color: string, n: number) {
    return L.divIcon({
      className: 'map-trail-dot',
      html: `<span class="trail-dot-core" style="background:${color}">${n}</span>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });
  }

  /** 到达里程碑 idx 时，将该地点的序号圆点更新为当前里程碑号（同地多次里程碑合并为一个圆点，序号随进度递增） */
  private updateTrailDot(poetId: string, idx: number) {
    const rec = this.trails.find((t) => t.poetId === poetId);
    if (!rec?.locNodes) return;
    const e = rec.events[idx];
    const node = e ? rec.locNodes.get(e.locId) : undefined;
    if (!node) return;
    node.lastIdx = idx;
    node.marker.setIcon(this.trailDotIcon(rec.color, idx + 1));
    node.marker.getTooltip()?.setContent(`${rec.name} · ${e.year}年 · ${e.label}`);
  }

  /** 头像沿轨迹线连续滑动到目标节点（播放用），镜头保持缩放只平移 */
  animateCursorTo(poetId: string, idx: number, durationMs = 1000) {
    const rec = this.trails.find((t) => t.poetId === poetId);
    if (!rec || !rec.events[idx]) return;
    // 里程碑序号与生平面板高亮同拍更新（面板随 idx 即时高亮，序号不应等滑动完成）
    this.updateTrailDot(poetId, idx);
    if (!rec.cursor) {
      this.setTrailCursor(poetId, idx, false);
      return;
    }
    if (this.cursorAnim) cancelAnimationFrame(this.cursorAnim);
    const from = rec.cursor.getLatLng();
    const to = L.latLng(rec.events[idx].latlng[0], rec.events[idx].latlng[1]);
    const start = performance.now();
    const step = (t: number) => {
      if (!rec.cursor) return;
      const k = Math.min(1, (t - start) / durationMs);
      rec.cursor.setLatLng([
        from.lat + (to.lat - from.lat) * k,
        from.lng + (to.lng - from.lng) * k,
      ]);
      this.cursorAnim = k < 1 ? requestAnimationFrame(step) : 0;
    };
    this.cursorAnim = requestAnimationFrame(step);
    this.map?.panTo(to, { animate: true, duration: Math.min(0.9, durationMs / 1000) });
  }

  clearTrails() {
    if (this.cursorAnim) {
      cancelAnimationFrame(this.cursorAnim);
      this.cursorAnim = 0;
    }
    this.trails.forEach((t) => {
      t.line?.remove();
      t.nodes.forEach((n) => n.remove());
      t.cursor?.remove();
    });
    this.trails = [];
    this.meetingMarker = null;
    this.groups.trails.clearLayers();
  }

  // ── 辅助 ──
  /** 定位地点：保持用户缩放比例（仅当缩放过低时提升到 4.5 以保证可辨识） */
  flyToLoc(locId: string) {
    const loc = this.locById(locId);
    if (!loc || !this.map) return;
    const zoom = this.map.getZoom();
    if (zoom < 4.2) {
      this.map.setView([loc.lat, loc.lon], 4.5, { animate: true, duration: 0.8 });
    } else {
      this.map.panTo([loc.lat, loc.lon], { animate: true, duration: 0.8 });
    }
    this.pulseLoc(locId);
  }

  pulseLoc(locId: string) {
    if (this.highlightMarker) this.highlightMarker.remove();
    const loc = this.locById(locId);
    if (!loc || !this.map) return;
    const icon = L.divIcon({
      className: 'map-pulse',
      html: `<span class="pulse-core"></span>`,
      iconSize: [30, 30],
      iconAnchor: [15, 15],
    });
    this.highlightMarker = L.marker([loc.lat, loc.lon], { icon, zIndexOffset: 900 }).addTo(this.map);
    window.setTimeout(() => {
      this.highlightMarker?.remove();
      this.highlightMarker = null;
    }, 3600);
  }

  // ── 图层与模式切换 ──
  setLayers(layers: Set<string>) {
    this.layersOn = layers;
    for (const key of ['circuits', 'territory', 'cities', 'rivers', 'mountains', 'poets', 'poems', 'events', 'trails', 'heat', 'neighbors', 'modern'] as const) {
      const on = key === 'territory' ? layers.has('territory') : layers.has(key);
      if (key === 'modern') continue;
      if (on) {
        if (!this.map?.hasLayer(this.groups[key])) this.groups[key].addTo(this.map!);
      } else {
        if (this.map?.hasLayer(this.groups[key])) this.groups[key].remove();
      }
    }
    this.renderTerritory();
    this.renderNeighbors();
    this.renderPoetsLayer();
    this.renderPoemLayer();
  }

  setMode(mode: MapMode) {
    this.mode = mode;
    this.renderCities();
    this.renderTerritory();
    this.renderNeighbors();
    if (mode === 'modern') {
      this.renderModernProvinces();
    } else {
      this.groups.modern.clearLayers();
    }
  }

  /** 现代省界底图（真实行政区划数据，含省名标注） */
  private renderModernProvinces() {
    const g = this.groups.modern;
    g.clearLayers();
    const zoom = this.map?.getZoom() ?? 5;
    const showName = zoom >= 5.2;
    for (const p of CHINA_PROVINCES) {
      const geo: any = p.g;
      if (!geo || !Array.isArray(geo) || !geo.length) continue;
      // Polygon: geo[0][0] 为 [x,y]；MultiPolygon: geo[0][0][0] 为 [x,y]
      const isMulti = Array.isArray(geo[0]) && Array.isArray(geo[0][0]) && Array.isArray(geo[0][0][0]);
      const polys: any[] = isMulti ? geo : [geo];
      const firstRing: number[][] = polys[0][0];
      // 质心（用于省名标注）
      let sx = 0, sy = 0;
      for (const pt of firstRing) { sx += pt[0]; sy += pt[1]; }
      const cx = sx / firstRing.length, cy = sy / firstRing.length;
      const short = p.n.replace(/省|市|特别行政区|壮族|回族|维吾尔|自治区/g, '');
      for (const poly of polys) {
        for (const ring of poly) {
          if (!ring || ring.length < 3) continue;
          const ll = ring.map((pt: number[]) => [pt[1], pt[0]] as [number, number]);
          if (p.n === '南海诸岛') {
            // 断续线以虚线呈现
            L.polyline(ll, {
              color: '#a89b7d', weight: 0.8, opacity: 0.55, dashArray: '4 4', interactive: false,
            }).addTo(g);
          } else {
            L.polygon(ll, {
              color: '#a89b7d', weight: 0.8, opacity: 0.55,
              fillColor: '#e9dfc6', fillOpacity: 0.3,
              interactive: false,
            }).addTo(g);
          }
        }
      }
      if (showName && cx > 70 && cx < 140 && cy > 15 && cy < 55) {
        L.marker([cy, cx], {
          icon: L.divIcon({
            className: 'map-province-label',
            html: `<span>${short}</span>`,
            iconSize: [80, 14],
            iconAnchor: [40, 7],
          }),
          interactive: false,
        }).addTo(g);
      }
    }
  }

  setYearMode(on: boolean) {
    this.yearMode = on;
    this.renderPoemLayer();
  }

  setYear(year: number) {
    this.applyYear(year);
  }

  /** 回到默认主视角（线性缩放动画，直接过渡到初始大小，无飞行弧线过冲） */
  resetView() {
    this.map?.setView([33.6, 106.5], 4.85, { animate: true, duration: 1.0 });
  }

  private poetById(id: string) {
    return getPoet(id);
  }
}

/** 全局地图控制器单例 */
export const mapCtrl = new MapController();
