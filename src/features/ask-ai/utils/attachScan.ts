// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { ReviewedScan } from '@/shared/scanReview/reviewedScan';
import { useAskAiPhoto } from '../store/askAiPhoto';

/** Puts the photo of a scan in the composer, with the trace that the reader left in the scan review. */
export function attachScan({ file, scene, width, height }: ReviewedScan): Promise<void> {
  return useAskAiPhoto.getState().attach(file, async (photo) => {
    const { keepScanTrace } = await import('./photoTrace');
    keepScanTrace(photo, scene, { width, height });
  });
}
