/**
 * 解析 CHGIS V6 府州面数据，提取唐朝（618—907）政区。
 * 用法：node scripts/extract-chgis.mjs <shapefile目录>
 * 输出：extract-out/tang_prefectures.geojson（本地工作文件，不入库、不分发——CHGIS 许可禁止再分发）
 */
import fs from 'fs';
import path from 'path';
global.self = global;
const { combine, parseShp, parseDbf } = await import('shpjs');

const dir = process.argv[2] || 'C:/Users/jiaju/Downloads/v6_time_pref_pgn_utf_wgs84';
const base = path.join(dir, 'v6_time_pref_pgn_utf_wgs84');
const shpBuf = fs.readFileSync(base + '.shp');
const dbfBuf = fs.readFileSync(base + '.dbf');

const shpGeoms = await parseShp(shpBuf);
const dbfRows = await parseDbf(dbfBuf);
const gj = combine([shpGeoms, dbfRows]);

const TANG_START = 618;
const TANG_END = 907;
const active = (f) => {
  const b = f.properties.BEG_YR;
  const e = f.properties.END_YR;
  return (b == null || b <= TANG_END) && (e == null || e >= TANG_START);
};

const tang = gj.features.filter(active);
console.log('总面数:', gj.features.length, '| 唐朝时期有效面数:', tang.length);

// 分期统计（BEG_YR 落在各期）
const periods = [
  ['武德—贞观(618—649)', 618, 649],
  ['高宗—开元(650—741)', 650, 741],
  ['天宝(742—755)', 742, 755],
  ['中唐(756—819)', 756, 819],
  ['晚唐(820—907)', 820, 907],
];
for (const [name, a, b] of periods) {
  const n = tang.filter((f) => f.properties.BEG_YR != null && f.properties.BEG_YR >= a && f.properties.BEG_YR <= b).length;
  console.log(`  ${name}: ${n} 面`);
}

// 天宝元年（742）单年快照
const snap = tang.filter(
  (f) => (f.properties.BEG_YR ?? 0) <= 742 && (f.properties.END_YR ?? 9999) >= 742
);
console.log('天宝元年(742)在册政区面:', snap.length);
console.log('天宝样例:', snap.slice(0, 12).map((f) => f.properties.NAME_CH).join('、'));

// 输出本地工作文件（不提交 git）
const outDir = path.join(process.cwd(), 'extract-out');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, 'tang_prefectures.geojson');
fs.writeFileSync(outFile, JSON.stringify(gj));
const snapFile = path.join(outDir, 'tang_742_snapshot.geojson');
fs.writeFileSync(snapFile, JSON.stringify({ type: 'FeatureCollection', features: snap }));
console.log('已输出:', outFile, '(全量)');
console.log('已输出:', snapFile, `(${snap.length} 面)`);
