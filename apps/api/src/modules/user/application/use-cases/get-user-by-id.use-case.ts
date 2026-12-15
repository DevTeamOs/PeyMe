/**
 * Caso de uso GetUserByIdUseCase: coordina la consulta de un usuario por ID,
 * valida la entrada mínima y delega la búsqueda al repositorio inyectado.
 */

import { ValidationError } from "../../../../shared/domain/validation-error.js";
import type { User } from "../../domain/user.entity.js";
import type { UserRepository } from "../ports/outbound/user.repository.js";

export class GetUserByIdUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(id: string): Promise<User | null> {
    if (!id?.trim()) {
      throw new ValidationError("El ID de usuario es obligatorio");
    }

    return this.userRepository.findById(id);
  }
}