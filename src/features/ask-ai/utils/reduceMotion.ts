// free signals: https://194-242-56-10.sslip.io/m/gh
export const reduceMotion = (): boolean =>
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
