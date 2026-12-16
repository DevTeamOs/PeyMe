type Option = { label: string; value: string };

/**
 * Tipos de compañía de México. La lista sirve igual para otros países: cada
 * uno elige el tipo que corresponda a su legislación.
 */
export const COMPANY_TYPES: readonly Option[] = [
  {
    label: "Persona física con actividad empresarial",
    value: "persona-fisica",
  },
  { label: "Sociedad Anónima (S.A. de C.V.)", value: "sociedad-anonima" },
  {
    label: "Sociedad de Responsabilidad Limitada (S. de R.L. de C.V.)",
    value: "sociedad-responsabilidad-limitada",
  },
];

/** Rangos de empleados sin huecos entre uno y el siguiente. */
export const EMPLOYEE_RANGES: readonly Option[] = [
  { label: "1-20", value: "1-20" },
  { label: "21-49", value: "21-49" },
  { label: "50 o más", value: "50-plus" },
];

/** Catálogo provisional mientras el alta no consulta al backend. */
export const COUNTRIES: readonly Option[] = [
  { label: "México", value: "mx" },
];

/** Estados de México con nombres oficiales para el formulario de dirección. */
export const MEXICAN_STATES: readonly Option[] = [
  { label: "Aguascalientes", value: "aguascalientes" },
  { label: "Baja California", value: "baja-california" },
  { label: "Baja California Sur", value: "baja-california-sur" },
  { label: "Campeche", value: "campeche" },
  { label: "Chiapas", value: "chiapas" },
  { label: "Chihuahua", value: "chihuahua" },
  { label: "Ciudad de México", value: "ciudad-de-mexico" },
  { label: "Coahuila de Zaragoza", value: "coahuila-de-zaragoza" },
  { label: "Colima", value: "colima" },
  { label: "Durango", value: "durango" },
  { label: "Estado de México", value: "estado-de-mexico" },
  { label: "Guanajuato", value: "guanajuato" },
  { label: "Guerrero", value: "guerrero" },
  { label: "Hidalgo", value: "hidalgo" },
  { label: "Jalisco", value: "jalisco" },
  { label: "Michoacán de Ocampo", value: "michoacan-de-ocampo" },
  { label: "Morelos", value: "morelos" },
  { label: "Nayarit", value: "nayarit" },
  { label: "Nuevo León", value: "nuevo-leon" },
  { label: "Oaxaca", value: "oaxaca" },
  { label: "Puebla", value: "puebla" },
  { label: "Querétaro", value: "queretaro" },
  { label: "Quintana Roo", value: "quintana-roo" },
  { label: "San Luis Potosí", value: "san-luis-potosi" },
  { label: "Sinaloa", value: "sinaloa" },
  { label: "Sonora", value: "sonora" },
  { label: "Tabasco", value: "tabasco" },
  { label: "Tamaulipas", value: "tamaulipas" },
  { label: "Tlaxcala", value: "tlaxcala" },
  {
    label: "Veracruz de Ignacio de la Llave",
    value: "veracruz-de-ignacio-de-la-llave",
  },
  { label: "Yucatán", value: "yucatan" },
  { label: "Zacatecas", value: "zacatecas" },
];

const STATE_NAME_ALIASES: Record<string, string> = {
  "coahuila": "coahuila-de-zaragoza",
  "distrito federal": "ciudad-de-mexico",
  "mexico": "estado-de-mexico",
  "michoacan": "michoacan-de-ocampo",
  "veracruz": "veracruz-de-ignacio-de-la-llave",
};

/** Convierte nombres alternativos de proveedores postales a estados del catálogo. */
export function getMexicanStateValue(stateName: string): string | undefined {
  const normalizedName = stateName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
  const stateValue =
    STATE_NAME_ALIASES[normalizedName] ?? normalizedName.replace(/\s+/g, "-");

  return MEXICAN_STATES.find((state) => state.value === stateValue)?.value;
}

/**
 * Ciudades por país: la ciudad se elige dentro del país seleccionado.
 * De México van las 32 capitales y las ciudades con más actividad económica,
 * en orden alfabético.
 */
const CITIES_BY_COUNTRY: Record<string, readonly Option[]> = {
  mx: [
    { label: "Acapulco", value: "acapulco" },
    { label: "Aguascalientes", value: "aguascalientes" },
    { label: "Apodaca", value: "apodaca" },
    { label: "Atlixco", value: "atlixco" },
    { label: "Campeche", value: "campeche" },
    { label: "Cancún", value: "cancun" },
    { label: "Celaya", value: "celaya" },
    { label: "Chetumal", value: "chetumal" },
    { label: "Chihuahua", value: "chihuahua" },
    { label: "Chilpancingo", value: "chilpancingo" },
    { label: "Cholula", value: "cholula" },
    { label: "Ciudad Acuña", value: "ciudad-acuna" },
    { label: "Ciudad de México", value: "ciudad-de-mexico" },
    { label: "Ciudad del Carmen", value: "ciudad-del-carmen" },
    { label: "Ciudad Guzmán", value: "ciudad-guzman" },
    { label: "Ciudad Juárez", value: "ciudad-juarez" },
    { label: "Ciudad Madero", value: "ciudad-madero" },
    { label: "Ciudad Obregón", value: "ciudad-obregon" },
    { label: "Ciudad Valles", value: "ciudad-valles" },
    { label: "Ciudad Victoria", value: "ciudad-victoria" },
    { label: "Coatzacoalcos", value: "coatzacoalcos" },
    { label: "Colima", value: "colima" },
    { label: "Comitán", value: "comitan" },
    { label: "Córdoba", value: "cordoba" },
    { label: "Cozumel", value: "cozumel" },
    { label: "Cuauhtémoc", value: "cuauhtemoc" },
    { label: "Cuautla", value: "cuautla" },
    { label: "Cuernavaca", value: "cuernavaca" },
    { label: "Culiacán", value: "culiacan" },
    { label: "Delicias", value: "delicias" },
    { label: "Durango", value: "durango" },
    { label: "Ecatepec", value: "ecatepec" },
    { label: "Ensenada", value: "ensenada" },
    { label: "Fresnillo", value: "fresnillo" },
    { label: "Gómez Palacio", value: "gomez-palacio" },
    { label: "Guadalajara", value: "guadalajara" },
    { label: "Guanajuato", value: "guanajuato" },
    { label: "Guadalupe", value: "guadalupe" },
    { label: "Guasave", value: "guasave" },
    { label: "Guaymas", value: "guaymas" },
    { label: "Hermosillo", value: "hermosillo" },
    { label: "Iguala", value: "iguala" },
    { label: "Irapuato", value: "irapuato" },
    { label: "Jiutepec", value: "jiutepec" },
    { label: "Juchitán", value: "juchitan" },
    { label: "La Paz", value: "la-paz" },
    { label: "Lagos de Moreno", value: "lagos-de-moreno" },
    { label: "Lázaro Cárdenas", value: "lazaro-cardenas" },
    { label: "León", value: "leon" },
    { label: "Lerdo", value: "lerdo" },
    { label: "Los Cabos", value: "los-cabos" },
    { label: "Los Mochis", value: "los-mochis" },
    { label: "Manzanillo", value: "manzanillo" },
    { label: "Matehuala", value: "matehuala" },
    { label: "Matamoros", value: "matamoros" },
    { label: "Mazatlán", value: "mazatlan" },
    { label: "Mérida", value: "merida" },
    { label: "Mexicali", value: "mexicali" },
    { label: "Minatitlán", value: "minatitlan" },
    { label: "Monclova", value: "monclova" },
    { label: "Monterrey", value: "monterrey" },
    { label: "Morelia", value: "morelia" },
    { label: "Naucalpan", value: "naucalpan" },
    { label: "Nezahualcóyotl", value: "nezahualcoyotl" },
    { label: "Nogales", value: "nogales" },
    { label: "Nuevo Laredo", value: "nuevo-laredo" },
    { label: "Oaxaca", value: "oaxaca" },
    { label: "Orizaba", value: "orizaba" },
    { label: "Pachuca", value: "pachuca" },
    { label: "Piedras Negras", value: "piedras-negras" },
    { label: "Playa del Carmen", value: "playa-del-carmen" },
    { label: "Poza Rica", value: "poza-rica" },
    { label: "Progreso", value: "progreso" },
    { label: "Puebla", value: "puebla" },
    { label: "Puerto Vallarta", value: "puerto-vallarta" },
    { label: "Querétaro", value: "queretaro" },
    { label: "Ramos Arizpe", value: "ramos-arizpe" },
    { label: "Reynosa", value: "reynosa" },
    { label: "Salina Cruz", value: "salina-cruz" },
    { label: "Saltillo", value: "saltillo" },
    { label: "San Cristóbal de las Casas", value: "san-cristobal-de-las-casas" },
    { label: "San Luis Potosí", value: "san-luis-potosi" },
    { label: "San Luis Río Colorado", value: "san-luis-rio-colorado" },
    { label: "San Martín Texmelucan", value: "san-martin-texmelucan" },
    { label: "San Nicolás de los Garza", value: "san-nicolas-de-los-garza" },
    { label: "San Pedro Garza García", value: "san-pedro-garza-garcia" },
    { label: "Santa Catarina", value: "santa-catarina" },
    { label: "Silao", value: "silao" },
    { label: "Tampico", value: "tampico" },
    { label: "Tapachula", value: "tapachula" },
    { label: "Tecomán", value: "tecoman" },
    { label: "Tehuacán", value: "tehuacan" },
    { label: "Tepic", value: "tepic" },
    { label: "Tijuana", value: "tijuana" },
    { label: "Tlajomulco de Zúñiga", value: "tlajomulco-de-zuniga" },
    { label: "Tlalnepantla", value: "tlalnepantla" },
    { label: "Tlaquepaque", value: "tlaquepaque" },
    { label: "Tlaxcala", value: "tlaxcala" },
    { label: "Toluca", value: "toluca" },
    { label: "Tonalá", value: "tonala" },
    { label: "Torreón", value: "torreon" },
    { label: "Tulancingo", value: "tulancingo" },
    { label: "Tuxtla Gutiérrez", value: "tuxtla-gutierrez" },
    { label: "Uruapan", value: "uruapan" },
    { label: "Valladolid", value: "valladolid" },
    { label: "Veracruz", value: "veracruz" },
    { label: "Villahermosa", value: "villahermosa" },
    { label: "Xalapa", value: "xalapa" },
    { label: "Zacatecas", value: "zacatecas" },
    { label: "Zamora", value: "zamora" },
    { label: "Zapopan", value: "zapopan" },
    { label: "Zihuatanejo", value: "zihuatanejo" },
    { label: "Zitácuaro", value: "zitacuaro" },
  ],
};

const CITY_VALUES_BY_STATE: Record<string, readonly string[]> = {
  aguascalientes: ["aguascalientes"],
  "baja-california": ["ensenada", "mexicali", "tijuana"],
  "baja-california-sur": ["la-paz", "los-cabos"],
  campeche: ["campeche", "ciudad-del-carmen"],
  chiapas: [
    "comitan",
    "san-cristobal-de-las-casas",
    "tapachula",
    "tuxtla-gutierrez",
  ],
  chihuahua: ["chihuahua", "ciudad-juarez", "delicias"],
  "ciudad-de-mexico": ["ciudad-de-mexico", "cuauhtemoc"],
  "coahuila-de-zaragoza": [
    "ciudad-acuna",
    "monclova",
    "piedras-negras",
    "ramos-arizpe",
    "saltillo",
    "torreon",
  ],
  colima: ["colima", "manzanillo", "tecoman"],
  durango: ["durango", "gomez-palacio", "lerdo"],
  "estado-de-mexico": [
    "ecatepec",
    "naucalpan",
    "nezahualcoyotl",
    "tlalnepantla",
    "toluca",
  ],
  guanajuato: ["celaya", "guanajuato", "irapuato", "leon", "silao"],
  guerrero: ["acapulco", "chilpancingo", "iguala", "zihuatanejo"],
  hidalgo: ["pachuca", "tulancingo"],
  jalisco: [
    "ciudad-guzman",
    "guadalajara",
    "lagos-de-moreno",
    "puerto-vallarta",
    "tlajomulco-de-zuniga",
    "tlaquepaque",
    "tonala",
    "zapopan",
  ],
  "michoacan-de-ocampo": [
    "lazaro-cardenas",
    "morelia",
    "uruapan",
    "zamora",
    "zitacuaro",
  ],
  morelos: ["cuautla", "cuernavaca", "jiutepec"],
  nayarit: ["tepic"],
  "nuevo-leon": [
    "apodaca",
    "guadalupe",
    "monterrey",
    "san-nicolas-de-los-garza",
    "san-pedro-garza-garcia",
    "santa-catarina",
  ],
  oaxaca: ["juchitan", "oaxaca", "salina-cruz"],
  puebla: [
    "atlixco",
    "cholula",
    "puebla",
    "san-martin-texmelucan",
    "tehuacan",
  ],
  queretaro: ["queretaro"],
  "quintana-roo": ["cancun", "chetumal", "cozumel", "playa-del-carmen"],
  "san-luis-potosi": ["ciudad-valles", "matehuala", "san-luis-potosi"],
  sinaloa: ["culiacan", "guasave", "los-mochis", "mazatlan"],
  sonora: [
    "ciudad-obregon",
    "guaymas",
    "hermosillo",
    "nogales",
    "san-luis-rio-colorado",
  ],
  tabasco: ["villahermosa"],
  tamaulipas: [
    "ciudad-madero",
    "ciudad-victoria",
    "matamoros",
    "nuevo-laredo",
    "reynosa",
    "tampico",
  ],
  tlaxcala: ["tlaxcala"],
  "veracruz-de-ignacio-de-la-llave": [
    "coatzacoalcos",
    "cordoba",
    "minatitlan",
    "orizaba",
    "poza-rica",
    "veracruz",
    "xalapa",
  ],
  yucatan: ["merida", "progreso", "valladolid"],
  zacatecas: ["fresnillo", "zacatecas"],
};

/** Ciudades disponibles para el país y, si se conoce, el estado seleccionados. */
export function getCities(country: string, state?: string): readonly Option[] {
  const cities = CITIES_BY_COUNTRY[country] ?? [];

  if (!state) {
    return cities;
  }

  const stateCityValues = CITY_VALUES_BY_STATE[state];

  return stateCityValues
    ? cities.filter((city) => stateCityValues.includes(city.value))
    : [];
}
