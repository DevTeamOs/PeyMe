import { useMemo } from "react";

import { useTransactions } from "@/shared/hooks/useTransactions";
import { sortMovementsByDate, toMovements } from "@/shared/utils/movements";

/** Movimientos de cobro registrados en el API, del más reciente al más antiguo. */
export function useMovements() {
  const { error, isLoading, transactions } = useTransactions();
  const movements = useMemo(
    () => sortMovementsByDate(toMovements(transactions)),
    [transactions],
  );

  return { error, isLoading, movements };
}
