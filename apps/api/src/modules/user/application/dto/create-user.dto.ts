// DTO de entrada del caso de uso de creación de usuario.
export interface CreateUserCommand {
  nombres: string;
  apellidos: string;
  email: string;
  whatsapp?: string | null;
  password: string;
}
