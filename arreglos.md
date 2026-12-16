Revisión feature/negocio
Errores a corregir
 Un ID mal codificado responde 500 en lugar de 400. Por ejemplo, GET /businesses/%E0%A4%A hace fallar decodeURIComponent en business.routes.ts. Capturar ese error y responder 400. user.routes.ts tiene el mismo código en GET /users/:id, corregirlo también.
Antes de conectar el formulario de negocio
 Definir qué se guarda en tipoNegocio. El README de la API usa el giro ("Panadería"), pero el formulario de feature/topbar maneja el tipo legal (persona-fisica, sociedad-anonima, sociedad-responsabilidad-limitada). Hoy la API acepta cualquier texto, así que se mezclarían los dos.
Si es el tipo legal: aceptar solo esos tres valores y corregir el ejemplo del README.
Si es el giro: agregar otro campo para el tipo legal.
 Agregar los campos que pide el formulario y que la API no recibe: descripción, número de empleados y dirección (país, estado, ciudad, colonia, calle y código postal). Requiere una migración de la tabla negocio y actualizar packages/contracts.






  begin;

-- 1. Campos de control interno y CoDi/Pey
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
  add column if not exists error_message text;

-- 2. Backfill del dueño en transacciones existentes
update public.transacciones t
set usuario_id = n.usuario_id
from public.negocio n
where t.negocio_id = n.negocio_id
  and t.usuario_id is null;

-- Verificacion previa: si esto devuelve filas, revisa esos registros antes de forzar NOT NULL
-- select t.*
-- from public.transacciones t
-- where t.usuario_id is null;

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

-- 5. Precision de dinero
alter table public.transacciones
  alter column monto type numeric(12,2) using monto::numeric(12,2);

-- 6. Estados validos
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

-- 7. Idempotencia de webhooks
create unique index if not exists transacciones_pey_transaction_id_key
  on public.transacciones (pey_transaction_id)
  where pey_transaction_id is not null;

create unique index if not exists transacciones_webhook_id_key
  on public.transacciones (webhook_id)
  where webhook_id is not null;

-- 8. Indices de consulta
create index if not exists transacciones_negocio_created_idx
  on public.transacciones (negocio_id, created_at desc);

create index if not exists transacciones_codi_qr_id_idx
  on public.transacciones (codi_qr_id)
  where codi_qr_id is not null;

create index if not exists transacciones_usuario_id_idx
  on public.transacciones (usuario_id);

commit;
