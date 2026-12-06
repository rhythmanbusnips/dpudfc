// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { describe, it, expect } from 'vitest';
import { useMeshGeometry } from './useMeshGeometry';

describe('useMeshGeometry', () => {
  it('exports a function', () => {
    expect(typeof useMeshGeometry).toBe('function');
  });
});
