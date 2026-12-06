// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { useEffect, useState } from 'react';

function isConnectPath(): boolean {
  return window.location.pathname === '/connect' || window.location.pathname === '/connect/';
}

export function useConnectRouting(): { isConnectRoute: boolean } {
  const [isConnectRoute, setIsConnectRoute] = useState(isConnectPath);

  useEffect(() => {
    const handlePopState = () => setIsConnectRoute(isConnectPath());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return { isConnectRoute };
}
