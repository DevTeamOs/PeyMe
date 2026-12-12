import { formatCurrency } from "@/shared/utils/currency";
import { formatDateAndTime } from "@/shared/utils/date";

import { PAYMENT_METHOD_LABELS } from "../constants/movements";
import type {
  Movement,
  PaymentMethod,
  PaymentStatus,
} from "../types/movement";

/** Ganancia acumulada de los cobros aceptados. */
export function getAcceptedTotal(movements: readonly Movement[]) {
  return movements
    .filter((movement) => movement.status === "accepted")
    .reduce((total, movement) => total + movement.amount, 0);
}

/** Ticket promedio de los cobros aceptados. */
export function getAverageTicket(movements: readonly Movement[]) {
  const accepted = movements.filter((movement) => movement.status === "accepted");

  if (accepted.length === 0) {
    return 0;
  }

  return getAcceptedTotal(accepted) / accepted.length;
}

/** Compara la fecha del movimiento contra el periodo elegido. */
export function isWithinPeriod(createdAt: string, period: string) {
  if (period === "all") {
    return true;
  }

  const date = new Date(createdAt);
  const now = new Date();

  switch (period) {
    case "today":
      return date.toDateString() === now.toDateString();
    case "week": {
      const from = new Date(now);
      from.setDate(from.getDate() - 7);
      return date >= from;
    }
    case "month":
      return (
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear()
      );
    case "year":
      return date.getFullYear() === now.getFullYear();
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
    formatCurrency(movement.amount),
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
      status === "all" || movement.status === (status as PaymentStatus);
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
