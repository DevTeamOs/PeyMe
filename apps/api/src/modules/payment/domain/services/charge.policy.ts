/**
 * Reglas de negocio específicas de un cobro CoDi: expiración del QR y
 * número de referencia numérico exigido por Pey/Banxico.
 */
import { randomInt } from "node:crypto";
import { ValidationError } from "../../../../shared/domain/validation-error.js";

export const DEFAULT_EXPIRATION_SECONDS = 600;
const MIN_EXPIRATION_SECONDS = 360;

/**
 * Pey acepta 0 (sin expiración) o un entero de al menos 360 segundos.
 * Si no se envía, se usa 600 segundos (10 minutos).
 */
export function normalizeExpiration(raw: unknown): number {
  if (raw === undefined || raw === null) {
    return DEFAULT_EXPIRATION_SECONDS;
  }

  if (typeof raw !== "number" || !Number.isInteger(raw)) {
    throw new ValidationError("La expiración debe ser un número entero de segundos");
  }

  if (raw !== 0 && raw < MIN_EXPIRATION_SECONDS) {
    throw new ValidationError(
      `La expiración debe ser 0 (sin expiración) o al menos ${MIN_EXPIRATION_SECONDS} segundos`
    );
  }

  return raw;
}

/** Genera una referencia numérica de 1 a 7 dígitos para numRef. */
export function generateNumRef(): string {
  return String(randomInt(1, 10_000_000));
}
