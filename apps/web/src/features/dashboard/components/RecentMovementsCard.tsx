import Link from "next/link";

import { PAYMENT_METHOD_LABELS } from "@/shared/constants/movements";
import type { Movement } from "@/shared/types/movement";
import { formatCurrency } from "@/shared/utils/currency";
import { formatDateAndTime } from "@/shared/utils/date";

import styles from "../dashboard.module.css";

type RecentMovementsCardProps = {
  /** Texto que se muestra cuando no hay movimientos que listar. */
  emptyText: string;
  movements: readonly Movement[];
};

/** Los últimos cobros, con fecha, método e importe. */
export function RecentMovementsCard({
  emptyText,
  movements,
}: RecentMovementsCardProps) {
  return (
    <section aria-labelledby="dashboard-recent-movements" className={styles.card}>
      <header className={styles.cardHeader}>
        <h2
          className={`${styles.cardTitle} ${styles.movementsCardTitle}`}
          id="dashboard-recent-movements"
        >
          Últimos movimientos
        </h2>
        <Link className={styles.cardLink} href="/movements">
          Ver todos
        </Link>
      </header>

      {movements.length > 0 ? (
        <div className={styles.tableScroll}>
          <table className={styles.movementsTable}>
            <caption className={styles.srOnly}>
              Los cinco movimientos más recientes
            </caption>
            <thead>
              <tr>
                <th scope="col">Fecha</th>
                <th scope="col">Método</th>
                <th className={styles.numeric} scope="col">
                  Importe
                </th>
              </tr>
            </thead>
            <tbody>
              {movements.map((movement) => {
                const { date, time } = formatDateAndTime(movement.createdAt);

                return (
                  <tr data-status={movement.status} key={movement.id}>
                    <td>
                      <span className={styles.movementDate}>{date}</span>
                      <span className={styles.movementTime}>{time}</span>
                    </td>
                    <td>{PAYMENT_METHOD_LABELS[movement.method]}</td>
                    <td className={styles.numeric}>
                      {formatCurrency(movement.amountInCents)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <p className={styles.emptyText}>{emptyText}</p>
      )}
    </section>
  );
}
