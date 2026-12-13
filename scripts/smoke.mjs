/**
 * 数据完整性冒烟测试
 * 运行：node scripts/smoke.mjs
 * 通过 Vite SSR 真实加载数据模块，校验实体交叉引用与查询逻辑。
 */
import { createServer } from 'vite';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

const server = await createServer({
  server: { middlewareMode: true },
  logLevel: 'error',
  root: fileURLToPath(new URL('..', import.meta.url)),
});

const errors = [];
const ok = (cond, msg) => { if (!cond) errors.push(msg); };

try {
  const data = await server.ssrLoadModule('/src/data/index.ts');
  const ds = await server.ssrLoadModule('/src/lib/dataService.ts');
  const { POEMS, POETS, EVENTS, RELATIONS, LOCATIONS, SOURCES, TERRITORIES, CIRCUITS, CIRCUIT_15_OVERRIDES, MEETINGS } = data;

  const locIds = new Set(LOCATIONS.map((l) => l.id));
  const poetIds = new Set(POETS.map((p) => p.id));
  const poemIds = new Set(POEMS.map((p) => p.id));
  const eventIds = new Set(EVENTS.map((e) => e.id));
  const sourceIds = new Set(Object.keys(SOURCES));

  // 实体计数
  console.log(`诗人 ${POETS.length} | 诗歌 ${POEMS.length} | 事件 ${EVENTS.length} | 关系 ${RELATIONS.length} | 地点 ${LOCATIONS.length} | 史料 ${sourceIds.size}`);
  ok(POETS.length >= 40, '诗人数量不足 40');
  ok(POEMS.length >= 100, '诗歌数量不足 100');

  // 唯一性
  const dup = (arr, key) => {
    const seen = new Set();
    arr.forEach((x) => {
      if (seen.has(x[key])) errors.push(`重复 ${key}: ${x[key]}`);
      seen.add(x[key]);
    });
  };
  dup(POEMS, 'id'); dup(POETS, 'id'); dup(EVENTS, 'id'); dup(RELATIONS, 'id'); dup(LOCATIONS, 'id');

  // 诗歌交叉引用
  for (const p of POEMS) {
    ok(poetIds.has(p.poetId), `诗歌《${p.title}》作者不存在: ${p.poetId}`);
    if (p.place?.loc) ok(locIds.has(p.place.loc), `诗歌《${p.title}》地点不存在: ${p.place.loc}`);
    for (const eid of p.eventIds ?? []) ok(eventIds.has(eid), `诗歌《${p.title}》事件不存在: ${eid}`);
    for (const r of p.sources) ok(sourceIds.has(r.source), `诗歌《${p.title}》史料不存在: ${r.source}`);
    ok(!!p.text && p.text.length > 4, `诗歌《${p.title}》正文缺失`);
    if (p.date?.year) ok(p.date.year >= 600 && p.date.year <= 910, `诗歌《${p.title}》年份异常: ${p.date.year}`);
  }

  // 诗人交叉引用
  for (const poet of POETS) {
    for (const e of poet.events) {
      if (e.loc) ok(locIds.has(e.loc), `诗人${poet.name}事件地点不存在: ${e.loc}`);
      // 部分诗人（如韦庄、韩偓）卒于唐亡之后的五代，故上限放宽至 930
      if (e.year) ok(e.year >= 600 && e.year <= 930, `诗人${poet.name}事件年份异常: ${e.year}`);
    }
    if (poet.birthplaceLoc) ok(locIds.has(poet.birthplaceLoc), `诗人${poet.name}出生地不存在`);
    if (poet.deathplaceLoc) ok(locIds.has(poet.deathplaceLoc), `诗人${poet.name}去世地不存在`);
    ok(poet.born === undefined || poet.died === undefined || poet.born <= poet.died, `诗人${poet.name}生卒年倒置`);
    // 时空一致性：生平事件年份须在生卒年内
    for (const e of poet.events) {
      if (e.year === undefined) continue;
      ok(poet.born === undefined || e.year >= poet.born, `诗人${poet.name}事件「${e.label}」${e.year}年早于生年`);
      ok(poet.died === undefined || e.year <= poet.died, `诗人${poet.name}事件「${e.label}」${e.year}年晚于卒年`);
    }
  }

  // 时空一致性：诗歌创作年份须在作者生卒年内
  for (const pm of POEMS) {
    const author = ds.getPoet(pm.poetId);
    if (!author) continue;
    for (const y of [pm.date?.year, pm.date?.start, pm.date?.end]) {
      if (y === undefined) continue;
      ok(author.born === undefined || y >= author.born, `诗歌《${pm.title}》${y}年早于作者${author.name}生年`);
      ok(author.died === undefined || y <= author.died, `诗歌《${pm.title}》${y}年晚于作者${author.name}卒年`);
    }
  }

  // 事件 / 关系交叉引用
  for (const e of EVENTS) {
    for (const lid of e.locIds ?? []) ok(locIds.has(lid), `事件${e.name}地点不存在: ${lid}`);
    for (const pid of e.relatedPoets ?? []) ok(poetIds.has(pid), `事件${e.name}诗人不存在: ${pid}`);
    for (const pid of e.relatedPoems ?? []) ok(poemIds.has(pid), `事件${e.name}诗歌不存在: ${pid}`);
    for (const r of e.sources) ok(sourceIds.has(r.source), `事件${e.name}史料不存在: ${r.source}`);
  }
  for (const r of RELATIONS) {
    ok(poetIds.has(r.a) && poetIds.has(r.b), `关系${r.id}诗人不存在`);
    for (const s of r.sources) ok(sourceIds.has(s.source), `关系${r.id}史料不存在: ${s.source}`);
  }

  // 疆域（31 期快照，江山时序数据）
  ok(TERRITORIES.length === 31, '疆域分期应为 31 期');
  ok(TERRITORIES[0].start === 618 && TERRITORIES[TERRITORIES.length - 1].end === 907, '疆域年份范围错误');
  for (let i = 0; i < TERRITORIES.length; i++) {
    ok(TERRITORIES[i].polygons.length >= 1 && TERRITORIES[i].polygons[0].length >= 8, `疆域${TERRITORIES[i].id}多边形顶点过少`);
    if (i > 0) ok(TERRITORIES[i - 1].end + 1 === TERRITORIES[i].start, `疆域${TERRITORIES[i].id}与上一期年份断档`);
    for (const z of TERRITORIES[i].zones ?? []) {
      ok(z.polygons.length >= 1 && z.polygons[0].length >= 4, `疆域${TERRITORIES[i].id}区域${z.name}多边形异常`);
    }
  }

  // 道级区划
  ok(CIRCUITS.length === 15, '开元十五道应为 15 个');
  const circuitNames = new Set(CIRCUITS.map((c) => c.name));
  for (const [locId, name] of Object.entries(CIRCUIT_15_OVERRIDES)) {
    ok(locIds.has(locId), `区划校正表地点不存在: ${locId}`);
    ok(circuitNames.has(name), `区划校正表道名不存在: ${name}`);
  }
  for (const l of LOCATIONS) {
    const eff = ds.effectiveCircuit(l);
    ok(circuitNames.has(eff), `地点${l.id}(${l.name})未归入十五道: ${eff}`);
  }
  for (const c of CIRCUITS) {
    ok(c.polygon.length >= 8, `道${c.name}多边形顶点过少`);
    const xs = c.polygon.map((p) => p[0]), ys = c.polygon.map((p) => p[1]);
    ok(Math.max(...xs) <= 125 && Math.min(...xs) >= 70, `道${c.name}经度范围异常`);
    ok(Math.max(...ys) <= 46 && Math.min(...ys) >= 15, `道${c.name}纬度范围异常`);
  }
  ok(ds.getCircuit('jingji')?.name === '京畿道', '京畿道查询失败');
  ok(ds.locsOfCircuit('江南西道').length >= 20, '江南西道下辖地点过少');

  // 帝王分段连续性
  const { EMPERORS } = data;
  ok(EMPERORS.length === 21, `帝王应为 21 位，实为 ${EMPERORS.length}`);
  ok(EMPERORS[0].start === 618 && EMPERORS[EMPERORS.length - 1].end === 907, '帝王分段未覆盖 618—907');
  for (let i = 1; i < EMPERORS.length; i++) {
    ok(EMPERORS[i].start >= EMPERORS[i - 1].start, `帝王顺序异常: ${EMPERORS[i].short}`);
    ok(EMPERORS[i].start <= EMPERORS[i - 1].end + 1, `帝王分段存在空缺: ${EMPERORS[i - 1].short}→${EMPERORS[i].short}`);
  }

  // 画像路径：源码中不得写死绝对路径（'/' 开头在 GitHub Pages 等子路径部署下会 404，须经 BASE_URL 拼接）
  {
    const portraitsSrc = fs.readFileSync(fileURLToPath(new URL('../src/data/portraits.ts', import.meta.url)), 'utf8');
    ok(
      !portraitsSrc.includes("'/portraits/") && !portraitsSrc.includes('"/portraits/'),
      'portraits.ts 存在绝对路径写法，子路径部署会 404（应使用 BASE_URL 拼接）'
    );
  }

  // 诗中提及地点联动
  const { POEM_MENTIONS } = data;
  for (const [pid, locs] of Object.entries(POEM_MENTIONS)) {
    ok(poemIds.has(pid), `提及映射中的诗歌不存在: ${pid}`);
    for (const lid of locs) ok(locIds.has(lid), `提及映射中的地点不存在: ${lid}`);
  }
  ok(ds.poemLoc(ds.getPoem('liuyuxi-xisaishan'))?.id === 'xisaishan', '《西塞山怀古》创作地应为西塞山');
  ok(ds.poemsMentioning('yumen').length >= 1, '玉门关应有诗中提及联动');
  ok(ds.poemsMentioning('jinling').some((p) => p.id === 'liuyuxi-xisaishan'), '西塞山怀古应提及金陵');

  // 诗人相遇
  ok(MEETINGS.length >= 8, '相遇记录过少');
  const inLife = (pid, y) => {
    const p = ds.getPoet(pid);
    if (!p) return true;
    if (p.born !== undefined && y < p.born) return false;
    if (p.died !== undefined && y > p.died) return false;
    return true;
  };
  for (const m of MEETINGS) {
    ok(m.poets.length >= 2, `相遇${m.id}参与者不足`);
    for (const pid of m.poets) ok(poetIds.has(pid), `相遇${m.id}诗人不存在: ${pid}`);
    if (m.loc) ok(locIds.has(m.loc), `相遇${m.id}地点不存在: ${m.loc}`);
    for (const r of m.sources) ok(sourceIds.has(r.source), `相遇${m.id}史料不存在: ${r.source}`);
    // 时空合理性：年份须在参与者生卒年内，且至少一名参与者有同期同地事件节点（否则播放时不会显示）
    ok(m.yearEnd === undefined || m.yearEnd >= m.year, `相遇${m.id}区间倒置 ${m.year}—${m.yearEnd}`);
    for (const pid of m.poets) {
      ok(inLife(pid, m.year), `相遇${m.id}(${m.year}年)早于参与者${pid}生年`);
      ok(inLife(pid, m.yearEnd ?? m.year), `相遇${m.id}(${m.yearEnd ?? m.year}年)晚于参与者${pid}卒年`);
    }
    const reachable = m.poets.some((pid) => {
      const p = ds.getPoet(pid);
      return (p?.events ?? []).some((e) => {
        if (e.year === undefined || (m.loc && e.loc !== m.loc)) return false;
        return m.yearEnd ? e.year >= m.year && e.year <= m.yearEnd : Math.abs(e.year - m.year) <= 1;
      });
    });
    ok(reachable, `相遇${m.id}无参与者有同期同地事件节点（播放时不会显示）`);
  }
  const lbMeet = ds.meetingsAtStop('libai', 744, 'luoyang');
  ok(lbMeet.some((m) => m.id === 'm-libai-dufu-luoyang'), '李白744洛阳应命中李杜初会');
  const dfMeet = ds.meetingsAtStop('dufu', 760, 'chengdu');
  ok(dfMeet.some((m) => m.id === 'm-dufu-gaoshi-chengdu'), '杜甫760成都应命中与高适交往');
  // 回归：时间不满足时不得因地点相同而命中（元稹 779 年生于长安 ≠ 803 年元白订交）
  ok(ds.meetingsAtStop('yuanzhen', 779, 'changan').length === 0, '元稹779长安出生不应命中元白订交');
  ok(ds.meetingsAtStop('yuanzhen', 803, 'changan').some((m) => m.id === 'm-baijuyi-yuanzhen-changan'), '元稹803长安应命中元白订交');
  // 回归：时间满足但地点不符时不得命中（李白 745 年在长安不应显示石门分别）
  ok(!ds.meetingsAtStop('libai', 745, 'changan').some((m) => m.id === 'm-libai-dufu-shimen'), '李白745长安不应命中石门分别');

  // 查询逻辑
  const y757 = ds.poemsInYear(757);
  ok(y757.some((p) => p.id === 'dufu-chunwang'), '757 年应含《春望》');
  const alive755 = ds.poetsAliveInYear(755);
  ok(alive755.some((p) => p.id === 'libai') && alive755.some((p) => p.id === 'dufu'), '755 年李白杜甫应在世');
  const heat = ds.heatmapData('all');
  ok(heat.length >= 20, `热力图地点过少: ${heat.length}`);
  ok(heat[0].count >= 5, '热力榜首创作数异常');
  const search = ds.searchAll('李白');
  ok(search.some((h) => h.group === 'poet' && h.id === 'libai'), '搜索「李白」应命中诗人');
  const search2 = ds.searchAll('春望');
  ok(search2.some((h) => h.group === 'poem' && h.id === 'dufu-chunwang'), '搜索「春望」应命中诗歌');
  const search3 = ds.searchAll('755');
  ok(search3.some((h) => h.group === 'year'), '搜索「755」应命中年份');
  const search4 = ds.searchAll('长安');
  ok(search4.some((h) => h.group === 'loc' && h.id === 'changan'), '搜索「长安」应命中地点');
  const search5 = ds.searchAll('吾爱孟夫子');
  ok(search5.some((h) => h.group === 'poem' && h.id === 'libai-zengmenghaoran'), '搜索诗句「吾爱孟夫子」应命中《赠孟浩然》');
  ok(ds.getPoem('libai-zengwanglun')?.funFact?.includes('汪伦'), '《赠汪伦》应有趣谈彩蛋');
  ok(ds.getPoem('libai-jiangjinjiu')?.funFact?.includes('岑勋'), '《将进酒》应有岑勋元丹丘趣谈');
  ok(ds.getPoet('liuyuxi')?.funFact?.includes('刘郎'), '刘禹锡应有玄都观趣谈');
  const lb = ds.getPoet('libai');
  ok(ds.locatedEvents(lb).length >= 15, `李白轨迹节点过少: ${ds.locatedEvents(lb).length}`);
  const chunwang = ds.getPoem('dufu-chunwang');
  ok(chunwang.place.loc === 'changan', '《春望》创作地点应为长安');
  const jingyesi = ds.getPoem('libai-jingyesi');
  ok(!jingyesi.date?.year, '《静夜思》年代应标注待考（不强行归年）');

  if (errors.length === 0) {
    console.log('✅ 全部数据完整性检查通过');
  } else {
    console.log(`❌ 发现 ${errors.length} 个问题：`);
    errors.slice(0, 50).forEach((e) => console.log('  - ' + e));
    process.exitCode = 1;
  }
} finally {
  await server.close();
}
