/**
 * Controlador HTTP BusinessController: recibe los parámetros de la petición,
 * invoca los casos de uso y formatea la respuesta HTTP del módulo business.
 */

import { CreateBusinessUseCase } from "../../application/use-cases/create-business.use-case.js";
import { GetBusinessByIdUseCase } from "../../application/use-cases/get-business-by-id.use-case.js";
import { SearchBusinessesUseCase } from "../../application/use-cases/search-businesses.use-case.js";
import { toBusinessResponse } from "./presenters/business.presenter.js";
import { validateCreateBusinessRequest } from "./validation.js";
import { ValidationError } from "../../../../shared/domain/validation-error.js";

export class BusinessController {
  constructor(
    private readonly createBusinessUseCase: CreateBusinessUseCase,
    private readonly getBusinessByIdUseCase: GetBusinessByIdUseCase,
    private readonly searchBusinessesUseCase: SearchBusinessesUseCase
  ) {}

  async create(body: unknown, authenticatedUserId: string) {
    try {
      const request = validateCreateBusinessRequest(body);
      const business = await this.createBusinessUseCase.execute({
        ...request,
        usuarioId: authenticatedUserId,
      });

      return {
        status: 201,
        body: { data: toBusinessResponse(business) },
      };
    } catch (error: unknown) {
      if (error instanceof ValidationError) {
        return {
          status: 400,
          body: { message: error.message },
        };
      }

      throw error;
    }
  }

  async search(authenticatedUserId: string, nombre?: string) {
    try {
      const businesses = await this.searchBusinessesUseCase.execute({
        usuarioId: authenticatedUserId,
        nombre,
      });

      return {
        status: 200,
        body: { data: businesses.map(toBusinessResponse) },
      };
    } catch (error: unknown) {
      if (error instanceof ValidationError) {
        return {
          status: 400,
          body: { message: error.message },
        };
      }

      throw error;
    }
  }

  async getById(id: string, authenticatedUserId: string) {
    try {
      const business = await this.getBusinessByIdUseCase.execute(id, authenticatedUserId);

      if (!business) {
        return {
          status: 404,
          body: { message: "Negocio no encontrado" },
        };
      }

      return {
        status: 200,
        body: { data: toBusinessResponse(business) },
      };
    } catch (error: unknown) {
      if (error instanceof ValidationError) {
        return {
          status: 400,
          body: { message: error.message },
        };
      }

      throw error;
    }
  }
}
