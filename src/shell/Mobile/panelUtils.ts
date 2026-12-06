// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { MobilePanel } from '@/core/store';

/**
 * Get the title for a mobile panel
 */
export function getPanelTitle(panel: NonNullable<MobilePanel>): string {
  switch (panel) {
    case 'layers':
      return 'Layers & bins';
    case 'inspector':
      return 'Bin properties';
    case 'categories':
      return 'Categories';
    case 'print':
      return 'Bin list';
    case 'settings':
      return 'Settings';
    case 'layouts':
      return 'My Layouts';
    case 'participants':
      return 'Collaborators';
  }
}
