"use client";

import { useMemo, useState } from "react";

import {
  filterMovements,
  getAcceptedTotal,
  getAverageTicket,
} from "@/shared/utils/movements";

import { useMovements } from "../hooks/useMovements";
import styles from "../movements.module.css";

import { MovementsSummary } from "./MovementsSummary";
import { MovementsTable } from "./MovementsTable";
import { MovementsToolbar } from "./MovementsToolbar";

/**
 * Consultar movimientos: resumen de cobros, filtros y tabla de movimientos.
 * Los importes del resumen se recalculan con los filtros activos.
 */
export function MovementsView() {
  const { error, isLoading, movements } = useMovements();
  const [status, setStatus] = useState("all");
  const [period, setPeriod] = useState("all");
  const [method, setMethod] = useState("all");
  const [search, setSearch] = useState("");

  const visibleMovements = useMemo(
    () => filterMovements(movements, { method, period, search, status }),
    [method, movements, period, search, status],
  );

  const resetFilters = () => {
    setStatus("all");
    setPeriod("all");
    setMethod("all");
    setSearch("");
  };

  return (
    <section aria-label="Consultar movimientos" className={styles.screen}>
      <MovementsSummary
        averageInCents={getAverageTicket(visibleMovements)}
        totalInCents={getAcceptedTotal(visibleMovements)}
      />

      <MovementsToolbar
        method={method}
        onMethodChange={setMethod}
        onPeriodChange={setPeriod}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        period={period}
        search={search}
        status={status}
      />

      {movements.length > 0 ? (
        <MovementsTable
          movements={visibleMovements}
          onResetFilters={resetFilters}
        />
      ) : (
        <p className={styles.emptyText} role="status">
          {error ||
            (isLoading
              ? "Cargando movimientos…"
              : "Todavía no hay movimientos.")}
        </p>
      )}
    </section>
  );
}
