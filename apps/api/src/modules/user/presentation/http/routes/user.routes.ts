/**
 * Rutas HTTP del módulo user: POST /users y GET /users/:id.
 * Traduce la petición al controller y devuelve true si la ruta coincidió.
 */
import type { IncomingMessage, ServerResponse } from "node:http";
import type { UserController } from "../user.controller.js";

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) return {};
  return JSON.parse(raw);
}

export async function handleUserRoutes(
  req: IncomingMessage,
  res: ServerResponse,
  userController: UserController
): Promise<boolean> {
  const method = req.method ?? "GET";
  const url = new URL(req.url ?? "/", "http://localhost");
  const pathname = url.pathname.replace(/\/+$/, "") || "/";

  if (method === "POST" && pathname === "/users") {
    const body = await readJsonBody(req);
    const response = await userController.create(body as never);
    res.writeHead(response.status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(response.body));
    return true;
  }

  const userByIdMatch = pathname.match(/^\/users\/([^/]+)$/);
  const rawId = userByIdMatch?.[1];
  if (method === "GET" && rawId) {
    const id = decodeURIComponent(rawId);
    const response = await userController.getById(id);
    res.writeHead(response.status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(response.body));
    return true;
  }

  return false;
}
