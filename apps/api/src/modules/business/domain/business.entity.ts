/**
 * Entidad de dominio Business: representa un negocio perteneciente a un
 * usuario, libre de detalles de PostgreSQL o de HTTP.
 */

export interface Business {
  id: string;
  createdAt: Date;
  usuarioId: string;
  nombreNegocio: string;
  tipoNegocio: string;
}
