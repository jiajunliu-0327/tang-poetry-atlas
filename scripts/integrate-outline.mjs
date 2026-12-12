/**
 * 将 Hartwell 741 疆域外环写入 territories.ts（稳健版）：
 * - terr_742（天宝）整块替换：可信度 A、来源 Hartwell、polygon 为多环
 * - 其余四期 polygon 单环包装为多环数组
 */
import fs from 'fs';

const file = 'src/data/territories.ts';
let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n'); // 统一 LF
const out = JSON.parse(fs.readFileSync('extract-out/tang_741_outline.json', 'utf8'));

// ---------- 1) terr_742 整块重建 ----------
const start742 = src.indexOf("id: 'terr_742',");
const end742 = src.indexOf('\n  {\n', start742 + 10);
if (start742 < 0 || end742 < 0) throw new Error('terr_742 定位失败');

const fmtRing = (r) => '      ' + JSON.stringify(r);
const newBlock742 = `{
    id: 'terr_742',
    name: '盛唐后期（天宝，742—755）',
    start: 742,
    end: 755,
    credibility: 'A',
    note: '天宝年间回纥（744）兴起据有漠北，唐疆北界退至阴山一带；西域安西四镇仍在。边界据 Hartwell China Historical GIS 741 年十道面数据（CHGIS V5，哈佛/复旦，CC BY-NC-SA）数字化并简化，可信度为 A。',
    sources: REFS(R('hartwell', 'A', '741 CE 十道面'), R('zhdtj', 'B', '第五册·唐时期全图五')),
    polygon: [
${out.rings.map(fmtRing).join(',\n')},
    ],
  },`;
src = src.slice(0, start742) + newBlock742 + src.slice(end742);

// ---------- 2) 其余四期：polygon 单环 → 多环包装 ----------
// 规则：找到 `polygon: [` 后第一个四空格缩进的 `    ],` 即该 polygon 的结束
for (const id of ['terr_618', 'terr_650', 'terr_756', 'terr_806']) {
  const s = src.indexOf(`id: '${id}',`);
  if (s < 0) throw new Error(id + ' 定位失败');
  const polyStart = src.indexOf('polygon: [', s);
  const closeIdx = src.indexOf('\n    ],', polyStart + 10);
  if (closeIdx < 0) throw new Error(id + ' polygon 结束定位失败');
  src = src.slice(0, polyStart) + 'polygon: [\n      [' + src.slice(polyStart + 'polygon: ['.length, closeIdx) + '\n      ],\n    ],' + src.slice(closeIdx + '\n    ],'.length);
}

fs.writeFileSync(file, src);
console.log('territories.ts 已更新（稳健版）');
