/**
 * Ruta pública del webhook de Pey: POST /webhooks/pey/codi.
 * No usa JWT; la autenticación es la firma Standard Webhooks, que necesita
 * el body crudo sin parsear.
 */
import type { IncomingMessage, ServerResponse } from "node:http";
import { readRawBody } from "../../../../../shared/presentation/http/parse-json-body.js";
import type { WebhookController } from "../webhook.controller.js";

function firstHeader(value: string | string[] | undefined): string | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

export async function handleWebhookRoutes(
  req: IncomingMessage,
  res: ServerResponse,
  webhookController: WebhookController
): Promise<boolean> {
  const method = req.method ?? "GET";
  const url = new URL(req.url ?? "/", "http://localhost");
  const pathname = url.pathname.replace(/\/+$/, "") || "/";

  if (method === "POST" && pathname === "/webhooks/pey/codi") {
    const rawBody = await readRawBody(req);
    const response = await webhookController.handle(rawBody, {
      id: firstHeader(req.headers["webhook-id"]),
      timestamp: firstHeader(req.headers["webhook-timestamp"]),
      signature: firstHeader(req.headers["webhook-signature"]),
    });

    res.writeHead(response.status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(response.body));
    return true;
  }

  return false;
}
