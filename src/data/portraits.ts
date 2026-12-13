import type { Poet } from '../types';

/**
 * 诗人古画像（public/portraits/）。
 * 全部画像取自百度百科各诗人词条配图（2026-12 收集整理），出处与授权状态以各词条页面为准。
 */
// 画像路径必须基于 BASE_URL（vite base 为 './'），否则 GitHub Pages 等子路径部署时绝对路径会 404
const p = (file: string) => `${import.meta.env.BASE_URL}portraits/${file}`;

export const PORTRAITS: Record<string, string> = {
  // 初唐（11）
  wangbo: p('wangbo.jpg'),
  yangjiong: p('yangjiong.jpg'),
  luzhaolin: p('luzhaolin.jpg'),
  luobinwang: p('luobinwang.jpg'),
  chenziang: p('chenziang.jpg'),
  zhangruoxu: p('zhangruoxu.jpg'),
  hezhizhang: p('hezhizhang.jpg'),
  dushenyan: p('dushenyan.jpg'),
  songzhiwen: p('songzhiwen.jpg'),
  shenquanqi: p('shenquanqi.jpg'),
  liqiao: p('liqiao.jpg'),
  // 盛唐（19 有画像；沈如筠 shenruyun 无画像，以姓氏印章兜底）
  libai: p('libai.jpg'),
  dufu: p('dufu.jpg'),
  wangwei: p('wangwei.jpg'),
  menghaoran: p('menghaoran.jpg'),
  gaoshi: p('gaoshi.jpg'),
  censen: p('censhen.jpg'), // 文件名按拼音 censhen
  wangchangling: p('wangchangling.jpg'),
  wangzhihuan: p('wangzhihuan.jpg'),
  cuihao: p('cuihao.jpg'),
  wanghan: p('wanghan.jpg'),
  liqi: p('liqi.jpg'),
  chuguangxi: p('chuguangxi.jpg'),
  changjian: p('changjian.jpg'),
  zuyong: p('zuyong.jpg'),
  qiwuqian: p('qiwuqian.jpg'),
  zhangjiuling: p('zhangjiuling.jpg'),
  wangwan: p('wangwan.jpg'),
  zhangwei: p('zhangwei.jpg'),
  liufangping: p('liufangping.jpg'),
  // 中唐（26 有画像；李涉 lishe、刘皂 liuzao、窦巩 dougong、独孤及 duguji、船子德诚 chuanzi 无画像，以姓氏印章兜底）
  baijuyi: p('baijuyi.jpg'),
  yuanzhen: p('yuanzhen.jpg'),
  hanyu: p('hanyu.jpg'),
  liuzongyuan: p('liuzongyuan.jpg'),
  liuyuxi: p('liuyuxi.jpg'),
  mengjiao: p('mengjiao.jpg'),
  jiadao: p('jiadao.jpg'),
  zhangji: p('zhangji2.jpg'), // 张籍（jí，二声）
  wangjian: p('wangjian.jpg'),
  weiyingwu: p('weiyingwu.jpg'),
  lihe: p('lihe.jpg'),
  zhangjixu: p('zhangji4.jpg'), // 张继（jì，四声）
  qianqi: p('qianqi.jpg'),
  lulun: p('lulun.jpg'),
  liyi: p('liyi.jpg'),
  hanhong: p('hanhong.jpg'),
  daishulun: p('daishulun.jpg'),
  sikongshu: p('sikongshu.jpg'),
  lishen: p('lishen.jpg'),
  liuchangqing: p('liuzhangqing.jpg'), // 文件名按拼音 liuzhangqing
  cuihu: p('cuihu.jpg'),
  yanzhenqing: p('yanzhenqing.jpg'),
  lvwen: p('lvwen.jpg'),
  zhangzhongsu: p('zhangzhongsu.jpg'),
  chenyu: p('chenyu.jpg'),
  shijianwu: p('shijianwu.jpg'),
  // 晚唐（22 有画像；郑谷 zhenggu、章碣 zhangjie、韩偓 hanwo、高骈 gaopian、陈玉兰 chenyulan、崔橹 cuilu 无画像，以姓氏印章兜底）
  lishangyin: p('lishangyin.jpg'),
  dumu: p('dumu.jpg'),
  wentingyun: p('wentingyun.jpg'),
  weizhuang: p('weizhuang.jpg'),
  luoyin: p('luoyin.jpg'),
  pirixiu: p('pirixiu.jpg'),
  luguimeng: p('luguimeng.jpg'),
  duxunhe: p('duxunhe.jpg'),
  xuhun: p('xuhun.jpg'),
  chentao: p('chentao.jpg'),
  qintaoyu: p('qintaoyu.jpg'),
  jinchangxu: p('jinchangxu.jpg'),
  xuetao: p('xuetao.jpg'),
  zhangmi: p('zhangbi.jpg'), // 张泌（bì，四声），文件名按拼音 zhangbi
  huangchao: p('huangchao.jpg'),
  lixianyong: p('lixianyong.jpg'),
  zhangqiao: p('zhangqiao.jpg'),
  luoye: p('luoye.jpg'),
  peishuo: p('peishuo.jpg'),
  caosong: p('caosong.jpg'),
  shenbin: p('shenbin.jpg'),
  zhaogu: p('zhaogu.jpg'),
};

/**
 * 图源与授权明细。
 * 全部画像取自百度百科各诗人词条配图（2026-12 收集整理，与库内诗人一一对应），
 * 多为古画或古籍插图翻拍；具体授权状态以各词条页面为准。
 */
export const PORTRAIT_CREDITS: string[] = [
  '全部诗人画像：百度百科各诗人词条配图（2026-12 收集整理）',
];

export function portraitOf(poetId: string): string | undefined {
  return PORTRAITS[poetId];
}

/** 无画像时以姓氏印章兜底 */
export function sealChar(poet: Poet): string {
  return poet.name.charAt(0);
}
