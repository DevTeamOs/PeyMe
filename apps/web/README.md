# @payme/web

Frontend en Next.js (App Router).

```
src/
  app/        Solo rutas: page.tsx, layout.tsx, (auth), (workspace)
  features/   Lógica y UI por funcionalidad (auth, payments, points-of-sale…)
  shared/     Componentes, hooks, layouts y cliente HTTP reutilizables
```

Reglas:
- `app/` solo compone pantallas importando desde `features/` y `shared/`.
- Una feature no importa de otra feature; lo común va a `shared/`.
- Toda comunicación con el backend pasa por `shared/lib/api`, tipada con `@payme/contracts`.

```bash
cp .env.example .env.local
pnpm dev:web   # desde la raíz
```
