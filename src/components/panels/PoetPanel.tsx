import { useEffect, useMemo, useRef, useState } from 'react';
import type { Poet, PoetEvent } from '../../types';
import {
  getLoc,
  getPoet,
  locatedEvents,
  poemsMentionedInEvent,
  poemsOfPoet,
  relationsOfPoet,
  relationPartner,
} from '../../lib/dataService';
import { portraitOf, sealChar } from '../../data/portraits';
import { CredBadge, LocLink, PoetLink, Section, SourceList, YearText } from './common';

export interface TrailPlayback {
  poetId: string | null;
  idx: number;
  playing: boolean;
  speed: number;
}

interface Props {
  poet: Poet;
  trails: { poetId: string; name: string; color: string }[];
  playback: TrailPlayback;
  onOpen: (v: any) => void;
  onPlayTrail: (poetId: string) => void;
  onTrailPause: () => void;
  onTrailResume: () => void;
  onTrailStep: (delta: number) => void;
  onTrailSpeed: (speed: number) => void;
  onTrailJump: (poetId: string, idx: number) => void;
}

const KIND_LABEL: Record<PoetEvent['kind'], string> = {
  birth: '出生', study: '求学', travel: '游历', residence: '居住', office: '任职',
  exam: '科举', exile: '贬谪', war: '战乱', meeting: '交游', death: '去世', other: '其他',
};

export function PoetPanel(props: Props) {
  const { poet, playback, onOpen } = props;
  const [tab, setTab] = useState<'life' | 'poems' | 'rels'>('life');
  const eventListRef = useRef<HTMLOListElement>(null);
  const poems = useMemo(() => poemsOfPoet(poet.id), [poet.id]);
  const rels = useMemo(() => relationsOfPoet(poet.id), [poet.id]);
  const trailEvents = useMemo(() => locatedEvents(poet), [poet]);
  const trail = props.trails.find((t) => t.poetId === poet.id);
  const isPlaying = playback.poetId === poet.id && playback.playing;
  const curEvent = playback.poetId === poet.id ? trailEvents[playback.idx] : undefined;

  /** 高亮里程碑按需滚动：被吸顶控制条遮住或移出可视区时才滚动到顶部；初始打开不滚动（保留籍贯信息） */
  useEffect(() => {
    if (playback.poetId !== poet.id) return;
    const el = eventListRef.current?.querySelector(
      `li[data-idx="${playback.idx}"]`
    ) as HTMLElement | null;
    if (!el) return;
    const body = el.closest('.panel-body') as HTMLElement | null;
    const sticky = el.closest('.life-tab')?.querySelector('.trail-controls') as HTMLElement | null;
    if (!body || !sticky) return;
    const stickyBottom = sticky.getBoundingClientRect().bottom;
    const bodyBottom = body.getBoundingClientRect().bottom;
    const itemTop = el.getBoundingClientRect().top;
    const itemBottom = el.getBoundingClientRect().bottom;
    const hiddenAbove = itemTop < stickyBottom - 2; // 被吸顶控制条遮住
    const hiddenBelow = itemBottom > bodyBottom + 2; // 超出可视区
    if (hiddenAbove || hiddenBelow) {
      el.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
  }, [playback.poetId, playback.idx, poet.id]);

  /** 当前节点时期创作的代表作品（年份±3 或同地点） */
  const relatedPoems = useMemo(() => {
    if (!curEvent?.year) return [];
    return poems
      .filter((p) => {
        const y = p.date?.year ?? p.date?.start ?? null;
        if (y !== null && Math.abs(y - (curEvent.year ?? 0)) <= 3) return true;
        return !!(p.place?.loc && curEvent.loc && p.place.loc === curEvent.loc);
      })
      .slice(0, 5);
  }, [curEvent, poems]);

  /** 事件文字中点名的诗作（本诗人 + 跨作者；已出现在「该时期代表作品」中的不重复） */
  const mentionedPoems = useMemo(() => {
    if (!curEvent) return [];
    const own = new Set(relatedPoems.map((p) => p.id));
    return poemsMentionedInEvent(curEvent, poet.id).filter((p) => !own.has(p.id));
  }, [curEvent, relatedPoems, poet.id]);

  const bornBadge = poet.bornUncertain ? 'C' : 'B';
  const diedBadge = poet.diedUncertain ? 'C' : 'B';

  return (
    <div className="panel poet-panel">
      <header className="panel-head poet-head">
        {portraitOf(poet.id) ? (
          <img className="poet-portrait" src={portraitOf(poet.id)} alt={`${poet.name}古画像`} title="古画像" />
        ) : (
          <div className="poet-seal" title="暂无画像，以姓氏印章示意">{sealChar(poet)}</div>
        )}
        <div className="poet-head-main">
          <h2 className="panel-title">{poet.name}</h2>
          <div className="panel-sub">
            {poet.zi && <span>字<strong>{poet.zi}</strong></span>}
            {poet.hao && <span>号<strong>{poet.hao}</strong></span>}
            {poet.aliases?.slice(0, 3).map((a) => <span key={a}>亦称<strong>{a}</strong></span>)}
          </div>
        </div>
        <div className="panel-lifespan">
          <span>生 <YearText year={poet.born} uncertain={poet.bornUncertain} /> <CredBadge cred={bornBadge as any} /></span>
          <span>卒 <YearText year={poet.died} uncertain={poet.diedUncertain} /> <CredBadge cred={diedBadge as any} /></span>
        </div>
      </header>

      <div className="panel-body">
        <div className="poet-meta">
          <div className="meta-row"><label>籍贯</label><span>{poet.native}</span></div>
          <div className="meta-row">
            <label>出生地</label>
            <LocLink locId={poet.birthplaceLoc} onOpen={onOpen} fallback="暂无可靠资料" />
          </div>
          <div className="meta-row">
            <label>去世地</label>
            <LocLink locId={poet.deathplaceLoc} onOpen={onOpen} fallback="暂无可靠资料" />
          </div>
          {poet.school && <div className="meta-row"><label>流派</label><span>{poet.school}</span></div>}
          {poet.style && <div className="meta-row"><label>风格</label><span>{poet.style}</span></div>}
          {poet.status && <div className="meta-row"><label>地位</label><span>{poet.status}</span></div>}
        </div>
        {poet.intro && <p className="poet-intro">{poet.intro}</p>}
        {poet.funFact && (
          <div className="fun-fact"><span className="fun-badge" title="彩蛋 · 亦取「喝彩」之意">彩</span>{poet.funFact}</div>
        )}

        {poet.representative && poet.representative.length > 0 && (
          <div className="rep-chips">
            {poet.representative.map((t) => {
              const pm = poems.find((p) => p.title.startsWith(t));
              return pm ? (
                <button key={t} className="chip" onClick={() => onOpen({ kind: 'poem', id: pm.id })}>{t}</button>
              ) : <span key={t} className="chip chip-disabled">{t}</span>;
            })}
          </div>
        )}

        <div className="panel-tabs">
          <button className={tab === 'life' ? 'tab on' : 'tab'} onClick={() => setTab('life')}>生平轨迹</button>
          <button className={tab === 'poems' ? 'tab on' : 'tab'} onClick={() => setTab('poems')}>作品（{poems.length}）</button>
          <button className={tab === 'rels' ? 'tab on' : 'tab'} onClick={() => setTab('rels')}>交往（{rels.length}）</button>
        </div>

        {tab === 'life' && (
          <div className="life-tab">
            <div className="trail-controls">
              {isPlaying ? (
                <button className="btn" onClick={props.onTrailPause}>⏸ 暂停</button>
              ) : (
                <button className="btn btn-primary" onClick={() => (playback.poetId === poet.id ? props.onTrailResume() : props.onPlayTrail(poet.id))}>
                  ▶ 播放一生
                </button>
              )}
              <button className="btn" onClick={() => props.onTrailStep(-1)} disabled={playback.poetId !== poet.id || playback.idx <= 0} title="上一步">◀</button>
              <button className="btn" onClick={() => props.onTrailStep(1)} disabled={playback.poetId !== poet.id || playback.idx >= trailEvents.length - 1} title="下一步">▶</button>
              <button
                className="btn"
                onClick={() => props.onTrailSpeed(playback.speed === 1 ? 2 : playback.speed === 2 ? 0.5 : 1)}
              >
                速度 {playback.speed === 1 ? '1×' : playback.speed === 2 ? '2×' : '0.5×'}
              </button>
              <button className="btn" onClick={() => props.onTrailJump(poet.id, 0)}>回到起点</button>
            </div>

            {curEvent && (
              <div className="trail-current" style={{ borderLeftColor: trail?.color ?? '#a83a2b' }}>
                <div className="tc-h">
                  <b>{curEvent.label}</b>
                  <span><YearText year={curEvent.year} uncertain={curEvent.yearUncertain} />{curEvent.yearEnd ? `—${curEvent.yearEnd}年` : ''} · 约{poet.born && curEvent.year ? curEvent.year - poet.born + 1 : '？'}岁</span>
                  <CredBadge cred={curEvent.credibility} />
                </div>
                <div className="tc-detail">{curEvent.detail}</div>
                <LocLink locId={curEvent.loc} onOpen={onOpen} />
                {relatedPoems.length > 0 && (
                  <div className="tc-poems">
                    <span className="muted">该时期代表作品：</span>
                    {relatedPoems.map((p) => (
                      <button key={p.id} className="lnk" onClick={() => onOpen({ kind: 'poem', id: p.id })}>
                        《{p.title}》
                      </button>
                    ))}
                  </div>
                )}
                {mentionedPoems.length > 0 && (
                  <div className="tc-poems">
                    <span className="muted">相关诗作：</span>
                    {mentionedPoems.map((p) => (
                      <button key={p.id} className="lnk" onClick={() => onOpen({ kind: 'poem', id: p.id })}>
                        《{p.title}》<span className="muted">·{getPoet(p.poetId)?.name ?? ''}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <ol className="event-list" ref={eventListRef}>
              {trailEvents.map((e, i) => (
                <li key={e.id} data-idx={i} className={playback.poetId === poet.id && playback.idx === i ? 'event-item current' : 'event-item'}>
                  <button className="event-main" onClick={() => props.onTrailJump(poet.id, i)}>
                    <span className="event-num" style={{ background: trail?.color ?? '#a83a2b' }}>{i + 1}</span>
                    <span className="event-year"><YearText year={e.year} uncertain={e.yearUncertain} /></span>
                    <span className="event-kind">{KIND_LABEL[e.kind]}</span>
                    <span className="event-label">{e.label}</span>
                    {e.loc && <span className="event-loc">{getLoc(e.loc)?.name ?? ''}</span>}
                    <CredBadge cred={e.credibility} />
                  </button>
                  <div className="event-detail">
                    {e.detail}
                    {e.yearEnd ? <span className="muted">（{e.year}—{e.yearEnd}）</span> : null}
                    {e.funFact && (
                      <div className="fun-fact"><span className="fun-badge" title="彩蛋 · 亦取「喝彩」之意">彩</span>{e.funFact}</div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}

        {tab === 'poems' && (
          <ul className="poem-list">
            {poems.length === 0 && <li className="muted">库内暂无收录作品（数据持续补充中）。</li>}
            {poems.map((p) => (
              <li key={p.id}>
                <button className="poem-row" onClick={() => onOpen({ kind: 'poem', id: p.id })}>
                  <span className="poem-title">{p.title}</span>
                  <span className="poem-meta">
                    {p.genre}
                    {p.date?.year ? ` · ${p.date.year}年` : p.date?.start ? ` · 约${p.date.start}—${p.date.end ?? ''}年` : ' · 年代待考'}
                    {p.place?.loc ? ` · ${getLoc(p.place.loc)?.name ?? ''}` : ''}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {tab === 'rels' && (
          <ul className="rel-list">
            {rels.length === 0 && <li className="muted">暂无有史料依据的交往记录。</li>}
            {rels.map((r) => (
              <li key={r.id} className="rel-item">
                <div className="rel-h">
                  <PoetLink poetId={relationPartner(r, poet.id)} onOpen={onOpen} />
                  <span className="rel-type">{r.label}</span>
                  <CredBadge cred={r.credibility} />
                </div>
                <div className="rel-evidence">{r.evidence}</div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="panel-foot">
        <SourceList refs={poet.sources} title="生平史料来源" />
      </div>
    </div>
  );
}
