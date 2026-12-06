// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/**
 * Designer Domain Events
 */

import type { BaseDomainEvent } from '../types';

export type DesignerSavedEvent = BaseDomainEvent<'designer.saved', { readonly designId: string }>;

export type DesignerEvent = DesignerSavedEvent;
