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

/** Resumen de hoy con los cobros aceptados. */
export function getTodaySummary(movements: readonly Movement[]): DaySummary {
  const today = getDateKey(new Date().toISOString());
  const accepted = movements.filter(
    (movement) =>
      movement.status === "accepted" &&
      getDateKey(movement.createdAt) === today,
  );

  return {
    averageTicketInCents: getAverageTicket(accepted),
    profitInCents: getAcceptedTotal(accepted),
    salesCount: accepted.length,
  };
}

export type AttentionSummary = {
  expired: number;
  error: number;
  /** Suma de expiradas y con error. */
  needsReview: number;
  total: number;
};

/** Cuántas ventas expiraron o quedaron con error. */
export function getSalesNeedingAttention(
  sales: readonly Sale[],
): AttentionSummary {
  const countByStatus = (status: SaleStatus) =>
    sales.filter((sale) => sale.status === status).length;

  const expired = countByStatus("expired");
  const error = countByStatus("error");

  return { error, expired, needsReview: expired + error, total: sales.length };
}

/** Los movimientos más recientes, ya ordenados. */
export function getLatestMovements(
  movements: readonly Movement[],
  limit = 5,
): readonly Movement[] {
  return sortMovementsByDate(movements).slice(0, limit);
}
