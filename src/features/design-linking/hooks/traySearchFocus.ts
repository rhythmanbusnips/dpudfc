// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
let pending = false;

export function requestTraySearchFocus(): void {
  pending = true;
}

export function takeTraySearchFocus(): boolean {
  const requested = pending;
  pending = false;
  return requested;
}
