const LOCALE = "es-MX";

/**
 * Zona horaria del producto. Sin ella, la hora se calcula con la zona de la
 * máquina que compila y cambia entre desarrollo y producción.
 */
const TIME_ZONE = "America/Mexico_City";

const DATE_FORMAT = new Intl.DateTimeFormat(LOCALE, {
  day: "numeric",
  month: "long",
  timeZone: TIME_ZONE,
  weekday: "short",
  year: "numeric",
});

const TIME_FORMAT = new Intl.DateTimeFormat(LOCALE, {
  hour: "2-digit",
  hour12: true,
  minute: "2-digit",
  timeZone: TIME_ZONE,
});

const DATE_KEY_FORMAT = new Intl.DateTimeFormat("en-CA", {
  day: "2-digit",
  month: "2-digit",
  timeZone: TIME_ZONE,
  year: "numeric",
});

const HOUR_FORMAT = new Intl.DateTimeFormat(LOCALE, {
  hour: "2-digit",
  hourCycle: "h23",
  timeZone: TIME_ZONE,
});

/** Saludo según la hora del día en la zona horaria del producto. */
export function getGreeting(date: Date) {
  const hour = Number(HOUR_FORMAT.format(date));

  if (hour < 12) return "Buenos días";
  if (hour < 19) return "Buenas tardes";
  return "Buenas noches";
}

/** Clave de día (AAAA-MM-DD) en la zona horaria del producto. */
export function getDateKey(value: string) {
  return DATE_KEY_FORMAT.format(new Date(value));
}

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
