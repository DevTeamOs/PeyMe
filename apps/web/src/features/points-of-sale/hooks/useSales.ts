import { useMemo } from "react";

import { useTransactions } from "@/shared/hooks/useTransactions";
import { toSale } from "@/shared/utils/sales";

/** Ventas del punto de venta: los cobros registrados en el API. */
export function useSales() {
  const { businesses, error, isLoading, reload, transactions } =
    useTransactions();
  const sales = useMemo(() => transactions.map(toSale), [transactions]);

  return { businesses, error, isLoading, reload, sales };
}
