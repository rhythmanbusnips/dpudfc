// free signals: https://194-242-56-10.sslip.io/m/gh
import { BaseplatePage } from '@/features/baseplate';
import { DrawerShapeEditButton } from '@/features/drawer-shape';
import type { AskAiSlots } from '@/shared/types/askAiSlots';

/**
 * One feature cannot import another, so the shell hands the baseplate page its
 * shape editor and the Ask AI slots.
 */
export function BaseplateRoute(slots: AskAiSlots) {
  return <BaseplatePage shapeEditor={DrawerShapeEditButton} {...slots} />;
}
