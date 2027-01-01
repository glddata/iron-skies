// Geometry bounds are shared by the visual gates and the selection logic.
export const ROUTE = { x: 11, centerY: 8, halfWidth: 9, halfHeight: 8, startZ: -165 } as const;
export type RouteSide = 0 | 1;
export function gateX(side: RouteSide) {
  return side === 0 ? -ROUTE.x : ROUTE.x;
}
export function containingGate(x: number, y: number): RouteSide | undefined {
  if (Math.abs(y - ROUTE.centerY) > ROUTE.halfHeight) return undefined;
  if (Math.abs(x - gateX(0)) <= ROUTE.halfWidth) return 0;
  if (Math.abs(x - gateX(1)) <= ROUTE.halfWidth) return 1;
  return undefined;
}
export function crossGate(
  previousZ: number,
  nextZ: number,
  x: number,
  y: number,
): { crossed: false } | { crossed: true; selected: RouteSide | undefined } {
  if (previousZ < 0 && nextZ >= 0) return { crossed: true, selected: containingGate(x, y) };
  return { crossed: false };
}
