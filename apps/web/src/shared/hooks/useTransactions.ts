"use client";

import type { BusinessResponse, TransactionResponse } from "@payme/contracts";
import { useCallback, useEffect, useState } from "react";

import { apiRequest, toErrorMessage } from "@/shared/lib/api/client";

/** Máximo que devuelve el API por negocio. */
const TRANSACTIONS_LIMIT = 100;

type TransactionsState = {
  businesses: readonly BusinessResponse[];
  /** Transacciones de todos los negocios, de la más reciente a la más antigua. */
  transactions: readonly TransactionResponse[];
  error: string;
  isLoading: boolean;
};

async function loadTransactions(signal: AbortSignal) {
  const businesses = await apiRequest<BusinessResponse[]>("/businesses", {
    signal,
  });
  const lists = await Promise.all(
    businesses.map(({ id }) =>
      apiRequest<TransactionResponse[]>(
        `/businesses/${id}/transactions?limit=${TRANSACTIONS_LIMIT}`,
        { signal },
      ),
    ),
  );

  return {
    businesses,
    transactions: lists
      .flat()
      .sort((first, second) => second.createdAt.localeCompare(first.createdAt)),
  };
}

/**
 * Negocios del usuario y sus transacciones: la fuente común de ventas,
 * movimientos y dashboard. Se consulta cada vez que la pantalla se muestra.
 */
export function useTransactions() {
  const [state, setState] = useState<TransactionsState>({
    businesses: [],
    error: "",
    isLoading: true,
    transactions: [],
  });
  const [version, setVersion] = useState(0);
  const reload = useCallback(() => setVersion((current) => current + 1), []);

  useEffect(() => {
    const controller = new AbortController();

    loadTransactions(controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) {
          setState({ ...data, error: "", isLoading: false });
        }
      },
      (error: unknown) => {
        if (!controller.signal.aborted) {
          setState((current) => ({
            ...current,
            error: toErrorMessage(error),
            isLoading: false,
          }));
        }
      },
    );

    return () => controller.abort();
  }, [version]);

  return { ...state, reload };
}
