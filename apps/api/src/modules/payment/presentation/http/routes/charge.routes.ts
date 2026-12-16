/**
 * Rutas HTTP de cobros CoDi (todas protegidas con Bearer):
 * POST /businesses/:businessId/charges            crea QR y transacción pendiente
 * GET  /businesses/:businessId/charges/:chargeId  consulta estado (polling)
 * GET  /businesses/:businessId/transactions       historial interno del negocio
 */
import type { IncomingMessage, ServerResponse } from "node:http";
import { parseJsonBody } from "../../../../../shared/presentation/http/parse-json-body.js";
import { decodePathSegment } from "../../../../../shared/presentation/http/decode-path-segment.js";
import type { Authenticate } from "../../../../../shared/presentation/http/middleware/authenticate.js";
import type { ChargeController } from "../charge.controller.js";
import { parseLimit } from "../validation.js";

function sendJson(res: ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

export async function handleChargeRoutes(
  req: IncomingMessage,
  res: ServerResponse,
  chargeController: ChargeController,
  authenticate: Authenticate
): Promise<boolean> {
  const method = req.method ?? "GET";
  const url = new URL(req.url ?? "/", "http://localhost");
  const pathname = url.pathname.replace(/\/+$/, "") || "/";

  const createMatch = pathname.match(/^\/businesses\/([^/]+)\/charges$/);
  if (method === "POST" && createMatch?.[1]) {
    const authenticatedUserId = await authenticate(req, res);
    if (!authenticatedUserId) return true;

    const parsed = await parseJsonBody(req, res);
    if (!parsed) return true;

    const businessId = decodePathSegment(createMatch[1]);
    const response = await chargeController.create(
      businessId,
      parsed.body,
      authenticatedUserId
    );
    sendJson(res, response.status, response.body);
    return true;
  }

  const getMatch = pathname.match(/^\/businesses\/([^/]+)\/charges\/([^/]+)$/);
  if (method === "GET" && getMatch?.[1] && getMatch[2]) {
    const authenticatedUserId = await authenticate(req, res);
    if (!authenticatedUserId) return true;

    const businessId = decodePathSegment(getMatch[1]);
    const chargeId = decodePathSegment(getMatch[2]);
    const response = await chargeController.getById(
      businessId,
      chargeId,
      authenticatedUserId
    );
    sendJson(res, response.status, response.body);
    return true;
  }

  const listMatch = pathname.match(/^\/businesses\/([^/]+)\/transactions$/);
  if (method === "GET" && listMatch?.[1]) {
    const authenticatedUserId = await authenticate(req, res);
    if (!authenticatedUserId) return true;

    const businessId = decodePathSegment(listMatch[1]);
    const limit = parseLimit(url.searchParams.get("limit"));
    const response = await chargeController.list(
      businessId,
      authenticatedUserId,
      limit
    );
    sendJson(res, response.status, response.body);
    return true;
  }

  return false;
}
