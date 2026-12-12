/**
 * Controlador HTTP UserController: recibe los parámetros de la petición,
 * invoca el caso de uso correspondiente y formatea la respuesta HTTP.
 */

import { GetUserByIdUseCase } from "../../application/use-cases/get-user-by-id.use-case.js";
import { CreateUserUseCase, CreateUserCommand } from "../../application/use-cases/create-user.use-case.js";

export class UserController {
  constructor(
    private readonly getUserByIdUseCase: GetUserByIdUseCase,
    private readonly createUserUseCase: CreateUserUseCase
  ) {}

  async getById(id: string) {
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
  }

  async create(body: CreateUserCommand) {
    try {
      const user = await this.createUserUseCase.execute(body);
      return {
        status: 201,
        body: { data: user },
      };
    } catch (error: any) {
      if (error instanceof Error && error.message.startsWith("VALIDATION_ERROR:")) {
        return {
          status: 400,
          body: { message: error.message.replace("VALIDATION_ERROR: ", "") },
        };
      }

      // Código 23505 en PostgreSQL indica violación de restricción UNIQUE (ej. correo ya registrado)
      if (error?.code === "23505") {
        return {
          status: 409,
          body: { message: "El correo electrónico ya está registrado" },
        };
      }

      throw error;
    }
  }
}