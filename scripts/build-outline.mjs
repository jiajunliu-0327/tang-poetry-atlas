/**
 * 由 Hartwell 741 十道面溶解出唐朝天宝疆域外环，简化后输出。
 * 用法：node --max-old-space-size=8192 scripts/build-outline.mjs
 * 输出：extract-out/tang_741_outline.json（{ ring, bbox }，ring 为 [lon,lat][]）
 */
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const turf = require('@turf/turf');

const circ = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'extract-out', 'hartwell_741_circuits.geojson'), 'utf8')
);

// 1) 拆分 MultiPolygon
const flat = turf.flatten({ type: 'FeatureCollection', features: circ.features });
console.log('拆分后要素:', flat.features.length);

// 2) 联合 → 缓冲合并细缝 → 回收
const fc = { type: 'FeatureCollection', features: flat.features };
const merged = turf.union(fc);
console.log('union 类型:', merged.geometry.type);
const buffered = turf.buffer(merged, 0.06, { units: 'degrees' });
const deBuffered = turf.buffer(buffered, -0.06, { units: 'degrees' });
const finalGeom = deBuffered.geometry ?? deBuffered;
console.log('缓冲回收后类型:', finalGeom.type);

// 3) 保留面积 ≥ 300 km² 的碎片（主体 + 海南岛 + 舟山等大岛），丢弃小岛礁
const polys = finalGeom.type === 'MultiPolygon'
  ? finalGeom.coordinates.map((p) => ({ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: p } }))
  : [{ type: 'Feature', properties: {}, geometry: finalGeom }];
polys.sort((a, b) => turf.area(b) - turf.area(a));
const keep = polys.filter((p) => turf.area(p) > 300e6); // 300 km²
console.log('保留碎片数:', keep.length, '/', polys.length);
for (const [i, p] of keep.entries()) {
  const bb = turf.bbox(p);
  console.log(`  #${i + 1} ${Math.round(turf.area(p) / 1e6)} km² @ [${bb.map((x) => x.toFixed(1)).join(', ')}]`);
}

// 4) 简化各外环
const rings = keep.map((p) => {
  const simp = turf.simplify(p, { tolerance: 0.02, highQuality: false });
  const r = simp.geometry.type === 'MultiPolygon'
    ? simp.geometry.coordinates.flatMap((pp) => pp[0])
    : simp.geometry.coordinates[0];
  return r.map(([x, y]) => [Number(x.toFixed(3)), Number(y.toFixed(3))]);
});
console.log('各环点数:', rings.map((r) => r.length).join(', '));

const out = { rings, bbox: turf.bbox(keep[0]), note: 'Hartwell China HGIS 741 CE（十道面溶解）· 简化 tolerance 0.02° · 仅本地工作文件，勿入库分发' };
fs.writeFileSync(path.join(process.cwd(), 'extract-out', 'tang_741_outline.json'), JSON.stringify(out));
console.log('已输出 extract-out/tang_741_outline.json');
