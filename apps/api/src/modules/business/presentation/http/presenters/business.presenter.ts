/**
 * Presenter del módulo business: traduce la entidad de dominio Business
 * al contrato HTTP BusinessResponse compartido con el front.
 */
import type { BusinessResponse } from "@payme/contracts";
import type { Business } from "../../../domain/business.entity.js";

export function toBusinessResponse(business: Business): BusinessResponse {
  return {
    id: business.id,
    usuarioId: business.usuarioId,
    createdAt: new Date(business.createdAt).toISOString(),
    nombreNegocio: business.nombreNegocio,
    tipoNegocio: business.tipoNegocio,
  };
}
