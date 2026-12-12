/**
 * Indica si un destino de navegación está activo para el pathname actual.
 * Un destino activa también sus subrutas (`/points-of-sale/123` activa `/points-of-sale`).
 */
export function isNavigationItemActive(
  pathname: string | null,
  href: string,
): boolean {
  if (!pathname) {
    return false;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}
