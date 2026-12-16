/**
 * Composition root del módulo payment: conecta el repositorio de
 * transacciones, el ownership de negocios, el proveedor Pey/CoDi y el
 * verificador de webhooks con los casos de uso y controllers.
 */
import { env } from "../config/env.js";
import { PgTransactionRepository } from "../modules/transaction/infrastructure/persistence/pg-transaction.repository.js";
import { PgBusinessRepository } from "../modules/business/infrastructure/persistence/pg-business.repository.js";
import { PeyCodiQrProvider } from "../modules/payment/infrastructure/payment-providers/codi/pey-codi-qr.provider.js";
import { StandardWebhookVerifier } from "../modules/payment/infrastructure/webhooks/standard-webhook.verifier.js";
import { CreateChargeUseCase } from "../modules/payment/application/use-cases/create-charge.use-case.js";
import { GetChargeUseCase } from "../modules/payment/application/use-cases/get-charge.use-case.js";
import { ListBusinessTransactionsUseCase } from "../modules/payment/application/use-cases/list-business-transactions.use-case.js";
import { HandleCodiWebhookUseCase } from "../modules/payment/application/use-cases/handle-codi-webhook.use-case.js";
import { ChargeController } from "../modules/payment/presentation/http/charge.controller.js";
import { WebhookController } from "../modules/payment/presentation/http/webhook.controller.js";

export function createPaymentModule() {
  const transactionRepository = new PgTransactionRepository();
  const businessRepository = new PgBusinessRepository();

  const codiQrProvider = new PeyCodiQrProvider({
    baseUrl: env.codiApiUrl,
    apiKey: env.codiApiKey,
  });
  const webhookVerifier = new StandardWebhookVerifier(env.codiWebhookSecret);

  const createChargeUseCase = new CreateChargeUseCase(
    transactionRepository,
    businessRepository,
    codiQrProvider,
    { bankAccountId: env.codiBankAccountId }
  );
  const getChargeUseCase = new GetChargeUseCase(
    transactionRepository,
    businessRepository
  );
  const listBusinessTransactionsUseCase = new ListBusinessTransactionsUseCase(
    transactionRepository,
    businessRepository
  );
  const handleCodiWebhookUseCase = new HandleCodiWebhookUseCase(
    transactionRepository
  );

  const chargeController = new ChargeController(
    createChargeUseCase,
    getChargeUseCase,
    listBusinessTransactionsUseCase
  );
  const webhookController = new WebhookController(
    webhookVerifier,
    handleCodiWebhookUseCase
  );

  return { chargeController, webhookController };
}
