import { Receipt, TrendingUp, Wallet } from "lucide-react";
import { WORKSPACE_USER } from "@/shared/constants/user";

import { formatCurrency } from "@/shared/utils/currency";

import type { DaySummary } from "../utils/dashboard";
import styles from "../dashboard.module.css";

/** Ganancia, número de ventas y ticket promedio del día. */
export function DaySummaryCard({
  averageTicketInCents,
  profitInCents,
  salesCount,
}: DaySummary) {
  const hour = Number(
    new Intl.DateTimeFormat("es-MX", {
      hour: "2-digit",
      hourCycle: "h23",
      timeZone: "America/Mexico_City",
    }).format(new Date()),
  );
  const greeting =
    hour < 12 ? "Buenos días" : hour < 19 ? "Buenas tardes" : "Buenas noches";
  const firstName = WORKSPACE_USER.name.trim().split(/\s+/)[0];
  const items = [
    {
      icon: Wallet,
      label: "Ganancia de hoy",
      value: formatCurrency(profitInCents),
    },
    {
      icon: Receipt,
      label: "Ventas de hoy",
      value: String(salesCount),
    },
    {
      icon: TrendingUp,
      label: "Ticket promedio",
      value: formatCurrency(averageTicketInCents),
    },
  ] as const;

  return (
    <section aria-labelledby="dashboard-day-summary" className={styles.card}>
      <header className={styles.cardHeader}>
        <h2 className={styles.cardTitle} id="dashboard-day-summary">
          {greeting} {firstName}, tu resumen del día es
        </h2>
      </header>

      <div className={styles.kpis}>
        {items.map(({ icon: Icon, label, value }) => (
          <div className={styles.kpi} key={label}>
            <span aria-hidden="true" className={styles.kpiIcon}>
              <Icon size={24} strokeWidth={1.75} />
            </span>
            <span className={styles.kpiText}>
              <span className={styles.kpiLabel}>{label}</span>
              <span className={styles.kpiValue}>{value}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
