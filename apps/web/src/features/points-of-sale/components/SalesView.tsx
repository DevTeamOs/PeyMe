"use client";

import { useMemo, useState } from "react";

import { SALES } from "../constants/sales";
import styles from "../points-of-sale.module.css";

import { SaleCard } from "./SaleCard";
import { SaleDetails } from "./SaleDetails";
import { SaleQrDialog } from "./SaleQrDialog";
import { SalesToolbar } from "./SalesToolbar";

/**
 * Ventas por caja u orden: listado filtrable de ventas y detalle de la venta
 * seleccionada. La primera venta visible queda seleccionada por defecto.
 */
export function SalesView() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [selectedId, setSelectedId] = useState(SALES[0]?.id ?? "");
  const [qrSaleId, setQrSaleId] = useState<string | null>(null);

  const visibleSales = useMemo(() => {
    const term = search.trim().toLowerCase();

    return SALES.filter((sale) => {
      const matchesStatus = status === "all" || sale.status === status;
      const matchesSearch =
        term === "" ||
        sale.id.toLowerCase().includes(term) ||
        sale.items.some((item) => item.name.toLowerCase().includes(term));

      return matchesStatus && matchesSearch;
    });
  }, [search, status]);

  const selectedSale =
    visibleSales.find((sale) => sale.id === selectedId) ?? visibleSales[0] ?? null;

  const qrSale = SALES.find((sale) => sale.id === qrSaleId) ?? null;

  return (
    <section aria-label="Ventas por caja u orden" className={styles.screen}>
      <SalesToolbar
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        search={search}
        status={status}
      />

      <div className={styles.body}>
        <div className={styles.cards}>
          {visibleSales.length > 0 ? (
            visibleSales.map((sale) => (
              <SaleCard
                isSelected={sale.id === selectedSale?.id}
                key={sale.id}
                onSelect={setSelectedId}
                onShowQr={setQrSaleId}
                sale={sale}
              />
            ))
          ) : (
            <p className={styles.emptySales}>
              No hay ventas que coincidan con la búsqueda.
            </p>
          )}
        </div>

        {selectedSale ? (
          <SaleDetails
            key={selectedSale.id}
            onGenerateQr={setQrSaleId}
            sale={selectedSale}
          />
        ) : null}
      </div>

      <SaleQrDialog onClose={() => setQrSaleId(null)} sale={qrSale} />
    </section>
  );
}
