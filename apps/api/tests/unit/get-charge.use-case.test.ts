import { test } from "node:test";
import assert from "node:assert/strict";
import { GetChargeUseCase } from "../../src/modules/payment/application/use-cases/get-charge.use-case.js";
import { BusinessNotFoundError } from "../../src/modules/payment/domain/exceptions/payment.errors.js";
import type { Transaction } from "../../src/modules/transaction/domain/transaction.entity.js";
import { FakeBusinessOwnership } from "../fakes/fake-business-ownership.js";
import { FakeTransactionRepository } from "../fakes/fake-transaction.repository.js";

const USER_ID = "user-1";
const BUSINESS_ID = "biz-1";

function createUseCase(repo: FakeTransactionRepository): GetChargeUseCase {
  const ownership = new FakeBusinessOwnership(
    new Map([[BUSINESS_ID, USER_ID]])
  );
  return new GetChargeUseCase(repo, ownership);
}

async function createCharge(
  repo: FakeTransactionRepository,
  expiraEn: Date | null
): Promise<Transaction> {
  return repo.createPending({
    negocioId: BUSINESS_ID,
    usuarioId: USER_ID,
    tipo: "codi_qr",
    monto: 0.01,
    concepto: "Prueba",
    numRef: "1234567",
    expiraEn,
  });
}

test("GetCharge marca como expirado un cobro pendiente vencido", async () => {
  const repo = new FakeTransactionRepository();
  const charge = await createCharge(repo, new Date(Date.now() - 1_000));

  const result = await createUseCase(repo).execute(
    BUSINESS_ID,
    charge.id,
    USER_ID
  );

  assert.equal(result?.estado, "expirado");
  assert.equal(repo.rows[0]?.estado, "expirado");
});

test("GetCharge no pisa un pago que llegó en paralelo", async () => {
  class WebhookWinsRepository extends FakeTransactionRepository {
    override async markExpired(id: string): Promise<Transaction | null> {
      // Simula que el webhook marcó la fila como pagada antes del UPDATE.
      const row = this.rows.find((candidate) => candidate.id === id);
      if (row) {
        row.estado = "pagado";
        row.peyTransactionId = "PEY-RACE";
        row.pagadoEn = new Date();
        row.updatedAt = new Date();
      }
      return null;
    }
  }

  const repo = new WebhookWinsRepository();
  const charge = await createCharge(repo, new Date(Date.now() - 1_000));

  const result = await createUseCase(repo).execute(
    BUSINESS_ID,
    charge.id,
    USER_ID
  );

  assert.equal(result?.estado, "pagado");
  assert.equal(repo.rows[0]?.estado, "pagado");
  assert.equal(repo.rows[0]?.peyTransactionId, "PEY-RACE");
});

test("GetCharge deja pendiente un cobro que aún no expira", async () => {
  const repo = new FakeTransactionRepository();
  const charge = await createCharge(repo, new Date(Date.now() + 60_000));

  const result = await createUseCase(repo).execute(
    BUSINESS_ID,
    charge.id,
    USER_ID
  );

  assert.equal(result?.estado, "pendiente");
});

test("GetCharge no expira un cobro sin expiración", async () => {
  const repo = new FakeTransactionRepository();
  const charge = await createCharge(repo, null);

  const result = await createUseCase(repo).execute(
    BUSINESS_ID,
    charge.id,
    USER_ID
  );

  assert.equal(result?.estado, "pendiente");
});

test("GetCharge lanza BusinessNotFoundError si el negocio no es del usuario", async () => {
  const repo = new FakeTransactionRepository();
  const charge = await createCharge(repo, new Date(Date.now() - 1_000));
  const ownership = new FakeBusinessOwnership(
    new Map([[BUSINESS_ID, "otro-usuario"]])
  );
  const useCase = new GetChargeUseCase(repo, ownership);

  await assert.rejects(
    () => useCase.execute(BUSINESS_ID, charge.id, USER_ID),
    BusinessNotFoundError
  );
});

test("GetCharge devuelve null si el cobro no existe", async () => {
  const repo = new FakeTransactionRepository();

  const result = await createUseCase(repo).execute(
    BUSINESS_ID,
    "00000000-0000-0000-0000-000000000000",
    USER_ID
  );

  assert.equal(result, null);
});
