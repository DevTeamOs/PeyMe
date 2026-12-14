// Punto de entrada del API.
// Solo arranca el servidor HTTP con lo que entrega la composition root
// (src/composition), donde se conectan los puertos con sus adaptadores,
// y delega las rutas en el módulo correspondiente.

import { env } from "./config/env.js";
import http from "node:http";
import { createUserModule } from "./composition/user-module.js";
import { handleUserRoutes } from "./modules/user/presentation/http/routes/user.routes.js";

async function main() {
  const { userController } = createUserModule();

  const server = http.createServer(async (req, res) => {
    try {
      const handled = await handleUserRoutes(req, res, userController);
      if (!handled) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Ruta no encontrada" }));
      }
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
