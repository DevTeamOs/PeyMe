/**
 * Validación de la forma del body HTTP (tipos) antes de invocar los
 * casos de uso. Las reglas de negocio viven en la capa de dominio.
 */
import type { CreateUserRequest, LoginRequest } from "@payme/contracts";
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

function requiredPassword(body: Record<string, unknown>): string {
  const value = body.password;
  if (typeof value !== "string" || value.length === 0) {
    throw new ValidationError("El campo password es obligatorio y debe ser texto");
  }
  return value;
}

function optionalWhatsapp(body: Record<string, unknown>): string | null | undefined {
  const value = body.whatsapp;
  if (value === undefined || value === null) return value;
  if (typeof value !== "string") {
    throw new ValidationError("El campo whatsapp debe ser texto");
  }
  return value;
}

function asRecord(body: unknown): Record<string, unknown> {
  if (!isRecord(body)) {
    throw new ValidationError("El cuerpo de la petición debe ser un objeto JSON");
  }
  return body;
}

export function validateCreateUserRequest(body: unknown): CreateUserRequest {
  const record = asRecord(body);
  return {
    nombres: requiredText(record, "nombres"),
    apellidos: requiredText(record, "apellidos"),
    email: requiredText(record, "email"),
    whatsapp: optionalWhatsapp(record),
    password: requiredPassword(record),
  };
}

export function validateLoginRequest(body: unknown): LoginRequest {
  const record = asRecord(body);
  return {
    email: requiredText(record, "email"),
    password: requiredPassword(record),
  };
}
