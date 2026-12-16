/**
 * Composition root del módulo business: crea el repositorio PostgreSQL y lo
 * inyecta en los casos de uso y el controller del módulo.
 */
import { PgBusinessRepository } from "../modules/business/infrastructure/persistence/pg-business.repository.js";
import { CreateBusinessUseCase } from "../modules/business/application/use-cases/create-business.use-case.js";
import { GetBusinessByIdUseCase } from "../modules/business/application/use-cases/get-business-by-id.use-case.js";
import { SearchBusinessesUseCase } from "../modules/business/application/use-cases/search-businesses.use-case.js";
import { BusinessController } from "../modules/business/presentation/http/business.controller.js";

export function createBusinessModule() {
  const businessRepository = new PgBusinessRepository();

  const createBusinessUseCase = new CreateBusinessUseCase(businessRepository);
  const getBusinessByIdUseCase = new GetBusinessByIdUseCase(businessRepository);
  const searchBusinessesUseCase = new SearchBusinessesUseCase(businessRepository);

  const businessController = new BusinessController(
    createBusinessUseCase,
    getBusinessByIdUseCase,
    searchBusinessesUseCase
  );

  return { businessController };
}
