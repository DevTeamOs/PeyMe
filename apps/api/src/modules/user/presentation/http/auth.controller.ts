/**
 * Controlador HTTP AuthController: login, usuario actual y logout
 * del módulo user. El token es stateless (Bearer), el logout solo
 * confirma al cliente que debe descartarlo.
 */
import type { LoginResponse } from "@payme/contracts";
import { LoginUserUseCase } from "../../application/use-cases/login-user.use-case.js";
import { GetUserByIdUseCase } from "../../application/use-cases/get-user-by-id.use-case.js";
import { toUserResponse } from "./presenters/user.presenter.js";
import { validateLoginRequest } from "./validation.js";
import { ValidationError } from "../../../../shared/domain/validation-error.js";
import { InvalidCredentialsError } from "../../domain/exceptions/user.errors.js";

export class AuthController {
  constructor(
    private readonly loginUserUseCase: LoginUserUseCase,
    private readonly getUserByIdUseCase: GetUserByIdUseCase
  ) {}

  async login(body: unknown) {
    try {
      const request = validateLoginRequest(body);
      const result = await this.loginUserUseCase.execute(request);

      const data: LoginResponse = {
        accessToken: result.accessToken,
        tokenType: "Bearer",
        expiresIn: result.expiresIn,
        user: toUserResponse(result.user),
      };

      return {
        status: 200,
        body: { data },
      };
    } catch (error: unknown) {
      if (error instanceof ValidationError) {
        return {
          status: 400,
          body: { message: error.message },
        };
      }

      if (error instanceof InvalidCredentialsError) {
        return {
          status: 401,
          body: { message: error.message },
        };
      }

      throw error;
    }
  }

  async me(authenticatedUserId: string) {
    try {
      const user = await this.getUserByIdUseCase.execute(authenticatedUserId);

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

  logout() {
    return {
      status: 204,
      body: null,
    };
  }
}
