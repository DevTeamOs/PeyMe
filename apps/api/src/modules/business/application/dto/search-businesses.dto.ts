// DTO de entrada del caso de uso de búsqueda de negocios.
export interface SearchBusinessesCommand {
  usuarioId: string;
  nombre?: string;
}
