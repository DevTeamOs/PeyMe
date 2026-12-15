import { LayoutGrid, ListChevronsUpDown } from "lucide-react";

import {
  BusinessPlusIcon,
  CashRegisterIcon,
} from "@/shared/components/navigation/NavigationIcons";
import type { NavigationItem } from "@/shared/types/navigation";

/**
 * Secciones del workspace de PayMe.
 * Las rutas corresponden al grupo `(workspace)` de `src/app`.
 */
export const WORKSPACE_NAVIGATION: readonly NavigationItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutGrid,
  },
  {
    label: "Crear negocio",
    href: "/businesses/new",
    icon: BusinessPlusIcon,
  },
  {
    label: "Puntos de venta",
    href: "/points-of-sale",
    icon: CashRegisterIcon,
  },
  {
    label: "Consultar movimientos",
    href: "/movements",
    icon: ListChevronsUpDown,
  },
];

/**
 * Título que la barra superior muestra para cada ruta.
 * Va de la ruta más específica a la más general: la primera coincidencia gana.
 */
export const WORKSPACE_PAGE_TITLES: readonly {
  readonly path: string;
  readonly title: string;
}[] = [
  { path: "/points-of-sale", title: "Ventas por caja u orden" },
  { path: "/businesses/new", title: "En mantenimiento" },
  { path: "/movements", title: "Consultar movimientos" },
  { path: "/dashboard", title: "Dashboard" },
];
