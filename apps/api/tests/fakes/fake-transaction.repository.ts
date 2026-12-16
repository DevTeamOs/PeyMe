import { randomUUID } from "node:crypto";
import type {
  Transaction,
  TransactionStatus,
} from "../../src/modules/transaction/domain/transaction.entity.js";
import type {
  AttachCodiQrInput,
  CreatePaidTransactionInput,
  CreatePendingTransactionInput,
  MarkTransactionPaidInput,
  TransactionRepository,
} from "../../src/modules/transaction/application/ports/outbound/transaction.repository.js";

export class FakeTransactionRepository implements TransactionRepository {
  readonly rows: Transaction[] = [];

  async createPending(input: CreatePendingTransactionInput): Promise<Transaction> {
    const now = new Date();
    const row: Transaction = {
      id: randomUUID(),
      createdAt: now,
      updatedAt: now,
      negocioId: input.negocioId,
      usuarioId: input.usuarioId,
      colabId: null,
      tipo: input.tipo,
      monto: input.monto,
      concepto: input.concepto,
      estado: "pendiente",
      proveedor: "pey",
      codiQrId: null,
      qrString: null,
      numRef: input.numRef,
      peyTransactionId: null,
      pagadoEn: null,
      expiraEn: input.expiraEn,
      webhookId: null,
      errorMessage: null,
    };
    this.rows.push(row);
    return { ...row };
  }

  async attachCodiQr(id: string, input: AttachCodiQrInput): Promise<Transaction> {
    const row = this.require(id);
    row.codiQrId = input.codiQrId;
    row.qrString = input.qrString;
    row.updatedAt = new Date();
    return { ...row };
  }

  async markPaid(
    id: string,
    input: MarkTransactionPaidInput
  ): Promise<Transaction | null> {
    const row = this.rows.find((candidate) => candidate.id === id);
    if (!row || row.estado === "pagado") return null;

    row.estado = "pagado";
    row.monto = input.monto;
    row.peyTransactionId = input.peyTransactionId;
    row.pagadoEn = input.pagadoEn;
    row.webhookId = input.webhookId;
    row.errorMessage = null;
    row.updatedAt = new Date();
    return { ...row };
  }

  async markExpired(id: string): Promise<Transaction | null> {
    const row = this.rows.find((candidate) => candidate.id === id);
    if (!row || row.estado !== "pendiente") return null;

    row.estado = "expirado";
    row.errorMessage = null;
    row.updatedAt = new Date();
    return { ...row };
  }

  async markStatus(
    id: string,
    estado: TransactionStatus,
    errorMessage: string | null = null
  ): Promise<void> {
    const row = this.require(id);
    row.estado = estado;
    row.errorMessage = errorMessage;
    row.updatedAt = new Date();
  }

  async findById(id: string): Promise<Transaction | null> {
    return this.copy(this.rows.find((row) => row.id === id));
  }

  async findByIdAndBusinessId(
    id: string,
    negocioId: string
  ): Promise<Transaction | null> {
    return this.copy(
      this.rows.find((row) => row.id === id && row.negocioId === negocioId)
    );
  }

  async findByCodiQrId(codiQrId: string): Promise<Transaction | null> {
    const matches = this.rows.filter((row) => row.codiQrId === codiQrId);
    return this.copy(matches[matches.length - 1]);
  }

  async findByPeyTransactionId(
    peyTransactionId: string
  ): Promise<Transaction | null> {
    return this.copy(
      this.rows.find((row) => row.peyTransactionId === peyTransactionId)
    );
  }

  async findByWebhookId(webhookId: string): Promise<Transaction | null> {
    return this.copy(this.rows.find((row) => row.webhookId === webhookId));
  }

  async createPaid(input: CreatePaidTransactionInput): Promise<Transaction> {
    const now = new Date();
    const row: Transaction = {
      id: randomUUID(),
      createdAt: now,
      updatedAt: now,
      negocioId: input.negocioId,
      usuarioId: input.usuarioId,
      colabId: null,
      tipo: input.tipo,
      monto: input.monto,
      concepto: input.concepto,
      estado: "pagado",
      proveedor: "pey",
      codiQrId: input.codiQrId,
      qrString: input.qrString,
      numRef: input.numRef,
      peyTransactionId: input.peyTransactionId,
      pagadoEn: input.pagadoEn,
      expiraEn: null,
      webhookId: input.webhookId,
      errorMessage: null,
    };
    this.rows.push(row);
    return { ...row };
  }

  async listByBusinessId(negocioId: string, limit: number): Promise<Transaction[]> {
    return this.rows
      .filter((row) => row.negocioId === negocioId)
      .slice(0, limit)
      .map((row) => ({ ...row }));
  }

  private require(id: string): Transaction {
    const row = this.rows.find((candidate) => candidate.id === id);
    if (!row) throw new Error(`Transacción no encontrada en fake: ${id}`);
    return row;
  }

  private copy(row: Transaction | undefined): Transaction | null {
    return row ? { ...row } : null;
  }
}
