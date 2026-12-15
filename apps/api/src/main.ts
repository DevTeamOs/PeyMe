// Punto de entrada del API.
// Solo arranca el servidor HTTP con lo que entrega la composition root
// (src/composition), donde se conectan los puertos con sus adaptadores,
// aplica CORS/salud y delega las rutas en el módulo correspondiente.

import { env } from "./config/env.js";
import http from "node:http";
import { createUserModule } from "./composition/user-module.js";
import { createBusinessModule } from "./composition/business-module.js";
import { handleCors } from "./shared/presentation/http/middleware/cors.js";
import { handleAuthRoutes } from "./modules/user/presentation/http/routes/auth.routes.js";
import { handleUserRoutes } from "./modules/user/presentation/http/routes/user.routes.js";
import { handleBusinessRoutes } from "./modules/business/presentation/http/routes/business.routes.js";

async function main() {
  const { userController, authController, authenticate } = createUserModule(env.jwtSecret);
  const { businessController } = createBusinessModule();

  const server = http.createServer(async (req, res) => {
    try {
      if (handleCors(req, res, env.corsOrigin)) {
        return;
      }

      const method = req.method ?? "GET";
      const url = new URL(req.url ?? "/", "http://localhost");
      const pathname = url.pathname.replace(/\/+$/, "") || "/";

      if (method === "GET" && pathname === "/health") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ status: "ok" }));
        return;
      }

      const handledAuth = await handleAuthRoutes(req, res, authController, authenticate);
      if (handledAuth) {
        return;
      }

      const handledUser = await handleUserRoutes(req, res, userController, authenticate);
      if (handledUser) {
        return;
      }

      const handledBusiness = await handleBusinessRoutes(
        req,
        res,
        businessController,
        authenticate
      );
      if (handledBusiness) {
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

  server.listen(env.port, () => {
    console.log(`API escuchando en http://localhost:${env.port}`);
  });
}

main().catch((err) => {
  console.error("Error ejecutando main:", err);
  process.exit(1);
});
