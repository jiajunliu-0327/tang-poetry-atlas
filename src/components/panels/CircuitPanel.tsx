import { useMemo } from 'react';
import { POEMS } from '../../data';
import type { Circuit } from '../../data';
import { effectiveCircuit, locsOfCircuit, poemLoc } from '../../lib/dataService';
import { CredBadge, Section, SourceList } from './common';

interface Props {
  circuit: Circuit;
  onOpen: (v: any) => void;
}

export function CircuitPanel({ circuit, onOpen }: Props) {
  const locs = useMemo(() => locsOfCircuit(circuit.name), [circuit.name]);
  const poemCount = useMemo(() => {
    const ids = new Set(locs.map((l) => l.id));
    return POEMS.filter((p) => {
      const loc = poemLoc(p);
      return loc && ids.has(loc.id);
    }).length;
  }, [locs]);

  return (
    <div className="panel circuit-panel">
      <header className="panel-head">
        <div>
          <h2 className="panel-title" style={{ color: circuit.color }}>{circuit.name}</h2>
          <div className="panel-sub muted">开元十五道之一（733—907）</div>
        </div>
        <CredBadge cred={circuit.credibility} />
      </header>
      <div className="panel-body">
        <Section title="说明">
          <p className="kv">{circuit.note}</p>
          <p className="kv muted">道界为学术简化示意，非精确政区边界；完整道界请参考谭其骧《中国历史地图集》。</p>
        </Section>
        <Section title={`库内收录州府与地点（${locs.length}）`}>
          <div className="circuit-locs">
            {locs.filter((l) => l.kind === 'capital' || l.kind === 'zhou' || l.kind === 'county').map((l) => (
              <button key={l.id} className="circuit-loc" onClick={() => onOpen({ kind: 'loc', id: l.id })}>
                <b>{l.name}</b>
                <small>{l.modern}</small>
              </button>
            ))}
          </div>
          {locs.filter((l) => !['capital', 'zhou', 'county'].includes(l.kind)).length > 0 && (
            <p className="kv muted">
              另有 {locs.filter((l) => !['capital', 'zhou', 'county'].includes(l.kind)).length} 处山川胜迹（山岳、关隘、水域）。
            </p>
          )}
        </Section>
        <Section title="文学活动">
          <p className="kv">该道内可考诗歌创作约 {poemCount} 首（按库内收录统计，地点待考者不计）。</p>
        </Section>
      </div>
      <div className="panel-foot">
        <SourceList refs={circuit.sources} />
      </div>
    </div>
  );
}
