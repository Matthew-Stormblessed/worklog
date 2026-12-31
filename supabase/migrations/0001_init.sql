-- ============================================================
-- Work Log — initial schema
-- Run this in Supabase SQL Editor (Dashboard > SQL Editor)
-- ============================================================

-- ── Categories ───────────────────────────────────────────────
create table if not exists public.categories (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid references auth.users(id) on delete cascade not null,
  name       text not null,
  is_preset  boolean not null default false,
  created_at timestamptz not null default now(),
  unique (user_id, name)
);

alter table public.categories enable row level security;

create policy "Users manage their own categories"
  on public.categories
  for all
  using  (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ── Entries ──────────────────────────────────────────────────
create table if not exists public.entries (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid references auth.users(id) on delete cascade not null,
  date           date not null default current_date,
  category       text not null,
  tags           text[] not null default '{}',
  project        text,
  impact         text,
  body           text,
  search_vector  tsvector,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

alter table public.entries enable row level security;

create policy "Users manage their own entries"
  on public.entries
  for all
  using  (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Full-text search index
create index if not exists entries_search_idx
  on public.entries using gin(search_vector);

-- Date + user index for feed ordering
create index if not exists entries_user_date_idx
  on public.entries(user_id, date desc);

-- ── Auto-updated_at trigger ──────────────────────────────────
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger entries_updated_at
  before update on public.entries
  for each row execute function public.set_updated_at();

-- ── Search vector trigger ─────────────────────────────────────
-- (Generated columns don't work with to_tsvector because Postgres
--  treats the regconfig arg as non-immutable; a trigger is the fix.)
create or replace function public.update_search_vector()
returns trigger language plpgsql as $$
begin
  new.search_vector :=
    to_tsvector('english',
      coalesce(new.category, '')                    || ' ' ||
      coalesce(array_to_string(new.tags, ' '), '')  || ' ' ||
      coalesce(new.project, '')                     || ' ' ||
      coalesce(new.impact, '')                      || ' ' ||
      coalesce(new.body, '')
    );
  return new;
end;
$$;

create trigger entries_search_vector_update
  before insert or update on public.entries
  for each row execute function public.update_search_vector();

-- ── Seed preset categories for every new user ────────────────
create or replace function public.create_preset_categories()
returns trigger language plpgsql security definer as $$
begin
  insert into public.categories (user_id, name, is_preset) values
    (new.id, 'learned',  true),
    (new.id, 'shipped',  true),
    (new.id, 'blocked',  true),
    (new.id, 'meeting',  true),
    (new.id, 'feedback', true),
    (new.id, 'misc',     true)
  on conflict (user_id, name) do nothing;
  return new;
end;
$$;

-- Drop existing trigger first to make this idempotent
drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.create_preset_categories();
