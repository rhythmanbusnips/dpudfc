// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const NEW_DESIGNER_LANDING_KEY = 'gridfinity-landing-new-designer';

export function markNewDesignerLanding(): void {
  try {
    sessionStorage.setItem(NEW_DESIGNER_LANDING_KEY, '1');
  } catch {
    return;
  }
}

export function isNewDesignerLanding(): boolean {
  try {
    return sessionStorage.getItem(NEW_DESIGNER_LANDING_KEY) === '1';
  } catch {
    return false;
  }
}
