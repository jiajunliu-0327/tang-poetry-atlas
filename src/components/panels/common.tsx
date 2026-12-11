import React from 'react';
import type { Cred, Ref } from '../../types';
import { CRED_LABEL, CRED_SHORT } from '../../types';
import { getLoc, getPoet, getSource } from '../../lib/dataService';

/** 可信度徽标（汉字：确信/可信/推断/存疑） */
export function CredBadge({ cred }: { cred?: Cred }) {
  if (!cred) return null;
  const cls = cred === 'A' ? 'cred-a' : cred === 'B' ? 'cred-b' : cred === 'C' ? 'cred-c' : 'cred-d';
  return (
    <span className={`cred-badge ${cls}`} title={CRED_LABEL[cred]}>
      {CRED_SHORT[cred]}
    </span>
  );
}

/** 史料来源列表 */
export function SourceList({ refs, title = '史料来源' }: { refs: Ref[]; title?: string }) {
  if (!refs || refs.length === 0) {
    return (
      <div className="src-block">
        <div className="src-title">{title}</div>
        <div className="src-empty">暂无可靠资料，暂不标注来源。</div>
      </div>
    );
  }
  return (
    <div className="src-block">
      <div className="src-title">{title}</div>
      <ul className="src-list">
        {refs.map((r, i) => {
          const s = getSource(r.source);
          return (
            <li key={i} className="src-item">
              <CredBadge cred={r.credibility} />
              <span className="src-text">
                {s ? (
                  <>
                    {s.title}
                    {s.author ? <em>（{s.author}）</em> : null}
                    {s.edition ? <em>，{s.edition}</em> : null}
                  </>
                ) : r.source}
                {r.detail ? <em>，{r.detail}</em> : null}
                {r.note ? <em>。{r.note}</em> : null}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** 区块标题 */
export function Section({ title, children, right }: { title: string; children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="panel-section">
      <div className="panel-section-h">
        <span className="panel-section-title">{title}</span>
        {right}
      </div>
      {children}
    </div>
  );
}

/** 地点链接 */
export function LocLink({ locId, onOpen, fallback }: { locId?: string; onOpen: (v: { kind: 'loc'; id: string }) => void; fallback?: string }) {
  if (!locId) return <span className="muted">{fallback ?? '地点待考'}</span>;
  const loc = getLoc(locId);
  return (
    <button className="lnk" onClick={() => onOpen({ kind: 'loc', id: locId })}>
      {loc ? loc.name : locId} {loc ? <small>（{loc.modern}）</small> : null}
    </button>
  );
}

/** 诗人链接 */
export function PoetLink({ poetId, onOpen }: { poetId: string; onOpen: (v: { kind: 'poet'; id: string }) => void }) {
  const poet = getPoet(poetId);
  return (
    <button className="lnk" onClick={() => onOpen({ kind: 'poet', id: poetId })}>
      {poet?.name ?? poetId}
    </button>
  );
}

/** 年份显示 */
export function YearText({ year, uncertain }: { year?: number; uncertain?: boolean }) {
  if (year === undefined) return <span className="muted">待考</span>;
  return (
    <span>
      {uncertain ? '约' : ''}
      {year}年
    </span>
  );
}

/** 时间区间显示 */
export function dateText(d: { year?: number; start?: number; end?: number; uncertain?: boolean; note?: string } | undefined): string {
  if (!d) return '创作年代待考';
  const u = d.uncertain ? '约' : '';
  if (d.year) return `${u}${d.year}年${d.note ? `（${d.note}）` : ''}`;
  if (d.start && d.end) return `${u}${d.start}—${d.end}年${d.note ? `（${d.note}）` : ''}`;
  return d.note ?? '创作年代待考';
}
