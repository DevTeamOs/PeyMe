const DATE_FORMAT = new Intl.DateTimeFormat("es-MX", {
  day: "numeric",
  month: "long",
  weekday: "short",
  year: "numeric",
});

const TIME_FORMAT = new Intl.DateTimeFormat("es-MX", {
  hour: "2-digit",
  hour12: true,
  minute: "2-digit",
});

/** Fecha y hora listas para mostrar, con el día capitalizado. */
export function formatDateAndTime(value: string) {
  const date = new Date(value);

  return {
    date: DATE_FORMAT.format(date).replace(/^./, (char) => char.toUpperCase()),
    time: TIME_FORMAT.format(date)
      .replace(/a\.\s?m\./i, "AM")
      .replace(/p\.\s?m\./i, "PM"),
  };
}
