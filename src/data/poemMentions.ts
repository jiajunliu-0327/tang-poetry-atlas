/**
 * 诗中提及的地点（与「创作地」严格区分）
 * 诗中地名多为意象或途经之地，不能视为实际到访/创作记录；
 * 用于地点页与诗歌页的联动展示。
 */
export const POEM_MENTIONS: Record<string, string[]> = {
  'wangzhihuan-liangzhou': ['yumen'],
  'wangwei-songyuaner': ['yangguan'],
  'wangchangling-congjunxing': ['qinghaihu', 'yumen'],
  'gaoshi-yangexing': ['youzhou'],
  'libai-shudaonan': ['emeishan', 'taibaishan', 'jiange', 'chengdu'],
  'libai-emeishan': ['sanxia', 'yuzhou'],
  'libai-zaofabaidi': ['jiangling'],
  'libai-huanghelou': ['yangzhou'],
  'libai-wenwangchangling': ['longbiao', 'yelang'],
  'dufu-wenguanjun': ['youzhou', 'sanxia', 'xiangyang', 'luoyang'],
  'dufu-zenglibai1': ['suiyang'],
  'dufu-qianhuai': ['suiyang'],
  'menghaoran-songwangchangling': ['guangzhou'],
  'dufu-shihaoli': ['yecheng', 'heyang'],
  'dufu-bingchexing': ['weicheng', 'qinghaihu'],
  'dufu-dengyueyanglou': ['dongtinghu'],
  'liuyuxi-chouletian': ['bashan'],
  'liuyuxi-xisaishan': ['chengdu', 'jinling'],
  'baijuyi-pipaxing': ['fuliang'],
  'lishangyin-yeyujibei': ['bashan'],
  'censen-baixuege': ['tianshan'],
  'lihe-yanmen': ['yishui'],
};
