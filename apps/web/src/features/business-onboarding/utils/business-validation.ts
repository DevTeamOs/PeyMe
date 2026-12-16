/** Mismos límites que `business.policy.ts` en el API. Vacío si todo es válido. */
export function getBusinessError(name: string, companyType: string): string {
  if (name.length < 2 || name.length > 100) {
    return "El nombre del negocio debe tener entre 2 y 100 caracteres.";
  }

  if (!companyType) {
    return "Falta elegir el tipo de empresa.";
  }

  return "";
}
