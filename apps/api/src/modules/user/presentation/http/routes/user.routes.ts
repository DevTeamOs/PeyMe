/**
 * Rutas HTTP del módulo user: POST /users (público) y
 * GET /users/:id (protegida, solo el propio usuario).
 */
import type { IncomingMessage, ServerResponse } from "node:http";
import { parseJsonBody } from "../../../../../shared/presentation/http/parse-json-body.js";
import { decodePathSegment } from "../../../../../shared/presentation/http/decode-path-segment.js";
import type { UserController } from "../user.controller.js";
import type { Authenticate } from "../../../../../shared/presentation/http/middleware/authenticate.js";

export async function handleUserRoutes(
  req: IncomingMessage,
  res: ServerResponse,
  userController: UserController,
  authenticate: Authenticate
): Promise<boolean> {
  const method = req.method ?? "GET";
  const url = new URL(req.url ?? "/", "http://localhost");
  const pathname = url.pathname.replace(/\/+$/, "") || "/";

  if (method === "POST" && pathname === "/users") {
    const parsed = await parseJsonBody(req, res);
    if (!parsed) return true;

    const response = await userController.create(parsed.body);
    res.writeHead(response.status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(response.body));
    return true;
  }

  const userByIdMatch = pathname.match(/^\/users\/([^/]+)$/);
  const rawId = userByIdMatch?.[1];
  if (method === "GET" && rawId) {
    const authenticatedUserId = await authenticate(req, res);
    if (!authenticatedUserId) return true;

    const id = decodePathSegment(rawId);
    const response = await userController.getById(id, authenticatedUserId);
    res.writeHead(response.status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(response.body));
    return true;
  }

  return false;
}
