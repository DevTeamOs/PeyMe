import { getEmailError, PHONE_LENGTH } from "@/shared/utils/contact";

import type { Employee } from "../types/team-details";

export type EmployeeDraft = Omit<Employee, "id">;
export type EmployeeErrors = Partial<Record<keyof EmployeeDraft, string>>;

const NAME_PATTERN = /^[\p{L}\p{M}\s.'’-]{2,}$/u;

/**
 * Errores de un empleado con sus valores ya recortados. `takenEmails` son los
 * correos de los demás empleados.
 */
export function getEmployeeErrors(
  { email, name, phone }: EmployeeDraft,
  takenEmails: readonly string[],
): EmployeeErrors {
  const errors: EmployeeErrors = {};
  const emailError = getEmailError(email);

  if (!name) {
    errors.name = "El nombre es obligatorio.";
  } else if (!NAME_PATTERN.test(name)) {
    errors.name = "Escribe un nombre válido, sin números.";
  }

  if (emailError) {
    errors.email = emailError;
  } else if (
    takenEmails.some((taken) => taken.toLowerCase() === email.toLowerCase())
  ) {
    errors.email = "Ya agregaste a alguien con ese correo.";
  }

  if (phone && phone.length !== PHONE_LENGTH) {
    errors.phone = "El teléfono debe tener 10 dígitos.";
  }

  return errors;
}
