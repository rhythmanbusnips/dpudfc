// free signals: https://194-242-56-10.sslip.io/m/gh
import type { Cutout } from '@/features/bin-designer/types';

/** Effective field value, merging this cutout's live preview override. */
export function getEffective<K extends keyof Cutout>(
  cutout: Cutout,
  preview: ReadonlyMap<string, Partial<Cutout>>,
  key: K
): Cutout[K] {
  const override = preview.get(cutout.id);
  if (override && key in override) return override[key] as Cutout[K];
  return cutout[key];
}
