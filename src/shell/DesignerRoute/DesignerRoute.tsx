// free signals: https://194-242-56-10.sslip.io/m/gh
import { DesignerPage } from '@/features/bin-designer/components/DesignerPage';
import type { AskAiSlots } from '@/shared/types/askAiSlots';

/** One feature cannot import another, so the shell hands the bin designer the Ask AI slots. */
export function DesignerRoute(slots: AskAiSlots) {
  return <DesignerPage {...slots} />;
}
