import { useMemo } from 'react';
import { TERRITORY_PERIODS } from '../../data';
import {
  eventsInYear,
  getPoet,
  poemsInYear,
  poetsAliveInYear,
  territoryForYearNote,
} from '../../lib/dataService';
import { CredBadge, PoetLink, Section } from './common';

interface Props {
  year: number;
  onOpen: (v: any) => void;
  onYearChange: (y: number) => void;
}

export function YearPanel({ year, onOpen, onYearChange }: Props) {
  const alive = useMemo(() => poetsAliveInYear(year), [year]);
  const poems = useMemo(() => poemsInYear(year), [year]);
  const events = useMemo(() => eventsInYear(year), [year]);
  const period = TERRITORY_PERIODS.find((p) => year >= p.start && year <= p.end);

  const certain = poems.filter((p) => p.date?.year === year);
  const ranged = poems.filter((p) => p.date?.year !== year);

  return (
    <div className="panel year-panel">
      <header className="panel-head">
        <div>
          <h2 className="panel-title year-title">公元 {year} 年</h2>
          <div className="panel-sub">
            {period && <span className="period-chip" style={{ background: period.color }}>{period.short}</span>}
            <span className="muted">{territoryForYearNote(year)}</span>
          </div>
        </div>
        <div className="year-nav">
          <button className="btn btn-sm" onClick={() => onYearChange(Math.max(618, year - 1))} title="上一年">◀</button>
          <button className="btn btn-sm" onClick={() => onYearChange(Math.min(907, year + 1))} title="下一年">▶</button>
        </div>
      </header>

      <div className="panel-body">
        <Section title={`当年在世的重要诗人（库内 ${alive.length} 位）`}>
          <div className="kv-row wrap">
            {alive.map((p) => (
              <span key={p.id} className="alive-chip">
                <PoetLink poetId={p.id} onOpen={onOpen} />
                {p.died === year && <small className="muted">·本年卒</small>}
                {p.born === year && <small className="muted">·本年生</small>}
              </span>
            ))}
          </div>
        </Section>

        <Section title={`本年可考创作（${certain.length} 首）`}>
          {certain.length === 0 ? (
            <p className="kv muted">本年库内暂无年代确考的创作记录。{ranged.length > 0 ? '（另有区间推定之作，见下。）' : '不以下一年代作品填充。'}</p>
          ) : (
            <ul className="poem-list">
              {certain.map((p) => (
                <li key={p.id}>
                  <button className="poem-row" onClick={() => onOpen({ kind: 'poem', id: p.id })}>
                    <span className="poem-title">《{p.title}》</span>
                    <span className="poem-meta">{getPoet(p.poetId)?.name ?? '作者待考'}</span>
                    <CredBadge cred={p.credibility.date} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Section>

        {ranged.length > 0 && (
          <Section title={`约作于此期（区间推定，${ranged.length} 首）`}>
            <ul className="poem-list">
              {ranged.map((p) => (
                <li key={p.id}>
                  <button className="poem-row" onClick={() => onOpen({ kind: 'poem', id: p.id })}>
                    <span className="poem-title">《{p.title}》</span>
                    <span className="poem-meta">
                      {getPoet(p.poetId)?.name ?? '作者待考'} · {p.date?.start}—{p.date?.end}年
                    </span>
                    <CredBadge cred={p.credibility.date} />
                  </button>
                </li>
              ))}
            </ul>
          </Section>
        )}

        <Section title={`本年历史事件（${events.length}）`}>
          {events.length === 0 ? (
            <p className="kv muted">本年库内暂无收录事件。</p>
          ) : (
            <ul className="event-mini">
              {events.map((e) => (
                <li key={e.id}>
                  <button className="lnk" onClick={() => onOpen({ kind: 'event', id: e.id })}>{e.name}</button>
                </li>
              ))}
            </ul>
          )}
        </Section>
      </div>
    </div>
  );
}
