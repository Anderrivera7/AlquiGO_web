-- Ejecutar en Supabase → SQL Editor

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null check (role in ('user','seller')),
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;

-- Permisos necesarios para que la secret key (service_role) pueda leer/escribir
grant usage on schema public to postgres, anon, authenticated, service_role;
grant all on public.profiles to postgres, service_role;
grant select on public.profiles to authenticated;

-- Opcional: el usuario puede leer su propio perfil al iniciar sesión
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);
