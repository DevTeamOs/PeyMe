/**
 * Presenter del módulo user: traduce la entidad de dominio User
 * al contrato HTTP UserResponse compartido con el front.
 */
import type { UserResponse } from "@payme/contracts";
import type { User } from "../../../domain/user.entity.js";

export function toUserResponse(user: User): UserResponse {
  return {
    id: user.id,
    createdAt: new Date(user.createdAt).toISOString(),
    nombres: user.nombres,
    apellidos: user.apellidos,
    email: user.emails,
    whatsapp: user.whatsapp,
  };
}
