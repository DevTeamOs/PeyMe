# PayMe monorepo

- `apps/web`: Next.js frontend.
- `apps/api`: backend organized with Clean Architecture.
- `packages/contracts`: API request/response contracts shared by web and API.
- `supabase/migrations`: PostgreSQL migrations for Supabase.

Use pnpm workspaces. The API HTTP framework and provider credentials are intentionally not configured in this scaffold.
