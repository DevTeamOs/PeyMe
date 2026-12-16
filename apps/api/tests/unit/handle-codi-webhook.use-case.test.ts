import { test } from "node:test";
import assert from "node:assert/strict";
import { HandleCodiWebhookUseCase } from "../../src/modules/payment/application/use-cases/handle-codi-webhook.use-case.js";
import { FakeTransactionRepository } from "../fakes/fake-transaction.repository.js";
import type { CodiPaymentReceivedPayload } from "../../src/modules/payment/application/dto/codi-webhook-payload.js";
import type { MarkTransactionPaidInput } from "../../src/modules/transaction/application/ports/outbound/transaction.repository.js";
import type { Transaction } from "../../src/modules/transaction/domain/transaction.entity.js";

const USER_ID = "user-1";
const BUSINESS_ID = "biz-1";

async function seedCharge(repo: FakeTransactionRepository, id: string, qrId: string) {
  const pending = await repo.createPending({
    negocioId: BUSINESS_ID,
    usuarioId: USER_ID,
    tipo: "codi_qr",
    monto: 0.01,
    concepto: "Prueba",
    numRef: "1234567",
    expiraEn: new Date(Date.now() + 600_000),
  });
  if (id !== pending.id) {
    // El id real lo asigna el repositorio; se conserva para metadata.
  }
  const attached = await repo.attachCodiQr(pending.id, {
    codiQrId: qrId,
    qrString: "{\"TYP\":1}",
  });
  return attached.id;
}

function payload(overrides: Partial<CodiPaymentReceivedPayload> = {}): CodiPaymentReceivedPayload {
  return {
    type: "codi.qr.payment_received",
    amount: 0.01,
    codiQrId: "QR-1",
    concept: "Prueba",
    datePaid: 1790724818,
    numRef: "1234567",
    transactionId: "PEY-TX-1",
    metadata: {},
    ...overrides,
  };
}

test("webhook válido marca pendiente como pagado usando metadata", async () => {
  const repo = new FakeTransactionRepository();
  const useCase = new HandleCodiWebhookUseCase(repo);
  const localId = await seedCharge(repo, "x", "QR-1");

  const result = await useCase.execute({
    payload: payload({
      metadata: { externalMetadata: { transaccionId: localId } },
    }),
    webhookId: "wh-1",
  });

  assert.equal(result.handled, true);
  assert.equal(result.duplicate, false);
  assert.equal(repo.rows.length, 1);
  assert.equal(repo.rows[0]?.estado, "pagado");
  assert.equal(repo.rows[0]?.peyTransactionId, "PEY-TX-1");
  assert.equal(repo.rows[0]?.webhookId, "wh-1");
  assert.equal(repo.rows[0]?.pagadoEn?.getTime(), 1790724818 * 1000);
});

test("webhook repetido por transactionId es idempotente", async () => {
  const repo = new FakeTransactionRepository();
  const useCase = new HandleCodiWebhookUseCase(repo);
  await seedCharge(repo, "x", "QR-1");

  await useCase.execute({ payload: payload(), webhookId: "wh-1" });
  const repeated = await useCase.execute({
    payload: payload(),
    webhookId: "wh-2",
  });

  assert.equal(repeated.duplicate, true);
  assert.equal(repo.rows.length, 1);
  assert.equal(repo.rows[0]?.peyTransactionId, "PEY-TX-1");
});

test("webhook repetido con mismo webhook-id pero otro transactionId es duplicado", async () => {
  const repo = new FakeTransactionRepository();
  const useCase = new HandleCodiWebhookUseCase(repo);
  await seedCharge(repo, "x", "QR-1");

  await useCase.execute({ payload: payload(), webhookId: "wh-1" });
  const repeated = await useCase.execute({
    payload: payload({ transactionId: "PEY-TX-2" }),
    webhookId: "wh-1",
  });

  assert.equal(repeated.duplicate, true);
  assert.equal(repo.rows.length, 1);
});

test("segundo pago distinto del mismo QR registra transacción extra", async () => {
  const repo = new FakeTransactionRepository();
  const useCase = new HandleCodiWebhookUseCase(repo);
  await seedCharge(repo, "x", "QR-1");

  await useCase.execute({ payload: payload(), webhookId: "wh-1" });
  const second = await useCase.execute({
    payload: payload({ transactionId: "PEY-TX-2", amount: 0.02 }),
    webhookId: "wh-2",
  });

  assert.equal(second.handled, true);
  assert.equal(second.duplicate, false);
  assert.equal(repo.rows.length, 2);
  const extra = repo.rows[1];
  assert.equal(extra?.estado, "pagado");
  assert.equal(extra?.monto, 0.02);
  assert.equal(extra?.peyTransactionId, "PEY-TX-2");
  assert.equal(extra?.codiQrId, "QR-1");
});

test("webhook de QR desconocido no falla y no crea filas", async () => {
  const repo = new FakeTransactionRepository();
  const useCase = new HandleCodiWebhookUseCase(repo);

  const result = await useCase.execute({
    payload: payload({ codiQrId: "QR-DESCONOCIDO" }),
    webhookId: "wh-1",
  });

  assert.equal(result.handled, false);
  assert.equal(repo.rows.length, 0);
});

test("evento con otro type se ignora", async () => {
  const repo = new FakeTransactionRepository();
  const useCase = new HandleCodiWebhookUseCase(repo);

  const result = await useCase.execute({
    payload: payload({ type: "otro.evento" }),
    webhookId: "wh-1",
  });

  assert.equal(result.handled, false);
  assert.equal(repo.rows.length, 0);
});

test("dos pagos simultáneos del mismo QR no se sobrescriben", async () => {
  class ConcurrentPaymentRepository extends FakeTransactionRepository {
    override async markPaid(
      id: string,
      input: MarkTransactionPaidInput
    ): Promise<Transaction | null> {
      // Simula que otro webhook ganó la carrera y ya marcó la fila como pagada.
      await super.markPaid(id, {
        ...input,
        peyTransactionId: "PEY-OTRO-PAGO",
        monto: 0.99,
      });
      return null;
    }
  }

  const repo = new ConcurrentPaymentRepository();
  const useCase = new HandleCodiWebhookUseCase(repo);
  await seedCharge(repo, "x", "QR-1");

  const result = await useCase.execute({
    payload: payload({ transactionId: "PEY-TX-2", amount: 0.02 }),
    webhookId: "wh-2",
  });

  assert.equal(result.handled, true);
  assert.equal(result.duplicate, false);
  assert.equal(repo.rows.length, 2);
  assert.equal(repo.rows[0]?.peyTransactionId, "PEY-OTRO-PAGO");
  assert.equal(repo.rows[1]?.peyTransactionId, "PEY-TX-2");
  assert.equal(repo.rows[1]?.monto, 0.02);
  assert.equal(repo.rows[1]?.estado, "pagado");
});
