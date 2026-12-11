import type { Cred, Ref } from '../types';

/** 构建史料引用 */
export const R = (
  source: string,
  credibility: Cred,
  detail?: string,
  note?: string
): Ref => ({ source, credibility, detail, note });

/** 便捷列出多条引用 */
export const REFS = (...refs: Ref[]): Ref[] => refs;
