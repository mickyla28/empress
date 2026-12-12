-- Applied to Supabase project "empress" (xxfzslseqzwbqxjmcfhr) on 2026-12-12 via the Supabase MCP.
create table public.birth_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  full_name text not null check (char_length(full_name) between 1 and 200),
  nickname text check (char_length(nickname) <= 80),
  relationship text not null default 'self' check (relationship in ('self','partner','friend','family','other')),
  birth_date date not null,
  birth_time time,
  birth_place text check (char_length(birth_place) <= 200),
  latitude double precision check (latitude between -90 and 90),
  longitude double precision check (longitude between -180 and 180),
  timezone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index birth_profiles_user_id_idx on public.birth_profiles(user_id);
alter table public.birth_profiles enable row level security;
create policy "own profiles select" on public.birth_profiles for select to authenticated using ((select auth.uid()) = user_id);
create policy "own profiles insert" on public.birth_profiles for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own profiles update" on public.birth_profiles for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own profiles delete" on public.birth_profiles for delete to authenticated using ((select auth.uid()) = user_id);

create table public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  profile_id uuid references public.birth_profiles(id) on delete set null,
  kind text not null default 'note' check (kind in ('note','tarot','manifestation','intention','forecast','mood')),
  title text check (char_length(title) <= 200),
  body text,
  entry_date date not null default current_date,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index journal_entries_user_id_idx on public.journal_entries(user_id);
create index journal_entries_profile_id_idx on public.journal_entries(profile_id);
alter table public.journal_entries enable row level security;
create policy "own journal select" on public.journal_entries for select to authenticated using ((select auth.uid()) = user_id);
create policy "own journal insert" on public.journal_entries for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own journal update" on public.journal_entries for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own journal delete" on public.journal_entries for delete to authenticated using ((select auth.uid()) = user_id);

create function public.set_updated_at() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;
create trigger birth_profiles_updated before update on public.birth_profiles for each row execute function public.set_updated_at();
create trigger journal_entries_updated before update on public.journal_entries for each row execute function public.set_updated_at();
