export const PHONE_LENGTH = 10;

/**
 * Terminaciones de correo aceptadas. `mx` cubre también `.com.mx`, `.gob.mx`,
 * `.edu.mx`, etc. Para aceptar otra, basta con agregarla aquí.
 */
const EMAIL_ENDINGS = [
  "com", "mx", "net", "org", "edu", "gob", "gov", "info", "biz", "me", "io",
  "co", "ai", "app", "dev", "tech", "store", "shop", "es", "us", "ca", "uk",
  "ar", "cl", "pe",
];

const EMAIL_PATTERN = new RegExp(
  `^[^\\s@]+@(?:[a-z0-9-]+\\.)+(?:${EMAIL_ENDINGS.join("|")})$`,
  "i",
);

/** Motivo por el que no se acepta un correo. Vacío si es válido. */
export function getEmailError(email: string): string {
  const value = email.trim();

  if (!value) {
    return "El correo es obligatorio.";
  }

  return EMAIL_PATTERN.test(value)
    ? ""
    : "Ingresa un correo válido, por ejemplo con .com o .com.mx.";
}

/**
 * Deja solo los dígitos y nunca más de diez. Si se pega un número con la lada
 * de México (`+52` o `+52 1`), conserva los diez dígitos finales.
 */
export function toPhoneDigits(value: string): string {
  const digits = value.replace(/\D/g, "");

  return /^521?\d{10}$/.test(digits)
    ? digits.slice(-PHONE_LENGTH)
    : digits.slice(0, PHONE_LENGTH);
}
