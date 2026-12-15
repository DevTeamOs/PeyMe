/**
 * Rutas HTTP de autenticación: POST /auth/login (público),
 * POST /auth/logout y GET /auth/me (protegidas con Bearer).
 */
import type { IncomingMessage, ServerResponse } from "node:http";
import { parseJsonBody } from "../../../../../shared/presentation/http/parse-json-body.js";
import type { AuthController } from "../auth.controller.js";
import type { Authenticate } from "../../../../../shared/presentation/http/middleware/authenticate.js";

export async function handleAuthRoutes(
  req: IncomingMessage,
  res: ServerResponse,
  authController: AuthController,
  authenticate: Authenticate
): Promise<boolean> {
  const method = req.method ?? "GET";
  const url = new URL(req.url ?? "/", "http://localhost");
  const pathname = url.pathname.replace(/\/+$/, "") || "/";

  if (method === "POST" && pathname === "/auth/login") {
    const parsed = await parseJsonBody(req, res);
    if (!parsed) return true;

    const response = await authController.login(parsed.body);
    res.writeHead(response.status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(response.body));
    return true;
  }

  if (method === "POST" && pathname === "/auth/logout") {
    const authenticatedUserId = await authenticate(req, res);
    if (!authenticatedUserId) return true;

    const response = authController.logout();
    res.writeHead(response.status);
    res.end();
    return true;
  }

  if (method === "GET" && pathname === "/auth/me") {
    const authenticatedUserId = await authenticate(req, res);
    if (!authenticatedUserId) return true;

    const response = await authController.me(authenticatedUserId);
    res.writeHead(response.status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(response.body));
    return true;
  }

  return false;
}
