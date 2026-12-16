/**
 * Decodifica un segmento de la URL. Un porcentaje mal formado (por ejemplo,
 * "%E0%A4%A") hace que decodeURIComponent lance URIError; se traduce a
 * ValidationError para que la capa HTTP responda 400 en lugar de 500.
 */
import { ValidationError } from "../../domain/validation-error.js";

export function decodePathSegment(raw: string): string {
  try {
    return decodeURIComponent(raw);
  } catch {
    throw new ValidationError("Identificador inválido");
  }
}
