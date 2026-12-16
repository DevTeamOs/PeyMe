import { useMemo } from "react";

import { useTransactions } from "@/shared/hooks/useTransactions";
import { toMovements } from "@/shared/utils/movements";
import { toSale } from "@/shared/utils/sales";

import {
  getLatestMovements,
  getSalesNeedingAttention,
  getTodaySummary,
} from "../utils/dashboard";

/**
 * Datos del dashboard, armados con las transacciones del API. Los resúmenes
 * son `null` mientras no hay datos, para no mostrar ceros que no son reales.
 */
export function useDashboardData() {
  const { error, isLoading, transactions } = useTransactions();

  return useMemo(() => {
    const movements = toMovements(transactions);
    const isReady = !isLoading && !error;

    return {
      attention: isReady
        ? getSalesNeedingAttention(transactions.map(toSale))
        : null,
      daySummary: isReady ? getTodaySummary(movements) : null,
      error,
      isLoading,
      recentMovements: getLatestMovements(movements),
    };
  }, [error, isLoading, transactions]);
}
