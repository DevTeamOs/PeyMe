/**
 * Adaptador del puerto CodiQrProvider contra la API pública de Pey:
 * POST {CODI_API_URL}/codi/qr con Authorization: Bearer <CODI_API_KEY>.
 * La API key nunca se expone al front ni se registra en logs.
 */
import type {
  CodiQr,
  CodiQrProvider,
  CreateCodiQrInput,
} from "../../../application/ports/outbound/codi-qr-provider.js";
import { PaymentProviderError } from "../../../domain/exceptions/payment.errors.js";

const DEFAULT_TIMEOUT_MS = 15_000;

interface PeyErrorBody {
  error?: {
    message?: unknown;
    type?: unknown;
    requestId?: unknown;
  };
}

function extractProviderMessage(body: unknown, fallback: string): string {
  if (!body || typeof body !== "object") return fallback;
  const parsed = body as PeyErrorBody;
  const message = parsed.error?.message;
  return typeof message === "string" && message.trim()
    ? message.trim()
    : fallback;
}

export class PeyCodiQrProvider implements CodiQrProvider {
  private readonly baseUrl: string;
  private readonly apiKey: string;
  private readonly timeoutMs: number;

  constructor(options: { baseUrl: string; apiKey: string; timeoutMs?: number }) {
    this.baseUrl = options.baseUrl.replace(/\/+$/, "");
    this.apiKey = options.apiKey;
    this.timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  }

  async createQr(input: CreateCodiQrInput): Promise<CodiQr> {
    if (!this.apiKey) {
      throw new PaymentProviderError("CODI_API_KEY no está configurada");
    }

    const body: Record<string, unknown> = {
      amount: input.amount,
      concept: input.concept,
      expiration: input.expiration,
      numRef: input.numRef,
      generateImage: input.generateImage,
    };

    if (input.bankAccountId) {
      body.bankAccountId = input.bankAccountId;
    }
    if (input.metadata) {
      body.metadata = input.metadata;
    }

    let response: Response;
    try {
      response = await fetch(`${this.baseUrl}/codi/qr`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(this.timeoutMs),
      });
    } catch (error: unknown) {
      const message =
        error instanceof Error && error.name === "TimeoutError"
          ? "El proveedor de pagos tardó demasiado en responder"
          : "No se pudo conectar con el proveedor de pagos";
      throw new PaymentProviderError(message);
    }

    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      payload = null;
    }

    if (!response.ok) {
      const message = extractProviderMessage(
        payload,
        `El proveedor de pagos respondió con estado ${response.status}`
      );
      throw new PaymentProviderError(message, response.status);
    }

    if (!payload || typeof payload !== "object") {
      throw new PaymentProviderError("Respuesta inválida del proveedor de pagos");
    }

    const record = payload as Record<string, unknown>;
    const id = record.id;
    const qrString = record.qrString;
    const qrImage = record.qrImage;

    if (typeof id !== "string" || !id.trim() || typeof qrString !== "string" || !qrString) {
      throw new PaymentProviderError(
        "El proveedor de pagos no devolvió id y qrString válidos"
      );
    }

    return {
      id: id.trim(),
      qrString,
      qrImage: typeof qrImage === "string" && qrImage.length > 0 ? qrImage : null,
    };
  }
}
