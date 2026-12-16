/**
 * Rutas HTTP del módulo business: todas protegidas con Bearer.
 * POST /businesses (crear), GET /businesses?nombre=... (buscar propios)
 * y GET /businesses/:id (consultar uno propio).
 */
import type { IncomingMessage, ServerResponse } from "node:http";
import { parseJsonBody } from "../../../../../shared/presentation/http/parse-json-body.js";
import { decodePathSegment } from "../../../../../shared/presentation/http/decode-path-segment.js";
import type { Authenticate } from "../../../../../shared/presentation/http/middleware/authenticate.js";
import type { BusinessController } from "../business.controller.js";
import { parseSearchBusinessName } from "../validation.js";

export async function handleBusinessRoutes(
  req: IncomingMessage,
  res: ServerResponse,
  businessController: BusinessController,
  authenticate: Authenticate
): Promise<boolean> {
  const method = req.method ?? "GET";
  const url = new URL(req.url ?? "/", "http://localhost");
  const pathname = url.pathname.replace(/\/+$/, "") || "/";

  if (method === "POST" && pathname === "/businesses") {
    const authenticatedUserId = await authenticate(req, res);
    if (!authenticatedUserId) return true;

    const parsed = await parseJsonBody(req, res);
    if (!parsed) return true;

    const response = await businessController.create(parsed.body, authenticatedUserId);
    res.writeHead(response.status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(response.body));
    return true;
  }

  if (method === "GET" && pathname === "/businesses") {
    const authenticatedUserId = await authenticate(req, res);
    if (!authenticatedUserId) return true;

    const nombre = parseSearchBusinessName(url.searchParams.get("nombre"));
    const response = await businessController.search(authenticatedUserId, nombre);
    res.writeHead(response.status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(response.body));
    return true;
  }

  const businessByIdMatch = pathname.match(/^\/businesses\/([^/]+)$/);
  const rawId = businessByIdMatch?.[1];
  if (method === "GET" && rawId) {
    const authenticatedUserId = await authenticate(req, res);
    if (!authenticatedUserId) return true;

    const id = decodePathSegment(rawId);
    const response = await businessController.getById(id, authenticatedUserId);
    res.writeHead(response.status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(response.body));
    return true;
  }

  return false;
}
