import { useState } from 'react';

interface Props {
  layers: Set<string>;
  onToggle: (name: string) => void;
  mode: 'ancient' | 'modern';
  onMode: (m: 'ancient' | 'modern') => void;
  legendOpen: boolean;
  onToggleLegend: () => void;
}

const LAYER_DEFS: { key: string; label: string; desc: string }[] = [
  { key: 'territory', label: '唐朝疆域', desc: '随年份切换（31 期快照，虚线=不确定边界）' },
  { key: 'circuits', label: '道级区划（开元十五道）', desc: '州府之上的大区划分，点击道区可查看下辖州府' },
  { key: 'neighbors', label: '周边政权与海域', desc: '吐蕃、回鹘、渤海、南诏等（随年份切换）及海域名' },
  { key: 'cities', label: '城市与州府', desc: '历史地名（可切换现代地名）' },
  { key: 'rivers', label: '山川河流', desc: '河流、山系（示意走向）' },
  { key: 'poets', label: '诗人活动地点', desc: '当年在世诗人的已知位置' },
  { key: 'poems', label: '诗歌创作地点', desc: '有地理依据的创作地点' },
  { key: 'trails', label: '诗人迁徙路线', desc: '当前诗人的人生轨迹' },
  { key: 'heat', label: '诗歌热力图', desc: '创作密度（在「诗歌地理」中生成）' },
];

export function LayerControls({ layers, onToggle, mode, onMode, legendOpen, onToggleLegend }: Props) {
  const [open, setOpen] = useState(true);
  return (
    <>
      <div className={`layer-ctl ${open ? 'open' : 'folded'}`}>
        <button className="layer-fold" onClick={() => setOpen(!open)} title={open ? '收起' : '展开'}>
          {open ? '图层 ▾' : '▸'}
        </button>
        {open && (
          <div className="layer-list">
            {LAYER_DEFS.map((d) => (
              <label key={d.key} className="layer-item" title={d.desc}>
                <input type="checkbox" checked={layers.has(d.key)} onChange={() => onToggle(d.key)} />
                <span>{d.label}</span>
                <small>{d.desc}</small>
              </label>
            ))}
            <div className="mode-switch">
              <button className={mode === 'ancient' ? 'on' : ''} onClick={() => onMode('ancient')}>古代地名</button>
              <button className={mode === 'modern' ? 'on' : ''} onClick={() => onMode('modern')}>现代地名</button>
            </div>
            <button className="legend-toggle" onClick={onToggleLegend}>
              {legendOpen ? '▾ 隐藏图例' : '▸ 显示图例'}
            </button>
          </div>
        )}
      </div>

      {legendOpen && (
        <div className="legend-card">
          <div className="legend-h">
            <b>图例</b>
            <button className="x" onClick={onToggleLegend}>×</button>
          </div>
          <ul>
            <li><i className="lg-territory" />唐朝疆域（31 期快照随年份切换，虚线=不确定边界）</li>
            <li><i className="lg-circuit" />道级区划（开元十五道，示意）</li>
            <li><i className="lg-coast" />海岸线（示意）</li>
            <li><i className="lg-neighbor" />周边政权（敌对方深蓝灰 · 邻国青绿 · 都护府/羁縻金棕，随年份切换）</li>
            <li><i className="lg-city" />城市 / 州府（○ 都城 ◎ 大州 · 县镇）</li>
            <li><i className="lg-river" />河流 · 山系</li>
            <li><i className="lg-poet" />诗人活动地点（当年）</li>
            <li><i className="lg-poem" />诗歌创作地点</li>
            <li><i className="lg-trail" />诗人轨迹（数字为人生节点序）</li>
            <li><i className="lg-heat" />诗歌创作热力（面积随库内可考数量增减）</li>
            <li title="可信度徽标：确信·文献明确记载；可信·文献与学术支持；推断·合理推定；存疑·存疑待考">
              <span className="cred-badge cred-a" title="确信 · 文献明确记载">确信</span>
              <span className="cred-badge cred-b" title="可信 · 文献与学术研究支持">可信</span>
              <span className="cred-badge cred-c" title="推断 · 合理学术推定">推断</span>
              <span className="cred-badge cred-d" title="存疑 · 存疑待考">存疑</span>
              <span>可信度徽标</span>
            </li>
            <li title="面板与相遇提示中的「彩」标：彩蛋趣谈，亦取「喝彩」之意">
              <span className="fun-badge">彩</span>
              <span>彩蛋（亦取「喝彩」之意）</span>
            </li>
          </ul>
        </div>
      )}
    </>
  );
}
