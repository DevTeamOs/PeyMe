import type { Sale, SaleItem } from "@/shared/types/sale";

/** Precio de la línea: cantidad por precio unitario. */
export function getItemTotal(item: SaleItem) {
  return item.quantity * item.unitPriceInCents;
}

export function getSaleTotal(sale: Sale) {
  return sale.items.reduce((total, item) => total + getItemTotal(item), 0);
}

/** Artículos de la venta: suma de las cantidades de cada línea. */
export function getSaleItemCount(sale: Sale) {
  return sale.items.reduce((count, item) => count + item.quantity, 0);
}

/** El folio se guarda sin `#`; solo se agrega al mostrarlo. */
export function formatSaleFolio(saleId: string) {
  return `#${saleId}`;
}

type SaleFilters = {
  search: string;
  status: string;
};

/** Texto sobre el que busca el campo: folio y nombre de los artículos. */
function getSearchText(sale: Sale) {
  return [sale.id, ...sale.items.map((item) => item.name)].join(" ").toLowerCase();
}

export function filterSales(
  sales: readonly Sale[],
  { search, status }: SaleFilters,
) {
  const term = search.trim().toLowerCase().replace(/^#/, "");

  return sales.filter((sale) => {
    const matchesStatus = status === "all" || sale.status === status;
    const matchesSearch = term === "" || getSearchText(sale).includes(term);

    return matchesStatus && matchesSearch;
  });
}
