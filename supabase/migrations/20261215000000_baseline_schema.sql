-- Baseline del esquema actual de Supabase (ver db.md en la raíz del repo).
-- Documento el estado existente para poder recrear la DB en entornos nuevos;
-- es idempotente (IF NOT EXISTS) y NO debe aplicarse sobre el proyecto remoto
-- actual, donde las tablas ya existen. El orden respeta las FKs:
-- usuarios -> negocio -> colaboradores -> transacciones.

create table if not exists public.usuarios (
  usuario_id uuid not null default gen_random_uuid(),
  created_at timestamp with time zone not null default now(),
  nombres text not null,
  apellidos text not null,
  email text not null unique,
  whatsapp text unique,
  password text not null,
  constraint usuarios_pkey primary key (usuario_id)
);

create table if not exists public.negocio (
  negocio_id uuid not null default gen_random_uuid(),
  created_at timestamp with time zone not null default now(),
  usuario_id uuid not null,
  nombre_negocio text,
  tipo_negocio text,
  constraint negocio_pkey primary key (negocio_id),
  constraint negocio_usuario_id_fkey foreign key (usuario_id) references public.usuarios(usuario_id)
);

create table if not exists public.colaboradores (
  colab_id uuid not null default gen_random_uuid(),
  created_at timestamp with time zone not null default now(),
  negocio_id uuid,
  usuario_id uuid,
  rol text,
  constraint colaboradores_pkey primary key (colab_id),
  constraint colaboradores_negocio_id_fkey foreign key (negocio_id) references public.negocio(negocio_id),
  constraint colaboradores_usuario_id_fkey foreign key (usuario_id) references public.usuarios(usuario_id)
);

create table if not exists public.transacciones (
  id uuid not null default gen_random_uuid(),
  created_at timestamp with time zone not null default now(),
  negocio_id uuid not null,
  colab_id uuid not null,
  tipo text not null,
  monto real not null,
  concepto text not null,
  constraint transacciones_pkey primary key (id),
  constraint transacciones_negocio_id_fkey foreign key (negocio_id) references public.negocio(negocio_id),
  constraint transacciones_colab_id_fkey foreign key (colab_id) references public.colaboradores(colab_id)
);
