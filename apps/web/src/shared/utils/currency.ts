const CURRENCY_FORMAT = new Intl.NumberFormat("es-MX", {
  currency: "MXN",
  style: "currency",
});

/** Importe en pesos con el formato de la aplicación. */
export function formatCurrency(amount: number) {
  return CURRENCY_FORMAT.format(amount);
}
