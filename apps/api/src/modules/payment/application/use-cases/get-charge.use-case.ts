/**
 * Caso de uso GetCharge: consulta un cobro del negocio del usuario y, si
 * sigue pendiente pero ya pasó su expiración, lo marca como expirado.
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

    let transaction = await this.transactionRepository.findByIdAndBusinessId(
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
      await this.transactionRepository.markStatus(transaction.id, "expirado", null);
      transaction = {
        ...transaction,
        estado: "expirado",
        updatedAt: new Date(),
      };
    }

    return transaction;
  }
}
