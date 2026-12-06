// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useCallback, useSyncExternalStore } from 'react';
import { designShown, subscribeDesignOnScreen } from '../adapter';
import type { DesignRef } from '../adapter';

/** The bin designer shows this design now; false for null. */
export function useDesignShown(design: DesignRef | null): boolean {
  const shown = useCallback(() => design !== null && designShown(design), [design]);
  return useSyncExternalStore(subscribeDesignOnScreen, shown);
}
