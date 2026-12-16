/**
 * Validación de la forma de las peticiones HTTP del módulo payment antes
 * de invocar los casos de uso. Las reglas de negocio viven en dominio.
 */
import type { CreateChargeRequest } from "@payme/contracts";
import { ValidationError } from "../../../../shared/domain/validation-error.js";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateCreateChargeRequest(body: unknown): CreateChargeRequest {
  if (!isRecord(body)) {
    throw new ValidationError("El cuerpo de la petición debe ser un objeto JSON");
  }

  if (typeof body.monto !== "number") {
    throw new ValidationError("El campo monto es obligatorio y debe ser numérico");
  }

  if (typeof body.concepto !== "string") {
    throw new ValidationError("El campo concepto es obligatorio y debe ser texto");
  }

  if (
    body.expiracion !== undefined &&
    body.expiracion !== null &&
    typeof body.expiracion !== "number"
  ) {
    throw new ValidationError("El campo expiracion debe ser numérico");
  }

  return {
    monto: body.monto,
    concepto: body.concepto,
    expiracion:
      typeof body.expiracion === "number" ? body.expiracion : undefined,
  };
}

export function parseLimit(raw: string | null): number | undefined {
  if (raw === null || raw.trim() === "") return undefined;
  const value = Number(raw);
  return Number.isFinite(value) ? value : undefined;
}
