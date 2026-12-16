import type {
  MovementStatus,
  PaymentMethod,
  TransactionResponse,
} from "@payme/contracts";

import { PAYMENT_METHOD_LABELS } from "@/shared/constants/movements";
import type { Movement } from "@/shared/types/movement";
import { formatCurrency } from "@/shared/utils/currency";
import { formatDateAndTime, getDateKey } from "@/shared/utils/date";

/**
 * Movimientos a partir de las transacciones. Un cobro pendiente todavía no es
 * un movimiento; uno expirado o con error cuenta como cancelado.
 */
export function toMovements(
  transactions: readonly TransactionResponse[],
): readonly Movement[] {
  return transactions
    .filter(({ estado }) => estado !== "pendiente")
    .map((transaction) => ({
      amountInCents: Math.round(transaction.monto * 100),
      createdAt: transaction.pagadoEn ?? transaction.createdAt,
      id: transaction.id,
      method: "codi",
      quantity: 1,
      status: transaction.estado === "pagado" ? "accepted" : "cancelled",
    }));
}

/** Ganancia acumulada de los cobros aceptados, en centavos. */
export function getAcceptedTotal(movements: readonly Movement[]) {
  return movements
    .filter((movement) => movement.status === "accepted")
    .reduce((total, movement) => total + movement.amountInCents, 0);
}

/** Ticket promedio de los cobros aceptados, en centavos. */
export function getAverageTicket(movements: readonly Movement[]) {
  const accepted = movements.filter((movement) => movement.status === "accepted");

  if (accepted.length === 0) {
    return 0;
  }

  return Math.round(getAcceptedTotal(accepted) / accepted.length);
}

/** Movimientos del más reciente al más antiguo. */
export function sortMovementsByDate(movements: readonly Movement[]) {
  return [...movements].sort(
    (first, second) =>
      new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime(),
  );
}

/**
 * Compara la fecha del movimiento contra el periodo elegido.
 * El día se resuelve en la zona horaria del producto, igual que se muestra.
 */
export function isWithinPeriod(createdAt: string, period: string) {
  if (period === "all") {
    return true;
  }

  const date = new Date(createdAt);
  const todayKey = getDateKey(new Date().toISOString());
  const dayKey = getDateKey(createdAt);

  switch (period) {
    case "today":
      return dayKey === todayKey;
    case "week": {
      const from = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      return date >= from;
    }
    case "month":
      return dayKey.slice(0, 7) === todayKey.slice(0, 7);
    case "year":
      return dayKey.slice(0, 4) === todayKey.slice(0, 4);
    default:
      return true;
  }
}

type MovementFilters = {
  search: string;
  status: string;
  period: string;
  method: string;
};

/** Texto sobre el que busca el campo: fecha, importe y método. */
function getSearchText(movement: Movement) {
  const { date, time } = formatDateAndTime(movement.createdAt);

  return [
    date,
    time,
    formatCurrency(movement.amountInCents),
    PAYMENT_METHOD_LABELS[movement.method],
  ]
    .join(" ")
    .toLowerCase();
}

export function filterMovements(
  movements: readonly Movement[],
  { search, status, period, method }: MovementFilters,
) {
  const term = search.trim().toLowerCase();

  return movements.filter((movement) => {
    const matchesStatus =
      status === "all" || movement.status === (status as MovementStatus);
    const matchesMethod =
      method === "all" || movement.method === (method as PaymentMethod);
    const matchesSearch = term === "" || getSearchText(movement).includes(term);

    return (
      matchesStatus &&
      matchesMethod &&
      matchesSearch &&
      isWithinPeriod(movement.createdAt, period)
    );
  });
}
