# @payme/api

Backend Node.js + TypeScript con Clean Architecture por módulo (ver `ESTRUCTURA.md` y el `README.md` raíz).

## Variables de entorno

Copiar `.env.example` a `.env` (nunca commitear el `.env`):

| Variable | Uso |
|---|---|
| `PORT` | Puerto del servidor (default 4000) |
| `DATABASE_URL` | Conexión PostgreSQL/Supabase (**obligatoria**) |
| `JWT_SECRET` | Secreto de firma de los tokens de acceso (**obligatorio**) |
| `CORS_ORIGIN` | Origen permitido por CORS (default `http://localhost:3000`) |
| `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` | Reservadas para integraciones futuras |
| `CODI_*` | Reservadas para el módulo de pagos |

## Endpoints de usuario y autenticación

El front se conecta a esta API por HTTP (nunca directo a la DB). Los tipos request/response viven en `@payme/contracts`.

| Método y ruta | Auth | Descripción |
|---|---|---|
| `GET /health` | Pública | Salud del servidor |
| `POST /users` | Pública | Registro de usuario |
| `POST /auth/login` | Pública | Login; devuelve el token de acceso |
| `GET /auth/me` | Bearer | Usuario autenticado actual |
| `POST /auth/logout` | Bearer | Cierre de sesión (stateless: el front descarta el token) |
| `GET /users/:id` | Bearer | Un usuario; solo el propio (`403` si es otro) |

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

### Errores

Todos los errores responden `{ "message": "…" }` con estos códigos:

| Código | Casos |
|---|---|
| `400` | JSON inválido, campos faltantes o no-texto, email con formato inválido, contraseña que no cumple la política |
| `401` | Credenciales inválidas en login (mismo mensaje si el correo no existe), token ausente/inválido/expirado |
| `403` | Token válido pero se consulta otro usuario |
| `404` | Ruta o usuario no encontrado |
| `409` | Email o WhatsApp ya registrado |
| `500` | Error interno del servidor |

## Base de datos

PostgreSQL en Supabase (`public.usuarios` es la tabla del módulo user; ver `db.md` en la raíz y la migración baseline en `supabase/migrations/`).
