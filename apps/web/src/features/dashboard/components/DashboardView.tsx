"use client";

import { useDashboardData } from "../hooks/useDashboardData";
import styles from "../dashboard.module.css";

import { AttentionSalesCard } from "./AttentionSalesCard";
import { DaySummaryCard } from "./DaySummaryCard";
import { QuickActionsCard } from "./QuickActionsCard";
import { RecentMovementsCard } from "./RecentMovementsCard";

/**
 * Dashboard del workspace: resumen del día, últimos movimientos, ventas que
 * requieren atención y acceso rápido. Toma la información de las mismas
 * fuentes que las pantallas de ventas y de movimientos.
 */
export function DashboardView() {
  const { attention, daySummary, error, isLoading, recentMovements } =
    useDashboardData();

  return (
    <section aria-label="Dashboard" className={styles.screen}>
      <DaySummaryCard summary={daySummary} />

      <div className={styles.columns}>
        <RecentMovementsCard
          emptyText={
            error ||
            (isLoading ? "Cargando movimientos…" : "Todavía no hay movimientos.")
          }
          movements={recentMovements}
        />

        <div className={styles.aside}>
          <AttentionSalesCard summary={attention} />
          <QuickActionsCard />
        </div>
      </div>
    </section>
  );
}
