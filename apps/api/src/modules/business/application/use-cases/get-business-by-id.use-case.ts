// get-business-by-id.use-case.ts
import type { Business } from "../../domain/business.entity.js";
import type { BusinessRepository } from "../ports/outbound/business.repository.js";
import { ValidationError } from "../../../../shared/domain/validation-error.js";

export class GetBusinessByIdUseCase {
  constructor(private readonly businessRepository: BusinessRepository) {}

  async execute(id: string, usuarioId: string): Promise<Business | null> {
    if (!id?.trim()) {
      throw new ValidationError("El ID del negocio es obligatorio");
    }

    return this.businessRepository.findByIdAndUserId(id, usuarioId);
  }
}
