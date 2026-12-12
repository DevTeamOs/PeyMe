type Option = { label: string; value: string };

export const COMPANY_TYPES: readonly Option[] = [
  { label: "Un solo empleado / LLC / Asociación", value: "single-member" },
  { label: "C / S Corporación", value: "c-s-corporation" },
  { label: "B Corporación", value: "b-corporation" },
];

export const EMPLOYEE_RANGES: readonly Option[] = [
  { label: "1-20", value: "1-20" },
  { label: "21-48", value: "21-48" },
  { label: "50 +", value: "50-plus" },
];

/** Catálogo provisional mientras el alta no consulta al backend. */
export const COUNTRIES: readonly Option[] = [
  { label: "México", value: "mx" },
  { label: "Estados Unidos", value: "us" },
  { label: "Colombia", value: "co" },
];

export const CITIES: readonly Option[] = [
  { label: "Ciudad de México", value: "cdmx" },
  { label: "Guadalajara", value: "gdl" },
  { label: "Monterrey", value: "mty" },
];
