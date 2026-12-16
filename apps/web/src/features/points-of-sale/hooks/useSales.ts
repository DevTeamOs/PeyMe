import { SAMPLE_SALES } from "@/shared/data/sales";
import type { Sale } from "@/shared/types/sale";

/**
 * Ventas del punto de venta. Mientras la API no exista devuelve los datos de
 * ejemplo; al conectar el backend este es el único archivo que cambia.
 */
export function useSales(): readonly Sale[] {
  return SAMPLE_SALES;
}
