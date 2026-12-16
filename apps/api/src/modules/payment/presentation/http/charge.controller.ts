/**
 * Controlador HTTP ChargeController: valida la petición de cobro, invoca
 * los casos de uso y formatea las respuestas del módulo payment.
 */
import { ValidationError } from "../../../../shared/domain/validation-error.js";
import { CreateChargeUseCase } from "../../application/use-cases/create-charge.use-case.js";
import { GetChargeUseCase } from "../../application/use-cases/get-charge.use-case.js";
import { ListBusinessTransactionsUseCase } from "../../application/use-cases/list-business-transactions.use-case.js";
import {
  BusinessNotFoundError,
  PaymentProviderError,
} from "../../domain/exceptions/payment.errors.js";
import {
  toChargeResponse,
  toTransactionResponse,
} from "./presenters/charge.presenter.js";
import { validateCreateChargeRequest } from "./validation.js";

export class ChargeController {
  constructor(
    private readonly createChargeUseCase: CreateChargeUseCase,
    private readonly getChargeUseCase: GetChargeUseCase,
    private readonly listBusinessTransactionsUseCase: ListBusinessTransactionsUseCase
  ) {}

  async create(businessId: string, body: unknown, authenticatedUserId: string) {
    try {
      const request = validateCreateChargeRequest(body);
      const result = await this.createChargeUseCase.execute({
        usuarioId: authenticatedUserId,
        negocioId: businessId,
        monto: request.monto,
        concepto: request.concepto,
        expiracion: request.expiracion,
      });

      return {
        status: 201,
        body: { data: toChargeResponse(result.transaction, result.qrImage) },
      };
    } catch (error: unknown) {
      if (error instanceof ValidationError) {
        return { status: 400, body: { message: error.message } };
      }
      if (error instanceof BusinessNotFoundError) {
        return { status: 404, body: { message: error.message } };
      }
      if (error instanceof PaymentProviderError) {
        console.error("Error del proveedor CoDi al crear QR:", {
          message: error.message,
          upstreamStatus: error.upstreamStatus,
        });
        return {
          status: 502,
          body: { message: "No se pudo crear el QR CoDi con el proveedor de pagos" },
        };
      }
      throw error;
    }
  }

  async getById(
    businessId: string,
    chargeId: string,
    authenticatedUserId: string
  ) {
    try {
      const transaction = await this.getChargeUseCase.execute(
        businessId,
        chargeId,
        authenticatedUserId
      );
      if (!transaction) {
        return { status: 404, body: { message: "Cobro no encontrado" } };
      }

      return {
        status: 200,
        body: { data: toChargeResponse(transaction, null) },
      };
    } catch (error: unknown) {
      if (error instanceof BusinessNotFoundError) {
        return { status: 404, body: { message: error.message } };
      }
      if (error instanceof ValidationError) {
        return { status: 400, body: { message: error.message } };
      }
      throw error;
    }
  }

  async list(
    businessId: string,
    authenticatedUserId: string,
    limit?: number
  ) {
    try {
      const transactions = await this.listBusinessTransactionsUseCase.execute(
        businessId,
        authenticatedUserId,
        limit
      );
      return {
        status: 200,
        body: { data: transactions.map(toTransactionResponse) },
      };
    } catch (error: unknown) {
      if (error instanceof BusinessNotFoundError) {
        return { status: 404, body: { message: error.message } };
      }
      if (error instanceof ValidationError) {
        return { status: 400, body: { message: error.message } };
      }
      throw error;
    }
  }
}
