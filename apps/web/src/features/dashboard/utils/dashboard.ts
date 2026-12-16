import type { SaleStatus } from "@payme/contracts";

import type { Movement } from "@/shared/types/movement";
import type { Sale } from "@/shared/types/sale";
import { getDateKey } from "@/shared/utils/date";
import {
  getAcceptedTotal,
  getAverageTicket,
  sortMovementsByDate,
} from "@/shared/utils/movements";

export type DaySummary = {
  profitInCents: number;
  salesCount: number;
  averageTicketInCents: number;
};

/**
 * Resumen del día con los cobros aceptados.
 * Los datos de ejemplo son de días pasados, así que se toma el día más
 * reciente con movimientos; con la API serán los de hoy.
 */
export function getLatestDaySummary(
  movements: readonly Movement[],
): DaySummary {
  if (movements.length === 0) {
    return { averageTicketInCents: 0, profitInCents: 0, salesCount: 0 };
  }

  const latestDay = movements
    .map((movement) => getDateKey(movement.createdAt))
    .sort()
    .at(-1);

  const accepted = movements.filter(
    (movement) =>
      movement.status === "accepted" &&
      getDateKey(movement.createdAt) === latestDay,
  );

  return {
    averageTicketInCents: getAverageTicket(accepted),
    profitInCents: getAcceptedTotal(accepted),
    salesCount: accepted.length,
  };
}

export type AttentionSummary = {
  denied: number;
  error: number;
  pending: number;
  total: number;
};

/** Cuántas ventas quedaron denegadas o con error. */
export function getSalesNeedingAttention(
  sales: readonly Sale[],
): AttentionSummary {
  const countByStatus = (status: SaleStatus) =>
    sales.filter((sale) => sale.status === status).length;

  const denied = countByStatus("denied");
  const error = countByStatus("error");

  return { denied, error, pending: denied + error, total: sales.length };
}

/** Los movimientos más recientes, ya ordenados. */
export function getLatestMovements(
  movements: readonly Movement[],
  limit = 5,
): readonly Movement[] {
  return sortMovementsByDate(movements).slice(0, limit);
}
