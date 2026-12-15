/**
 * Regla de negocio de la contraseña: mínimo 8 caracteres, una mayúscula,
 * un número y un carácter especial. Vive en dominio, sin dependencias externas.
 */
import { ValidationError } from "../../../../shared/domain/validation-error.js";

export function assertPasswordPolicy(password: string): void {
  const passwordRequirements: string[] = [];
  if (password.length < 8) passwordRequirements.push("al menos 8 caracteres");
  if (!/[A-Z]/.test(password)) passwordRequirements.push("una mayúscula");
  if (!/[0-9]/.test(password)) passwordRequirements.push("un número");
  if (!/[^A-Za-z0-9]/.test(password)) passwordRequirements.push("un carácter especial");
  if (passwordRequirements.length > 0) {
    throw new ValidationError(
      `La contraseña debe tener ${passwordRequirements.join(", ")}`
    );
  }
}
