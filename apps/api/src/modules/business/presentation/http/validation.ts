/**
 * Validación de la forma de las peticiones HTTP del módulo business antes
 * de invocar los casos de uso. Las reglas de negocio viven en dominio.
 */
import type { CreateBusinessRequest } from "@payme/contracts";
import { ValidationError } from "../../../../shared/domain/validation-error.js";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requiredText(body: Record<string, unknown>, field: string): string {
  const value = body[field];
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new ValidationError(`El campo ${field} es obligatorio y debe ser texto`);
  }
  return value;
}

function asRecord(body: unknown): Record<string, unknown> {
  if (!isRecord(body)) {
    throw new ValidationError("El cuerpo de la petición debe ser un objeto JSON");
  }
  return body;
}

export function validateCreateBusinessRequest(body: unknown): CreateBusinessRequest {
  const record = asRecord(body);
  return {
    nombreNegocio: requiredText(record, "nombreNegocio"),
    tipoNegocio: requiredText(record, "tipoNegocio"),
  };
}

export function parseSearchBusinessName(raw: string | null): string | undefined {
  if (raw === null) return undefined;
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}
