import { getEmailError } from "@/shared/utils/contact";

export type LoginField = "email" | "password";
export type RegisterField = "firstName" | "lastName" | "email" | "password";

/** Mismas reglas que valida el API en `password.policy.ts`. */
export const PASSWORD_RULES = [
  { label: "Mínimo 8 caracteres", test: (value: string) => value.length >= 8 },
  { label: "Al menos una letra mayúscula.", test: (value: string) => /[A-Z]/.test(value) },
  { label: "Al menos un número", test: (value: string) => /[0-9]/.test(value) },
  {
    label: "Al menos un carácter especial",
    test: (value: string) => /[^A-Za-z0-9]/.test(value),
  },
] as const;

/** Al entrar solo se revisa el formato, para no dejar fuera cuentas ya creadas. */
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getLoginFieldError(field: LoginField, value: string) {
  if (!value.trim()) {
    return field === "email"
      ? "El correo es obligatorio."
      : "La contraseña es obligatoria.";
  }

  if (field === "email" && !emailPattern.test(value.trim())) {
    return "Ingresa un correo válido.";
  }

  return "";
}

export function getRegisterFieldError(field: RegisterField, value: string) {
  if (!value.trim()) {
    switch (field) {
      case "firstName":
        return "El nombre es obligatorio.";
      case "lastName":
        return "Los apellidos son obligatorios.";
      case "email":
        return "El correo es obligatorio.";
      case "password":
        return "La contraseña es obligatoria.";
    }
  }

  if (field === "email") {
    return getEmailError(value);
  }

  if (field === "password" && value.length < 8) {
    return "La contraseña debe tener al menos 8 caracteres.";
  }

  if (field === "password" && PASSWORD_RULES.some((rule) => !rule.test(value))) {
    return "La contraseña no cumple todos los requisitos.";
  }

  return "";
}
