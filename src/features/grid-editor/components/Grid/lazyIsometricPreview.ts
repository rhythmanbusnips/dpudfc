// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { lazyWithRetry, namedExport } from '@/shared/utils/lazyWithRetry';

// The 3D preview carries three.js, so it loads on first use.
export const IsometricPreview = lazyWithRetry(() =>
  import('./IsometricPreview').then(namedExport('IsometricPreview'))
);
