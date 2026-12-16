# @payme/api

Backend Node.js + TypeScript con Clean Architecture por módulo (ver `ESTRUCTURA.md` y el `README.md` raíz).

## Variables de entorno

Copiar `.env.example` a `.env` (nunca commitear el `.env`):

| Variable | Uso |
|---|---|
| `PORT` | Puerto del servidor local (default 4000); no se usa en Vercel |
| `DATABASE_URL` | Conexión PostgreSQL/Supabase (**obligatoria**). En Vercel usar la URL del pooler (puerto 6543) |
| `JWT_SECRET` | Secreto de firma de los tokens de acceso (**obligatorio**) |
| `CORS_ORIGIN` | Origen(es) permitido(s) por CORS, separados por coma (default `http://localhost:3000`) |
| `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` | Reservadas para integraciones futuras |
| `CODI_API_URL` | Base de Pey (default `https://api.pey.mx`) |
| `CODI_API_KEY` | API key de Pey para crear QR CoDi (Bearer, solo backend) |
| `CODI_WEBHOOK_SECRET` | Secreto `whsec_...` para verificar la firma Standard Webhooks |
| `CODI_BANK_ACCOUNT_ID` | Opcional: ULID de una cuenta bancaria `ACTIVE` en Pey. Si se omite, Pey usa la cuenta CoDi ligada a la API key |

## Endpoints

El front se conecta a esta API por HTTP (nunca directo a la DB). Los tipos request/response viven en `@payme/contracts`.

| Método y ruta | Auth | Descripción |
|---|---|---|
| `GET /health` | Pública | Salud del servidor |
| `POST /users` | Pública | Registro de usuario |
| `POST /auth/login` | Pública | Login; devuelve el token de acceso |
| `GET /auth/me` | Bearer | Usuario autenticado actual |
| `POST /auth/logout` | Bearer | Cierre de sesión (stateless: el front descarta el token) |
| `GET /users/:id` | Bearer | Un usuario; solo el propio (`403` si es otro) |
| `POST /businesses` | Bearer | Registro de un negocio del usuario autenticado |
| `GET /businesses?nombre=...` | Bearer | Busca los negocios propios por nombre (parcial); sin `nombre` lista todos |
| `GET /businesses/:id` | Bearer | Un negocio propio (`404` si no existe o es de otro usuario) |
| `POST /businesses/:businessId/charges` | Bearer | Crea un cobro CoDi: QR en Pey + transacción `pendiente` |
| `GET /businesses/:businessId/charges/:chargeId` | Bearer | Consulta estado del cobro (polling del front) |
| `GET /businesses/:businessId/transactions?limit=50` | Bearer | Historial interno de transacciones del negocio |
| `POST /webhooks/pey/codi` | Firma Pey | Recibe `codi.qr.payment_received` y actualiza la transacción |

### Registro — `POST /users`

```json
{
  "nombres": "María",
  "apellidos": "González",
  "email": "maria@ejemplo.com",
  "whatsapp": "+525500000000",
  "password": "Segura123!"
}
```

- `whatsapp` es opcional (puede omitirse o enviarse `null`).
- La contraseña debe tener 8+ caracteres, una mayúscula, un número y un carácter especial.
- Respuesta `201`: `{ "data": { "id": "…", "createdAt": "…", "nombres": "…", "apellidos": "…", "email": "…", "whatsapp": "…" } }` (nunca incluye la contraseña).

### Login — `POST /auth/login`

```json
{ "email": "maria@ejemplo.com", "password": "Segura123!" }
```

Respuesta `200`: `{ "data": { "accessToken": "…", "tokenType": "Bearer", "expiresIn": 604800, "user": { … } } }`. El token dura 7 días y se envía como `Authorization: Bearer <accessToken>`.

### Negocios — `POST /businesses`

```json
{ "nombreNegocio": "Panadería María", "tipoNegocio": "Panadería" }
```

- El dueño (`usuarioId`) se toma del token Bearer; nunca se envía en el body.
- `nombreNegocio` y `tipoNegocio` son obligatorios (recortados); nombre de 2 a 100 caracteres y tipo hasta 100 caracteres.
- Respuesta `201`: `{ "data": { "id": "…", "usuarioId": "…", "createdAt": "…", "nombreNegocio": "…", "tipoNegocio": "…" } }`.

### Buscar negocios — `GET /businesses?nombre=panadería`

Respuesta `200`: `{ "data": [ { "id": "…", "usuarioId": "…", "createdAt": "…", "nombreNegocio": "…", "tipoNegocio": "…" } ] }`. La búsqueda es parcial y sin distinguir mayúsculas; solo devuelve negocios del usuario autenticado. Sin `nombre` devuelve todos los propios.

### Obtener negocio — `GET /businesses/:id`

Respuesta `200` con `{ "data": { …BusinessResponse } }`. Si el negocio no existe o pertenece a otro usuario responde `404` con `{ "message": "Negocio no encontrado" }`.

### Crear cobro CoDi — `POST /businesses/:businessId/charges`

Body:

```json
{
  "monto": 0.01,
  "concepto": "Pedido #12345",
  "expiracion": 600
}
```

- `monto`: número mayor a 0, máximo 2 decimales.
- `concepto`: obligatorio, máximo 40 caracteres.
- `expiracion`: opcional; `0` (sin expiración) o entero de al menos 360 segundos. Default `600`.
- El negocio debe pertenecer al usuario autenticado (`404` si no existe o es de otro).
- Se crea primero una fila en `public.transacciones` con estado `pendiente`; luego se llama a Pey con `generateImage: true` y metadata `{ transaccionId, negocioId, usuarioId }`; finalmente se guardan `codi_qr_id`, `qr_string` y `expira_en`.
- Respuesta `201`:

```json
{
  "data": {
    "id": "uuid-local",
    "negocioId": "uuid",
    "usuarioId": "uuid",
    "monto": 0.01,
    "concepto": "Pedido #12345",
    "tipo": "codi_qr",
    "estado": "pendiente",
    "codiQrId": "AB12CD34EF",
    "qrString": "{...}",
    "numRef": "1234567",
    "expiraEn": "2026-12-15T…",
    "pagadoEn": null,
    "createdAt": "2026-12-15T…",
    "qrImage": "iVBORw0KGgo..."
  }
}
```

- `qrString` se guarda en la DB; `qrImage` (PNG base64) solo se devuelve en la respuesta de creación y no se persiste. Si Pey no pudo generar la imagen, `qrImage` es `null`.
- Si Pey falla, la transacción queda en estado `error` con `error_message` y se responde `502` con un mensaje seguro.

### Consultar cobro (polling) — `GET /businesses/:businessId/charges/:chargeId`

Respuesta `200` con la misma forma `ChargeResponse` (sin `qrImage`, que vale `null`). Si el cobro sigue `pendiente` y ya pasó `expiraEn`, se marca `expirado` antes de responder. `404` si el negocio o el cobro no existen/no son del usuario.

### Historial de transacciones — `GET /businesses/:businessId/transactions?limit=50`

Respuesta `200`: `{ "data": [ …TransactionResponse ] }` ordenado por `created_at` descendente. `limit` entre 1 y 100 (default 50).

### Webhook de Pey — `POST /webhooks/pey/codi`

- No lleva JWT. Verifica la firma **Standard Webhooks** usando las cabeceras `webhook-id`, `webhook-timestamp`, `webhook-signature` y el **body crudo**.
- Debe configurarse en el portal de Pey apuntando a una URL pública HTTPS, por ejemplo `https://<tu-api>.vercel.app/webhooks/pey/codi`.
- Procesa `codi.qr.payment_received`:
  - Deduplica por `transactionId` (`pey_transaction_id`) y por `webhook-id` (`webhook_id`).
  - Busca la transacción local por `metadata.externalMetadata.transaccionId` y, si no coincide, por `codi_qr_id`.
  - Si estaba `pendiente`, la marca `pagado` con `pagado_en`, `pey_transaction_id` y monto recibido.
  - Si el QR ya estaba `pagado` y llega otro `transactionId` (un QR puede pagarse varias veces hasta expirar), registra una transacción extra `pagado` para no perder el dinero.
  - Responde `200` también para duplicados o eventos desconocidos; `401` si la firma es inválida; `503` si falta `CODI_WEBHOOK_SECRET`.

### Errores

Todos los errores responden `{ "message": "…" }` con estos códigos:

| Código | Casos |
|---|---|
| `400` | JSON inválido, campos faltantes o inválidos, email con formato inválido, contraseña que no cumple la política, monto/concepto/expiración inválidos |
| `401` | Credenciales inválidas en login (mismo mensaje si el correo no existe), token ausente/inválido/expirado, firma de webhook inválida |
| `403` | Token válido pero se consulta otro usuario |
| `404` | Ruta, usuario, negocio o cobro no encontrado (incluye recursos de otro usuario) |
| `409` | Email o WhatsApp ya registrado |
| `502` | El proveedor de pagos (Pey/CoDi) falló al crear el QR |
| `503` | Webhook no configurado (falta `CODI_WEBHOOK_SECRET`) |
| `500` | Error interno del servidor |

## Base de datos

PostgreSQL en Supabase. Migraciones en `supabase/migrations/`:

- `20261215000000_baseline_schema.sql`: esquema base (`usuarios`, `negocio`, `colaboradores`, `transacciones`).
- `20261215000001_codi_charges.sql`: campos de CoDi/Pey en `transacciones` (`usuario_id`, `estado`, `proveedor`, `codi_qr_id`, `qr_string`, `num_ref`, `pey_transaction_id`, `pagado_en`, `expira_en`, `webhook_id`, `error_message`, `updated_at`), `colab_id` nullable, `monto numeric(12,2)` e índices únicos de idempotencia.

Ejecutar la migración nueva una vez en el SQL Editor de Supabase antes de probar.

## Pruebas

```bash
pnpm --filter @payme/api test
pnpm --filter @payme/api typecheck
pnpm --filter @payme/api build
```

Las pruebas unitarias usan repositorio/proveedor fake y no requieren DB ni API key.

## Despliegue en Vercel (plan Hobby)

El backend usa un handler HTTP reutilizable (`src/app.ts`). Localmente `src/main.ts` lo levanta con `http.createServer`; en Vercel se expone como función serverless en `api/index.js` (importa `dist/app.js`).

Configuración del proyecto:

1. Importar el repo en Vercel.
2. **Root Directory**: `apps/api`.
3. **Framework Preset**: Other.
4. **Build Command**: `pnpm build` (ya está en `apps/api/vercel.json`).
5. **Output Directory**: dejar vacío.
6. Configurar las variables de entorno del proyecto (Production y Preview): `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGIN`, `CODI_API_URL`, `CODI_API_KEY`, `CODI_WEBHOOK_SECRET` y, si aplica, `CODI_BANK_ACCOUNT_ID`.
7. `vercel.json` hace rewrite de todas las rutas a `/api`, con `maxDuration: 30` (el máximo de Hobby es 300s) e incluye `dist/**` en la función.

Notas para Vercel:

- `DATABASE_URL` debe ser la cadena del **pooler** de Supabase (puerto `6543`, modo transaction); el pool abre `max: 1` conexión cuando detecta `VERCEL=1`.
- `CORS_ORIGIN` acepta varios orígenes separados por coma. Si van a probar previews, agregar sus URLs o usar el dominio del front.
- No hace falta `PORT` en Vercel.
- El webhook público será `https://<proyecto>.vercel.app/webhooks/pey/codi`; registrarlo en el portal de Pey junto con la API key.

## Probar CoDi en producción con $0.01

Pey no tiene sandbox; recomienda probar en producción con montos mínimos:

1. Aplicar la migración `20261215000001_codi_charges.sql`.
2. Configurar `CODI_API_KEY`, `CODI_WEBHOOK_SECRET` y, si Pey lo exige para la cuenta, `CODI_BANK_ACCOUNT_ID`.
3. Levantar la API local o desplegarla en Vercel.
4. Para probar el webhook en local, exponer el puerto con un túnel HTTPS (`cloudflared tunnel --url http://localhost:4000` o `ngrok http 4000`) y registrar `https://<tunel>/webhooks/pey/codi` en Pey. En Vercel ya es público.
5. Login → `POST /businesses/:id/charges` con `monto: 0.01`, `concepto`, `expiracion: 600`.
6. Escanear el QR con la app bancaria y aprobar el pago.
7. Verificar con `GET /businesses/:id/charges/:chargeId` que pasa a `pagado` y en Supabase que la fila tiene `pagado_en`, `pey_transaction_id` y `webhook_id`.
