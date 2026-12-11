/**
 * Controlador HTTP UserController: recibe los parámetros de la petición,
 * invoca el caso de uso correspondiente y formatea la respuesta HTTP.
 */

import type { GetUserByIdUseCase } from "../../application/use-cases/get-user-by-id.use-case.js";

export class UserController {
  constructor(private readonly getUserByIdUseCase: GetUserByIdUseCase) {}

  async getById(userId: string) {
    const user = await this.getUserByIdUseCase.execute(userId);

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
}