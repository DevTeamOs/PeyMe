import type {
  SaleStatus,
  TransactionResponse,
  TransactionStatus,
} from "@payme/contracts";

import type { Sale, SaleItem } from "@/shared/types/sale";

const SALE_STATUS_BY_TRANSACTION: Record<TransactionStatus, SaleStatus> = {
  error: "error",
  expirado: "expired",
  pagado: "accepted",
  pendiente: "pending",
};

/**
 * El API marca una transacción como expirada hasta que se consulta una por
 * una; en los listados puede seguir "pendiente" con el QR ya vencido.
 */
function getSaleStatus({ estado, expiraEn }: TransactionResponse): SaleStatus {
  const isOverdue =
    estado === "pendiente" &&
    expiraEn !== null &&
    new Date(expiraEn).getTime() <= Date.now();

  return isOverdue ? "expired" : SALE_STATUS_BY_TRANSACTION[estado];
}

/**
 * Venta a partir de su transacción. El API aún no guarda artículos: el
 * concepto es el único. Los pesos del API pasan a centavos.
 */
export function toSale(transaction: TransactionResponse): Sale {
  return {
    businessId: transaction.negocioId,
    codiCode: transaction.qrString,
    createdAt: transaction.createdAt,
    expiresAt: transaction.expiraEn,
    id: transaction.id,
    items: [
      {
        id: transaction.id,
        name: transaction.concepto,
        quantity: 1,
        unitPriceInCents: Math.round(transaction.monto * 100),
      },
    ],
    status: getSaleStatus(transaction),
  };
}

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

/** Folio corto: los primeros ocho caracteres del identificador. */
export function formatSaleFolio(saleId: string) {
  return `#${saleId.slice(0, 8).toUpperCase()}`;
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
