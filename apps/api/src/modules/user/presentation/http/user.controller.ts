/**
 * Controlador HTTP UserController: recibe los parámetros de la petición,
 * invoca el caso de uso correspondiente y formatea la respuesta HTTP.
 */

import { GetUserByIdUseCase } from "../../application/use-cases/get-user-by-id.use-case.js";
import { CreateUserUseCase, CreateUserCommand } from "../../application/use-cases/create-user.use-case.js";
import { EmailAlreadyRegisteredError, ValidationError } from "../../domain/exceptions/user.errors.js";

export class UserController {
  constructor(
    private readonly getUserByIdUseCase: GetUserByIdUseCase,
    private readonly createUserUseCase: CreateUserUseCase
  ) {}

  async getById(id: string) {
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
        body: { data: user },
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

  async create(body: CreateUserCommand) {
    try {
      const user = await this.createUserUseCase.execute(body);
      return {
        status: 201,
        body: { data: user },
      };
    } catch (error: unknown) {
      if (error instanceof ValidationError) {
        return {
          status: 400,
          body: { message: error.message },
        };
      }

      if (error instanceof EmailAlreadyRegisteredError) {
        return {
          status: 409,
          body: { message: error.message },
        };
      }

      throw error;
    }
  }
}