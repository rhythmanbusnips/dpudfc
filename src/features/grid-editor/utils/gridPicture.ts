// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
let shown: HTMLElement | null = null;

/** The ref of the grid with its axis labels, which see_layout draws. */
export function gridPictureRef(element: HTMLElement | null): (() => void) | undefined {
  if (element === null) return undefined;
  shown = element;
  return () => {
    if (shown === element) shown = null;
  };
}

export function gridPictureElement(): HTMLElement | null {
  return shown;
}
