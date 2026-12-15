// Contratos HTTP del recurso negocio, compartidos entre apps/web y apps/api.

export interface CreateBusinessRequest {
  nombreNegocio: string;
  tipoNegocio: string;
}

export interface BusinessResponse {
  id: string;
  usuarioId: string;
  createdAt: string;
  nombreNegocio: string;
  tipoNegocio: string;
}
