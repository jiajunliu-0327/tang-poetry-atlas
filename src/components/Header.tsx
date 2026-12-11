import { useEffect, useRef, useState } from 'react';
import { searchAll } from '../lib/dataService';
import type { SearchHit } from '../lib/dataService';

interface Props {
  onOpen: (v: any) => void;
  onShowYear: (y: number) => void;
  onToggleCompare: () => void;
  onToggleHeat: () => void;
  onToggleRelations: () => void;
  onReset: () => void;
  onToggleFullscreen: () => void;
  onFeedback: () => void;
  fullscreen: boolean;
}

const DYNASTIES = ['先秦', '秦汉', '魏晋南北朝', '隋', '唐', '五代', '宋', '元', '明', '清'];

export function Header(props: Props) {
  const [q, setQ] = useState('');
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [focused, setFocused] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setHits(searchAll(q)), 120);
    return () => clearTimeout(t);
  }, [q]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setFocused(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const open = (hit: SearchHit) => {
    setQ('');
    setFocused(false);
    switch (hit.group) {
      case 'poet': props.onOpen({ kind: 'poet', id: hit.id }); break;
      case 'poem': props.onOpen({ kind: 'poem', id: hit.id }); break;
      case 'loc': props.onOpen({ kind: 'loc', id: hit.id }); break;
      case 'event': props.onOpen({ kind: 'event', id: hit.id }); break;
      case 'year': props.onShowYear(parseInt(hit.id, 10)); break;
      case 'school': props.onOpen({ kind: 'school', name: hit.id }); break;
    }
  };

  const submit = () => {
    const s = q.trim();
    if (/^\d{3,4}$/.test(s)) {
      const y = parseInt(s, 10);
      if (y >= 618 && y <= 907) {
        setQ('');
        setFocused(false);
        props.onShowYear(y);
        return;
      }
    }
    if (hits.length > 0) open(hits[0]);
  };

  return (
    <header className="app-header">
      <div className="brand">
        <div className="seal">唐</div>
        <div className="brand-text">
          <h1>中国诗歌时空志</h1>
          <span className="brand-sub">唐朝篇 · 公元 618—907 年</span>
        </div>
      </div>

      <nav className="dynasty-nav">
        {DYNASTIES.map((d) => (
          <button key={d} className={d === '唐' ? 'dynasty-chip on' : 'dynasty-chip'} disabled={d !== '唐'} title={d !== '唐' ? '后续版本扩展' : '当前朝代'}>
            {d}
          </button>
        ))}
      </nav>

      <div className="search-wrap" ref={boxRef}>
        <input
          className="search-input"
          placeholder="搜索诗人 / 诗篇 / 诗句 / 地点 / 年份（618—907）/ 流派…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setFocused(true)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
        />
        <button className="search-btn" onClick={submit}>搜</button>
        {focused && q.trim() && (
          <div className="search-drop">
            {hits.length === 0 && <div className="search-empty">未找到匹配结果。可尝试：李白 / 杜甫 / 春望 / 长安 / 755 / 边塞诗派</div>}
            {hits.map((h, i) => (
              <button key={h.group + h.id + i} className="search-hit" onClick={() => open(h)}>
                <span className={`hit-tag tag-${h.group}`}>
                  {h.group === 'poet' ? '诗人' : h.group === 'poem' ? '诗篇' : h.group === 'loc' ? '地点' : h.group === 'year' ? '年份' : h.group === 'event' ? '事件' : '流派'}
                </span>
                <span className="hit-title">{h.title}</span>
                <span className="hit-sub">{h.subtitle}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="header-actions">
        <button className="hdr-btn hdr-btn-home" onClick={props.onReset} title="清屏并回到初始画面（快捷键 Esc）">🏠 归位</button>
        <button className="hdr-btn" onClick={props.onToggleCompare}>轨迹对比</button>
        <button className="hdr-btn" onClick={props.onToggleHeat}>诗歌地理</button>
        <button className="hdr-btn" onClick={props.onToggleRelations}>关系网络</button>
        <button className="hdr-btn" onClick={props.onToggleFullscreen}>{props.fullscreen ? '退出全屏' : '全屏'}</button>
        <button className="hdr-btn hdr-btn-fb" onClick={props.onFeedback} title="反馈与建议">反馈</button>
      </div>
    </header>
  );
}
