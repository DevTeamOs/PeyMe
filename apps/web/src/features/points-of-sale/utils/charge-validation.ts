/** Mismo límite que `transaction.policy.ts` en el API. */
export const CONCEPT_MAX_LENGTH = 40;

/** Pesos con hasta dos decimales; la coma solo separa miles (`1,250.50`). */
const AMOUNT_PATTERN = /^(\d+|\d{1,3}(,\d{3})+)(\.\d{1,2})?$/;

export type ChargeErrors = {
  amount?: string;
  business?: string;
  concept?: string;
};

/** Monto en pesos, o `null` si el texto no es un importe mayor a cero. */
export function parseAmount(value: string): number | null {
  const text = value.trim();

  if (!AMOUNT_PATTERN.test(text)) {
    return null;
  }

  const amount = Number(text.replaceAll(",", ""));

  return amount > 0 ? amount : null;
}

export function getChargeErrors(
  businessId: string,
  amount: string,
  concept: string,
): ChargeErrors {
  const errors: ChargeErrors = {};

  if (!businessId) {
    errors.business = "Elige el negocio que cobra.";
  }

  if (parseAmount(amount) === null) {
    errors.amount = "Escribe un monto mayor a 0, con máximo 2 decimales.";
  }

  if (!concept.trim()) {
    errors.concept = "El concepto es obligatorio.";
  } else if (concept.trim().length > CONCEPT_MAX_LENGTH) {
    errors.concept = `El concepto no debe superar los ${CONCEPT_MAX_LENGTH} caracteres.`;
  }

  return errors;
}
