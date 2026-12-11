/**
 * Caso de uso GetUserByIdUseCase: coordina la consulta de un usuario por ID,
 * valida la entrada mínima y delega la búsqueda al repositorio inyectado.
 */

import type { User } from "../../domain/user.entity.js";
import type { UserRepository } from "../ports/outbound/user.repository.js";

export class GetUserByIdUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(id: string): Promise<User | null> {
    if (!id.trim()) {
      throw new Error("El user_id es obligatorio");
    }

    return this.userRepository.findById(id);
  }
}