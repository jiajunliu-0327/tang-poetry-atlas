import { useMemo, useState } from 'react';
import { LOCATIONS, POETS, RELATIONS } from '../../data';
import { getLoc } from '../../lib/dataService';
import { CredBadge, LocLink, PoetLink, Section } from './common';

interface Props {
  selected: string[]; // 已选诗人（≥1）
  onToggle: (poetId: string) => void;
  onShowTrails: () => void;
  onOpen: (v: any) => void;
}

export const COMPARE_COLORS = ['#a83a2b', '#2e5e4e', '#7a5ca8', '#b0792a'];

export function ComparePanel({ selected, onToggle, onShowTrails, onOpen }: Props) {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    if (!query.trim()) return POETS.slice(0, 40);
    return POETS.filter((p) => p.name.includes(query) || (p.zi ?? '').includes(query));
  }, [query]);

  const sharedLocs = useMemo(() => {
    if (selected.length < 2) return [];
    const sets = selected.map((id) => {
      const poet = POETS.find((p) => p.id === id)!;
      return new Set(poet.events.filter((e) => e.loc).map((e) => e.loc!));
    });
    let inter = new Set(sets[0]);
    for (let i = 1; i < sets.length; i++) inter = new Set([...inter].filter((x) => sets[i].has(x)));
    return [...inter];
  }, [selected]);

  const pairRels = useMemo(() => {
    const set = new Set(selected);
    return RELATIONS.filter((r) => set.has(r.a) && set.has(r.b));
  }, [selected]);

  const overlap = useMemo(() => {
    const poets = selected.map((id) => POETS.find((p) => p.id === id)!).filter((p) => p.born && p.died);
    if (poets.length < 2) return null;
    const start = Math.max(...poets.map((p) => p.born!));
    const end = Math.min(...poets.map((p) => p.died!));
    if (end < start) return { start, end, empty: true };
    return { start, end, empty: false };
  }, [selected]);

  return (
    <div className="panel compare-panel">
      <header className="panel-head">
        <div>
          <h2 className="panel-title">多诗人轨迹对比</h2>
          <div className="panel-sub muted">选择 2—4 位诗人，在地图上以不同颜色展示各自生平轨迹。</div>
        </div>
      </header>
      <div className="panel-body">
        <div className="compare-actions">
          <button className="btn btn-primary btn-block" disabled={selected.length < 2} onClick={onShowTrails}>
            在地图上绘制轨迹
          </button>
          {selected.length < 2 && <small className="muted">请先选择至少 2 位诗人</small>}
        </div>
        <Section title={`已选（${selected.length}）`}>
          <div className="kv-row wrap">
            {selected.length === 0 && <span className="muted">尚未选择诗人</span>}
            {selected.map((id, i) => {
              const p = POETS.find((x) => x.id === id)!;
              return (
                <span key={id} className="compare-chip" style={{ borderColor: COMPARE_COLORS[i] }}>
                  <i style={{ background: COMPARE_COLORS[i] }} />
                  {p.name}
                  <button className="x" onClick={() => onToggle(id)}>×</button>
                </span>
              );
            })}
          </div>
        </Section>

        <Section title="选择诗人">
          <input
            className="search-inline"
            placeholder="搜索诗人姓名或字号…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="compare-grid">
            {filtered.map((p) => {
              const on = selected.includes(p.id);
              const disabled = !on && selected.length >= 4;
              return (
                <button
                  key={p.id}
                  className={on ? 'compare-cell on' : 'compare-cell'}
                  disabled={disabled}
                  onClick={() => onToggle(p.id)}
                >
                  {p.name}
                  <small>{p.born ?? '?'}—{p.died ?? '?'}</small>
                </button>
              );
            })}
          </div>
        </Section>

        {overlap && (
          <Section title="共同在世时段">
            <p className="kv">
              {overlap.empty
                ? '所选诗人生卒年无交集（生卒年或存在待考项）。'
                : `${overlap.start}—${overlap.end}年（约 ${overlap.end - overlap.start + 1} 年）`}
            </p>
          </Section>
        )}

        {sharedLocs.length > 0 && (
          <Section title={`共同到访/经历之地（${sharedLocs.length}）`}>
            <div className="kv-row wrap">
              {sharedLocs.map((lid) => (
                <LocLink key={lid} locId={lid} onOpen={onOpen} />
              ))}
            </div>
            <p className="kv muted">说明：共同地点仅为二人先后到访过同一地点，不等于同时同处，也不等于曾在此交往。</p>
          </Section>
        )}

        <Section title="有史料依据的直接交往">
          {pairRels.length === 0 ? (
            <p className="kv muted">所选诗人之间暂无可靠交往记载（不因同时代而虚构关系）。</p>
          ) : (
            <ul className="rel-list">
              {pairRels.map((r) => (
                <li key={r.id} className="rel-item">
                  <div className="rel-h">
                    <PoetLink poetId={r.a} onOpen={onOpen} /> 与 <PoetLink poetId={r.b} onOpen={onOpen} />
                    <span className="rel-type">{r.label}</span>
                    <CredBadge cred={r.credibility} />
                  </div>
                  <div className="rel-evidence">{r.evidence}</div>
                </li>
              ))}
            </ul>
          )}
        </Section>
      </div>
    </div>
  );
}
