/**
 * 现代中国省界数据（阿里云 DataV 行政区划 GeoJSON，含省界、国界与南海诸岛）
 * 仅用于「现代地名」模式的参照底图；原始数据来源：
 * https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json
 */
import raw from './china-provinces.min.json';

export interface ProvinceGeo {
  n: string; // 名称
  g: unknown; // Polygon / MultiPolygon coordinates（[lng, lat]）
}

export const CHINA_PROVINCES = raw as unknown as ProvinceGeo[];
