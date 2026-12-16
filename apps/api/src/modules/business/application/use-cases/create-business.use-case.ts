// create-business.use-case.ts
import type { Business } from "../../domain/business.entity.js";
import type { BusinessRepository } from "../ports/outbound/business.repository.js";
import type { CreateBusinessCommand } from "../dto/create-business.dto.js";
import {
  assertValidBusinessName,
  assertValidBusinessType,
} from "../../domain/services/business.policy.js";

export class CreateBusinessUseCase {
  constructor(private readonly businessRepository: BusinessRepository) {}

  async execute(command: CreateBusinessCommand): Promise<Business> {
    const nombreNegocio = command.nombreNegocio?.trim() ?? "";
    const tipoNegocio = command.tipoNegocio?.trim() ?? "";

    assertValidBusinessName(nombreNegocio);
    assertValidBusinessType(tipoNegocio);

    return this.businessRepository.create({
      usuarioId: command.usuarioId,
      nombreNegocio,
      tipoNegocio,
    });
  }
}
