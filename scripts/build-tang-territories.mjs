/**
 * 从江山时序（jiangshan-map）导出的唐朝快照生成 src/data/tang-territories31.json
 * 前置：tmp/jiangshan 已克隆并已运行 node scripts/export_geojson.cjs
 * 说明：仅取 polity 层（疆域轮廓，GPL-3.0）；prefecture（州级）层按 CHGIS 条款不导出、不使用。
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const jmap = path.join(root, 'tmp', 'jiangshan');
const idx = JSON.parse(fs.readFileSync(path.join(jmap, 'geojson', 'index.json'), 'utf8'));
const tang = idx.dynasties.find((d) => d.key === 'tang');
if (!tang) { console.error('未找到唐朝条目'); process.exit(1); }

// 从 atlas_snapshots.js 提取各快照事件说明
const snapSrc = fs.readFileSync(path.join(jmap, 'js', 'atlas_snapshots.js'), 'utf8');
const captions = {};
for (const m of snapSrc.matchAll(/"s_tang_[a-z0-9]+":\{"caption":"([^"]*)"/g)) {
  const id = m[0].split('"')[1];
  captions[id] = m[1];
}

const round = (n) => Math.round(n * 1000) / 1000;

/** Polygon/MultiPolygon → 环数组（每个环为 [lng,lat][]）；Polygon 的 coordinates = [环] */
function ringsOf(geometry) {
  if (geometry.type === 'Polygon') {
    return geometry.coordinates.map((ring) => ring.map(([x, y]) => [round(x), round(y)]));
  }
  // MultiPolygon：coordinates = [多边形][环][点]
  return geometry.coordinates.flatMap((poly) =>
    poly.map((ring) => ring.map(([x, y]) => [round(x), round(y)])),
  );
}

/** 环近似面积（shoelace），用于取最大环 */
function ringArea(ring) {
  let a = 0;
  for (let i = 0; i < ring.length - 1; i++) a += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1];
  return Math.abs(a / 2);
}

/** 环包围盒 */
function bboxOf(ring) {
  let [x0, y0, x1, y1] = [180, 90, -180, -90];
  for (const [x, y] of ring) {
    if (x < x0) x0 = x; if (x > x1) x1 = x;
    if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  return [x0, y0, x1, y1];
}

const phases = [];
for (const ph of tang.phases) {
  const gj = JSON.parse(fs.readFileSync(path.join(jmap, 'geojson', ph.file), 'utf8'));
  const caption = captions[ph.snapshot] || '';
  const mains = gj.features.filter((f) => f.properties.role === 'main');
  // 主政权：所有 main 要素的环合并（按面积排序，主环在前）
  const mainRings = mains.flatMap((f) => ringsOf(f.geometry)).sort((a, b) => ringArea(b) - ringArea(a));
  // 周边政权：敌对方（rival）全收；邻国（neighbor）仅保留与唐境邻近者（包围盒外扩 2° 相交），
  // 剔除远方政权（日本、印度、波斯、锡兰等）；都护府/羁縻（protectorate）作为 jimi 区收下
  const [mx0, my0, mx1, my1] = bboxOf(mainRings[0]);
  const near = (rings) => {
    const [rx0, ry0, rx1, ry1] = bboxOf(rings[0]);
    return rx0 - 2 <= mx1 && rx1 + 2 >= mx0 && ry0 - 2 <= my1 && ry1 + 2 >= my0;
  };
  const zones = [];
  for (const f of gj.features) {
    const role = f.properties.role;
    if (role === 'rival' || role === 'neighbor' || role === 'protectorate') {
      const rings = ringsOf(f.geometry).sort((a, b) => ringArea(b) - ringArea(a));
      if (role === 'neighbor' && !near(rings)) continue;
      zones.push({
        name: f.properties.title || f.properties.title_en || '',
        type: role === 'rival' ? 'rival' : role === 'neighbor' ? 'neighbor' : 'jimi',
        rings,
      });
    }
  }
  phases.push({
    start: ph.from,
    end: ph.snapshot === 's_tang_d2' ? 907 : ph.to, // 唐亡于 907，末快照顺延覆盖
    caption,
    main: mainRings,
    zones,
  });
}

const out = {
  source: '江山时序 jiangshan-map（DeanChensj/jiangshan-map，GPL-3.0；疆域层源自 aourednik/historical-basemaps 等）',
  license: 'GPL-3.0（polity 疆域层）。历史边界为示意性近似，非测绘级边界；prefecture 州级层因 CHGIS 条款未纳入。',
  exported_at_note: '由 scripts/build-tang-territories.mjs 生成，勿手工编辑',
  phases,
};
const dest = path.join(root, 'src', 'data', 'tang-territories31.json');
fs.writeFileSync(dest, JSON.stringify(out));
const kb = (fs.statSync(dest).size / 1024).toFixed(1);
console.log(`生成 ${dest}：${phases.length} 期，${kb} KB`);
