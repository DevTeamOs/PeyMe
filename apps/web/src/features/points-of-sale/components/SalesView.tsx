"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";

import { filterSales } from "@/shared/utils/sales";

import { useSales } from "../hooks/useSales";
import styles from "../points-of-sale.module.css";

import { SaleCard } from "./SaleCard";
import { SaleDetails } from "./SaleDetails";
import { SaleQrDialog } from "./SaleQrDialog";
import { SalesToolbar, type SalesLayout } from "./SalesToolbar";

type SalesBoardProps = {
  /** Estado con el que arranca el filtro. Llega desde el dashboard. */
  initialStatus: string;
};

function SalesBoard({ initialStatus }: SalesBoardProps) {
  const sales = useSales();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState(initialStatus);
  const [layout, setLayout] = useState<SalesLayout>("grid");
  /** `null` con el panel abierto significa una venta nueva sin capturar. */
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [qrSaleId, setQrSaleId] = useState<string | null>(null);

  const visibleSales = useMemo(
    () => filterSales(sales, { search, status }),
    [sales, search, status],
  );

  const selectedSale = sales.find((sale) => sale.id === selectedId) ?? null;
  const qrSale = sales.find((sale) => sale.id === qrSaleId) ?? null;

  const openSaleDetails = (saleId: string) => {
    setSelectedId(saleId);
    setIsDetailsOpen(true);
  };

  /** "Crear venta nueva" abre el panel en blanco, listo para capturar. */
  const openNewSale = () => {
    setSelectedId(null);
    setIsDetailsOpen(true);
  };

  return (
    <section aria-label="Ventas por caja u orden" className={styles.screen}>
      <SalesToolbar
        layout={layout}
        onCreateSale={openNewSale}
        onLayoutChange={setLayout}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        search={search}
        status={status}
      />

      <div className={styles.body} data-details={isDetailsOpen}>
        <div className={styles.cards} data-layout={layout}>
          {visibleSales.length > 0 ? (
            visibleSales.map((sale) => (
              <SaleCard
                isSelected={sale.id === selectedSale?.id}
                key={sale.id}
                onSelect={openSaleDetails}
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

        {isDetailsOpen ? (
          <SaleDetails
            key={selectedSale?.id ?? "new-sale"}
            onClose={() => setIsDetailsOpen(false)}
            onGenerateQr={setQrSaleId}
            sale={selectedSale}
          />
        ) : null}
      </div>

      <SaleQrDialog onClose={() => setQrSaleId(null)} sale={qrSale} />
    </section>
  );
}

/** El estado inicial del filtro llega por la URL (`?estado=denied`). */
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
