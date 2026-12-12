import type { Poem } from '../../types';
import { getEvent, getLoc, getPoet, mentionedLocs } from '../../lib/dataService';
import { CredBadge, dateText, LocLink, PoetLink, Section, SourceList } from './common';

interface Props {
  poem: Poem;
  onOpen: (v: any) => void;
  onLocate: (locId: string) => void;
}

export function PoemPanel({ poem, onOpen, onLocate }: Props) {
  const poet = getPoet(poem.poetId);
  const place = poem.place?.loc ? getLoc(poem.place.loc) : undefined;
  return (
    <div className="panel poem-panel">
      <header className="panel-head">
        <div>
          <h2 className="panel-title poem-title">{poem.title}</h2>
          <div className="panel-sub">
            <PoetLink poetId={poem.poetId} onOpen={onOpen} />
            <span>· {poem.genre}</span>
          </div>
        </div>
        <div className="panel-lifespan">
          {poem.themes.map((t) => <span key={t} className="theme-chip">{t}</span>)}
        </div>
      </header>

      <div className="panel-body">
        <div className="poem-text">{poem.text}</div>
        {poem.funFact && (
          <div className="fun-fact"><span className="fun-badge" title="彩蛋 · 亦取「喝彩」之意">彩</span>{poem.funFact}</div>
        )}

        <Section title="创作时间" right={<CredBadge cred={poem.credibility.date} />}>
          <p className="kv">{dateText(poem.date)}</p>
        </Section>

        <Section title="创作地点" right={<CredBadge cred={poem.credibility.place} />}>
          <div className="kv-row">
            <span className="kv">
              {place ? (
                <LocLink locId={poem.place!.loc} onOpen={onOpen} />
              ) : (
                <span className="muted">暂无可靠资料</span>
              )}
              {poem.place?.note ? <span className="muted">（{poem.place.note}）</span> : null}
            </span>
            {place && (
              <button className="btn btn-sm" onClick={() => onLocate(place.id)}>地图定位</button>
            )}
          </div>
        </Section>

        {poem.background && (
          <Section title="创作背景">
            <p className="kv">{poem.background}</p>
          </Section>
        )}

        {mentionedLocs(poem).length > 0 && (
          <Section title="诗中提及的地点">
            <div className="kv-row wrap">
              {mentionedLocs(poem).map((l) => (
                <LocLink key={l.id} locId={l.id} onOpen={onOpen} />
              ))}
            </div>
            <p className="kv muted">诗中地名多为意象或途经之地，不能视为实际到访或创作记录。</p>
          </Section>
        )}

        {poem.eventIds && poem.eventIds.length > 0 && (
          <Section title="相关历史事件">
            <div className="kv-row wrap">
              {poem.eventIds.map((eid) => {
                const ev = getEvent(eid);
                if (!ev) return null;
                return (
                  <button key={eid} className="lnk" onClick={() => onOpen({ kind: 'event', id: eid })}>
                    {ev.name}（{ev.year}{ev.endYear ? `—${ev.endYear}` : ''}）
                  </button>
                );
              })}
            </div>
          </Section>
        )}

        {poem.variantNote && (
          <Section title="版本说明">
            <p className="kv muted">{poem.variantNote}</p>
          </Section>
        )}

        <div className="verify-note">
          {poem.textVerified
            ? '✔ 文本已对照原始文献核校（维基文库影印底本）'
            : '文本依通行本录入，正式发布前建议对照《全唐诗》及权威校注本复核'}
        </div>
      </div>

      <div className="panel-foot">
        <SourceList refs={poem.sources} title="史料来源" />
      </div>
    </div>
  );
}
