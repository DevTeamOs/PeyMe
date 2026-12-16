import { useMemo } from "react";

import { SAMPLE_MOVEMENTS } from "@/shared/data/movements";
import { SAMPLE_SALES } from "@/shared/data/sales";

import {
  getLatestDaySummary,
  getLatestMovements,
  getSalesNeedingAttention,
} from "../utils/dashboard";

/**
 * Datos del dashboard. Mientras la API no exista se arman con los datos de
 * ejemplo de ventas y movimientos; al conectar el backend, este es el único
 * archivo que cambia.
 */
export function useDashboardData() {
  return useMemo(
    () => ({
      attention: getSalesNeedingAttention(SAMPLE_SALES),
      daySummary: getLatestDaySummary(SAMPLE_MOVEMENTS),
      recentMovements: getLatestMovements(SAMPLE_MOVEMENTS),
    }),
    [],
  );
}
