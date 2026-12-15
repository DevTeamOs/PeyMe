/**
 * Regla de negocio del correo electrónico: un correo debe tener formato
 * básico `usuario@dominio.tld`. Vive en dominio, sin dependencias externas.
 */
import { ValidationError } from "../../../../shared/domain/validation-error.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function assertValidEmailFormat(email: string): void {
  if (!EMAIL_PATTERN.test(email)) {
    throw new ValidationError("El correo electrónico no es válido");
  }
}
