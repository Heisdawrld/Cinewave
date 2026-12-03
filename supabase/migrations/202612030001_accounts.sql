-- Apply through Supabase migrations after connecting the project.
-- Authentication is managed by Supabase Auth; never store passwords here.
begin;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 80),
  avatar_url text,
  created_at timestamptz not null default now()
);
create table public.taste_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  genres text[] not null default '{}',
  updated_at timestamptz not null default now()
);
create table public.watchlist (
  user_id uuid not null references auth.users(id) on delete cascade,
  movie_id bigint not null check (movie_id > 0),
  created_at timestamptz not null default now(),
  primary key (user_id, movie_id)
);
create table public.playback_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  movie_id bigint not null check (movie_id > 0),
  position_seconds double precision not null default 0 check (position_seconds >= 0 and position_seconds < 86400),
  duration_seconds double precision check (duration_seconds > 0 and duration_seconds < 86400),
  updated_at timestamptz not null default now(),
  primary key (user_id, movie_id)
);
create index playback_progress_recent on public.playback_progress(user_id, updated_at desc);
create index watchlist_recent on public.watchlist(user_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.taste_preferences enable row level security;
alter table public.watchlist enable row level security;
alter table public.playback_progress enable row level security;

create policy own_profile on public.profiles for all to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy own_tastes on public.taste_preferences for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy own_watchlist on public.watchlist for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy own_progress on public.playback_progress for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

revoke all on public.profiles, public.taste_preferences, public.watchlist, public.playback_progress from anon;
grant select, insert, update, delete on public.profiles, public.taste_preferences, public.watchlist, public.playback_progress to authenticated;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
create function private.initialize_viewer() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles(id) values (new.id);
  insert into public.taste_preferences(user_id) values (new.id);
  return new;
end;
$$;
revoke all on function private.initialize_viewer() from public, anon, authenticated;
create trigger on_viewer_created after insert on auth.users
for each row execute function private.initialize_viewer();

-- Include existing auth users if the project already has accounts.
insert into public.profiles(id) select id from auth.users on conflict do nothing;
insert into public.taste_preferences(user_id) select id from auth.users on conflict do nothing;
commit;
