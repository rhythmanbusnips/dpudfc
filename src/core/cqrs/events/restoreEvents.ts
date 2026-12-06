// free signals: https://194-242-56-10.sslip.io/m/gh
/**
 * Restore Domain Events
 */

import type { BaseDomainEvent } from '../types';

export type LayoutRestoredEvent = BaseDomainEvent<
  'layout.restored',
  { readonly direction: 'undo' | 'redo' }
>;

export type RestoreEvent = LayoutRestoredEvent;
