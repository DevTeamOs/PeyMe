Detalles de estructura
- Reglas de negocio: las validaciones de correo y contraseña están en create-user.use-case.ts. Según ESTRUCTURA.md, las reglas del negocio van en domain.
- ports/inbound: está vacío y los controllers usan los casos de uso directamente. Definir si lo vamos a usar; si no, lo quitamos de ESTRUCTURA.md.
- Código común: ValidationError y authenticate están dentro del módulo user, pero otros módulos los van a necesitar y un módulo no debe importar archivos internos de otro. Moverlos a shared/domain y shared/presentation/http/middleware. El puerto AccessTokenService, que usa authenticate, también tendría que salir de user.
- Nombres: la entidad User usa emails, pero ahora es un solo correo. Cambiarlo a email.
- Documentación: apps/api/README.md y la migración mencionan un db.md en la raíz que no está en el repo. Agregarlo o quitar la referencia.


Cuidado con la rama de you de feature/topbar
En ambas estan cambiando packages/contracts/src/index.ts, así que habrá conflicto cuandos e fusione, procura:

- Conservar los exports de ambas ramas.
- Agregar .js a los imports que vienen de feature/topbar; sin eso fallará el typecheck del API.
El archivo debería quedar así:

export interface ApiErrorResponse {
  message: string;
}

export * from "./user/user.contracts.js";
export * from "./auth/auth.contracts.js";
export { SALE_STATUSES, type SaleStatus } from "./point-of-sale/sale.js";
export {
  MOVEMENT_STATUSES,
  PAYMENT_METHODS,
  type MovementStatus,
  type PaymentMethod,
} from "./transaction/movement.js";