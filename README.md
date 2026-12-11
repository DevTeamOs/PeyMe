# PayMe monorepo

| Ruta | Contenido |
|---|---|
| `apps/web` | Frontend Next.js |
| `apps/api` | Backend Node.js + TypeScript con Clean Architecture, organizado por módulo |
| `packages/contracts` | Contratos request/response compartidos por web y api |
| `supabase/migrations` | Migraciones de PostgreSQL (Supabase) |

## Backend (`apps/api/src`)

```
modules/<contexto>/          business, payment, point-of-sale, transaction, user
  domain/                    Entidades, value objects, eventos, excepciones. Sin dependencias externas.
  application/
    use-cases/               Un caso de uso por clase (SRP)
    ports/inbound/           Interfaces que exponen los casos de uso
    ports/outbound/          Interfaces que el caso de uso necesita (repositorios, proveedores)
    dto/                     Entrada/salida de los casos de uso
  infrastructure/            Implementaciones de los puertos outbound (Supabase, CoDi…)
  presentation/http/         Controllers, routes y presenters (traducen HTTP <-> casos de uso)
shared/                      Piezas transversales por capa (base de entidades, cliente Supabase, logging, middleware)
composition/                 Composition root: instancia adaptadores e inyecta dependencias (DIP)
config/                      Lectura y validación de variables de entorno
main.ts                      Arranque del servidor
```

Regla de dependencias: `presentation -> application -> domain` e `infrastructure -> application/domain`.
`domain` nunca importa de otra capa, y un módulo solo usa otro a través de sus puertos.

## Uso

```bash
pnpm install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
pnpm dev          # web + api
pnpm typecheck
```
