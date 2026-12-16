/**
 * Aplicación HTTP reutilizable (sin listen): la usan tanto el servidor
 * local de main.ts como la función serverless de Vercel en api/index.js.
 */
import type { IncomingMessage, ServerResponse } from "node:http";
import { env } from "./config/env.js";
import { createUserModule } from "./composition/user-module.js";
import { createBusinessModule } from "./composition/business-module.js";
import { createPaymentModule } from "./composition/payment-module.js";
import { ValidationError } from "./shared/domain/validation-error.js";
import { handleCors } from "./shared/presentation/http/middleware/cors.js";
import { handleAuthRoutes } from "./modules/user/presentation/http/routes/auth.routes.js";
import { handleUserRoutes } from "./modules/user/presentation/http/routes/user.routes.js";
import { handleBusinessRoutes } from "./modules/business/presentation/http/routes/business.routes.js";
import { handleChargeRoutes } from "./modules/payment/presentation/http/routes/charge.routes.js";
import { handleWebhookRoutes } from "./modules/payment/presentation/http/routes/webhook.routes.js";

export type AppHandler = (req: IncomingMessage, res: ServerResponse) => Promise<void>;

export function createApp(): AppHandler {
  const { userController, authController, authenticate } = createUserModule(env.jwtSecret);
  const { businessController } = createBusinessModule();
  const { chargeController, webhookController } = createPaymentModule();

  return async (req, res) => {
    try {
      if (handleCors(req, res, env.corsOrigins)) {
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
      if (handledAuth) return;

      const handledUser = await handleUserRoutes(req, res, userController, authenticate);
      if (handledUser) return;

      const handledBusiness = await handleBusinessRoutes(
        req,
        res,
        businessController,
        authenticate
      );
      if (handledBusiness) return;

      const handledCharge = await handleChargeRoutes(
        req,
        res,
        chargeController,
        authenticate
      );
      if (handledCharge) return;

      const handledWebhook = await handleWebhookRoutes(
        req,
        res,
        webhookController
      );
      if (handledWebhook) return;

      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "Ruta no encontrada" }));
    } catch (error: unknown) {
      // Validaciones que ocurren en la ruta (por ejemplo, un ID mal codificado)
      // deben responder 400, no 500.
      if (error instanceof ValidationError) {
        if (!res.headersSent) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ message: error.message }));
        } else {
          res.end();
        }
        return;
      }

      console.error("Error en petición HTTP:", error);
      if (!res.headersSent) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Error interno del servidor" }));
      } else {
        res.end();
      }
    }
  };
}
