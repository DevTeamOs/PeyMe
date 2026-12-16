import { test } from "node:test";
import assert from "node:assert/strict";
import { CreateChargeUseCase } from "../../src/modules/payment/application/use-cases/create-charge.use-case.js";
import { FakeTransactionRepository } from "../fakes/fake-transaction.repository.js";
import { FakeBusinessOwnership } from "../fakes/fake-business-ownership.js";
import { FakeCodiQrProvider } from "../fakes/fake-codi-qr.provider.js";
import {
  BusinessNotFoundError,
  PaymentProviderError,
} from "../../src/modules/payment/domain/exceptions/payment.errors.js";
import { ValidationError } from "../../src/shared/domain/validation-error.js";
import type { CreateChargeUseCase as CreateChargeUseCaseType } from "../../src/modules/payment/application/use-cases/create-charge.use-case.js";
import type { FakeTransactionRepository as FakeRepoType } from "../fakes/fake-transaction.repository.js";

const USER_ID = "user-1";
const BUSINESS_ID = "biz-1";

function setup(options: { bankAccountId?: string } = {}): {
  useCase: CreateChargeUseCaseType;
  repo: FakeRepoType;
  provider: FakeCodiQrProvider;
} {
  const repo = new FakeTransactionRepository();
  const ownership = new FakeBusinessOwnership(new Map([[BUSINESS_ID, USER_ID]]));
  const provider = new FakeCodiQrProvider();
  const useCase = new CreateChargeUseCase(repo, ownership, provider, options);
  return { useCase, repo, provider };
}

test("crear cobro guarda pendiente, llama a Pey y adjunta QR", async () => {
  const { useCase, repo, provider } = setup({ bankAccountId: "bank-1" });

  const result = await useCase.execute({
    usuarioId: USER_ID,
    negocioId: BUSINESS_ID,
    monto: 0.01,
    concepto: "Prueba CoDi",
    expiracion: 360,
  });

  assert.equal(repo.rows.length, 1);
  assert.equal(result.transaction.estado, "pendiente");
  assert.equal(result.transaction.tipo, "codi_qr");
  assert.equal(result.transaction.monto, 0.01);
  assert.equal(result.transaction.codiQrId, "QR-TEST-1");
  assert.equal(result.transaction.qrString, "{\"TYP\":1}");
  assert.equal(result.qrImage, "base64-png");
  assert.ok(result.transaction.expiraEn instanceof Date);

  assert.equal(provider.calls.length, 1);
  const call = provider.calls[0];
  assert.equal(call?.amount, 0.01);
  assert.equal(call?.concept, "Prueba CoDi");
  assert.equal(call?.expiration, 360);
  assert.equal(call?.generateImage, true);
  assert.equal(call?.bankAccountId, "bank-1");
  assert.equal(call?.metadata?.transaccionId, result.transaction.id);
  assert.equal(call?.metadata?.negocioId, BUSINESS_ID);
  assert.equal(call?.metadata?.usuarioId, USER_ID);
});

test("cobro de otro usuario devuelve negocio no encontrado sin llamar a Pey", async () => {
  const { useCase, repo, provider } = setup();

  await assert.rejects(
    () =>
      useCase.execute({
        usuarioId: "otro-usuario",
        negocioId: BUSINESS_ID,
        monto: 10,
        concepto: "No permitido",
      }),
    BusinessNotFoundError
  );

  assert.equal(repo.rows.length, 0);
  assert.equal(provider.calls.length, 0);
});

test("monto inválido corta antes de crear transacción", async () => {
  const { useCase, repo, provider } = setup();

  await assert.rejects(
    () =>
      useCase.execute({
        usuarioId: USER_ID,
        negocioId: BUSINESS_ID,
        monto: 0,
        concepto: "Monto cero",
      }),
    ValidationError
  );

  assert.equal(repo.rows.length, 0);
  assert.equal(provider.calls.length, 0);
});

test("si Pey falla la transacción queda en error y no se expone el detalle", async () => {
  const { useCase, repo, provider } = setup();
  provider.nextError = new PaymentProviderError("API key inválida", 401);

  await assert.rejects(
    () =>
      useCase.execute({
        usuarioId: USER_ID,
        negocioId: BUSINESS_ID,
        monto: 150,
        concepto: "Pedido #1",
      }),
    PaymentProviderError
  );

  assert.equal(repo.rows.length, 1);
  assert.equal(repo.rows[0]?.estado, "error");
  assert.equal(repo.rows[0]?.errorMessage, "API key inválida");
  assert.equal(repo.rows[0]?.codiQrId, null);
});
