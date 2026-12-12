/**
 * 解析 Hartwell 741 年数据（唐朝天宝前政区，BIG5 编码，WGS84 未投影）。
 * 用法：node --max-old-space-size=8192 scripts/parse-hartwell.mjs
 * 输出：extract-out/hartwell_741_*.geojson（本地工作文件，不入库、不分发）
 */
import fs from 'fs';
import path from 'path';
import iconv from 'iconv-lite';
global.self = global;
const { combine, parseShp, parseDbf } = await import('shpjs');

const root = 'C:/Users/jiaju/Downloads/v1_Hartwell_2002/c0741_av';

/** 手动解析 dBASE III .dbf（按 BIG5 解码属性） */
function parseDbfBig5(buf) {
  const numRecords = buf.readUInt32LE(4);
  const headerSize = buf.readUInt16LE(8);
  const recordSize = buf.readUInt16LE(10);
  const fields = [];
  let off = 32;
  while (buf[off] !== 0x0d && off < headerSize - 32) {
    const name = buf.slice(off, off + 11).toString('ascii').replace(/\0.*$/, '').trim();
    const type = String.fromCharCode(buf[off + 11]);
    const len = buf[off + 16];
    fields.push({ name, type, len });
    off += 32;
  }
  const rows = [];
  for (let i = 0; i < numRecords; i++) {
    let p = headerSize + i * recordSize;
    const deleted = buf[p] === 0x2a;
    p++;
    const row = {};
    for (const f of fields) {
      const raw = buf.slice(p, p + f.len);
      p += f.len;
      let v = iconv.decode(raw, 'big5').replace(/\0+$/, '').trim();
      if (f.type === 'N') v = Number(v);
      row[f.name] = v;
    }
    if (!deleted) rows.push(row);
  }
  return rows;
}

/** 解析单个 shp（BIG5 属性转 UTF-8） */
async function loadShape(base) {
  const shpBuf = fs.readFileSync(base + '.shp');
  const dbfBuf = fs.readFileSync(base + '.dbf');
  const geoms = await parseShp(shpBuf);
  const rows = parseDbfBig5(dbfBuf);
  return combine([geoms, rows]);
}

const outDir = path.join(process.cwd(), 'extract-out');
fs.mkdirSync(outDir, { recursive: true });

// 1) 全国府州面
const pref = await loadShape(path.join(root, 'chin_map', 'chn0741p'));
console.log('=== chn0741p（全国府州面）===');
console.log('要素数:', pref.features.length);
console.log('属性字段:', Object.keys(pref.features[0]?.properties ?? {}).join(', '));
const names = pref.features.map((f) => f.properties.H_CHIN_PRF || f.properties.H_PINYIN_N || '').filter(Boolean);
console.log('地名样例:', names.slice(0, 15).join('、'));
// 检查关内/陇右/河南/剑南是否覆盖（CHGIS 缺口区）
const must = ['京兆', '华阴', '冯翊', '扶风', '陇西', '河南府', '洛阳', '成都', '蜀郡', '成都府', '剑南', '益州'];
const hit = pref.features.filter((f) => {
  const s = JSON.stringify(f.properties);
  return must.some((m) => s.includes(m));
}).length;
console.log('腹地（长安/洛阳/成都一带）命中要素:', hit);

// 2) 道级文件
console.log('=== circ_mp（道级）=== ');
const circFiles = ['gn_0741d', 'hb_0741d', 'hd_0741d', 'hn_0741d', 'hun0741d', 'jgn0741d', 'jnn0741d', 'ln_0741d', 'ly_0741d', 'sn_0741d'];
const circuits = [];
for (const c of circFiles) {
  const base = path.join(root, 'circ_mp', c);
  const gj = await loadShape(base);
  const nm = gj.features.map((f) => f.properties.H_CHIN_PRF || f.properties.H_PINYIN_N || f.properties.H_PROVINCE || c).join('/');
  console.log(`${c}: ${gj.features.length} 面 (${nm.slice(0, 60)})`);
  circuits.push(...gj.features);
}

fs.writeFileSync(
  path.join(outDir, 'hartwell_741_prefectures.geojson'),
  JSON.stringify({ type: 'FeatureCollection', features: pref.features })
);
fs.writeFileSync(
  path.join(outDir, 'hartwell_741_circuits.geojson'),
  JSON.stringify({ type: 'FeatureCollection', features: circuits })
);
console.log('已输出 extract-out/hartwell_741_prefectures.geojson 与 hartwell_741_circuits.geojson');
