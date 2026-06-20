-- ============================================================================
-- PANITOS XPRESS — Esquema de base de datos (Supabase / PostgreSQL)
-- ============================================================================
-- Ejecuta este script completo en:  Supabase Dashboard → SQL Editor → New query
-- Crea las tablas de captación de leads comerciales y mensajes de contacto,
-- habilita Row Level Security (RLS) y define políticas seguras.
--
-- MODELO DE SEGURIDAD
--   • El sitio público usa la llave "anon". Solo se le permite INSERTAR
--     (registrar leads / enviar mensajes). NO puede leer, actualizar ni borrar.
--   • La lectura queda reservada para el rol "service_role" (backend/admin) y
--     para el futuro panel administrativo autenticado (Fase 3).
-- ============================================================================

-- Extensión para generar UUIDs (incluida por defecto en Supabase).
create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- Tabla: business_leads  (Sección "Negocios" — captación B2B)
-- ----------------------------------------------------------------------------
create table if not exists public.business_leads (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  nombre       text not null check (char_length(nombre) between 2 and 120),
  negocio      text not null check (char_length(negocio) between 2 and 160),
  ciudad       text not null,
  telefono     text not null check (char_length(telefono) between 7 and 30),
  correo       text not null check (position('@' in correo) > 1),
  tipo_negocio text not null,
  mensaje      text
);

comment on table public.business_leads is 'Solicitudes de aliados comerciales (tiendas, supermercados, distribuidores, etc.).';

-- ----------------------------------------------------------------------------
-- Tabla: contact_messages  (Sección "Contacto" — mensajes generales)
-- ----------------------------------------------------------------------------
create table if not exists public.contact_messages (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre     text not null check (char_length(nombre) between 2 and 120),
  correo     text not null check (position('@' in correo) > 1),
  telefono   text,
  mensaje    text not null check (char_length(mensaje) between 5 and 1000)
);

comment on table public.contact_messages is 'Mensajes de contacto enviados desde el formulario del sitio.';

-- Índices para ordenar por fecha en el futuro panel de administración.
create index if not exists business_leads_created_at_idx on public.business_leads (created_at desc);
create index if not exists contact_messages_created_at_idx on public.contact_messages (created_at desc);

-- ----------------------------------------------------------------------------
-- Row Level Security
-- ----------------------------------------------------------------------------
alter table public.business_leads enable row level security;
alter table public.contact_messages enable row level security;

-- Limpia políticas previas si se re-ejecuta el script (idempotente).
drop policy if exists "anon puede registrar leads" on public.business_leads;
drop policy if exists "anon puede enviar mensajes" on public.contact_messages;

-- Permitir INSERT público (anon + usuarios autenticados). Sin SELECT/UPDATE/DELETE.
create policy "anon puede registrar leads"
  on public.business_leads
  for insert
  to anon, authenticated
  with check (true);

create policy "anon puede enviar mensajes"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (true);

-- NOTA: No se crean políticas de SELECT a propósito. Con RLS habilitado y sin
-- política de lectura, el rol "anon" no puede leer estos datos. El "service_role"
-- (usado desde el backend o el panel admin) omite RLS y sí puede consultarlos.
-- Cuando se construya el panel administrativo (Fase 3), agrega políticas de
-- SELECT restringidas a usuarios autenticados con el rol correspondiente.
-- ============================================================================
