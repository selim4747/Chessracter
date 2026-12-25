-- Chessracter cloud match history.
-- Run this in the Supabase SQL editor after creating the project.

create table if not exists public.game_history (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  played_at timestamptz not null default now(),
  white text not null,
  black text not null,
  result text not null default '*',
  pgn text not null,
  character_id text not null default 'unknown',
  character_name text not null default ''
);

create index if not exists game_history_user_played_at_idx
  on public.game_history (user_id, played_at desc);

alter table public.game_history enable row level security;

drop policy if exists "Users read own games" on public.game_history;
create policy "Users read own games"
  on public.game_history for select
  using (auth.uid() = user_id);

drop policy if exists "Users insert own games" on public.game_history;
create policy "Users insert own games"
  on public.game_history for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users update own games" on public.game_history;
create policy "Users update own games"
  on public.game_history for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users delete own games" on public.game_history;
create policy "Users delete own games"
  on public.game_history for delete
  using (auth.uid() = user_id);
