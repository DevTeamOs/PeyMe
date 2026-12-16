"use client";

import { Search } from "lucide-react";

import { SelectField } from "@/shared/components/forms/SelectField";
import { TextField } from "@/shared/components/forms/TextField";
import {
  METHOD_OPTIONS,
  PAYMENT_STATUS_OPTIONS,
  PERIOD_OPTIONS,
} from "@/shared/constants/movements";

import styles from "../movements.module.css";

type MovementsToolbarProps = {
  status: string;
  onStatusChange: (value: string) => void;
  period: string;
  onPeriodChange: (value: string) => void;
  method: string;
  onMethodChange: (value: string) => void;
  search: string;
  onSearchChange: (value: string) => void;
};

/** Filtros de estado, periodo y método de cobro, más la búsqueda libre. */
export function MovementsToolbar({
  method,
  onMethodChange,
  onPeriodChange,
  onSearchChange,
  onStatusChange,
  period,
  search,
  status,
}: MovementsToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.statusFilter}>
        <SelectField
          aria-label="Filtrar por estado del pago"
          className={styles.filter}
          id="movements-status-filter"
          onChange={(event) => onStatusChange(event.target.value)}
          options={PAYMENT_STATUS_OPTIONS}
          value={status}
        />
      </div>

      <div className={styles.periodFilter}>
        <SelectField
          aria-label="Filtrar por fecha"
          className={styles.filter}
          id="movements-period-filter"
          onChange={(event) => onPeriodChange(event.target.value)}
          options={PERIOD_OPTIONS}
          value={period}
        />
      </div>

      <div className={styles.methodFilter}>
        <SelectField
          aria-label="Filtrar por método de cobro"
          className={styles.filter}
          id="movements-method-filter"
          onChange={(event) => onMethodChange(event.target.value)}
          options={METHOD_OPTIONS}
          value={method}
        />
      </div>

      <div className={styles.search}>
        <TextField
          aria-label="Buscar movimiento"
          className={styles.searchInput}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Buscar"
          type="search"
          value={search}
        />
        <Search
          aria-hidden="true"
          className={styles.searchIcon}
          size={18}
          strokeWidth={2}
        />
      </div>
    </div>
  );
}
