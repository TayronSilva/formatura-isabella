-- Migração para criar a tabela de confirmações de presença (RSVP)
-- Execute este SQL no painel do Supabase (SQL Editor)

create table if not exists public.rsvps (
  id uuid default gen_random_uuid() primary key,
  full_name text not null,
  will_attend boolean not null,
  guest_count integer not null default 1 check (guest_count > 0),
  message text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Índices para performance
create index if not exists idx_rsvps_created_at on public.rsvps (created_at desc);
create index if not exists idx_rsvps_will_attend on public.rsvps (will_attend);

-- Row Level Security (RLS)
alter table public.rsvps enable row level security;

-- Política: permitir inserção anônima (para o formulário público)
create policy "Permitir inserção anônima" on public.rsvps
  for insert
  to anon
  with check (true);

-- Política: permitir leitura apenas para usuários autenticados (admin)
create policy "Permitir leitura para autenticados" on public.rsvps
  for select
  to authenticated
  using (true);

-- Comentários
comment on table public.rsvps is 'Confirmações de presença para a formatura da Isabella';
comment on column public.rsvps.full_name is 'Nome completo do convidado';
comment on column public.rsvps.will_attend is 'Se o convidado estará presente (true) ou não (false)';
comment on column public.rsvps.guest_count is 'Quantidade de pessoas no grupo, incluindo o convidado';
comment on column public.rsvps.message is 'Mensagem, conselhos ou desejos para a formanda';
comment on column public.rsvps.created_at is 'Data e hora do envio da confirmação';