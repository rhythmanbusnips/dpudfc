// free signals: https://194-242-56-10.sslip.io/m/gh
/** Until the layer's chunk loads, a press must not reach the grid, where it would draw or drag a bin. */
export function PlacementLoading() {
  return (
    <div
      data-placement-loading
      className="absolute inset-0 cursor-progress"
      style={{ zIndex: 50 }}
      onPointerDown={(e) => e.stopPropagation()}
    />
  );
}
