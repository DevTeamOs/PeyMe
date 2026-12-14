"use client";

import { LayoutGrid, LayoutList, Plus, Search } from "lucide-react";

import { SelectField } from "@/shared/components/forms/SelectField";
import { TextField } from "@/shared/components/forms/TextField";
import { Button } from "@/shared/components/ui/Button";
import { SALE_STATUS_OPTIONS } from "@/shared/constants/sales";

import styles from "../points-of-sale.module.css";

export type SalesLayout = "grid" | "list";

type SalesToolbarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
  layout: SalesLayout;
  onLayoutChange: (layout: SalesLayout) => void;
  /** Abre la captura de una venta nueva. */
  onCreateSale: () => void;
};

/** Buscador, filtros, forma de ver el historial y alta de una venta nueva. */
export function SalesToolbar({
  layout,
  onCreateSale,
  onLayoutChange,
  onSearchChange,
  onStatusChange,
  search,
  status,
}: SalesToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.searchField}>
        <TextField
          aria-label="Buscar venta u orden"
          className={styles.searchInput}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Buscar venta/orden"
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

      <div className={styles.statusFilter}>
        <SelectField
          aria-label="Filtrar por estado de la venta"
          id="sales-status-filter"
          onChange={(event) => onStatusChange(event.target.value)}
          options={SALE_STATUS_OPTIONS}
          value={status}
        />
      </div>

      <div
        aria-label="Forma de ver el historial de ventas"
        className={styles.layoutToggle}
        role="group"
      >
        <button
          aria-pressed={layout === "grid"}
          className={styles.layoutButton}
          onClick={() => onLayoutChange("grid")}
          title="Ver en cuadrícula"
          type="button"
        >
          <LayoutGrid aria-hidden="true" size={20} strokeWidth={2} />
          <span className={styles.srOnly}>Ver en cuadrícula</span>
        </button>
        <button
          aria-pressed={layout === "list"}
          className={styles.layoutButton}
          onClick={() => onLayoutChange("list")}
          title="Ver en lista"
          type="button"
        >
          <LayoutList aria-hidden="true" size={20} strokeWidth={2} />
          <span className={styles.srOnly}>Ver en lista</span>
        </button>
      </div>

      <Button className={styles.createButton} onClick={onCreateSale} size="sm">
        Crear venta nueva
        <Plus aria-hidden="true" size={18} strokeWidth={2} />
      </Button>
    </div>
  );
}
