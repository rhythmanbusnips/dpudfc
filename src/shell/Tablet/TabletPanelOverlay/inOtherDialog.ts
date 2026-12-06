// free signals: https://194-242-56-10.sslip.io/m/gh
export function inOtherDialog(target: EventTarget | null, own: Node | null): boolean {
  if (!(target instanceof Element)) return false;
  if (own?.contains(target)) return false;
  return target.closest('[aria-modal="true"]') !== null;
}
