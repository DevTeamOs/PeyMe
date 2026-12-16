"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";

import type { Sale } from "@/shared/types/sale";
import { filterSales } from "@/shared/utils/sales";

import { useChargeStatus } from "../hooks/useCharge";
import { useSales } from "../hooks/useSales";
import styles from "../points-of-sale.module.css";

import { NewSalePanel } from "./NewSalePanel";
import { SaleCard } from "./SaleCard";
import { SaleDetails } from "./SaleDetails";
import { SaleQrDialog } from "./SaleQrDialog";
import { SalesToolbar, type SalesLayout } from "./SalesToolbar";

type SalesBoardProps = {
  /** Estado con el que arranca el filtro. Llega desde el dashboard. */
  initialStatus: string;
};

function SalesBoard({ initialStatus }: SalesBoardProps) {
  const { businesses, error, isLoading, reload, sales } = useSales();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState(initialStatus);
  const [layout, setLayout] = useState<SalesLayout>("grid");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isNewSaleOpen, setIsNewSaleOpen] = useState(false);
  const [qrSale, setQrSale] = useState<Sale | null>(null);

  useChargeStatus(qrSale, (settledSale) => {
    setQrSale(settledSale);
    reload();
  });

  const visibleSales = useMemo(
    () => filterSales(sales, { search, status }),
    [sales, search, status],
  );

  const selectedSale = sales.find((sale) => sale.id === selectedId) ?? null;
  const emptyMessage = isLoading
    ? "Cargando ventas…"
    : sales.length === 0
      ? "Todavía no hay ventas."
      : "No hay ventas que coincidan con la búsqueda.";

  const showQr = (saleId: string) =>
    setQrSale(sales.find((sale) => sale.id === saleId) ?? null);

  const openSaleDetails = (saleId: string) => {
    setSelectedId(saleId);
    setIsDetailsOpen(true);
    setIsNewSaleOpen(false);
  };

  const openNewSale = () => {
    setSelectedId(null);
    setIsDetailsOpen(false);
    setIsNewSaleOpen(true);
  };

  const closePanel = () => {
    setIsDetailsOpen(false);
    setIsNewSaleOpen(false);
  };

  const showCreatedSale = (sale: Sale) => {
    closePanel();
    setQrSale(sale);
    reload();
  };

  return (
    <section aria-label="Ventas por caja u orden" className={styles.screen}>
      <SalesToolbar
        layout={layout}
        onCreate={openNewSale}
        onLayoutChange={setLayout}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        search={search}
        status={status}
      />

      {error ? (
        <p className={styles.chargeError} role="alert">
          {error}
        </p>
      ) : null}

      <div
        className={styles.body}
        data-details={isDetailsOpen || isNewSaleOpen}
      >
        <div className={styles.cards} data-layout={layout}>
          {visibleSales.length > 0 ? (
            visibleSales.map((sale) => (
              <SaleCard
                isSelected={sale.id === selectedSale?.id}
                key={sale.id}
                onSelect={openSaleDetails}
                onShowQr={showQr}
                sale={sale}
              />
            ))
          ) : error ? null : (
            <p className={styles.emptySales} role="status">
              {emptyMessage}
            </p>
          )}
        </div>

        {isDetailsOpen && selectedSale ? (
          <SaleDetails
            key={selectedSale.id}
            onClose={closePanel}
            onGenerateQr={showQr}
            sale={selectedSale}
          />
        ) : null}
        {isNewSaleOpen ? (
          <NewSalePanel
            businesses={businesses}
            isLoading={isLoading}
            onClose={closePanel}
            onCreated={showCreatedSale}
            onFailed={reload}
          />
        ) : null}
      </div>

      <SaleQrDialog onClose={() => setQrSale(null)} sale={qrSale} />
    </section>
  );
}

/** El estado inicial del filtro llega por la URL (`?estado=expired`). */
function SalesBoardWithRouteFilters() {
  const searchParams = useSearchParams();

  return <SalesBoard initialStatus={searchParams.get("estado") ?? "all"} />;
}

/**
 * Ventas por caja u orden. El historial siempre es una cuadrícula de tres
 * columnas y el detalle solo aparece cuando se pide.
 */
export function SalesView() {
  return (
    <Suspense fallback={<SalesBoard initialStatus="all" />}>
      <SalesBoardWithRouteFilters />
    </Suspense>
  );
}
