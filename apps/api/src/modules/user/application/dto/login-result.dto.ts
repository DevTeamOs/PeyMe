// DTO de salida del caso de uso de login.
import type { User } from "../../domain/user.entity.js";

export interface LoginResult {
  accessToken: string;
  expiresIn: number;
  user: User;
}
