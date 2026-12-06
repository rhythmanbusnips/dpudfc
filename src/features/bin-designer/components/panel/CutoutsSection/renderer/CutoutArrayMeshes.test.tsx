// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { describe, it, expect } from 'vitest';
import { CutoutArrayMeshes } from './CutoutArrayMeshes';

describe('CutoutArrayMeshes', () => {
  it('exports a memoized component', () => {
    expect(CutoutArrayMeshes).toBeDefined();
    expect(typeof CutoutArrayMeshes).toBe('object'); // memo() wraps as object
  });
});
