/**
 * Entidad de dominio User: define la estructura limpia de un usuario
 * en el negocio, libre de detalles de base de datos (SQL) o transporte HTTP.
 */

export interface User {
  id: string;
  createdAt: Date;
  nombres: string;
  apellidos: string;
  emails: string[];
  whatsapp: string | null;
}