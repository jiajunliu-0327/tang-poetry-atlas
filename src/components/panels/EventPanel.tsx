import type { HistEvent } from '../../types';
import { getLoc, getPoem, getPoet } from '../../lib/dataService';
import { CredBadge, LocLink, PoetLink, Section, SourceList } from './common';

interface Props {
  event: HistEvent;
  onOpen: (v: any) => void;
  onLocate: (locId: string) => void;
}

export function EventPanel({ event, onOpen, onLocate }: Props) {
  return (
    <div className="panel event-panel">
      <header className="panel-head">
        <div>
          <h2 className="panel-title">{event.name}</h2>
          <div className="panel-sub">
            {event.year !== undefined && (
              <span>
                {event.yearUncertain ? '约' : ''}
                {event.year}{event.endYear ? `—${event.endYear}` : ''}年
              </span>
            )}
          </div>
        </div>
        <CredBadge cred={event.credibility} />
      </header>
      <div className="panel-body">
        <Section title="发生地点">
          <div className="kv-row wrap">
            {(event.locIds ?? []).map((lid) => (
              <span key={lid}>
                <LocLink locId={lid} onOpen={onOpen} />
                <button className="btn btn-sm" onClick={() => onLocate(lid)}>定位</button>
              </span>
            ))}
            {(!event.locIds || event.locIds.length === 0) && <span className="muted">地点待考</span>}
          </div>
        </Section>
        <Section title="事件介绍">
          <p className="kv">{event.summary}</p>
        </Section>
        {event.relatedPoets && event.relatedPoets.length > 0 && (
          <Section title="相关诗人">
            <div className="kv-row wrap">
              {event.relatedPoets.map((pid) => (
                <PoetLink key={pid} poetId={pid} onOpen={onOpen} />
              ))}
            </div>
          </Section>
        )}
        {event.relatedPoems && event.relatedPoems.length > 0 && (
          <Section title="相关诗歌">
            <ul className="poem-list">
              {event.relatedPoems.map((pid) => {
                const p = getPoem(pid);
                if (!p) return null;
                return (
                  <li key={pid}>
                    <button className="poem-row" onClick={() => onOpen({ kind: 'poem', id: pid })}>
                      <span className="poem-title">《{p.title}》</span>
                      <span className="poem-meta">{getPoet(p.poetId)?.name ?? ''}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Section>
        )}
      </div>
      <div className="panel-foot">
        <SourceList refs={event.sources} />
      </div>
    </div>
  );
}
