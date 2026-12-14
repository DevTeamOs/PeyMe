const CURRENCY_FORMAT = new Intl.NumberFormat("es-MX", {
  currency: "MXN",
  style: "currency",
});

/**
 * Importe con el formato de la aplicación.
 * Los importes se guardan en centavos (enteros) para no arrastrar errores de
 * redondeo al sumar totales; aquí se convierten a pesos solo para mostrarlos.
 */
export function formatCurrency(amountInCents: number) {
  return CURRENCY_FORMAT.format(amountInCents / 100);
}
