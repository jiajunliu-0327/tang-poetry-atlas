import { useCallback, useRef } from 'react';
import { EMPERORS, emperorOfYear, territoryPeriodForYear } from '../data';
import { territoryForYearNote } from '../lib/dataService';

interface Props {
  year: number;
  onYearChange: (y: number) => void;
  playing: boolean;
  onTogglePlay: () => void;
  speed: number;
  onSpeed: (s: number) => void;
  onShowYear: (y: number) => void;
  /** 单诗人模式下的人生跨度（生卒年 + 事件年份），用于时间轴磁吸 */
  lifespan?: {
    poetId: string;
    name: string;
    color: string;
    born?: number;
    died?: number;
    eventYears: number[];
  };
  onPoetScrub?: (y: number) => void;
}

const MIN = 618, MAX = 907;
const pctOf = (y: number) => ((y - MIN) / (MAX - MIN)) * 100;

export function TimelineBar({ year, onYearChange, playing, onTogglePlay, speed, onSpeed, onShowYear, lifespan, onPoetScrub }: Props) {
  const barRef = useRef<HTMLDivElement>(null);

  const posFromEvent = useCallback((e: { clientX: number }) => {
    const rect = barRef.current!.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    return Math.round(MIN + ratio * (MAX - MIN));
  }, []);

  // 诗人模式下拖动时间轴 → 磁吸到最近的人生节点；否则按普通年份
  const scrubTo = useCallback((y: number) => {
    if (lifespan && onPoetScrub) onPoetScrub(y);
    else onYearChange(y);
  }, [lifespan, onPoetScrub, onYearChange]);

  const onPointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    scrubTo(posFromEvent(e));
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (e.buttons !== 1) return;
    scrubTo(posFromEvent(e));
  };

  const pct = ((year - MIN) / (MAX - MIN)) * 100;

  return (
    <div className="timeline-bar">
      <div className="tl-controls">
        <button className="tl-btn play" onClick={onTogglePlay} title={playing ? '暂停' : '播放'}>
          {playing ? '⏸' : '▶'}
        </button>
        <button className="tl-btn" onClick={() => onSpeed(speed === 1 ? 2 : speed === 2 ? 4 : 1)} title="播放速度">
          {speed}×
        </button>
        <div className="tl-year">{year}<span>年</span></div>
        <button className="tl-btn tl-btn-year" onClick={() => onShowYear(year)} title="打开年度诗歌视图">📜 年度诗歌</button>
      </div>

      <div className="tl-main">
        <div className="tl-scale">
          {EMPERORS.map((e) => {
            const w = ((e.end - e.start + 1) / (MAX - MIN + 1)) * 100;
            const phase = territoryPeriodForYear(e.start);
            return (
              <div
                key={e.id}
                className="tl-segment"
                style={{ width: `${w}%`, background: phase.color }}
                title={`${e.title}（${e.name}）· ${e.start}—${e.end}年 · 年号：${e.reign}`}
              >
                <span>{w >= 1.2 ? e.short : ''}</span>
              </div>
            );
          })}
        </div>
        <div className="tl-track" ref={barRef} onPointerDown={onPointerDown} onPointerMove={onPointerMove}>
          <div className="tl-ticks">
            {Array.from({ length: MAX - MIN + 1 }, (_, i) => MIN + i)
              .filter((y) => y % 10 === 0)
              .map((y) => (
                <div key={y} className="tl-tick" style={{ left: `${pctOf(y)}%` }}>
                  <i className={y % 50 === 0 ? 'tick-long' : ''} />
                  {y % 50 === 0 && <em>{y}</em>}
                </div>
              ))}
          </div>
          {lifespan && lifespan.born !== undefined && lifespan.died !== undefined && (
            <div
              className="tl-lifespan"
              style={{
                left: `${pctOf(lifespan.born)}%`,
                width: `${pctOf(Math.min(lifespan.died, 907)) - pctOf(lifespan.born)}%`,
                borderColor: lifespan.color,
                background: `${lifespan.color}26`,
              }}
            >
              <span className="tl-lifespan-name" style={{ color: lifespan.color }}>
                {lifespan.name}
              </span>
              {lifespan.eventYears.map((y) => {
                // 事件年份可能早于生年（系年待考）或晚于 907（韦庄、韩偓等卒于五代），
                // 刻度钳制在寿命条范围内，避免 left 为负或超过 100% 溢出
                const end = Math.min(lifespan.died!, 907);
                const span = Math.max(1, end - lifespan.born!);
                const clamped = Math.min(Math.max(y, lifespan.born!), end);
                return (
                  <i
                    key={y}
                    className="tl-event-tick"
                    style={{
                      left: `${((clamped - lifespan.born!) / span) * 100}%`,
                      background: lifespan.color,
                    }}
                  />
                );
              })}
              <span className="tl-born" style={{ color: lifespan.color }}>生 {lifespan.born}</span>
              <span className="tl-died" style={{ color: lifespan.color }}>
                {lifespan.died > 907 ? '卒（唐亡后）' : `卒 ${lifespan.died}`}
              </span>
            </div>
          )}
          <div className="tl-playhead" style={{ left: `${pct}%` }}>
            <span className="ph-cap" />
          </div>
        </div>
        <div className="tl-note">
          {lifespan
            ? `${lifespan.name}（${lifespan.born ?? '?'}—${lifespan.died ?? '?'}）· 拖动时间轴可磁吸跳转到最近的人生节点 · 点「📜 年度诗歌」退出诗人时间轴`
            : (() => {
                const emp = emperorOfYear(year);
                return `${emp?.title ?? ''} · ${emp?.reign ?? ''}｜${territoryForYearNote(year)}｜拖动时间轴或点击刻度跳转年份`;
              })()}
        </div>
      </div>
    </div>
  );
}
