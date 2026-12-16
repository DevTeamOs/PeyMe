/**
 * Caso de uso ListBusinessTransactions: devuelve el historial interno de
 * transacciones de un negocio propio (control interno).
 */
import type { Transaction } from "../../../transaction/domain/transaction.entity.js";
import type { TransactionRepository } from "../../../transaction/application/ports/outbound/transaction.repository.js";
import type { BusinessOwnership } from "../ports/outbound/business-ownership.js";
import { BusinessNotFoundError } from "../../domain/exceptions/payment.errors.js";

const DEFAULT_LIMIT = 50;
const MAX_LIMIT = 100;

export class ListBusinessTransactionsUseCase {
  constructor(
    private readonly transactionRepository: TransactionRepository,
    private readonly businessOwnership: BusinessOwnership
  ) {}

  async execute(
    negocioId: string,
    usuarioId: string,
    limit?: number
  ): Promise<Transaction[]> {
    const business = await this.businessOwnership.findByIdAndUserId(
      negocioId,
      usuarioId
    );
    if (!business) {
      throw new BusinessNotFoundError();
    }

    const safeLimit =
      typeof limit === "number" && Number.isFinite(limit)
        ? Math.min(Math.max(Math.trunc(limit), 1), MAX_LIMIT)
        : DEFAULT_LIMIT;

    return this.transactionRepository.listByBusinessId(negocioId, safeLimit);
  }
}
