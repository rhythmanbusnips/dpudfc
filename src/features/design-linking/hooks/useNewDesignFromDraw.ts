// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useEffect } from 'react';
import { useInteractionStore } from '@/core/store/interaction';
import { useBinLinking } from '@/features/design-linking/hooks/useBinLinking';

export function useNewDesignFromDraw(): void {
  const pending = useInteractionStore((s) => s.newDesignBinId);
  const { createDesignFromBin } = useBinLinking();

  useEffect(() => {
    if (pending === null) return;
    const id = useInteractionStore.getState().takeNewDesignBin();
    if (id !== null) createDesignFromBin(id);
  }, [pending, createDesignFromBin]);
}
