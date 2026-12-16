// Contratos HTTP de autenticación, compartidos entre apps/web y apps/api.
import type { UserResponse } from "../user/user.contracts.js";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  tokenType: "Bearer";
  expiresIn: number;
  user: UserResponse;
}
