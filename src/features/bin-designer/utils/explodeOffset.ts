// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export const EXPLODE_GAP_MM = 10;

export function explodeOffsetMm(index: number, count: number): number {
  return (index - (count - 1) / 2) * EXPLODE_GAP_MM;
}
