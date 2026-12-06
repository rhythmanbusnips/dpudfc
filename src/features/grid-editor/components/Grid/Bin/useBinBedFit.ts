// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { Bin } from '@/core/types';
import { useBinBedCapacity } from '@/shared/hooks/useBinBedCapacity';
import { placedBedFit, type PlacedBedFit } from '@/shared/utils/binSplitFit';

export type BinBedFit = PlacedBedFit;

export function useBinBedFit(bin: Bin): BinBedFit {
  return placedBedFit(bin, useBinBedCapacity()(bin));
}
