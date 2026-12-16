/**
 * Caso de uso CreateCharge: valida el negocio y el cobro, registra una
 * transacción pendiente, crea el QR CoDi en Pey y guarda el QR localmente.
 * Devuelve también la imagen base64 para que el front la muestre una vez.
 */
import { ValidationError } from "../../../../shared/domain/validation-error.js";
import type { TransactionRepository } from "../../../transaction/application/ports/outbound/transaction.repository.js";
import {
  assertValidAmount,
  assertValidConcept,
} from "../../../transaction/domain/services/transaction.policy.js";
import type { BusinessOwnership } from "../ports/outbound/business-ownership.js";
import type { CodiQrProvider } from "../ports/outbound/codi-qr-provider.js";
import {
  BusinessNotFoundError,
  PaymentProviderError,
} from "../../domain/exceptions/payment.errors.js";
import {
  generateNumRef,
  normalizeExpiration,
} from "../../domain/services/charge.policy.js";
import type {
  CreateChargeCommand,
  CreateChargeResult,
} from "../dto/create-charge.dto.js";

const CHARGE_TYPE = "codi_qr";

function toUpstreamErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim()) {
    return error.message.trim().slice(0, 500);
  }
  return "Error al crear el QR CoDi";
}

export class CreateChargeUseCase {
  constructor(
    private readonly transactionRepository: TransactionRepository,
    private readonly businessOwnership: BusinessOwnership,
    private readonly codiQrProvider: CodiQrProvider,
    private readonly options: { bankAccountId?: string } = {}
  ) {}

  async execute(command: CreateChargeCommand): Promise<CreateChargeResult> {
    const business = await this.businessOwnership.findByIdAndUserId(
      command.negocioId,
      command.usuarioId
    );
    if (!business) {
      throw new BusinessNotFoundError();
    }

    if (typeof command.concepto !== "string") {
      throw new ValidationError("El concepto es obligatorio y debe ser texto");
    }

    const monto = assertValidAmount(command.monto);
    const concepto = assertValidConcept(command.concepto);
    const expiracion = normalizeExpiration(command.expiracion);
    const numRef = generateNumRef();
    const expiraEn =
      expiracion === 0 ? null : new Date(Date.now() + expiracion * 1000);

    const pending = await this.transactionRepository.createPending({
      negocioId: command.negocioId,
      usuarioId: command.usuarioId,
      tipo: CHARGE_TYPE,
      monto,
      concepto,
      numRef,
      expiraEn,
    });

    let qr;
    try {
      qr = await this.codiQrProvider.createQr({
        amount: monto,
        concept: concepto,
        expiration: expiracion,
        numRef,
        generateImage: true,
        bankAccountId: this.options.bankAccountId || undefined,
        metadata: {
          transaccionId: pending.id,
          negocioId: command.negocioId,
          usuarioId: command.usuarioId,
        },
      });
    } catch (error: unknown) {
      const message = toUpstreamErrorMessage(error);
      await this.transactionRepository.markStatus(pending.id, "error", message);
      if (error instanceof PaymentProviderError) {
        throw error;
      }
      throw new PaymentProviderError(message);
    }

    let transaction;
    try {
      transaction = await this.transactionRepository.attachCodiQr(pending.id, {
        codiQrId: qr.id,
        qrString: qr.qrString,
      });
    } catch (error: unknown) {
      const message = toUpstreamErrorMessage(error);
      await this.transactionRepository.markStatus(pending.id, "error", message);
      throw error;
    }

    return {
      transaction,
      qrImage: qr.qrImage,
    };
  }
}
