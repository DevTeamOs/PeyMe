/**
 * Controlador HTTP UserController: recibe los parámetros de la petición,
 * invoca el caso de uso correspondiente y formatea la respuesta HTTP.
 */

import { GetUserByIdUseCase } from "../../application/use-cases/get-user-by-id.use-case.js";
import { CreateUserUseCase } from "../../application/use-cases/create-user.use-case.js";
import { toUserResponse } from "./presenters/user.presenter.js";
import { validateCreateUserRequest } from "./validation.js";
import { ValidationError } from "../../../../shared/domain/validation-error.js";
import {
  EmailAlreadyRegisteredError,
  WhatsAppAlreadyRegisteredError,
} from "../../domain/exceptions/user.errors.js";

export class UserController {
  constructor(
    private readonly getUserByIdUseCase: GetUserByIdUseCase,
    private readonly createUserUseCase: CreateUserUseCase
  ) {}

  async getById(id: string, authenticatedUserId: string) {
    if (id !== authenticatedUserId) {
      return {
        status: 403,
        body: { message: "No tienes permiso para ver este usuario" },
      };
    }

    try {
      const user = await this.getUserByIdUseCase.execute(id);

      if (!user) {
        return {
          status: 404,
          body: { message: "Usuario no encontrado" },
        };
      }

      return {
        status: 200,
        body: { data: toUserResponse(user) },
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

  async create(body: unknown) {
    try {
      const request = validateCreateUserRequest(body);
      const user = await this.createUserUseCase.execute(request);
      return {
        status: 201,
        body: { data: toUserResponse(user) },
      };
    } catch (error: unknown) {
      if (error instanceof ValidationError) {
        return {
          status: 400,
          body: { message: error.message },
        };
      }

      if (
        error instanceof EmailAlreadyRegisteredError ||
        error instanceof WhatsAppAlreadyRegisteredError
      ) {
        return {
          status: 409,
          body: { message: error.message },
        };
      }

      throw error;
    }
  }
}
