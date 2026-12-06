// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { savePanelCollapsed } from '@/design-system';

export const BASEPLATE_PANEL_KEY = 'gridfinity-baseplate-panel';

/** Makes the baseplate generator open with its settings panel expanded, for a link to a control in it. */
export function showBaseplateSettings(): void {
  savePanelCollapsed(BASEPLATE_PANEL_KEY, false);
}
