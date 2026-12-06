// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/**
 * Zod Schemas for Designer Command Payload Validation
 */

import * as z from 'zod';

export const designerSaveSchema = z.object({
  designId: z.string().min(1),
  data: z.unknown(),
});
