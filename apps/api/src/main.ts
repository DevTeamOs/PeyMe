// Punto de entrada del API.
// Solo debe arrancar el servidor HTTP con lo que entrega la composition root
// (src/composition), donde se conectan los puertos con sus adaptadores.

import "./config/env.js";
import http from "node:http";
import { PgUserRepository } from "./modules/user/infrastructure/persistence/pg-user.repository.js";
import { CreateUserUseCase } from "./modules/user/application/use-cases/create-user.use-case.js";
import { GetUserByIdUseCase } from "./modules/user/application/use-cases/get-user-by-id.use-case.js";
import { UserController } from "./modules/user/presentation/http/user.controller.js";

async function readJsonBody(req: http.IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) return {};
  return JSON.parse(raw);
}

async function main() {
  const userRepository = new PgUserRepository();
  const createUserUseCase = new CreateUserUseCase(userRepository);
  const getUserByIdUseCase = new GetUserByIdUseCase(userRepository);
  const userController = new UserController(getUserByIdUseCase, createUserUseCase);

  const port = Number(process.env.PORT ?? 4000);

  const server = http.createServer(async (req, res) => {
    const method = req.method ?? "GET";
    const url = new URL(req.url ?? "/", `http://localhost:${port}`);
    const pathname = url.pathname.replace(/\/+$/, "") || "/";

    try {
      if (method === "POST" && pathname === "/users") {
        const body = await readJsonBody(req);
        const response = await userController.create(body as never);
        res.writeHead(response.status, { "Content-Type": "application/json" });
        res.end(JSON.stringify(response.body));
        return;
      }

      const userByIdMatch = pathname.match(/^\/users\/([^/]+)$/);
      const rawId = userByIdMatch?.[1];
      if (method === "GET" && rawId) {
        const id = decodeURIComponent(rawId);
        const response = await userController.getById(id);
        res.writeHead(response.status, { "Content-Type": "application/json" });
        res.end(JSON.stringify(response.body));
        return;
      }

      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "Ruta no encontrada" }));
    } catch (error: unknown) {
      console.error("Error en petición HTTP:", error);
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "Error interno del servidor" }));
    }
  });

  server.listen(port, () => {
    console.log(`API escuchando en http://localhost:${port}`);
  });
}

main().catch((err) => {
  console.error("Error ejecutando main:", err);
  process.exit(1);
});