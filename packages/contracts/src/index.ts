// Contratos HTTP (request/response) compartidos entre apps/web y apps/api.
// Exporta aquí cada contexto: auth, business, payment, point-of-sale, transaction, user.

export interface ApiErrorResponse {
  message: string;
}

export * from "./user/user.contracts.js";
export * from "./auth/auth.contracts.js";
export * from "./business/business.contracts.js";
export * from "./transaction/transaction.contracts.js";
export * from "./payment/payment.contracts.js";
export * from "./point-of-sale/sale.js";
export * from "./transaction/movement.js";
