export type LoginField = "email" | "password";
export type RegisterField = "firstName" | "lastName" | "email" | "password";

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

  if (field === "email" && !emailPattern.test(value.trim())) {
    return "Ingresa un correo válido.";
  }

  if (field === "password" && value.length < 8) {
    return "La contraseña debe tener al menos 8 caracteres.";
  }

  return "";
}
