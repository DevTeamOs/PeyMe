/**
 * Caso de uso HandleCodiWebhook: procesa codi.qr.payment_received de Pey.
 * - Deduplica por transactionId y webhook-id.
 * - Si el QR estaba pendiente, lo marca pagado.
 * - Si el QR ya estaba pagado, registra una transacción extra para no
 *   perder el segundo pago (un QR puede pagarse varias veces hasta expirar).
 * - El UPDATE de pago es condicional: si dos pagos llegan a la vez, solo uno
 *   marca la fila y el otro se registra como transacción extra.
 */
import { ValidationError } from "../../../../shared/domain/validation-error.js";
import type { TransactionRepository } from "../../../transaction/application/ports/outbound/transaction.repository.js";
import type { CodiPaymentReceivedPayload } from "../dto/codi-webhook-payload.js";

const PAYMENT_RECEIVED_TYPE = "codi.qr.payment_received";

export interface HandleCodiWebhookCommand {
  payload: CodiPaymentReceivedPayload;
  webhookId: string | null;
}

export interface HandleCodiWebhookResult {
  handled: boolean;
  duplicate: boolean;
  localTransactionId: string | null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getExternalTransactionId(metadata: unknown): string | null {
  if (!isRecord(metadata)) return null;
  const external = metadata.externalMetadata;
  if (!isRecord(external)) return null;
  const value = external.transaccionId;
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function getPgErrorCode(error: unknown): string | undefined {
  if (!isRecord(error)) return undefined;
  if (typeof error.code === "string") return error.code;
  if (isRecord(error.cause) && typeof error.cause.code === "string") {
    return error.cause.code;
  }
  return undefined;
}

function parseDatePaid(value: unknown): Date {
  if (typeof value === "number" && Number.isFinite(value) && value > 0) {
    return new Date(value * 1000);
  }
  return new Date();
}

export class HandleCodiWebhookUseCase {
  constructor(private readonly transactionRepository: TransactionRepository) {}

  async execute(
    command: HandleCodiWebhookCommand
  ): Promise<HandleCodiWebhookResult> {
    const { payload, webhookId } = command;

    if (payload.type !== PAYMENT_RECEIVED_TYPE) {
      return { handled: false, duplicate: false, localTransactionId: null };
    }

    const peyTransactionId =
      typeof payload.transactionId === "string" ? payload.transactionId.trim() : "";
    const codiQrId =
      typeof payload.codiQrId === "string" ? payload.codiQrId.trim() : "";

    if (!peyTransactionId || !codiQrId) {
      throw new ValidationError(
        "El webhook no incluye transactionId o codiQrId válidos"
      );
    }

    const amount = payload.amount;
    if (typeof amount !== "number" || !Number.isFinite(amount) || amount < 0) {
      throw new ValidationError("El webhook no incluye un monto válido");
    }

    const existingByTransaction =
      await this.transactionRepository.findByPeyTransactionId(peyTransactionId);
    if (existingByTransaction) {
      return {
        handled: true,
        duplicate: true,
        localTransactionId: existingByTransaction.id,
      };
    }

    if (webhookId) {
      const existingByWebhook =
        await this.transactionRepository.findByWebhookId(webhookId);
      if (existingByWebhook) {
        return {
          handled: true,
          duplicate: true,
          localTransactionId: existingByWebhook.id,
        };
      }
    }

    const externalTransactionId = getExternalTransactionId(payload.metadata);
    let localTransaction = externalTransactionId
      ? await this.transactionRepository.findById(externalTransactionId)
      : null;

    if (!localTransaction || localTransaction.codiQrId !== codiQrId) {
      localTransaction =
        await this.transactionRepository.findByCodiQrId(codiQrId);
    }

    if (!localTransaction) {
      return { handled: false, duplicate: false, localTransactionId: null };
    }

    const pagadoEn = parseDatePaid(payload.datePaid);
    const concepto =
      typeof payload.concept === "string" && payload.concept.trim()
        ? payload.concept.trim().slice(0, 40)
        : localTransaction.concepto;
    const numRef =
      typeof payload.numRef === "string" && payload.numRef.trim()
        ? payload.numRef.trim()
        : localTransaction.numRef;

    try {
      if (localTransaction.estado !== "pagado") {
        const updated = await this.transactionRepository.markPaid(
          localTransaction.id,
          {
            peyTransactionId,
            pagadoEn,
            webhookId,
            monto: amount,
          }
        );
        if (updated) {
          return {
            handled: true,
            duplicate: false,
            localTransactionId: updated.id,
          };
        }

        // Otro pago ganó la carrera entre la lectura y el UPDATE: se registra
        // como transacción extra en lugar de sobrescribir el primero.
      }

      const extra = await this.transactionRepository.createPaid({
        negocioId: localTransaction.negocioId,
        usuarioId: localTransaction.usuarioId,
        tipo: localTransaction.tipo,
        monto: amount,
        concepto,
        codiQrId,
        qrString: localTransaction.qrString,
        numRef,
        peyTransactionId,
        pagadoEn,
        webhookId,
      });
      return {
        handled: true,
        duplicate: false,
        localTransactionId: extra.id,
      };
    } catch (error: unknown) {
      // Carrera con otro webhook del mismo pago: la unicidad de la DB protege.
      if (getPgErrorCode(error) === "23505") {
        return {
          handled: true,
          duplicate: true,
          localTransactionId: localTransaction.id,
        };
      }
      throw error;
    }
  }
}
