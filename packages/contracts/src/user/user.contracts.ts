// Contratos HTTP del recurso usuario, compartidos entre apps/web y apps/api.

export interface CreateUserRequest {
  nombres: string;
  apellidos: string;
  email: string;
  whatsapp?: string | null;
  password: string;
}

export interface UserResponse {
  id: string;
  createdAt: string;
  nombres: string;
  apellidos: string;
  email: string;
  whatsapp: string | null;
}
