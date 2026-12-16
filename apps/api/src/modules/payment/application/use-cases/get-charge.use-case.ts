/**
 * Caso de uso GetCharge: consulta un cobro del negocio del usuario y, si
 * sigue pendiente pero ya pasó su expiración, lo marca como expirado sin
 * sobrescribir un pago que haya llegado en paralelo.
 */
import type { Transaction } from "../../../transaction/domain/transaction.entity.js";
import type { TransactionRepository } from "../../../transaction/application/ports/outbound/transaction.repository.js";
import type { BusinessOwnership } from "../ports/outbound/business-ownership.js";
import { BusinessNotFoundError } from "../../domain/exceptions/payment.errors.js";

export class GetChargeUseCase {
  constructor(
    private readonly transactionRepository: TransactionRepository,
    private readonly businessOwnership: BusinessOwnership
  ) {}

  async execute(
    negocioId: string,
    chargeId: string,
    usuarioId: string
  ): Promise<Transaction | null> {
    const business = await this.businessOwnership.findByIdAndUserId(
      negocioId,
      usuarioId
    );
    if (!business) {
      throw new BusinessNotFoundError();
    }

    const transaction = await this.transactionRepository.findByIdAndBusinessId(
      chargeId,
      negocioId
    );
    if (!transaction) {
      return null;
    }

    if (
      transaction.estado === "pendiente" &&
      transaction.expiraEn &&
      transaction.expiraEn.getTime() <= Date.now()
    ) {
      const expired = await this.transactionRepository.markExpired(transaction.id);
      if (expired) {
        return expired;
      }

      // Otro proceso (por ejemplo, el webhook) cambió el estado entre la
      // lectura y el UPDATE: se devuelve el estado real, no un "expirado" falso.
      return this.transactionRepository.findByIdAndBusinessId(chargeId, negocioId);
    }

    return transaction;
  }
}
