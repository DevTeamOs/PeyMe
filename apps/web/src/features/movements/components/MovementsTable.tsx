"use client";

import type { Movement } from "@/shared/types/movement";
import { Button } from "@/shared/components/ui/Button";
import { formatCurrency } from "@/shared/utils/currency";
import { formatDateAndTime } from "@/shared/utils/date";

import styles from "../movements.module.css";

type MovementsTableProps = {
  movements: readonly Movement[];
  /** Restablece los filtros cuando la búsqueda no devuelve movimientos. */
  onResetFilters: () => void;
};

/** Tabla de cobros: fecha, cantidad de artículos y precio. */
export function MovementsTable({
  movements,
  onResetFilters,
}: MovementsTableProps) {
  return (
    <div className={styles.tableBlock}>
      <table className={styles.table}>
        <caption className={styles.srOnly}>Movimientos de cobro</caption>
        <thead>
          <tr>
            <th scope="col">Fecha</th>
            <th scope="col">Cantidad</th>
            <th scope="col">Precio</th>
          </tr>
        </thead>
        <tbody>
          {movements.map((movement) => {
            const { date, time } = formatDateAndTime(movement.createdAt);

            return (
              <tr data-status={movement.status} key={movement.id}>
                <td>
                  {date}, {time}
                </td>
                <td>{movement.quantity}</td>
                <td>{formatCurrency(movement.amountInCents)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {movements.length === 0 ? (
        <div className={styles.emptyState}>
          <p className={styles.emptyText}>
            No hay movimientos con estos filtros.
          </p>
          <Button onClick={onResetFilters} size="sm" variant="primary">
            Limpiar filtros
          </Button>
        </div>
      ) : null}
    </div>
  );
}
