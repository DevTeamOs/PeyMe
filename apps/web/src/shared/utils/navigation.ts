import { WORKSPACE_PAGE_TITLES } from "@/shared/constants/navigation";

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

/**
 * Título de la barra superior para una ruta. `WORKSPACE_PAGE_TITLES` está
 * ordenado de la ruta más específica a la más general.
 */
export function getWorkspacePageTitle(pathname: string | null): string | null {
  if (!pathname) {
    return null;
  }

  const match = WORKSPACE_PAGE_TITLES.find((entry) =>
    isNavigationItemActive(pathname, entry.path),
  );

  return match?.title ?? null;
}
