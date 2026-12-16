/**
 * Reglas de negocio del negocio: nombre y tipo obligatorios tras recortar
 * espacios y con límites de longitud razonables. Viven en dominio.
 */
import { ValidationError } from "../../../../shared/domain/validation-error.js";

const BUSINESS_NAME_MIN_LENGTH = 2;
const BUSINESS_NAME_MAX_LENGTH = 100;
const BUSINESS_TYPE_MAX_LENGTH = 100;

export function assertValidBusinessName(nombreNegocio: string): void {
  if (!nombreNegocio) {
    throw new ValidationError("El nombre del negocio es obligatorio");
  }

  if (
    nombreNegocio.length < BUSINESS_NAME_MIN_LENGTH ||
    nombreNegocio.length > BUSINESS_NAME_MAX_LENGTH
  ) {
    throw new ValidationError(
      `El nombre del negocio debe tener entre ${BUSINESS_NAME_MIN_LENGTH} y ${BUSINESS_NAME_MAX_LENGTH} caracteres`
    );
  }
}

export function assertValidBusinessType(tipoNegocio: string): void {
  if (!tipoNegocio) {
    throw new ValidationError("El tipo de negocio es obligatorio");
  }

  if (tipoNegocio.length > BUSINESS_TYPE_MAX_LENGTH) {
    throw new ValidationError(
      `El tipo de negocio no debe superar los ${BUSINESS_TYPE_MAX_LENGTH} caracteres`
    );
  }
}
