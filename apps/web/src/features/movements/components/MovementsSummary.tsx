import { Receipt, TrendingUp } from "lucide-react";

import { formatCurrency } from "@/shared/utils/currency";

import styles from "../movements.module.css";

type MovementsSummaryProps = {
  /** Ganancia de los cobros aceptados, en centavos. */
  totalInCents: number;
  /** Ticket promedio de los cobros aceptados, en centavos. */
  averageInCents: number;
};

/** Resumen de cobros: cada cifra en su propia tarjeta, una al lado de la otra. */
export function MovementsSummary({
  averageInCents,
  totalInCents,
}: MovementsSummaryProps) {
  const items = [
    {
      icon: TrendingUp,
      label: "Ganancia total",
      value: formatCurrency(totalInCents),
    },
    {
      icon: Receipt,
      label: "Ticket promedio",
      value: formatCurrency(averageInCents),
    },
  ] as const;

  return (
    <div className={styles.summary}>
      {items.map(({ icon: Icon, label, value }) => (
        <article className={styles.kpiCard} key={label}>
          <span aria-hidden="true" className={styles.kpiIcon}>
            <Icon size={26} strokeWidth={1.75} />
          </span>
          <span className={styles.kpiText}>
            <span className={styles.kpiLabel}>{label}</span>
            <span className={styles.kpiValue}>{value}</span>
          </span>
        </article>
      ))}
    </div>
  );
}
