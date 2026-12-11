import { useMemo, useState } from 'react';
import { LIT_PERIODS } from '../../data';
import { heatmapData } from '../../lib/dataService';
import { CredBadge, Section } from './common';

interface Props {
  onOpen: (v: any) => void;
  onLocate: (locId: string) => void;
  period: string;
  onPeriodChange: (p: string) => void;
}

export function HeatPanel({ onOpen, onLocate, period, onPeriodChange }: Props) {
  const cells = useMemo(() => heatmapData(period), [period]);
  const total = cells.reduce((s, c) => s + c.count, 0);

  return (
    <div className="panel heat-panel">
      <header className="panel-head">
        <div>
          <h2 className="panel-title">唐代诗歌地理</h2>
          <div className="panel-sub muted">按「有地理依据的诗歌创作记录」统计，不含地点待考作品。</div>
        </div>
      </header>
      <div className="panel-body">
        <Section title="分期筛选">
          <div className="kv-row wrap">
            <button className={period === 'all' ? 'chip on' : 'chip'} onClick={() => onPeriodChange('all')}>
              全唐（{heatmapData('all').length} 地）
            </button>
            {LIT_PERIODS.map((p) => (
              <button key={p.id} className={period === p.id ? 'chip on' : 'chip'} onClick={() => onPeriodChange(p.id)}>
                {p.short}
              </button>
            ))}
          </div>
        </Section>
        <Section title={`创作密度统计（共 ${total} 条可考创作记录）`}>
          {cells.length === 0 ? (
            <p className="kv muted">该时段库内暂无地点可考的创作记录，不生成虚假热力数据。</p>
          ) : (
            <ol className="heat-list">
              {cells.map((c) => (
                <li key={c.loc.id} className="heat-row">
                  <button className="heat-main" onClick={() => onLocate(c.loc.id)}>
                    <span
                      className="heat-dot"
                      style={{
                        width: 8 + Math.sqrt(c.count) * 3.4,
                        height: 8 + Math.sqrt(c.count) * 3.4,
                      }}
                    />
                    <span className="heat-name">{c.loc.name}</span>
                    <span className="heat-modern">{c.loc.modern}</span>
                    <b>{c.count}</b>
                  </button>
                  <div className="heat-poems">
                    {c.poems.slice(0, 6).map((p) => (
                      <button key={p.id} className="lnk" onClick={() => onOpen({ kind: 'poem', id: p.id })}>
                        《{p.title}》
                      </button>
                    ))}
                    {c.poems.length > 6 && <span className="muted">…共 {c.poems.length} 首</span>}
                  </div>
                </li>
              ))}
            </ol>
          )}
        </Section>
        <p className="kv muted">
          统计口径说明：仅统计创作地点有文献或学术依据的作品；地点系推定者不计入；
          库内数据为精选样本，不代表唐代诗歌创作的全貌。
        </p>
      </div>
    </div>
  );
}
