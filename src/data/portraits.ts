import type { Poet } from '../types';

/**
 * 诗人古画像（公有领域，来源 Wikimedia Commons）
 * 授权：除刘禹锡像（CC BY-SA 3.0，署名见 PORTRAIT_CREDITS）外均为 Public domain。
 * 图源明细见 README「画像图源与授权」。
 */
export const PORTRAITS: Record<string, string> = {
  libai: '/portraits/libai.jpg',
  dufu: '/portraits/dufu.jpg',
  dushenyan: '/portraits/dushenyan.jpg',
  zhangjiuling: '/portraits/zhangjiuling.jpg',
  xuetao: '/portraits/xuetao.jpg',
  wangwei: '/portraits/wangwei.jpg',
  baijuyi: '/portraits/baijuyi.jpg',
  menghaoran: '/portraits/menghaoran.jpg',
  hanyu: '/portraits/hanyu.jpg',
  liuzongyuan: '/portraits/liuzongyuan.jpg',
  liuyuxi: '/portraits/liuyuxi.jpg',
  lishangyin: '/portraits/lishangyin.jpg',
  dumu: '/portraits/dumu.jpg',
  wangchangling: '/portraits/wangchangling.jpg',
  gaoshi: '/portraits/gaoshi.jpg',
  hezhizhang: '/portraits/hezhizhang.png',
  chenziang: '/portraits/chenziang.jpg',
  lihe: '/portraits/lihe.jpg',
  yuanzhen: '/portraits/yuanzhen.jpg',
};

export const PORTRAIT_CREDITS: string[] = [
  '李白：LiBai.jpg（梁楷《太白行吟图》等）· Public domain',
  '杜甫：Dufu.jpg · Public domain',
  '王维：Wang Wei.jpg · Public domain',
  '白居易：南薰殿旧藏《唐名臣像》白乐天像 · Public domain',
  '孟浩然：Meng Haoran.jpg · Public domain',
  '韩愈：韩愈.jpg · Public domain',
  '柳宗元：柳宗元肖像.jpg · Public domain',
  '刘禹锡：刘禹锡像.JPG · CC BY-SA 3.0（Wikimedia Commons 上传者）',
  '李商隐：Li Shangyin.GIF · Public domain',
  '杜牧：Du Mu.jpg · Public domain',
  '王昌龄：Tang dynasty poet Wang Changling.jpg · Public domain',
  '高适：Tang dynasty poet Gao Shi.jpg · Public domain',
  '贺知章：《四明人鑑》贺知章像 · Public domain',
  '陈子昂：Tang dynasty poet Chen Zi\'ang.jpg · Public domain',
  '李贺：Drawing of the Chinese poet Li He.jpg · Public domain',
  '元稹：Yuan Chen.jpg · Public domain',
  '杜审言：Tang dynasty poet Du Shenyan.jpg · Public domain',
  '张九龄：Zhangjiuling.jpg · CC BY-SA 3.0（Wikimedia Commons 上传者）',
  '薛涛：Xue Tao.jpg · Public domain',
];

export function portraitOf(poetId: string): string | undefined {
  return PORTRAITS[poetId];
}

/** 无画像时以姓氏印章兜底 */
export function sealChar(poet: Poet): string {
  return poet.name.charAt(0);
}
