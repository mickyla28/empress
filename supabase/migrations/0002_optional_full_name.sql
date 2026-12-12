-- Full birth name becomes optional (recommended, not required). Birthplace stays enforced in the app:
-- older rows may have no place, so no NOT NULL here.
alter table public.birth_profiles alter column full_name drop not null;
