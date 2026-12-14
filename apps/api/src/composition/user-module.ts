/**
 * Composition root del módulo user: crea los adaptadores reales
 * (repositorio PostgreSQL y hasher scrypt) y los inyecta en los
 * casos de uso y el controller.
 */
import { PgUserRepository } from "../modules/user/infrastructure/persistence/pg-user.repository.js";
import { ScryptPasswordHasher } from "../modules/user/infrastructure/security/scrypt-password-hasher.js";
import { CreateUserUseCase } from "../modules/user/application/use-cases/create-user.use-case.js";
import { GetUserByIdUseCase } from "../modules/user/application/use-cases/get-user-by-id.use-case.js";
import { UserController } from "../modules/user/presentation/http/user.controller.js";

export function createUserModule(): { userController: UserController } {
  const userRepository = new PgUserRepository();
  const passwordHasher = new ScryptPasswordHasher();
  const createUserUseCase = new CreateUserUseCase(userRepository, passwordHasher);
  const getUserByIdUseCase = new GetUserByIdUseCase(userRepository);
  const userController = new UserController(getUserByIdUseCase, createUserUseCase);

  return { userController };
}
