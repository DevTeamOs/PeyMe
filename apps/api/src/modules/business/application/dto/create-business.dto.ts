// DTO de entrada del caso de uso de creación de negocio.
export interface CreateBusinessCommand {
  usuarioId: string;
  nombreNegocio: string;
  tipoNegocio: string;
}
