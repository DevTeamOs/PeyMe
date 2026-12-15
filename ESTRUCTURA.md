# Estructura del proyecto PayMe

## Cómo leer este documento

Instalar en VS Code la extensión **Markdown Preview Enhanced** y abrir la vista previa con:

| Windows | Mac |
|---|---|
| `Ctrl + Shift + V` | `Cmd + Shift + V` |

---

PayMe es un monorepo: un solo repositorio que contiene el frontend, el backend y el código que comparten.

```
PeyMe/
├── apps/
│   ├── api/          Backend (Node.js + TypeScript)
│   └── web/          Frontend (React con Next.js)
├── packages/
│   └── contracts/    Tipos compartidos entre web y api
└── supabase/
    └── migrations/   Cambios a la base de datos (PostgreSQL)
```

Se usa **pnpm** para instalar y ejecutar todo desde la raíz:

| Comando | Qué hace |
|---|---|
| `pnpm install` | Instala las dependencias de todo el proyecto |
| `pnpm dev` | Levanta web y api al mismo tiempo |
| `pnpm dev:web` / `pnpm dev:api` | Levanta solo uno |
| `pnpm typecheck` | Revisa errores de tipos en todo el proyecto |
| `pnpm build` | Compila todo |

---

## Backend (`apps/api`)

### Idea general

El backend está dividido en **módulos**, uno por cada parte del negocio:

```
apps/api/src/
├── modules/
│   ├── business/        Negocios
│   ├── payment/         Pagos (CoDi)
│   ├── point-of-sale/   Puntos de venta
│   ├── transaction/     Movimientos
│   └── user/            Usuarios
├── shared/              Código que usan varios módulos
├── composition/         Aquí se conectan las piezas
├── config/              Variables de entorno
└── main.ts              Arranque del servidor
```

### Dentro de cada módulo

Todos los módulos tienen las mismas cuatro capas:

```
modules/payment/
├── domain/            Las reglas del negocio
├── application/       Lo que el sistema puede hacer
├── infrastructure/    Conexión con cosas externas
└── presentation/      Entrada por HTTP
```

| Capa | Qué va aquí | Ejemplo en pagos |
|---|---|---|
| **domain** | Entidades y reglas del negocio. No sabe nada de bases de datos ni de HTTP. | `Payment`, "un pago no puede tener monto negativo" |
| **application** | Casos de uso: una acción del sistema por archivo. Define *interfaces* (puertos) de lo que necesita. | `CreatePayment`, interfaz `PaymentRepository` |
| **infrastructure** | Implementa esas interfaces con herramientas reales. | `SupabasePaymentRepository`, cliente de CoDi |
| **presentation** | Recibe la petición HTTP, llama al caso de uso y devuelve la respuesta. | `POST /payments`, webhook de CoDi |

Detalle de `application/`:

- `use-cases/`: las acciones (crear pago, consultar pago…).
- `ports/inbound/`: interfaces de los casos de uso.
- `ports/outbound/`: interfaces de lo que el caso de uso necesita (guardar en base de datos, cobrar con CoDi…).
- `dto/`: datos que entran y salen de los casos de uso.

### Regla principal

Las dependencias siempre apuntan **hacia adentro**:

```
presentation  ──►  application  ──►  domain
infrastructure ──►  application / domain
```

- `domain` no importa nada de las otras capas.
- `application` no sabe que existe Supabase ni CoDi; solo conoce sus interfaces.
- Si mañana se cambia de proveedor de pagos, solo se toca `infrastructure`.
- Un módulo no importa archivos internos de otro módulo; si necesita algo, lo pide por un puerto.

### Carpetas fuera de los módulos

| Carpeta | Uso |
|---|---|
| `shared/domain` | Clases base comunes (por ejemplo, un error de dominio genérico) |
| `shared/infrastructure` | Cliente de Supabase, logs, mensajería, integraciones externas |
| `shared/presentation/http` | Middleware y manejo de errores HTTP |
| `composition/` | Crea las implementaciones reales y se las entrega a los casos de uso |
| `config/` | Lee y valida las variables de `.env` |
| `tests/` | Pruebas `unit`, `integration` y `e2e` |

### Flujo de una petición

```
Petición HTTP
   │
   ▼
presentation/http   (controller: valida y traduce la petición)
   │
   ▼
application         (caso de uso: ejecuta la acción)
   │        │
   │        └──► domain          (aplica las reglas del negocio)
   ▼
infrastructure      (guarda en Supabase / llama a CoDi)
   │
   ▼
Respuesta HTTP
```

### Variables de entorno

Copiar `apps/api/.env.example` a `apps/api/.env` y llenar los valores (Supabase y CoDi). El archivo `.env` nunca se sube al repositorio.

---

## Frontend (`apps/web`)

El frontend es una aplicación web hecha con **React**, usando **Next.js** como framework (se encarga de las rutas, la compilación y el servidor de desarrollo).

### Idea general

```
apps/web/src/
├── app/         Solo las rutas (páginas)
├── features/    Cada funcionalidad con su lógica y componentes
└── shared/      Lo reutilizable en toda la app
```

### `app/`: rutas

Cada carpeta es una URL. Aquí solo se arman las páginas; no se escribe lógica.

```
app/
├── (auth)/                     Pantallas sin sesión
│   ├── login/
│   ├── register/
│   └── recover-password/
└── (workspace)/                Pantallas con sesión iniciada
    ├── dashboard/
    ├── businesses/new/
    ├── movements/
    ├── payments/[paymentId]/qr/
    └── points-of-sale/
        ├── new/
        └── [pointOfSaleId]/
```

Las carpetas con paréntesis `(auth)` y `(workspace)` agrupan páginas pero **no** aparecen en la URL.

### `features/`: funcionalidades

Una carpeta por funcionalidad: `auth`, `business-onboarding`, `dashboard`, `home`, `movements`, `payments`, `points-of-sale`.

Cada una puede tener:

| Carpeta | Uso |
|---|---|
| `components/` | Componentes visuales de esa funcionalidad |
| `hooks/` | Lógica y llamadas a la API |
| `schemas/` | Validación de formularios |
| `types/` | Tipos propios |
| `utils/` | Funciones de ayuda |

### `shared/`: lo común

| Carpeta | Uso |
|---|---|
| `components/ui` | Botones, inputs, tarjetas… |
| `components/forms` | Piezas de formularios |
| `components/feedback` | Alertas, loaders, mensajes |
| `components/modal` | Modales |
| `layouts/` | Estructuras de página |
| `hooks/` | Hooks genéricos |
| `lib/api/` | Cliente para llamar al backend |
| `data/` | Datos de ejemplo mientras la API no está conectada |
| `constants/`, `types/`, `seo/` | Constantes, tipos y metadatos |

### Reglas del frontend

1. Una página en `app/` solo importa de `features/` y `shared/`.
2. Una feature no importa de otra feature. Si algo se repite, se mueve a `shared/`.
3. El frontend **no** se conecta directo a la base de datos: todo pasa por el backend usando `shared/lib/api`.

### Variables de entorno

Copiar `apps/web/.env.example` a `apps/web/.env.local`.

---

## Código compartido (`packages/contracts`)

Aquí se definen los datos que viajan entre el frontend y el backend (lo que se envía y lo que se recibe en cada endpoint). Ambos lo importan como `@payme/contracts`, así siempre usan los mismos tipos.

```
packages/contracts/src/
├── auth/
├── business/
├── payment/
├── point-of-sale/
└── transaction/
```

---

## Base de datos (`supabase/migrations`)

La base de datos es PostgreSQL en Supabase. Cada cambio a las tablas se guarda como un archivo de migración en esta carpeta, para que todos tengan la misma estructura.
