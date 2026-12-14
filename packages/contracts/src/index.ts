// Contratos HTTP (request/response) compartidos entre apps/web y apps/api.
// Exporta aquí cada contexto: auth, business, payment, point-of-sale, transaction.

export { SALE_STATUSES, type SaleStatus } from "./point-of-sale/sale";
export {
  MOVEMENT_STATUSES,
  PAYMENT_METHODS,
  type MovementStatus,
  type PaymentMethod,
} from "./transaction/movement";
