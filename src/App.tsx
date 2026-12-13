import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Header } from './components/Header';
import { LayerControls } from './components/LayerControls';
import { MapView } from './components/MapView';
import { TimelineBar } from './components/TimelineBar';
import { ComparePanel, COMPARE_COLORS } from './components/panels/ComparePanel';
import { EventPanel } from './components/panels/EventPanel';
import { HeatPanel } from './components/panels/HeatPanel';
import { LocationPanel } from './components/panels/LocationPanel';
import { PoemPanel } from './components/panels/PoemPanel';
import { PoetPanel, TrailPlayback } from './components/panels/PoetPanel';
import { RelationsPanel } from './components/panels/RelationsPanel';
import { SchoolPanel } from './components/panels/SchoolPanel';
import { YearPanel } from './components/panels/YearPanel';
import { CircuitPanel } from './components/panels/CircuitPanel';
import { Feedback } from './components/Feedback';
import { mapCtrl } from './lib/mapController';
import { TERRITORY_PERIODS, emperorOfYear } from './data';
import {
  getCircuit,
  getEvent,
  getLoc,
  getPoem,
  getPoet,
  locatedEvents,
  meetingsAtStop,
} from './lib/dataService';
import type { HeatCell } from './lib/dataService';
import type { PoetEvent } from './types';

type View =
  | { kind: 'none' }
  | { kind: 'poet'; id: string }
  | { kind: 'poem'; id: string }
  | { kind: 'event'; id: string }
  | { kind: 'loc'; id: string }
  | { kind: 'year'; year: number }
  | { kind: 'relations' }
  | { kind: 'compare' }
  | { kind: 'heat' }
  | { kind: 'school'; name: string }
  | { kind: 'heatDetail'; cell: HeatCell }
  | { kind: 'circuit'; id: string };

// 默认开启低噪声图层；诗人活动红点、诗歌创作地点默认关闭（需时在图例控制中开启），保证首屏可读性
const DEFAULT_LAYERS = ['circuits', 'territory', 'cities', 'rivers', 'mountains', 'neighbors'];

export default function App() {
  const [view, setView] = useState<View>({ kind: 'none' });
  const viewRef = useRef<View>(view);
  /** 面板导航栈（回退用）；长度经 state 暴露以驱动按钮显隐 */
  const histRef = useRef<View[]>([]);
  const [histLen, setHistLen] = useState(0);
  const [year, setYearState] = useState(618); // 默认从唐朝建立之年起
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [layers, setLayers] = useState<Set<string>>(new Set(DEFAULT_LAYERS));
  const layersRef = useRef(layers);
  const [mode, setMode] = useState<'ancient' | 'modern'>('ancient');
  const [legendOpen, setLegendOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [trails, setTrails] = useState<{ poetId: string; name: string; color: string }[]>([]);
  const [playback, setPlaybackState] = useState<TrailPlayback>({ poetId: null, idx: 0, playing: false, speed: 1 });
  const playbackRef = useRef(playback);
  const [compareSel, setCompareSel] = useState<string[]>([]);
  const [heatPeriod, setHeatPeriod] = useState('all');
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const updatePlayback = useCallback((patch: Partial<TrailPlayback>) => {
    playbackRef.current = { ...playbackRef.current, ...patch };
    setPlaybackState(playbackRef.current);
  }, []);

  const setYear = useCallback((y: number) => {
    setYearState(y);
    mapCtrl.setYear(y);
    // 年度诗歌视图打开时，时间轴拖动要同步切换面板所展示的年份
    setView((v) => (v.kind === 'year' ? { kind: 'year', year: y } : v));
  }, []);

  useEffect(() => {
    viewRef.current = view;
  }, [view]);

  const pushHist = useCallback((v: View) => {
    histRef.current = [...histRef.current, v];
    setHistLen(histRef.current.length);
  }, []);
  const popHist = useCallback((): View | undefined => {
    const h = histRef.current;
    if (!h.length) return undefined;
    const top = h[h.length - 1];
    histRef.current = h.slice(0, -1);
    setHistLen(histRef.current.length);
    return top;
  }, []);

  /** 回退到上一个面板（不产生新的历史记录）；返回是否成功 */
  const goBack = useCallback(() => {
    const prev = popHist();
    if (!prev) return;
    setView(prev);
    if (prev.kind === 'year') {
      setYearState(prev.year);
      mapCtrl.setYear(prev.year);
    }
    if (prev.kind === 'heat') {
      // 热力视图回退时无需重建，面板按当前筛选重新渲染即可
    }
  }, [popHist]);

  /** 关闭面板：清空导航栈 */
  const closePanel = useCallback(() => {
    histRef.current = [];
    setHistLen(0);
    if (viewRef.current.kind === 'year') mapCtrl.setYearMode(false);
    if (viewRef.current.kind === 'heat') mapCtrl.clearHeat();
    setView({ kind: 'none' });
  }, []);

  /** 打开年度诗歌视图：退出诗人轨迹模式（停止播放、清除轨迹与生卒带），时间轴恢复全局自由拖动 */
  const enterYearView = useCallback((y: number) => {
    if (viewRef.current.kind !== 'none') pushHist(viewRef.current);
    updatePlayback({ playing: false, poetId: null, idx: 0 });
    setTrails([]);
    mapCtrl.clearTrails();
    mapCtrl.renderMeeting(null);
    setYearState(y);
    mapCtrl.setYear(y);
    setView({ kind: 'year', year: y });
  }, [updatePlayback, pushHist]);

  // ── 全局时间轴播放（副作用统一由下方 year 同步 effect 处理，updater 保持纯函数） ──
  useEffect(() => {
    if (!playing) return;
    const iv = window.setInterval(() => {
      setYearState((y) => Math.min(907, y + 1));
    }, 950 / speed);
    return () => window.clearInterval(iv);
  }, [playing, speed]);

  // 播放中的年份变化：同步地图引擎与年度诗歌面板；到达 907（唐亡）自动停止
  useEffect(() => {
    if (!playing) return;
    mapCtrl.setYear(year);
    setView((v) => (v.kind === 'year' ? { kind: 'year', year } : v));
    if (year >= 907) setPlaying(false);
  }, [playing, year]);

  // ── 诗人生平轨迹播放 ──
  useEffect(() => {
    if (!playback.playing || !playback.poetId) return;
    const poet = getPoet(playback.poetId);
    if (!poet) return;
    const evs = locatedEvents(poet);
    const iv = window.setInterval(() => {
      const p = playbackRef.current;
      if (!p.poetId || p.idx >= evs.length - 1) {
        updatePlayback({ playing: false });
        return;
      }
      const ni = p.idx + 1;
      updatePlayback({ idx: ni });
      const pid = p.poetId;
      const ev = evs[ni];
      const meet = ev.year !== undefined ? meetingsAtStop(pid, ev.year, ev.loc)[0] : undefined;
      // 头像沿轨迹线连续滑动（动画时长随播放速度自适应，不超过节拍间隔）
      const baseDur = Math.min(1400, Math.max(450, (1700 / p.speed) * 0.8));
      // 相遇节点：先加速滑动到目的地，到达后再显示会友头像
      const dur = meet ? Math.max(380, baseDur * 0.6) : baseDur;
      mapCtrl.animateCursorTo(pid, ni, dur);
      if (meet) {
        window.setTimeout(() => {
          if (playbackRef.current.poetId === pid && playbackRef.current.idx === ni) {
            mapCtrl.renderMeeting(meet, pid);
          }
        }, dur + 80);
      } else {
        mapCtrl.renderMeeting(null, pid);
      }
      if (ev.year !== undefined) {
        setYearState(ev.year);
        mapCtrl.setYear(ev.year);
      }
    }, 1700 / playback.speed);
    return () => window.clearInterval(iv);
  }, [playback.playing, playback.poetId, playback.speed, updatePlayback]);

  /** 根据当前时空节点刷新相遇头像 */
  const refreshMeeting = useCallback((poetId: string, ev?: PoetEvent) => {
    const meet =
      ev && ev.year !== undefined ? meetingsAtStop(poetId, ev.year, ev.loc)[0] : undefined;
    mapCtrl.renderMeeting(meet ?? null, poetId);
  }, []);

  /** 清屏：擦除轨迹/标记、关闭面板、年份与视角复位、图层恢复默认 */
  const resetAll = useCallback(() => {
    setPlaying(false);
    updatePlayback({ playing: false, poetId: null, idx: 0 });
    histRef.current = [];
    setHistLen(0);
    setView({ kind: 'none' });
    mapCtrl.setYearMode(false);
    mapCtrl.clearHeat();
    mapCtrl.clearTrails();
    mapCtrl.renderMeeting(null);
    setTrails([]);
    const defaults = new Set(DEFAULT_LAYERS);
    layersRef.current = defaults;
    setLayers(defaults);
    mapCtrl.setLayers(defaults);
    setMode('ancient');
    mapCtrl.setMode('ancient');
    setYearState(618);
    mapCtrl.setYear(618);
    mapCtrl.resetView();
  }, [updatePlayback]);

  // Esc 键 = 回到主视角（输入框中输入时除外）
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const t = e.target as HTMLElement;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
      resetAll();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [resetAll]);

  // ── 打开视图（含地图副作用） ──
  const open = useCallback((v: View) => {
    // 压栈当前面板（供回退）；同面板重复打开不压栈
    const prev = viewRef.current;
    const samePanel = prev.kind === v.kind && (v as { id?: string }).id === (prev as { id?: string }).id;
    if (prev.kind !== 'none' && !samePanel) pushHist(prev);
    // 关闭上一个视图的地图模式
    if (prev.kind === 'year' && v.kind !== 'year') mapCtrl.setYearMode(false);
    if (prev.kind === 'heat' && v.kind !== 'heat' && v.kind !== 'heatDetail') {
      mapCtrl.clearHeat();
    }
    setView(v);
    switch (v.kind) {
      case 'poet': {
        const poet = getPoet(v.id);
        if (!poet) return;
        const item = { poetId: v.id, name: poet.name, color: '#a83a2b' };
        setTrails([item]);
        mapCtrl.showTrails([item], { nodes: 'cursor' });
        updatePlayback({ poetId: v.id, idx: 0, playing: false });
        const first = locatedEvents(poet)[0];
        if (first?.loc) mapCtrl.flyToLoc(first.loc);
        else if (poet.birthplaceLoc) mapCtrl.flyToLoc(poet.birthplaceLoc);
        refreshMeeting(v.id, first);
        break;
      }
      case 'poem': {
        const p = getPoem(v.id);
        if (p?.place?.loc) mapCtrl.flyToLoc(p.place.loc);
        break;
      }
      case 'loc':
        mapCtrl.flyToLoc(v.id);
        break;
      case 'event': {
        const e = getEvent(v.id);
        if (!e) return;
        if (e.year !== undefined) {
          setYearState(e.year);
          mapCtrl.setYear(e.year);
        }
        if (e.locIds?.length) mapCtrl.flyToLoc(e.locIds[0]);
        break;
      }
      case 'year': {
        setYearState(v.year);
        mapCtrl.setYear(v.year);
        mapCtrl.setYearMode(true);
        break;
      }
      case 'heat': {
        setHeatPeriod('all');
        mapCtrl.renderHeat('all');
        const next = new Set(layersRef.current);
        next.add('heat');
        layersRef.current = next;
        setLayers(next);
        mapCtrl.setLayers(next);
        break;
      }
      case 'heatDetail':
        mapCtrl.flyToLoc(v.cell.loc.id);
        break;
      case 'relations':
      case 'compare':
      case 'school':
        break;
      default:
        break;
    }
  }, [updatePlayback, pushHist]);

  // ── 图层切换 ──
  const toggleLayer = useCallback((name: string) => {
    const next = new Set(layersRef.current);
    if (next.has(name)) {
      next.delete(name);
      if (name === 'heat') mapCtrl.clearHeat();
    } else {
      next.add(name);
      if (name === 'heat') mapCtrl.renderHeat(heatPeriod);
    }
    layersRef.current = next;
    setLayers(next);
    mapCtrl.setLayers(next);
  }, [heatPeriod]);

  // ── 古今切换 ──
  const switchMode = useCallback((m: 'ancient' | 'modern') => {
    setMode(m);
    mapCtrl.setMode(m);
  }, []);

  // ── 轨迹控制 ──
  const playTrail = useCallback((poetId: string) => {
    const poet = getPoet(poetId);
    if (!poet) return;
    setPlaying(false); // 进入诗人轨迹播放时，停止全局时间轴播放，避免双向驱动冲突
    const item = { poetId, name: poet.name, color: '#a83a2b' };
    setTrails([item]);
    mapCtrl.showTrails([item], { nodes: 'cursor' });
    const evs = locatedEvents(poet);
    if (evs.length === 0) return;
    updatePlayback({ poetId, idx: playbackRef.current.poetId === poetId ? playbackRef.current.idx : 0, playing: true });
    mapCtrl.setTrailCursor(poetId, playbackRef.current.idx);
    refreshMeeting(poetId, evs[playbackRef.current.idx]);
  }, [updatePlayback, refreshMeeting]);

  const jumpTrail = useCallback((poetId: string, idx: number) => {
    updatePlayback({ poetId, idx, playing: false });
    mapCtrl.setTrailCursor(poetId, idx);
    const poet = getPoet(poetId);
    const ev = poet ? locatedEvents(poet)[idx] : undefined;
    if (ev?.year !== undefined) {
      setYearState(ev.year);
      mapCtrl.setYear(ev.year);
    }
    refreshMeeting(poetId, ev);
    // 面板未打开（或打开了其他诗人）时，点击里程碑自动打开该诗人的一生界面
    setView((v) => (v.kind === 'poet' && v.id === poetId ? v : { kind: 'poet', id: poetId }));
  }, [updatePlayback, refreshMeeting]);

  // ── 对比轨迹 ──
  const showCompareTrails = useCallback(() => {
    const items = compareSel.map((id, i) => {
      const p = getPoet(id)!;
      return { poetId: id, name: p.name, color: COMPARE_COLORS[i % COMPARE_COLORS.length] };
    });
    setTrails(items);
    // 对比模式：显示全部节点画像，并缩放至适合范围
    mapCtrl.showTrails(items, { nodes: 'all' });
  }, [compareSel]);

  // ── 全屏 ──
  const toggleFullscreen = useCallback(() => {
    const el = rootRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  }, []);

  useEffect(() => {
    const onFs = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  // 挂载后把当前图层状态与年份同步给地图引擎（初始化在 MapView 子组件中先行完成）
  useEffect(() => {
    mapCtrl.setLayers(layersRef.current);
    mapCtrl.setYear(618);
  }, []);

  // ── 面板 ──
  const panel = useMemo(() => {
    const frame = (title: string, content: React.ReactNode) => (
      <aside className="side-panel">
        <div className="panel-top">
          <span className="panel-caption">{title}</span>
          <div className="panel-top-actions">
            {histLen > 0 && (
              <button className="panel-back" onClick={goBack} title="回退到上一个界面">◀ 回退</button>
            )}
            <button className="panel-close" onClick={closePanel} title="关闭">✕ 关闭</button>
          </div>
        </div>
        {content}
      </aside>
    );
    switch (view.kind) {
      case 'poet': {
        const poet = getPoet(view.id);
        if (!poet) return null;
        return frame('诗人', (
          <PoetPanel
            poet={poet}
            trails={trails}
            playback={playback}
            onOpen={open}
            onPlayTrail={playTrail}
            onTrailPause={() => updatePlayback({ playing: false })}
            onTrailResume={() => updatePlayback({ playing: true })}
            onTrailStep={(d) => {
              const p = playbackRef.current;
              if (!p.poetId) return;
              const evs = locatedEvents(getPoet(p.poetId)!);
              const ni = Math.max(0, Math.min(evs.length - 1, p.idx + d));
              jumpTrail(p.poetId, ni);
            }}
            onTrailSpeed={(s) => updatePlayback({ speed: s })}
            onTrailJump={jumpTrail}
          />
        ));
      }
      case 'poem': {
        const poem = getPoem(view.id);
        if (!poem) return null;
        return frame('诗歌', <PoemPanel poem={poem} onOpen={open} onLocate={(id) => mapCtrl.flyToLoc(id)} />);
      }
      case 'event': {
        const ev = getEvent(view.id);
        if (!ev) return null;
        return frame('历史事件', <EventPanel event={ev} onOpen={open} onLocate={(id) => mapCtrl.flyToLoc(id)} />);
      }
      case 'loc': {
        const loc = getLoc(view.id);
        if (!loc) return null;
        return frame('地点', <LocationPanel loc={loc} onOpen={open} onLocate={(id) => mapCtrl.flyToLoc(id)} />);
      }
      case 'year':
        return frame('年度诗歌', <YearPanel year={view.year} onOpen={open} onYearChange={setYear} />);
      case 'relations':
        return frame('关系网络', <RelationsPanel onOpen={open} />);
      case 'compare':
        return frame('轨迹对比', (
          <ComparePanel
            selected={compareSel}
            onToggle={(id) => setCompareSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))}
            onShowTrails={showCompareTrails}
            onOpen={open}
          />
        ));
      case 'heat':
        return frame('诗歌地理', (
          <HeatPanel
            onOpen={open}
            onLocate={(id) => mapCtrl.flyToLoc(id)}
            period={heatPeriod}
            onPeriodChange={(p) => {
              setHeatPeriod(p);
              mapCtrl.renderHeat(p);
            }}
          />
        ));
      case 'heatDetail':
        return frame('地区诗歌', (
          <div className="panel">
            <header className="panel-head">
              <div>
                <h2 className="panel-title">{view.cell.loc.name}</h2>
                <div className="panel-sub muted">{view.cell.loc.modern} · 库内可考创作 {view.cell.count} 首</div>
              </div>
            </header>
            <div className="panel-body">
              <ul className="poem-list">
                {view.cell.poems.map((p) => (
                  <li key={p.id}>
                    <button className="poem-row" onClick={() => open({ kind: 'poem', id: p.id })}>
                      <span className="poem-title">《{p.title}》</span>
                      <span className="poem-meta">{getPoet(p.poetId)?.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ));
      case 'school':
        return frame('流派', <SchoolPanel school={view.name} onOpen={open} />);
      case 'circuit': {
        const c = getCircuit(view.id);
        if (!c) return null;
        return frame('道级区划', <CircuitPanel circuit={c} onOpen={open} />);
      }
      default:
        return null;
    }
  }, [view, trails, playback, compareSel, heatPeriod, open, playTrail, jumpTrail, updatePlayback, setYear, showCompareTrails, goBack, closePanel, histLen]);

  const territoryPeriod = TERRITORY_PERIODS.find((p) => year >= p.start && year <= p.end);
  const emperor = emperorOfYear(year);

  /** 单诗人模式的人生跨度（用于时间轴生卒带与磁吸） */
  const lifespan = useMemo(() => {
    if (trails.length !== 1) return undefined;
    const poet = getPoet(trails[0].poetId);
    if (!poet) return undefined;
    return {
      poetId: poet.id,
      name: poet.name,
      color: trails[0].color,
      born: poet.born,
      died: poet.died,
      eventYears: locatedEvents(poet)
        .map((e) => e.year)
        .filter((y): y is number => y !== undefined),
    };
  }, [trails]);

  /** 时间轴拖动 → 磁吸到最近的人生节点 */
  const snapToPoetYear = useCallback(
    (y: number) => {
      if (!lifespan) return;
      const years = lifespan.eventYears;
      if (!years.length) return;
      let best = years[0];
      let bd = Infinity;
      for (const ey of years) {
        const d = Math.abs(ey - y);
        if (d < bd) {
          bd = d;
          best = ey;
        }
      }
      const poet = getPoet(lifespan.poetId);
      if (!poet) return;
      const idx = locatedEvents(poet).findIndex((e) => e.year === best);
      if (idx < 0) return;
      if (playbackRef.current.poetId === lifespan.poetId && playbackRef.current.idx === idx) return;
      jumpTrail(lifespan.poetId, idx);
    },
    [lifespan, jumpTrail]
  );

  return (
    <div className="app-root" ref={rootRef}>
      <Header
        onOpen={open}
        onShowYear={enterYearView}
        onToggleCompare={() => open(view.kind === 'compare' ? { kind: 'none' } : { kind: 'compare' })}
        onToggleHeat={() => open(view.kind === 'heat' ? { kind: 'none' } : { kind: 'heat' })}
        onToggleRelations={() => open(view.kind === 'relations' ? { kind: 'none' } : { kind: 'relations' })}
        onReset={resetAll}
        onToggleFullscreen={toggleFullscreen}
        onFeedback={() => setFeedbackOpen(true)}
        fullscreen={fullscreen}
      />
      <main className="app-main">
        <div className="map-wrap">
          {territoryPeriod && (
            <div className="terr-banner">
              <span className="tb-chip" style={{ background: territoryPeriod.color }} />
              <b>
                {emperor ? `${emperor.title}（${emperor.name}） · ${emperor.reign}` : territoryPeriod.name}
              </b>
              <small>
                {emperor ? `${emperor.start}—${emperor.end}年 · ${territoryPeriod.short}` : ''}
              </small>
            </div>
          )}
          <div className="compass" aria-hidden="true"><i className="compass-arrow" /><span className="compass-n">北</span></div>
          {feedbackOpen && <Feedback year={year} onClose={() => setFeedbackOpen(false)} />}
          {mode === 'modern' && (
            <div className="map-src-note">现代省界 · 数据：阿里云 DataV 行政区划</div>
          )}
          <MapView onOpen={open} onTrailNode={jumpTrail} />
          <LayerControls
            layers={layers}
            onToggle={toggleLayer}
            mode={mode}
            onMode={switchMode}
            legendOpen={legendOpen}
            onToggleLegend={() => setLegendOpen((v) => !v)}
          />
          {view.kind === 'none' && <Welcome onOpen={open} />}
        </div>
        {panel}
      </main>
      <TimelineBar
        year={year}
        onYearChange={setYear}
        playing={playing}
        onTogglePlay={() => setPlaying((p) => !p)}
        speed={speed}
        onSpeed={setSpeed}
        onShowYear={enterYearView}
        lifespan={lifespan}
        onPoetScrub={snapToPoetYear}
      />
    </div>
  );
}

function Welcome({ onOpen }: { onOpen: (v: any) => void }) {
  return (
    <div className="welcome-card">
      <h3>在时间与空间中重访唐诗</h3>
      <p>
        拖动地图、滑动时间轴（618—907），或从下方入口开始探索。
        所有史实均标注可信度与史料来源；暂无可靠资料处不作虚构填充。
      </p>
      <div className="welcome-links">
        <button className="chip" onClick={() => onOpen({ kind: 'poet', id: 'libai' })}>李白的一生</button>
        <button className="chip" onClick={() => onOpen({ kind: 'poet', id: 'dufu' })}>杜甫的一生</button>
        <button className="chip" onClick={() => onOpen({ kind: 'year', year: 755 })}>公元 755 年</button>
        <button className="chip" onClick={() => onOpen({ kind: 'poem', id: 'dufu-chunwang' })}>《春望》</button>
        <button className="chip" onClick={() => onOpen({ kind: 'compare' })}>李杜轨迹对比</button>
        <button className="chip" onClick={() => onOpen({ kind: 'heat' })}>诗歌地理热力图</button>
        <button className="chip" onClick={() => onOpen({ kind: 'relations' })}>诗人关系网络</button>
      </div>
      <p className="welcome-note">
        疆域图为学术简化示意（参考谭其骧《中国历史地图集》），边界线以虚线表达不确定性；
        诗歌文本以《全唐诗》通行本录入，长诗已对照影印底本核校。
        <span className="welcome-credit">策划与审校：刘家骏 · 与 DeepSeek-V4-Pro 合作创作</span>
      </p>
    </div>
  );
}
