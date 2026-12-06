// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { useEffect } from 'react';
import type { HelpRoute } from './helpEntry';
import { markJumpReady } from './helpJumpDispatcher';

/** Tells a jump from another tool that this tool's panel listens for jumps. */
export function useHelpJumpReady(tool: HelpRoute): void {
  useEffect(() => markJumpReady(tool), [tool]);
}
