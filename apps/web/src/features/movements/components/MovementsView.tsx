"use client";

import { useMemo, useState } from "react";

import { MOVEMENTS } from "../constants/movements";
import {
  filterMovements,
  getAcceptedTotal,
  getAverageTicket,
} from "../utils/movements";
import styles from "../movements.module.css";

import { MovementsSummary } from "./MovementsSummary";
import { MovementsTable } from "./MovementsTable";
import { MovementsToolbar } from "./MovementsToolbar";

/**
 * Consultar movimientos: resumen de cobros, filtros y tabla de movimientos.
 * Los importes del resumen se recalculan con los filtros activos.
 */
export function MovementsView() {
  const [status, setStatus] = useState("all");
  const [period, setPeriod] = useState("all");
  const [method, setMethod] = useState("all");
  const [search, setSearch] = useState("");

  const movements = useMemo(
    () => filterMovements(MOVEMENTS, { method, period, search, status }),
    [method, period, search, status],
  );

  const resetFilters = () => {
    setStatus("all");
    setPeriod("all");
    setMethod("all");
    setSearch("");
  };

  return (
    <section className={styles.screen}>
      <h1 className={styles.srOnly}>Consultar movimientos</h1>

      <MovementsSummary
        average={getAverageTicket(movements)}
        total={getAcceptedTotal(movements)}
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

      <MovementsTable movements={movements} onResetFilters={resetFilters} />
    </section>
  );
}
