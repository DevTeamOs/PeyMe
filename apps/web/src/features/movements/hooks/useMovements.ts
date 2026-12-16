import { SAMPLE_MOVEMENTS } from "@/shared/data/movements";
import type { Movement } from "@/shared/types/movement";

/**
 * Movimientos de cobro. Mientras la API no exista devuelve los datos de
 * ejemplo; al conectar el backend este es el único archivo que cambia.
 */
export function useMovements(): readonly Movement[] {
  return SAMPLE_MOVEMENTS;
}
