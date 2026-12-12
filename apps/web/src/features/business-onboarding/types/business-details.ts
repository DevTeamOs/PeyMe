/** Datos del paso "Tu negocio" del alta. */
export type BusinessDetails = {
  name: string;
  description: string;
  companyType: string;
  employeeCount: string;
  country: string;
  street: string;
  neighborhood: string;
  /** Segundo campo "Colonia" de la fila de dirección, tal como está en el diseño. */
  neighborhoodAlt: string;
  city: string;
  postalCode: string;
  sameBillingAddress: boolean;
};
