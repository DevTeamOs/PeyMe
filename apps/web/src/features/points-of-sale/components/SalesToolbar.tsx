"use client";

import { Plus, Search } from "lucide-react";
import Link from "next/link";

import { SelectField } from "@/shared/components/forms/SelectField";
import { TextField } from "@/shared/components/forms/TextField";

import { STATUS_FILTER_OPTIONS } from "../constants/sales";
import styles from "../points-of-sale.module.css";

type SalesToolbarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
};

/** Buscador, filtro por estado y alta de una venta nueva. */
export function SalesToolbar({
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
          options={STATUS_FILTER_OPTIONS}
          value={status}
        />
      </div>

      <Link className={styles.createLink} href="/points-of-sale/new">
        Crear venta nueva
        <Plus aria-hidden="true" size={18} strokeWidth={2} />
      </Link>
    </div>
  );
}
