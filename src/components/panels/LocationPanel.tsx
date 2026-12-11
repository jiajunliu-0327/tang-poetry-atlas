import { useMemo } from 'react';
import type { HistLoc } from '../../types';
import { EVENTS, POEMS, POETS } from '../../data';
import { poemLoc, poemsMentioning } from '../../lib/dataService';
import { CredBadge, PoetLink, Section } from './common';

interface Props {
  loc: HistLoc;
  onOpen: (v: any) => void;
  onLocate: (locId: string) => void;
}

const KIND_LABEL: Record<HistLoc['kind'], string> = {
  capital: '都城', zhou: '州府', county: '县镇', mountain: '山岳', water: '水域',
  pass: '关隘', site: '古迹胜迹', region: '区域（示意）',
};

export function LocationPanel({ loc, onOpen, onLocate }: Props) {
  const poetsHere = useMemo(
    () => POETS.filter((p) => p.events.some((e) => e.loc === loc.id)),
    [loc.id]
  );
  const poemsHere = useMemo(
    () => POEMS.filter((p) => poemLoc(p)?.id === loc.id),
    [loc.id]
  );
  const eventsHere = useMemo(
    () => EVENTS.filter((e) => (e.locIds ?? []).includes(loc.id)),
    [loc.id]
  );
  const mentionsHere = useMemo(() => poemsMentioning(loc.id), [loc.id]);
  return (
    <div className="panel loc-panel">
      <header className="panel-head">
        <div>
          <h2 className="panel-title">{loc.name}</h2>
          <div className="panel-sub">
            <span className="muted">今</span>{loc.modern.replace(/^今/, '')}
            <span>· {KIND_LABEL[loc.kind]}</span>
            {loc.circuit && <span>· 唐属{loc.circuit}</span>}
          </div>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => onLocate(loc.id)}>地图定位</button>
      </header>
      <div className="panel-body">
        {loc.aliases && loc.aliases.length > 0 && (
          <Section title="别称">
            <div className="kv-row wrap">
              {loc.aliases.map((a) => <span key={a} className="chip chip-static">{a}</span>)}
            </div>
          </Section>
        )}
        {loc.note && (
          <Section title="说明">
            <p className="kv muted">{loc.note}</p>
          </Section>
        )}
        <Section title="古今对应" right={<CredBadge cred={loc.cred ?? 'B'} />}>
          <p className="kv">
            {loc.name}，{loc.modern}
            <span className="muted">（古代州府范围与现代城市并不完全重合，此为本项目采用的地理对应位置）</span>
          </p>
        </Section>
        {poetsHere.length > 0 && (
          <Section title={`曾居此地的诗人（${poetsHere.length}）`}>
            <div className="kv-row wrap">
              {poetsHere.map((p) => <PoetLink key={p.id} poetId={p.id} onOpen={onOpen} />)}
            </div>
          </Section>
        )}
        {poemsHere.length > 0 && (
          <Section title={`可考作于此地的诗歌（${poemsHere.length}）`}>
            <ul className="poem-list">
              {poemsHere.slice(0, 30).map((p) => (
                <li key={p.id}>
                  <button className="poem-row" onClick={() => onOpen({ kind: 'poem', id: p.id })}>
                    <span className="poem-title">《{p.title}》</span>
                    <span className="poem-meta">
                      {POETS.find((pp) => pp.id === p.poetId)?.name}
                      {p.place?.uncertain ? ' · 地点系推定' : ''}
                    </span>
                  </button>
                </li>
              ))}
              {poemsHere.length > 30 && <li className="muted">…共 {poemsHere.length} 首，其余请按诗人检索。</li>}
            </ul>
          </Section>
        )}
        {mentionsHere.length > 0 && (
          <Section title={`诗中提及此地的作品（${mentionsHere.length}）`}>
            <ul className="poem-list">
              {mentionsHere.map((p) => (
                <li key={p.id}>
                  <button className="poem-row" onClick={() => onOpen({ kind: 'poem', id: p.id })}>
                    <span className="poem-title">《{p.title}》</span>
                    <span className="poem-meta">{POETS.find((pp) => pp.id === p.poetId)?.name}</span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="kv muted">提及并非创作于此地：诗中地名多为意象或途经之地。</p>
          </Section>
        )}
        {eventsHere.length > 0 && (
          <Section title="相关历史事件">
            <div className="kv-row wrap">
              {eventsHere.map((e) => (
                <button key={e.id} className="lnk" onClick={() => onOpen({ kind: 'event', id: e.id })}>
                  {e.name}（{e.year}{e.endYear ? `—${e.endYear}` : ''}）
                </button>
              ))}
            </div>
          </Section>
        )}
      </div>
    </div>
  );
}
