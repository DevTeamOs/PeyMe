/**
 * Reglas de negocio de una transacción: monto y concepto válidos.
 * Viven en dominio para que cualquier caso de uso las comparta.
 */
import { ValidationError } from "../../../../shared/domain/validation-error.js";

const CONCEPT_MAX_LENGTH = 40;
const MAX_AMOUNT = 9_999_999_999.99;

export function assertValidAmount(monto: unknown): number {
  if (typeof monto !== "number" || !Number.isFinite(monto)) {
    throw new ValidationError("El monto debe ser un número válido");
  }

  if (monto <= 0) {
    throw new ValidationError("El monto debe ser mayor a 0");
  }

  if (monto > MAX_AMOUNT) {
    throw new ValidationError("El monto excede el máximo permitido");
  }

  const cents = monto * 100;
  if (Math.abs(cents - Math.round(cents)) > 1e-6) {
    throw new ValidationError("El monto debe tener como máximo 2 decimales");
  }

  return Math.round(cents) / 100;
}

export function assertValidConcept(concepto: string): string {
  const trimmed = concepto.trim();

  if (!trimmed) {
    throw new ValidationError("El concepto es obligatorio");
  }

  if (trimmed.length > CONCEPT_MAX_LENGTH) {
    throw new ValidationError(
      `El concepto no debe superar los ${CONCEPT_MAX_LENGTH} caracteres`
    );
  }

  return trimmed;
}
