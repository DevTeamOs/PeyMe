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
