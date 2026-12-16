// search-businesses.use-case.ts
import type { Business } from "../../domain/business.entity.js";
import type { BusinessRepository } from "../ports/outbound/business.repository.js";
import type { SearchBusinessesCommand } from "../dto/search-businesses.dto.js";

export class SearchBusinessesUseCase {
  constructor(private readonly businessRepository: BusinessRepository) {}

  async execute(command: SearchBusinessesCommand): Promise<Business[]> {
    const nombre = command.nombre?.trim() || undefined;
    return this.businessRepository.searchByUserId(command.usuarioId, nombre);
  }
}
