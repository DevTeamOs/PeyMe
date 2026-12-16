/**
 * Puerto de salida para comprobar que un negocio existe y pertenece al
 * usuario autenticado. Se satisface con el repositorio del módulo business.
 */
export interface OwnedBusiness {
  id: string;
}

export interface BusinessOwnership {
  findByIdAndUserId(id: string, usuarioId: string): Promise<OwnedBusiness | null>;
}
