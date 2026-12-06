// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export function publicDesignUrl(id: string): string {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  return `${origin}/community/d/${id}`;
}
