import { useEffect, useMemo, useRef, useState } from 'react';
import { RELATIONS } from '../../data';
import { getPoet } from '../../lib/dataService';
import type { PoetRelation, RelationType } from '../../types';
import { CredBadge, PoetLink, Section } from './common';

interface Props {
  onOpen: (v: any) => void;
}

const TYPE_LABEL: Record<RelationType, string> = {
  friendship: '挚友', teacher: '知遇/师生', relative: '亲属', changhe: '唱和', literary: '文学交往', contemporary: '同时代',
};

const TYPE_COLOR: Record<RelationType, string> = {
  friendship: '#a83a2b', teacher: '#2e5e4e', relative: '#b0792a', changhe: '#7a5ca8', literary: '#3b6ea5', contemporary: '#8a8578',
};

/** 简易力导向布局（无第三方依赖） */
function useLayout(nodes: string[], edges: PoetRelation[]) {
  return useMemo(() => {
    const W = 760, H = 520;
    const pos = new Map<string, { x: number; y: number }>();
    nodes.forEach((n, i) => {
      const angle = (i / nodes.length) * Math.PI * 2;
      pos.set(n, { x: W / 2 + Math.cos(angle) * 210, y: H / 2 + Math.sin(angle) * 160 });
    });
    const adj = new Map<string, string[]>();
    for (const e of edges) {
      adj.set(e.a, [...(adj.get(e.a) ?? []), e.b]);
      adj.set(e.b, [...(adj.get(e.b) ?? []), e.a]);
    }
    // 迭代：斥力 + 边引力 + 中心引力
    for (let iter = 0; iter < 260; iter++) {
      const forces = new Map<string, { x: number; y: number }>();
      nodes.forEach((n) => forces.set(n, { x: 0, y: 0 }));
      const apply = (n: string, fx: number, fy: number) => {
        const f = forces.get(n)!;
        f.x += fx; f.y += fy;
      };
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = pos.get(nodes[i])!, b = pos.get(nodes[j])!;
          const dx = a.x - b.x, dy = a.y - b.y;
          const d = Math.max(18, Math.hypot(dx, dy));
          const rep = 2600 / (d * d);
          const ux = dx / d, uy = dy / d;
          apply(nodes[i], ux * rep, uy * rep);
          apply(nodes[j], -ux * rep, -uy * rep);
        }
      }
      for (const e of edges) {
        const a = pos.get(e.a)!, b = pos.get(e.b)!;
        const dx = b.x - a.x, dy = b.y - a.y;
        const d = Math.max(1, Math.hypot(dx, dy));
        const att = 0.028 * (d - 110);
        const ux = dx / d, uy = dy / d;
        apply(e.a, ux * att, uy * att);
        apply(e.b, -ux * att, -uy * att);
      }
      for (const n of nodes) {
        const p = pos.get(n)!;
        const fx = (W / 2 - p.x) * 0.012;
        const fy = (H / 2 - p.y) * 0.012;
        apply(n, fx, fy);
      }
      for (const n of nodes) {
        const p = pos.get(n)!, f = forces.get(n)!;
        const damp = 0.85;
        p.x += f.x * damp;
        p.y += f.y * damp;
        p.x = Math.max(30, Math.min(W - 30, p.x));
        p.y = Math.max(30, Math.min(H - 30, p.y));
      }
    }
    return { pos, W, H };
  }, [nodes.length, edges.length]);
}

export function RelationsPanel({ onOpen }: Props) {
  const nodes = useMemo(() => {
    const set = new Set<string>();
    RELATIONS.forEach((r) => { set.add(r.a); set.add(r.b); });
    return [...set].filter((id) => getPoet(id));
  }, []);
  const edges = useMemo(
    () => RELATIONS.filter((r) => getPoet(r.a) && getPoet(r.b)),
    []
  );
  const { pos, W, H } = useLayout(nodes, edges);
  const [selected, setSelected] = useState<PoetRelation | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const t = setTimeout(() => svgRef.current?.classList.add('ready'), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="panel relations-panel">
      <header className="panel-head">
        <div>
          <h2 className="panel-title">诗人关系网络</h2>
          <div className="panel-sub muted">仅收录有文献依据或学界公认的交往；节点可点击，边可查看交往依据。</div>
        </div>
      </header>
      <div className="panel-body">
        <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className="rel-svg">
          {edges.map((e) => {
            const a = pos.get(e.a), b = pos.get(e.b);
            if (!a || !b) return null;
            const on = selected?.id === e.id;
            return (
              <g key={e.id} className="rel-edge-g" onClick={() => setSelected(on ? null : e)}>
                <line
                  x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                  stroke={TYPE_COLOR[e.type]} strokeWidth={on ? 3.5 : 1.6} strokeOpacity={on ? 1 : 0.55}
                  strokeDasharray={e.type === 'contemporary' ? '5 5' : undefined}
                />
              </g>
            );
          })}
          {nodes.map((id) => {
            const p = pos.get(id);
            const poet = getPoet(id)!;
            if (!p) return null;
            return (
              <g key={id} className="rel-node-g" onClick={() => onOpen({ kind: 'poet', id })}>
                <circle cx={p.x} cy={p.y} r={15} className="rel-node" />
                <text x={p.x} y={p.y + 4.5} textAnchor="middle" className="rel-node-text">{poet.name.slice(0, 2)}</text>
                <text x={p.x} y={p.y + 30} textAnchor="middle" className="rel-node-label">{poet.name}</text>
              </g>
            );
          })}
        </svg>
        {selected && (
          <div className="rel-detail">
            <div className="rel-detail-h">
              <b>{getPoet(selected.a)?.name} 与 {getPoet(selected.b)?.name}</b>
              <span className="rel-type" style={{ color: TYPE_COLOR[selected.type] }}>
                {TYPE_LABEL[selected.type]} · {selected.label}
              </span>
              <CredBadge cred={selected.credibility} />
            </div>
            <p>{selected.evidence}</p>
          </div>
        )}
        <Section title="图例">
          <div className="rel-legend">
            {(Object.keys(TYPE_LABEL) as RelationType[]).map((t) => (
              <span key={t}><i style={{ background: TYPE_COLOR[t] }} />{TYPE_LABEL[t]}</span>
            ))}
          </div>
        </Section>
        <Section title="关系一览">
          <ul className="rel-list">
            {edges.map((r) => (
              <li key={r.id} className="rel-item" onClick={() => setSelected(r)}>
                <div className="rel-h">
                  <PoetLink poetId={r.a} onOpen={onOpen} /> 与 <PoetLink poetId={r.b} onOpen={onOpen} />
                  <span className="rel-type">{r.label}</span>
                  <CredBadge cred={r.credibility} />
                </div>
                <div className="rel-evidence">{r.evidence}</div>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </div>
  );
}
