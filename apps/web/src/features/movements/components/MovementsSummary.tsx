import { Receipt, TrendingUp } from "lucide-react";

import { formatCurrency } from "@/shared/utils/currency";

import styles from "../movements.module.css";

type MovementsSummaryProps = {
  /** Ganancia de los cobros aceptados. */
  total: number;
  /** Ticket promedio de los cobros aceptados. */
  average: number;
};

/** Resumen de cobros: ganancia acumulada y ticket promedio. */
export function MovementsSummary({ average, total }: MovementsSummaryProps) {
  return (
    <div className={styles.summary}>
      <div className={styles.kpi}>
        <span aria-hidden="true" className={styles.kpiIcon}>
          <TrendingUp size={26} strokeWidth={1.75} />
        </span>
        <span className={styles.kpiText}>
          <span className={styles.kpiLabel}>Ganancia total</span>
          <span className={styles.kpiValue}>{formatCurrency(total)}</span>
        </span>
      </div>

      <div className={styles.kpi}>
        <span aria-hidden="true" className={styles.kpiIcon}>
          <Receipt size={26} strokeWidth={1.75} />
        </span>
        <span className={styles.kpiText}>
          <span className={styles.kpiLabel}>Ticket promedio</span>
          <span className={styles.kpiValue}>{formatCurrency(average)}</span>
        </span>
      </div>
    </div>
  );
}
