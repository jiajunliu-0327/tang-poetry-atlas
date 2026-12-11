import { useMemo } from 'react';
import { POETS } from '../../data';
import { PoetLink, Section } from './common';

interface Props {
  school: string;
  onOpen: (v: any) => void;
}

export function SchoolPanel({ school, onOpen }: Props) {
  const poets = useMemo(
    () => POETS.filter((p) => (p.school ?? '').includes(school) || (p.style ?? '').includes(school)),
    [school]
  );
  return (
    <div className="panel school-panel">
      <header className="panel-head">
        <div>
          <h2 className="panel-title">{school}</h2>
          <div className="panel-sub muted">按流派检索（基于库内流派标注）</div>
        </div>
      </header>
      <div className="panel-body">
        <Section title={`相关诗人（${poets.length}）`}>
          {poets.length === 0 ? (
            <p className="kv muted">库内暂无标注为该流派的诗人。</p>
          ) : (
            <ul className="poem-list">
              {poets.map((p) => (
                <li key={p.id}>
                  <button className="poem-row" onClick={() => onOpen({ kind: 'poet', id: p.id })}>
                    <span className="poem-title">{p.name}</span>
                    <span className="poem-meta">
                      {p.born ?? '?'}—{p.died ?? '?'} · {p.school}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Section>
      </div>
    </div>
  );
}
