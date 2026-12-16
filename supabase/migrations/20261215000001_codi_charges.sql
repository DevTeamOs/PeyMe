-- Integración de cobros CoDi (Pey) sobre public.transacciones.
-- Pensada para ejecutarse una vez en el SQL Editor de Supabase; es
-- idempotente en lo posible (IF NOT EXISTS / bloques DO).
--
-- Resumen:
-- - usuario_id: dueño que crea el cobro (backfill desde negocio.usuario_id).
-- - colab_id: queda nullable; se usará cuando cobre un empleado.
-- - Campos de control interno del QR y del webhook de Pey.
-- - monto pasa a numeric(12,2) para precisión de dinero.
-- - Índices únicos parciales para idempotencia de webhooks.

begin;

-- 1. Campos nuevos de control interno y CoDi/Pey
alter table public.transacciones
  add column if not exists usuario_id uuid,
  add column if not exists estado text not null default 'pendiente',
  add column if not exists proveedor text not null default 'pey',
  add column if not exists codi_qr_id text,
  add column if not exists qr_string text,
  add column if not exists num_ref text,
  add column if not exists pey_transaction_id text,
  add column if not exists pagado_en timestamptz,
  add column if not exists expira_en timestamptz,
  add column if not exists webhook_id text,
  add column if not exists error_message text,
  add column if not exists updated_at timestamptz not null default now();

-- 2. Backfill del dueño en transacciones existentes
update public.transacciones t
set usuario_id = n.usuario_id
from public.negocio n
where t.negocio_id = n.negocio_id
  and t.usuario_id is null;

-- Verificación previa: no debe devolver filas antes de set not null
-- select t.id
-- from public.transacciones t
-- left join public.negocio n on n.negocio_id = t.negocio_id
-- where n.usuario_id is null;

alter table public.transacciones
  alter column usuario_id set not null;

-- 3. FK del usuario que crea el cobro
do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'transacciones_usuario_id_fkey'
      and conrelid = 'public.transacciones'::regclass
  ) then
    alter table public.transacciones
      add constraint transacciones_usuario_id_fkey
      foreign key (usuario_id) references public.usuarios(usuario_id);
  end if;
end $$;

-- 4. colab_id queda opcional para cobros del dueño
alter table public.transacciones
  alter column colab_id drop not null;

-- 5. Precisión de dinero
alter table public.transacciones
  alter column monto type numeric(12,2) using monto::numeric(12,2);

-- 6. Estados válidos
do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'transacciones_estado_check'
      and conrelid = 'public.transacciones'::regclass
  ) then
    alter table public.transacciones
      add constraint transacciones_estado_check
      check (estado in ('pendiente', 'pagado', 'expirado', 'error'));
  end if;
end $$;

-- 7. Idempotencia de webhooks: un pago y un evento de Pey solo se aplican una vez
create unique index if not exists transacciones_pey_transaction_id_key
  on public.transacciones (pey_transaction_id)
  where pey_transaction_id is not null;

create unique index if not exists transacciones_webhook_id_key
  on public.transacciones (webhook_id)
  where webhook_id is not null;

-- 8. Índices de consulta (codi_qr_id no es único: un QR puede pagarse varias veces)
create index if not exists transacciones_negocio_created_idx
  on public.transacciones (negocio_id, created_at desc);

create index if not exists transacciones_codi_qr_id_idx
  on public.transacciones (codi_qr_id)
  where codi_qr_id is not null;

create index if not exists transacciones_usuario_id_idx
  on public.transacciones (usuario_id);

commit;
